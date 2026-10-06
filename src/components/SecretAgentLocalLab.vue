<template>
  <div class="local-agent-lab">
    <div v-if="!webgpuSupported" class="bg-black bg-opacity-50 border-2 border-destructive rounded-lg p-4 text-destructive text-sm">
      Your browser doesn't support WebGPU, so the in-browser Agent can't run here. Try a recent Chrome or Edge.
    </div>

    <template v-else>
      <button
        v-if="status === 'idle'"
        @click="start"
        class="bg-black text-primary border-2 border-sage px-6 py-3 rounded-lg hover:bg-sage hover:text-black transition-colors duration-200 font-bold text-lg"
        style="text-shadow: 0 0 5px rgba(0, 255, 0, 0.5);"
      >
        🕵️ Wake the Local Agent
      </button>

      <div v-if="status === 'loading'" class="text-foreground text-sm">
        <p class="mb-2">Waking up the Secret Agent... {{ loadProgress }}</p>
        <p class="text-muted-foreground">First run downloads the model to your browser; it's cached after that.</p>
      </div>

      <div v-if="status === 'running' || status === 'done'" class="space-y-2">
        <div
          v-for="(step, i) in trace"
          :key="i"
          class="bg-black bg-opacity-50 border-2 border-border rounded-lg p-3 text-sm font-mono"
        >
          <template v-if="step.type === 'tool_call'">
            <div class="text-sage">🤖 called {{ step.tool }}({{ JSON.stringify(step.args) }})</div>
            <div class="text-foreground mt-1">→ {{ JSON.stringify(step.result) }}</div>
          </template>
          <template v-else-if="step.type === 'guardrail'">
            <div class="text-destructive">🛑 {{ step.text }}</div>
          </template>
          <template v-else-if="step.type === 'final'">
            <div class="text-primary font-bold">✅ {{ step.text }}</div>
          </template>
          <template v-else-if="step.type === 'error'">
            <div class="text-destructive">⚠️ {{ step.text }}</div>
          </template>
        </div>

        <div v-if="status === 'running'" class="text-muted-foreground text-sm">Thinking...</div>
      </div>
    </template>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';
import { runSecretAgentLoop } from '../utils/localAgentLoop.js';

const MODEL_ID = 'Llama-3.2-3B-Instruct-q4f16_1-MLC';

export default {
  name: 'SecretAgentLocalLab',
  setup() {
    const webgpuSupported = ref(true);
    const status = ref('idle'); // idle | loading | running | done
    const loadProgress = ref('');
    const trace = ref([]);

    onMounted(() => {
      webgpuSupported.value = typeof navigator !== 'undefined' && !!navigator.gpu;
    });

    const start = async () => {
      status.value = 'loading';
      trace.value = [];

      const { CreateMLCEngine } = await import('@mlc-ai/web-llm');

      const engine = await CreateMLCEngine(MODEL_ID, {
        initProgressCallback: (progress) => {
          loadProgress.value = progress.text || '';
        }
      });

      status.value = 'running';

      await runSecretAgentLoop(engine, (step) => {
        trace.value.push(step);
      });

      status.value = 'done';
    };

    return { webgpuSupported, status, loadProgress, trace, start };
  }
};
</script>
