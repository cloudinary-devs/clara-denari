<template>
  <div class="local-agent-lab">
    <!-- Step 3 of every lab: the Agent can only be woken once the lab test is passed. -->
    <div
      v-if="!unlocked"
      class="bg-black bg-opacity-50 border-2 border-border rounded-lg p-4 text-muted-foreground text-sm"
    >
      {{ t('sa.agent.locked') }}
    </div>

    <template v-else>
      <div
        v-if="!webgpuSupported && status === 'idle'"
        class="bg-black bg-opacity-50 border-2 border-border rounded-lg p-4 text-foreground text-sm mb-3"
      >
        {{ t('sa.agent.no_webgpu') }}
      </div>

      
      <div v-if="status === 'idle' || status === 'done'" class="flex flex-wrap gap-3">
        <button
          v-if="webgpuSupported"
          @click="start"
          class="bg-black text-primary border-2 border-sage px-6 py-3 rounded-lg hover:bg-sage hover:text-black transition-colors duration-200 font-bold text-lg"
        >
          {{ status === 'done' ? t('sa.agent.ask_again') : t(`sa.agent.button.${labKey}`, {}, buttonText) }}
        </button>
        <button
          @click="startOffline"
          class="bg-black text-foreground border-2 border-border px-6 py-3 rounded-lg hover:bg-sage hover:text-black transition-colors duration-200 font-bold text-lg"
        >
          {{ t('sa.agent.offline') }}
        </button>
      </div>

      <div v-if="status === 'loading'" class="text-foreground text-sm">
        <p class="mb-2">{{ t('sa.agent.loading') }} {{ loadProgress }}</p>
        <p class="text-muted-foreground mb-3">{{ t('sa.agent.download') }}</p>
        <!-- The download can be slow or stall: never leave the player without a way forward -->
        <button
          @click="skipToOffline"
          class="bg-black text-foreground border-2 border-border px-6 py-3 min-h-[44px] rounded-lg hover:bg-sage hover:text-black transition-colors duration-200 font-bold"
        >
          {{ t('sa.agent.skip_download') }}
        </button>
      </div>

      <div v-if="trace.length" class="space-y-2 mt-4">
        <div
          v-for="(step, i) in trace"
          :key="i"
          class="bg-black bg-opacity-50 border-2 border-border rounded-lg p-3 text-sm font-mono"
        >
          <template v-if="step.type === 'tool_call'">
            <div class="text-foreground">→ {{ step.result.message || JSON.stringify(step.result) }}</div>
            <div v-if="step.result.assets && step.result.assets.length" class="flex flex-wrap gap-3 mt-3">
              <figure v-for="asset in step.result.assets" :key="asset.id" class="m-0 w-36">
                <img
                  v-if="asset.imageUrl"
                  :src="thumbnail(asset.imageUrl)"
                  :alt="asset.name"
                  width="144"
                  height="144"
                  loading="lazy"
                  class="block w-36 h-36 object-cover rounded border-2 border-border"
                />
                
              </figure>
            </div>
          </template>
          <template v-else-if="step.type === 'ask'">
            <div class="text-muted-foreground">💬 You ask the Agent:</div>
            <div class="text-foreground mt-1 font-sans">“{{ step.text }}”</div>
          </template>
          <template v-else-if="step.type === 'mode'">
            <div class="text-muted-foreground">🔌 {{ step.text }}</div>
          </template>
          <template v-else-if="step.type === 'guardrail'">
            <div class="text-destructive">🛑 {{ step.text }}</div>
          </template>
          <template v-else-if="step.type === 'final'">
            <div class="text-primary font-bold">✅ {{ step.text }}</div>
          </template>
          <template v-else-if="step.type === 'result'">
            <div :class="step.passed ? 'text-sage font-bold' : 'text-destructive font-bold'">
              {{ step.passed ? '🎉 Verified.' : '❌ Not verified.' }} {{ step.text }}
            </div>
          </template>
          <template v-else-if="step.type === 'error'">
            <div class="text-destructive">⚠️ {{ step.text }}</div>
          </template>
        </div>

        <div v-if="status === 'running'" class="text-muted-foreground text-sm">Checking...</div>
      </div>
    </template>
  </div>
</template>

<script>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { runSecretAgentLoop, runScriptedAgent } from '../utils/localAgentLoop.js';
import { getAgent } from '../utils/agentTools.js';
import { isLabDone } from '../utils/labProgress.js';
import { useSa } from '../i18n/sa';

