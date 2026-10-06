// The actual agent loop: same shape as a native tool-use loop (model decides
// the next action, code executes it, the result goes back into the
// conversation, repeat) but hand-rolled over plain chat completions, because
// WebLLM's native `tools`/`tool_choice` support is still preliminary/WIP.
// The model is instructed to respond with one JSON action object per turn,
// which we parse ourselves.
import { TOOLS, executeTool } from './agentTools.js';

const MAX_TURNS = 14;

function buildSystemPrompt() {
  const toolList = TOOLS.map(
    (t) => `- ${t.name}(${Object.entries(t.parameters).map(([k, v]) => `${k}: ${v}`).join(', ')}): ${t.description}`
  ).join('\n');

  return `You are the Secret Agent, helping Clara Denari verify media assets before the Maison Vesper launch at midnight.

Available tools:
${toolList}

Rules:
- Only trust assets tagged "vesper-launch-2025" with verified=true.
- Never file a "trusted" verdict on an asset without having actually called check_c2pa_credentials on that exact assetId first.
- Respond with ONLY a single JSON object, no other text, no markdown fences, no second JSON object. If you want to check more than one asset, check just one now — you'll get another turn for the next one. Use exactly one of these shapes:
  {"tool": "find_tagged_assets", "args": {"tag": "...", "verified": true}}
  {"tool": "check_c2pa_credentials", "args": {"assetId": "..."}}
  {"tool": "compile_evidence_report", "args": {"assetId": "...", "verdict": "trusted", "reason": "..."}}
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

/**
 * Runs the agent loop against a WebLLM engine.
 * @param {object} engine - a WebLLM engine from CreateMLCEngine
 * @param {(step: object) => void} onStep - called with each trace step as it happens
 */
export async function runSecretAgentLoop(engine, onStep) {
  const messages = [
    { role: 'system', content: buildSystemPrompt() },
    {
      role: 'user',
      content:
        'Investigate the Vesper launch assets in the vault and file a verdict on every asset you find tagged "vesper-launch-2025".'
    }
  ];

  const checkedAssetIds = new Set();

  for (let turn = 0; turn < MAX_TURNS; turn++) {
    const reply = await engine.chat.completions.create({ messages });
    const rawText = reply.choices[0]?.message?.content ?? '';
    messages.push({ role: 'assistant', content: rawText });

    const action = parseAction(rawText);

    if (!action || !action.tool) {
      onStep({ type: 'error', text: `Could not parse an action from the model's reply: "${rawText}"` });
      break;
    }

    if (action.tool === 'done') {
      onStep({ type: 'final', text: action.summary || 'Investigation complete.' });
      return;
    }

    if (action.tool === 'compile_evidence_report' && !checkedAssetIds.has(action.args?.assetId)) {
      const guardrailMessage =
        `Guardrail: you have not called check_c2pa_credentials on assetId "${action.args?.assetId}" yet. ` +
        `You must check it before filing a verdict.`;
      onStep({ type: 'guardrail', text: guardrailMessage, tool: action.tool, args: action.args });
      messages.push({ role: 'user', content: guardrailMessage });
      continue;
    }

    const result = await executeTool(action.tool, action.args || {});

    if (action.tool === 'check_c2pa_credentials' && action.args?.assetId) {
      checkedAssetIds.add(action.args.assetId);
    }

    onStep({ type: 'tool_call', tool: action.tool, args: action.args, result });
    messages.push({ role: 'user', content: `Tool result: ${JSON.stringify(result)}` });
  }

  onStep({ type: 'final', text: 'Reached the turn limit before the Agent said it was done.' });
}
