<template>
  <div class="fetch-domains-lab space-y-4">
    <!-- 1. The fakes still in the account -->
    <div class="bg-black bg-opacity-50 border-2 border-border rounded-lg p-4">
      <h3 class="text-primary font-bold text-lg mb-3">{{ t('sa.fetch.fakes_title') }}</h3>
      <div class="flex flex-wrap items-center gap-4">
        <transition-group name="vanish" tag="ul" class="list-none p-0 m-0 flex flex-wrap gap-4">
          <li v-for="f in remainingFakes" :key="f.id" class="m-0">
            <img :src="thumb(f.imageUrl)" :alt="f.name" width="144" height="144" class="block w-36 h-36 object-cover rounded border-2 border-destructive" />
          </li>
        </transition-group>
        <p v-if="purged" class="text-sage font-bold m-0">{{ t('sa.fetch.cleared') }}</p>
        <button
          v-else
          type="button"
          :disabled="!locked"
          class="bg-black text-primary border-2 border-sage px-5 py-3 rounded-lg font-bold transition-colors duration-200 hover:bg-sage hover:text-black disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-black disabled:hover:text-primary"
          @click="purge"
        >
          {{ t('sa.fetch.delete') }}
        </button>
      </div>
      <p v-if="!purged && !locked" class="text-muted-foreground text-xs mt-2 mb-0">{{ t('sa.fetch.lock_first') }}</p>
    </div>

    <!-- 2. The mock Console: Settings > Security -->
    <div class="bg-black bg-opacity-50 border-2 border-border rounded-lg p-4">
      <h3 class="text-primary font-bold text-lg mb-1">{{ t('sa.fetch.domains_title') }}</h3>

      <p class="text-muted-foreground text-xs mb-1">{{ t('sa.fetch.domains_hint') }}</p>
      <textarea
        id="fetch-domains"
        v-model="text"
        rows="3"
        class="w-full p-2 bg-muted border border-border text-foreground rounded font-mono text-sm mb-3"
        placeholder="maisonvesper.com"
      ></textarea>

      <label class="flex items-start gap-2 text-foreground text-sm mb-3 cursor-pointer">
        <input v-model="disabled" type="checkbox" class="mt-1" />
        <span>
          {{ t('sa.fetch.restricted') }} <strong>{{ t('sa.fetch.fetched_url') }}</strong>
          <span class="block text-muted-foreground text-xs">{{ t('sa.fetch.fetch_off') }}</span>
        </span>
      </label>

      <button
        type="button"
        class="bg-black text-primary border-2 border-sage px-6 py-3 rounded-lg hover:bg-sage hover:text-black transition-colors duration-200 font-bold"
        @click="save"
      >
        {{ t('sa.fetch.save') }}
      </button>
      <p v-if="feedback" role="status" class="mt-3 text-sm font-bold" :class="ok ? 'text-sage' : 'text-destructive'">{{ feedback }}</p>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue';
import { FAKES_IN_ACCOUNT, normalizeDomains, checkFetchDomains } from '../utils/agentTools.js';
import { getLabWork, setLabWork, setVerified, clearVaultForLab, recordLabResult } from '../utils/labProgress.js';
import { useSa } from '../i18n/sa';

export default {
  name: 'FetchDomainsLab',
  setup() {
    const { t } = useSa();
    const text = ref('');
    const disabled = ref(false);
    const saved = ref(null); // { domains, disabled, purged } once the learner has saved
    // Either the helper's own problem text, or a key that re-translates when the language changes.
    const feedbackText = ref('');
    const feedbackKey = ref('');
    const feedback = computed(() => (feedbackKey.value ? t(feedbackKey.value) : feedbackText.value));
    const ok = ref(false);

    const purged = computed(() => !!saved.value?.purged);
    const remainingFakes = computed(() => (purged.value ? [] : FAKES_IN_ACCOUNT));
    // The fakes only stay gone once fetch is locked down, so deleting is only offered then.
    const locked = computed(() => !!saved.value && checkFetchDomains(saved.value.domains, { disabled: saved.value.disabled }).ok);
    const thumb = (url) => url.replace('/image/upload/', '/image/upload/c_fill,w_288,h_288/');

    const evaluate = (config) => {
      const check = checkFetchDomains(config.domains, { disabled: config.disabled });
      ok.value = check.ok && config.purged;
      // Finishing the lab opens the way to the next page.
      if (ok.value) recordLabResult('Lab S2', `fetch locked to the Maison's domain, fakes deleted`);
      feedbackKey.value = '';
      if (!check.ok) feedbackText.value = check.problems.join(' ');
      else feedbackKey.value = config.purged ? 'sa.fetch.msg_done' : 'sa.fetch.msg_locked';
    };

    onMounted(() => {
      const work = getLabWork('fetchDomains');
      if (work) {
        saved.value = { domains: work.domains || [], disabled: !!work.disabled, purged: !!work.purged };
        text.value = saved.value.domains.join('\n');
        disabled.value = saved.value.disabled;
        evaluate(saved.value);
      }
    });

    const persist = (config) => {
      saved.value = config;
      setLabWork('fetchDomains', config);
      // A new configuration has to be checked again.
      setVerified('S2', false);
      clearVaultForLab('S2');
      evaluate(config);
    };

    const save = () => persist({ domains: normalizeDomains(text.value), disabled: disabled.value, purged: false });
    const purge = () => persist({ ...saved.value, purged: true });

    return { t, text, disabled, feedback, ok, purged, locked, remainingFakes, thumb, save, purge };
  }
};
</script>

<style scoped>
.vanish-leave-active {
  transition: opacity 0.6s ease, transform 0.6s ease;
}
.vanish-leave-to {
  opacity: 0;
  transform: scale(0.8) rotate(-4deg);
}
@media (prefers-reduced-motion: reduce) {
  .vanish-leave-active {
    transition: opacity 0.2s ease;
  }
  .vanish-leave-to {
    transform: none;
  }
}
</style>
