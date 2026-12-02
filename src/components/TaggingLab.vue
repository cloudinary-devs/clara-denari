<template>
  <div class="tagging-lab">


    <!-- 2. Pick the files to re-file through the preset -->
    <h3 class="text-primary font-bold text-lg mb-2">{{ t('sa.tag.files_title') }}</h3>
    <p class="text-muted-foreground text-sm mb-3">
      {{ t('sa.tag.files_hint') }}
    </p>

    <ul class="grid grid-cols-2 md:grid-cols-4 gap-3 list-none p-0 m-0 mb-6">
      <li v-for="asset in assets" :key="asset.id" class="m-0">
        <button
          type="button"
          :aria-pressed="isQueued(asset.id)"
          class="w-full text-left rounded-lg border-2 p-2 bg-black bg-opacity-50 transition-colors duration-200"
          :class="isQueued(asset.id) ? 'border-sage' : 'border-border hover:border-primary'"
          @click="toggle(asset.id)"
        >
          <img
            :src="thumbnail(asset.imageUrl)"
            :alt="asset.name"
            width="200"
            height="200"
            loading="lazy"
            class="block w-full aspect-square object-cover rounded"
          />
          <span class="block text-foreground text-xs mt-2 leading-tight">{{ asset.name }}</span>
          <span class="block text-xs mt-1 font-bold" :class="tags[asset.id] ? 'text-sage' : isQueued(asset.id) ? 'text-primary' : 'text-muted-foreground'">
            {{ tags[asset.id] ? t('sa.tag.status_official') : isQueued(asset.id) ? t('sa.tag.status_queued') : t('sa.tag.status_none') }}
          </span>
        </button>
      </li>
    </ul>

    <!-- 3. Lab: configure the upload preset -->
    <div class="bg-black bg-opacity-50 border-2 border-border rounded-lg p-4 mb-4">
      <h3 class="text-primary font-bold text-lg mb-2">{{ t('sa.tag.preset_title') }}</h3>
      <p class="text-foreground text-sm mb-3" v-html="t('sa.tag.preset_intro')"></p>

      <div class="grid gap-3 sm:grid-cols-3 mb-4">
        <label class="block text-foreground text-sm">
          {{ t('sa.tag.preset_name') }}
          <input v-model="preset.name" type="text" class="w-full p-2 mt-1 bg-muted border border-border text-foreground rounded font-mono text-sm" />
        </label>
        <label class="block text-foreground text-sm">
          {{ t('sa.tag.signing_mode') }}
          <select v-model="preset.mode" class="w-full p-2 mt-1 bg-muted border border-border text-foreground rounded">
            <option value="unsigned">{{ t('sa.tag.unsigned') }}</option>
            <option value="signed">{{ t('sa.tag.signed') }}</option>
          </select>
        </label>
        <label class="block text-foreground text-sm">
          {{ t('sa.tag.tags') }}
          <input v-model="preset.tags" type="text" :placeholder="t('sa.tag.tags_placeholder')" class="w-full p-2 mt-1 bg-muted border border-border text-foreground rounded font-mono text-sm" />
        </label>
      </div>

      
      <div class="flex flex-wrap items-center gap-3">
        <button
          type="button"
          class="bg-black text-primary border-2 border-sage px-6 py-3 rounded-lg hover:bg-sage hover:text-black transition-colors duration-200 font-bold"
          @click="upload"
        >
          {{ t('sa.tag.upload_button') }}
        </button>
        <span class="text-muted-foreground text-sm">{{ t('sa.tag.queued_count', { n: queuedCount }) }}</span>
      </div>
      <p v-if="uploadMessage" role="status" class="mt-3 text-sm font-bold" :class="uploadOk ? 'text-sage' : 'text-destructive'">{{ uploadMessage }}</p>
    </div>

    <!-- 4. Assessment: is anything tagged official? -->
    <div class="flex flex-wrap items-center gap-3">
      <button
        type="button"
        class="bg-black text-primary border-2 border-sage px-6 py-3 rounded-lg hover:bg-sage hover:text-black transition-colors duration-200 font-bold"
        @click="checkCount"
      >
        {{ t('sa.tag.check_button') }}
      </button>
    </div>
    <p v-if="message" role="status" class="mt-3 text-sm font-bold" :class="countOk ? 'text-sage' : 'text-destructive'">{{ message }}</p>
  </div>
</template>

<script>
import { ref, reactive, computed, onMounted, watch } from 'vue';
import vaultAssets from '../data/vaultAssets.json';
import { getLabWork, setLabWork, recordLabResult, setVerified, clearVaultForLab, isLabDone } from '../utils/labProgress.js';
import { useSa } from '../i18n/sa';

