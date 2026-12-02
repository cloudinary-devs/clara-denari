<template>
  <section aria-labelledby="vault-pane-title" class="bg-black bg-opacity-50 border-2 border-border rounded-lg p-4">
    <h3 id="vault-pane-title" class="text-primary font-bold text-lg mb-1" style="text-shadow: 0 2px 4px rgba(0, 0, 0, 0.8);">
      {{ t('sa.vault.title') }}
      <span class="text-muted-foreground font-normal text-sm">{{ t('sa.vault.filed', { n: entries.length }) }}</span>
    </h3>
    <p class="text-muted-foreground text-xs mb-3">{{ t('sa.vault.verified') }}</p>

    <p v-if="!entries.length" class="text-foreground text-sm">{{ t('sa.vault.empty') }}</p>

    <ul v-else class="grid grid-cols-1 sm:grid-cols-2 gap-2 list-none p-0 m-0">
      <li
        v-for="entry in entries"
        :key="entry.id"
        class="flex items-center gap-3 p-2 rounded border border-border bg-black bg-opacity-30"
        :class="{ 'opacity-60': entry.status === 'deprecated' }"
      >
        <img
          v-if="!isVideo(entry)"
          :src="thumbnail(entry.imageUrl)"
          :alt="entry.name"
          width="56"
          height="56"
          loading="lazy"
          class="w-14 h-14 object-cover rounded flex-shrink-0"
        />
        <div v-else class="w-14 h-14 flex items-center justify-center rounded bg-black text-2xl flex-shrink-0" aria-hidden="true">🎬</div>
        <div class="min-w-0">
          <p class="text-foreground text-xs leading-tight m-0" :class="{ 'line-through': entry.status === 'deprecated' }">{{ entry.name }}</p>
          <p class="text-xs m-0 mt-1" :class="entry.status === 'deprecated' ? 'text-destructive' : 'text-sage'">
            {{ entry.status }}<span v-if="entry.note" class="text-muted-foreground"> · {{ entry.note }}</span>
          </p>
        </div>
      </li>
    </ul>
  </section>
</template>

<script>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { getVault } from '../utils/labProgress.js';
import { useSa } from '../i18n/sa';

export default {
  name: 'VaultPane',
  setup() {
    const { t } = useSa();
    const entries = ref([]);
    const refresh = () => {
      entries.value = getVault();
    };

    onMounted(() => {
      refresh();
      window.addEventListener('vault_updated', refresh);
    });
    onBeforeUnmount(() => window.removeEventListener('vault_updated', refresh));

    const isVideo = (entry) => /\/video\/upload\//.test(entry.imageUrl || '');
    const thumbnail = (url) => url.replace('/image/upload/', '/image/upload/c_fill,w_112,h_112,f_auto,q_auto/');

    return { entries, isVideo, thumbnail, t };
  }
};
</script>
