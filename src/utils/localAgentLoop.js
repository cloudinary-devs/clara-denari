// The actual agent loop: same shape as a native tool-use loop (model decides
// the next action, code executes it, the result goes back into the
// conversation, repeat) but hand-rolled over plain chat completions, because
// WebLLM's native `tools`/`tool_choice` support is still preliminary/WIP.
// The model is instructed to respond with one JSON action object per turn,
// which we parse ourselves.
//
// Which tools exist, what counts as finished and what counts as passing are
// all defined per lab in agentTools.js.
import { getAgent } from './agentTools.js';
import { setVerified } from './labProgress.js';

const MAX_TURNS = 14;

function buildSystemPrompt(agent) {
  const toolList = agent.tools
    .map((t) => `- ${t.name}(${Object.entries(t.parameters).map(([k, v]) => `${k}: ${v}`).join(', ')}): ${t.description}`)
    .join('\n');

  const shapes = agent.tools
    .map((t) => `  {"tool": "${t.name}", "args": {${Object.keys(t.parameters).map((k) => `"${k}": "..."`).join(', ')}}}`)
    .join('\n');

  return `You are the Secret Agent, helping Clara Denari verify media assets before the Maison Vesper launch at midnight.

Available tools:
${toolList}

Rules:
${agent.rules.map((r) => `- ${r}`).join('\n')}
- Respond with ONLY a single JSON object, no other text, no markdown fences, no second JSON object. If there is more than one thing to do, do just one now — you'll get another turn for the next. Use exactly one of these shapes:
${shapes}
  {"tool": "done", "summary": "..."}`;
}

// Extracts just the first balanced {...} block and ignores anything after
// it, because small models sometimes bundle extra JSON objects onto one
// reply despite being told not to.
function parseAction(text) {
  const start = text.indexOf('{');
  if (start === -1) return null;

  let depth = 0;
  for (let i = start; i < text.length; i++) {
    if (text[i] === '{') depth++;
    else if (text[i] === '}') {
      depth--;
      if (depth === 0) {
        try {
          return JSON.parse(text.slice(start, i + 1));
        } catch {
          return null;
        }
      }
    }
  }
  return null;
}

// Runs the pass/fail check once the Agent has finished and, only if it
// passed, signs the lab off so the story can continue.
function finish(agent, calls, onStep) {
  const { passed, text } = agent.evaluate(calls);
  setVerified(agent.key, passed);
  onStep({ type: 'result', passed, text });
}

/**
 * Runs the agent loop against a WebLLM engine.
 * @param {object} engine - a WebLLM engine from CreateMLCEngine
 * @param {(step: object) => void} onStep - called with each trace step as it happens
 * @param {string} labKey - which lab's Agent to run ('S1'..'S5')
 */
export async function runSecretAgentLoop(engine, onStep, labKey = 'S1') {
  const agent = getAgent(labKey);
  agent.reset();
  setVerified(labKey, false);

  const calls = [];
  const call = async (tool, args) => {
    const result = await agent.execute(tool, args);
    calls.push({ tool, args, result });
    onStep({ type: 'tool_call', tool, args, result });
    return result;
  };

  // Show the plain-English request the model is answering.
  onStep({ type: 'ask', text: agent.userTask });

  // Natural-language path: fetch, let the model read and answer.
  if (agent.conversation) {
    const found = await agent.conversation.gather(call);
    if (agent.conversation.isEmpty?.(found)) {
      onStep({ type: 'error', text: 'Nothing is tagged "official" yet, so there is nothing to read.' });
      finish(agent, calls, onStep);
      return;
    }
    const reply = await engine.chat.completions.create({
      messages: agent.conversation.messages(found),
      temperature: 0.2,
      max_tokens: 500
    });
    const text = (reply.choices[0]?.message?.content ?? '').trim();
    onStep({ type: 'say', text });
    await agent.conversation.file(text, found, call);
    finish(agent, calls, onStep);
    return;
  }

  const messages = [
    { role: 'system', content: buildSystemPrompt(agent) },
    { role: 'user', content: agent.userTask }
  ];

  for (let turn = 0; turn < MAX_TURNS; turn++) {
    const reply = await engine.chat.completions.create({ messages });
    const rawText = reply.choices[0]?.message?.content ?? '';
    messages.push({ role: 'assistant', content: rawText });

    const action = parseAction(rawText);

    if (!action || !action.tool) {
      onStep({ type: 'error', text: `Could not parse an action from the model's reply: "${rawText}"` });
      return;
    }

    if (action.tool === 'done') {
      const outstanding = agent.remaining(calls);
      if (outstanding) {
        // The Agent can't declare victory early; send it back to work.
        onStep({ type: 'guardrail', text: `Not done yet. ${outstanding}` });
        messages.push({ role: 'user', content: `You are not done. ${outstanding}` });
        continue;
      }
      onStep({ type: 'final', text: action.summary || 'Investigation complete.' });
      finish(agent, calls, onStep);
      return;
    }

    if (!agent.tools.some((t) => t.name === action.tool)) {
      onStep({ type: 'guardrail', text: `There is no tool called "${action.tool}".` });
      messages.push({ role: 'user', content: `There is no tool called "${action.tool}". Use one of the tools listed.` });
      continue;
    }

    // Small models love to repeat a call they already made. Don't run it twice.
    const signature = JSON.stringify([action.tool, action.args || {}]);
    if (calls.some((c) => JSON.stringify([c.tool, c.args || {}]) === signature)) {
      const outstanding = agent.remaining(calls);
      onStep({ type: 'guardrail', text: `Already did that exact call. ${outstanding || ''}`.trim() });
      messages.push({
        role: 'user',
        content: `You already made that exact call. ${outstanding || 'Everything is filed, so reply with the done action.'}`
      });
      continue;
    }

    const result = await agent.execute(action.tool, action.args || {});
    calls.push({ tool: action.tool, args: action.args, result });

    onStep({ type: 'tool_call', tool: action.tool, args: action.args, result });
    messages.push({ role: 'user', content: `Tool result: ${JSON.stringify(result)}` });

    // The code, not the model, knows when the work is complete. Stop as soon as nothing is outstanding.
    if (!agent.remaining(calls)) {
        finish(agent, calls, onStep);
      return;
    }
  }

  onStep({ type: 'error', text: 'Reached the turn limit before the Agent said it was done.' });
}

/**
 * The same work, with no model: runs the lab's scripted sequence through the
 * same tools and the same pass/fail check. For browsers without WebGPU.
 */
export async function runScriptedAgent(onStep, labKey = 'S1') {
  const agent = getAgent(labKey);
  agent.reset();
  setVerified(labKey, false);

  const calls = [];
  const call = async (tool, args) => {
    const result = await agent.execute(tool, args);
    calls.push({ tool, args, result });
    onStep({ type: 'tool_call', tool, args, result });
    return result;
  };

  onStep({
    type: 'mode',
    text: 'Offline mode: no model is involved. A fixed script calls the same tools in order.'
  });

  await agent.script(call);
  finish(agent, calls, onStep);
}