export default {
  name: 'TaggingLab',
  setup() {
    const { t } = useSa();
    const queue = ref({});
    const tags = ref({});
    const preset = reactive({ name: 'vesper_official', mode: 'unsigned', tags: '' });
    // Messages are kept as { key, vars } so they re-translate if the language changes.
    const uploadMsg = ref(null);
    const msg = ref(null);
    const uploadMessage = computed(() => (uploadMsg.value ? t(uploadMsg.value.key, uploadMsg.value.vars) : ''));
    const message = computed(() => (msg.value ? t(msg.value.key, msg.value.vars) : ''));
    const uploadOk = ref(false);
    const countOk = ref(false);

    onMounted(() => {
      // Saved progress can hold ids from an older vault; keep only assets that still exist.
      const known = new Set(vaultAssets.map((a) => a.id));
      const prune = (saved) => Object.fromEntries(Object.entries(saved).filter(([id, on]) => on && known.has(id)));
      queue.value = prune(getLabWork('queue', {}));
      tags.value = prune(getLabWork('tags', {}));
      setLabWork('queue', queue.value);
      setLabWork('tags', tags.value);
      Object.assign(preset, getLabWork('preset', {}));
      if (isLabDone('Lab S1')) {
        countOk.value = true;
        msg.value = { key: 'sa.tag.msg_count_many', vars: { n: taggedCount.value } };
      }
    });

    const countCurrent = (saved) => vaultAssets.filter((a) => saved[a.id]).length;
    const queuedCount = computed(() => countCurrent(queue.value));
    const taggedCount = computed(() => countCurrent(tags.value));
    const isQueued = (id) => !!queue.value[id];

    // What a real preset would look like, built from the form.
    const snippet = computed(() => {
      const tagList = preset.tags.split(',').map((t) => t.trim()).filter(Boolean);
      return `cloudinary.v2.api.create_upload_preset({
  name: "${preset.name}",
  unsigned: ${preset.mode === 'unsigned'},
  tags: "${tagList.join(',')}",
});

// then, for each queued file:
cloudinary.v2.uploader.upload(file, { upload_preset: "${preset.name}" });`;
    });

    const toggle = (id) => {
      const next = { ...queue.value, [id]: !queue.value[id] };
      if (!next[id]) delete next[id];
      queue.value = next;
      setLabWork('queue', next);
      uploadMsg.value = null;
    };

    // Simulated: only a signed preset that tags "official" produces trustworthy official tags.
    const upload = () => {
      setLabWork('preset', { name: preset.name, mode: preset.mode, tags: preset.tags });
      // Any earlier result is stale once the files are uploaded again.
      setVerified('S1', false);
      clearVaultForLab('S1');
      msg.value = null;

      if (!queuedCount.value) {
        uploadOk.value = false;
        uploadMsg.value = { key: 'sa.tag.msg_empty_queue' };
        return;
      }

      const tagList = preset.tags.split(',').map((t) => t.trim().toLowerCase()).filter(Boolean);
      const hasOfficial = tagList.includes('official');

      if (preset.mode === 'unsigned') {
        // The files go through, but nothing is trustworthy about a tag anyone could have asked for.
        tags.value = {};
        setLabWork('tags', {});
        uploadOk.value = false;
        uploadMsg.value = { key: 'sa.tag.msg_refused' };
        return;
      }
      if (!hasOfficial) {
        tags.value = {};
        setLabWork('tags', {});
        uploadOk.value = false;
        uploadMsg.value = { key: 'sa.tag.msg_uploaded_untagged', vars: { n: queuedCount.value, tags: tagList.join(', ') || t('sa.tag.msg_nothing') } };
        return;
      }

      tags.value = { ...queue.value };
      setLabWork('tags', tags.value);
      uploadOk.value = true;
      uploadMsg.value = { key: 'sa.tag.msg_uploaded_ok', vars: { n: queuedCount.value, name: preset.name } };
    };

    // The lab only checks that something is tagged. Finding it in the account is the Agent's job.
    const checkCount = () => {
      const count = taggedCount.value;
      if (count > 0) {
        countOk.value = true;
        msg.value = count === 1 ? { key: 'sa.tag.msg_count_one' } : { key: 'sa.tag.msg_count_many', vars: { n: count } };
        recordLabResult('Lab S1', `${count} assets tagged official`);
      } else {
        countOk.value = false;
        msg.value = { key: 'sa.tag.msg_none_tagged' };
      }
    };

    const thumbnail = (url) => url.replace('/image/upload/', '/image/upload/c_fill,w_400,h_400/');

    return { assets: vaultAssets, queue, tags, preset, snippet, queuedCount, taggedCount, isQueued, toggle, upload, t, uploadMessage, uploadOk, checkCount, message, countOk, thumbnail };
  }
};
</script>
