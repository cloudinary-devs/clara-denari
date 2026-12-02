<template>
  <div class="markdown-body">
    <div class="flex justify-between items-center">
      <h2 class="text-responsive-l md:text-responsive-xl font-bold text-primary shadow-lg">
        {{ t('sa.ledger.title') }}
      </h2>
    </div>

    <div id="evidence-container">
      <div v-if="images.length === 0" class="text-foreground text-start p-3 text-responsive-sm" style="text-shadow: 0 2px 4px rgba(0, 0, 0, 0.8);">
        {{ t('sa.ledger.empty') }}
      </div>
      <div v-else class="flex flex-wrap gap-2 p-1.5">
        <template v-for="img in images" :key="img.url">
          <video
            v-if="img.video"
            :src="img.url"
            :title="img.alt"
            width="224"
            height="224"
            class="object-cover rounded"
            controls
            muted
            loop
            playsinline
            preload="metadata"
          ></video>
          <img
            v-else
            :src="img.url"
            :srcset="img.srcset"
            width="224"
            height="224"
            :alt="img.alt"
            class="object-cover rounded"
          />
        </template>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted, watch } from 'vue';
import { getEvidence } from '../utils/secretAgentHelpers.js';
import vaultAssets from '../data/vaultAssets.json';
import { getLabWork, isLabDone } from '../utils/labProgress.js';
import { useSa, sa } from '../i18n/sa';

// The launch brief is the approved set: show those images instead of a placeholder.
const approvedImages = vaultAssets
  .filter((a) => a.authentic)
  .map((a) => {
    // Request 1x/2x/3x so high-DPI screens get real pixels; q_auto/f_auto keep the files small.
    const at = (px) => a.imageUrl.replace('/image/upload/', `/image/upload/c_fill,g_auto,w_${px},h_${px},q_auto:best,f_auto/`);
    return { url: at(448), srcset: `${at(224)} 1x, ${at(448)} 2x, ${at(672)} 3x`, alt: a.name };
  });

// Once Lab 4 is done, the watermarked watch image Clara built joins the launch brief.
// The square tile is padded, not cropped, so the corner watermark is never cut off.
function watermarkedImage() {
  const url = isLabDone('Lab S3') ? getLabWork('Lab S3')?.url : null;
  if (!url) return null;
  const at = (px) => url.replace(/\/(v\d+\/)/, `/c_pad,b_auto,w_${px},h_${px}/q_auto:best/$1`);
  return { url: at(448), srcset: `${at(224)} 1x, ${at(448)} 2x, ${at(672)} 3x`, alt: sa('sa.ledger.watermarked_alt') };
}

// Once Lab 5 is done, the trimmed launch film is the last item in the brief.
// It is the trimmed URL Clara built (with the so_ start offset in the transformation).
function trimmedFilm() {
  const url = isLabDone('Lab S5') ? getLabWork('Lab S5')?.url : null;
  if (!url) return null;
  return { url, video: true, alt: sa('sa.ledger.film_alt') };
}

export default {
  name: 'EvidenceLedger',
  setup() {
    const { t, lang } = useSa();
    // Only the launch brief (item 1) fills this box, and only with the official images.
    const images = ref([]);

    const loadEvidence = () => {
      if (!getEvidence().map(String).includes('1')) {
        images.value = [];
        return;
      }
      const watermarked = watermarkedImage();
      const film = trimmedFilm();
      images.value = [...approvedImages, ...(watermarked ? [watermarked] : []), ...(film ? [film] : [])];
    };

    const handleEvidenceAdded = () => {
      setTimeout(loadEvidence, 200);
    };

    onMounted(() => {
      loadEvidence();
      window.addEventListener('evidence_added', handleEvidenceAdded);
      window.addEventListener('labCompleted', handleEvidenceAdded);
      window.addEventListener('lab_work_updated', handleEvidenceAdded);
    });

    // The tile captions for the lab results are built when loaded, so rebuild them on a language change.
    watch(lang, loadEvidence);

    return {
      images,
      loadEvidence,
      t
    };
  }
};
</script>
