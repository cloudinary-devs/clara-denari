<template>
  <div class="secure-urls-lab space-y-4">
    <!-- 1. The mock Console -->
    <div class="bg-black bg-opacity-50 border-2 border-border rounded-lg p-4">
      <h3 class="text-primary font-bold text-lg mb-3">{{ t('sa.sign.console_title') }}</h3>
      <label class="flex items-start gap-2 text-foreground text-sm mb-3 cursor-pointer">
        <input v-model="strict" type="checkbox" class="mt-1" @change="saveStrict" />
        <span>{{ t('sa.sign.strict') }} <span class="text-muted-foreground">{{ t('sa.sign.strict_hint') }}</span></span>
      </label>
    </div>

    <!-- 2. Secure a URL -->
    <div v-if="cleared" class="bg-black bg-opacity-50 border-2 border-border rounded-lg p-4">
      <h3 class="text-primary font-bold text-lg mb-1">{{ t('sa.sign.sign_title') }}</h3>
     

      <p class="font-mono text-xs text-sage break-all mb-3">{{ toSign }}<span class="text-muted-foreground">{{ t('sa.sign.secret') }}</span></p>

      <button
        type="button"
        class="bg-black text-primary border-2 border-sage px-6 py-3 rounded-lg hover:bg-sage hover:text-black transition-colors duration-200 font-bold"
        @click="sign"
      >
        {{ t('sa.sign.sign_button') }}
      </button>

      <div v-if="signedUrl" class="mt-4">
        <p class="font-mono text-xs text-foreground break-all mb-3" data-testid="signed-url">{{ signedUrl }}</p>
        <img :src="previewUrl" :alt="t('sa.sign.preview_alt')" class="max-w-full border border-border rounded mb-4" width="360" />

        <p v-if="feedback" role="status" class="mt-3 text-sm font-bold text-sage">{{ feedback }}</p>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue';
import { signUrl, parseSignedUrl, CLOUD_NAME } from '../utils/urlSignature.js';
import { getLabWork, setLabWork, recordLabResult, isLabDone, setVerified, clearVaultForLab } from '../utils/labProgress.js';
import { useSa } from '../i18n/sa';

const LAB = 'Lab S4';
export default {
  name: 'SignatureLab',
  setup() {
    const { t } = useSa();
    const strict = ref(false);
    const cleared = ref(false);
    const transformation = ref('w_1200,h_630,c_fill,f_auto,q_auto');
    const publicId = ref('crepusculaire-2000');
    const signedUrl = ref('');
    const done = ref(false);
    // The message depends on `done`, so it re-translates with the language.
    const feedback = computed(() => (done.value ? t('sa.sign.msg_signed') : ''));

    const toSign = computed(() => [transformation.value, publicId.value].filter(Boolean).join('/'));
    const previewUrl = computed(() => `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/${toSign.value}`);

    const work = () => getLabWork(LAB, {}) || {};
    const saveWork = (patch) => setLabWork(LAB, { ...work(), ...patch });

    onMounted(() => {
      const saved = work();
      strict.value = !!saved.strict;
      // Monsieur Lenoir clears the cache in the background once strict transformations are on.
      cleared.value = !!saved.strict;
      if (saved.signedUrl) {
        signedUrl.value = saved.signedUrl;
        const parsed = parseSignedUrl(saved.signedUrl);
        if (parsed) {
          transformation.value = parsed.transformation;
          publicId.value = parsed.publicId;
        }
      }
      if (isLabDone(LAB)) {
        done.value = true;
      }
    });

    const reset = () => {
      // A changed setup has to be checked again.
      setVerified('S4', false);
      clearVaultForLab('S4');
    };

    const saveStrict = () => {
      cleared.value = strict.value;
      saveWork({ strict: strict.value, cleared: strict.value });
      reset();
    };

    const sign = async () => {
      signedUrl.value = await signUrl({ transformation: transformation.value, publicId: publicId.value });
      saveWork({ signedUrl: signedUrl.value, previewUrl: previewUrl.value, transformation: transformation.value });
      reset();
      done.value = true;
      recordLabResult(LAB, 'strict transformations + signed URL');
    };

    return { t, strict, cleared, transformation, publicId, toSign, previewUrl, signedUrl, feedback, done, saveStrict, sign };
  }
};
</script>