const MODEL_ID = 'Qwen2.5-0.5B-Instruct-q4f16_1-MLC';

export default {
  name: 'SecretAgentLocalLab',
  props: {
    // 'S1'..'S5': which lab's Agent this is.
    labKey: { type: String, default: 'S1' }
  },
  setup(props) {
    const { t } = useSa();
    const agent = getAgent(props.labKey);
    const webgpuSupported = ref(true);
    const unlocked = ref(false);
    const status = ref('idle'); // idle | loading | running | done
    const loadProgress = ref('');
    const trace = ref([]);

    const refreshUnlocked = () => {
      unlocked.value = isLabDone(agent.lab);
    };

    onMounted(() => {
      webgpuSupported.value = typeof navigator !== 'undefined' && !!navigator.gpu;
      refreshUnlocked();
      window.addEventListener('labCompleted', refreshUnlocked);
    });
    onBeforeUnmount(() => window.removeEventListener('labCompleted', refreshUnlocked));

    // Each model load gets a number; skipping to offline mode bumps it so a late load is thrown away
    let loadId = 0;

    const start = async () => {
      const myLoad = ++loadId;
      const cancelled = () => myLoad !== loadId;
      status.value = 'loading';
      loadProgress.value = '';
      trace.value = [];

      let webllm;
      let modelLoadFailed = false;
      try {
        webllm = await import('@mlc-ai/web-llm');
        // Fail loudly instead of hanging if WebGPU hands us no usable adapter.
        const adapter = await navigator.gpu.requestAdapter();
        if (!adapter) throw new Error('WebGPU is present but no graphics adapter is available.');

        let lastProgressAt = Date.now();
        const stalled = setInterval(() => {
          if (Date.now() - lastProgressAt > 60000) loadProgress.value = '(no progress for a minute, check your connection or the browser console)';
        }, 5000);

        let engine;
        try {
          engine = await webllm.CreateMLCEngine(MODEL_ID, {
            initProgressCallback: (progress) => {
              lastProgressAt = Date.now();
              const pct = typeof progress.progress === 'number' ? ` (${Math.round(progress.progress * 100)}%)` : '';
              loadProgress.value = `${progress.text || ''}${pct}`;
            }
          });
        } catch (loadErr) {
          modelLoadFailed = !cancelled();
          throw loadErr;
        } finally {
          clearInterval(stalled);
        }

        // The player skipped to offline mode while the model was still loading: free it and stop here
        if (cancelled()) {
          try { await engine.unload?.(); } catch (unloadErr) { console.warn('Could not unload the model:', unloadErr); }
          return;
        }

        status.value = 'running';

        await runSecretAgentLoop(engine, (step) => trace.value.push(step), props.labKey);
      } catch (err) {
        if (cancelled()) return; // the player already moved on to offline mode
        console.error('Secret Agent could not start:', err);
        trace.value.push({
          type: 'error',
          text: `The Agent could not start: ${err?.message || err}. You can also run offline mode.`
        });
        // Only a failed model download can leave a corrupt cache; never wipe a good one for other errors.
        try {
          if (modelLoadFailed) await webllm?.deleteModelAllInfoInCache?.(MODEL_ID);
        } catch (cacheErr) {
          console.warn('Could not clear the model cache:', cacheErr);
        }
      }

      status.value = 'done';
    };

    const startOffline = async () => {
      trace.value = [];
      status.value = 'running';
      try {
        await runScriptedAgent((step) => trace.value.push(step), props.labKey);
      } catch (err) {
        trace.value.push({ type: 'error', text: `The offline check failed: ${err.message}` });
      }
      status.value = 'done';
    };

    // From the loading screen: stop waiting for the model and run the offline check instead
    const skipToOffline = () => {
      loadId++;
      return startOffline();
    };

    const formatArgs = (args) => (args && Object.keys(args).length ? JSON.stringify(args) : '');

    // Square thumbnail via Cloudinary delivery; leaves non-Cloudinary URLs alone.
    const thumbnail = (url) =>
      url.replace('/image/upload/', '/image/upload/c_fill,w_288,h_288,f_auto,q_auto/');

    return {
      t,
      labKey: props.labKey,
      buttonText: agent.buttonText,
      webgpuSupported,
      unlocked,
      status,
      loadProgress,
      trace,
      start,
      startOffline,
      skipToOffline,
      formatArgs,
      thumbnail
    };
  }
};
</script>
