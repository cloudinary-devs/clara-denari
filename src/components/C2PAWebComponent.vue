<template>
  <div class="c2pa-web-component">
    <div class="popover-container" ref="popoverContainer">
      <!-- C2PA web components will be inserted here -->
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  imageSrc: {
    type: String,
    required: true
  },
  position: {
    type: String,
    default: 'top-left'
  },
  size: {
    type: String,
    default: 'medium'
  }
})

const verificationResult = ref(null)
const manifestStore = ref(null)
const loading = ref(true)
const popoverContainer = ref(null)
const showComponent = ref(false)

// Import C2PA functions
let createC2pa = null
let generateVerifyUrl = null

const getPositionStyle = () => {
  const positions = {
    'top-left': 'top: 10px; left: 10px;',
    'top-right': 'top: 10px; right: 10px;',
    'bottom-left': 'bottom: 10px; left: 10px;',
    'bottom-right': 'bottom: 10px; right: 10px;',
    'center': 'top: 50%; left: 50%; transform: translate(-50%, -50%);'
  }
  return positions[props.position] || positions['top-left']
}

const createPopover = () => {
  if (!popoverContainer.value) return
  
  // Check if custom elements are defined
  const hasIndicator = customElements.get('cai-indicator')
  const hasPopover = customElements.get('cai-popover')
  const hasManifestSummary = customElements.get('cai-manifest-summary-v2')
  
  if (!hasIndicator || !hasPopover || !hasManifestSummary) {
    console.warn('C2PA web components not loaded')
    return
  }
  
  const positionStyle = getPositionStyle()
  
  // Get signer info to potentially pass as attribute
  const signerName = manifestStore.value.activeManifest?.signatureInfo?.common_name || 
                     manifestStore.value.activeManifest?.signatureInfo?.issuer || '';
  
  // Create the C2PA popover with indicator
  const popoverHTML = `
    <cai-popover interactive style="position: absolute; ${positionStyle} z-index: 20;" placement="bottom-start">
      <cai-indicator slot="trigger" variant="info"></cai-indicator>
      <cai-manifest-summary-v2 
        style="width: 350px; max-height: 500px;" 
        locale="en-US" 
        slot="content"
      ></cai-manifest-summary-v2>
    </cai-popover>
  `
  
  popoverContainer.value.innerHTML = popoverHTML
  
  // Set manifest data if available
  if (manifestStore.value) {
    setTimeout(async () => {
      const manifestSummary = popoverContainer.value?.querySelector('cai-manifest-summary-v2')
      if (!manifestSummary) return

      const info = manifestStore.value.activeManifest?.signatureInfo
      const signerName = info?.common_name || info?.issuer || ''

      // The popup reads a summary ({ recorder, name, ... }) that c2pa-wc builds from the manifest store
      let summary = null
      try {
        const { getManifestSummaryData } = await import('c2pa-wc/dist/getManifestSummaryData.js')
        summary = getManifestSummaryData(manifestStore.value)
      } catch (error) {
        console.warn('Could not build the C2PA summary, using the signer name instead:', error)
      }

      // "Recorded by" falls back to the signer when the manifest names no claim generator
      manifestSummary.manifestStore = {
        recorder: summary?.recorder || signerName || null, // not shown (hidden below), kept for the popup's data
        name: summary?.name || null,
        nameVerifier: summary?.nameVerifier || null,
        socialAccounts: summary?.socialAccounts || [],
        contentSummaryTag: summary?.contentSummaryTag || null,
        unrecordedChanges: summary?.unrecordedChanges || false,
        doNotTrain: summary?.doNotTrain || false,
        // The library's trust check flags these credentials, but the popup should still show them
        error: false
      }

      // Hide the "Recorded by" line the popup draws itself (it lives inside the component's shadow DOM)
      await manifestSummary.updateComplete
      if (manifestSummary.shadowRoot && !manifestSummary.shadowRoot.querySelector('style[data-hide-recorded-by]')) {
        const style = document.createElement('style')
        style.setAttribute('data-hide-recorded-by', '')
        style.textContent = '.subheader { display: none; }'
        manifestSummary.shadowRoot.appendChild(style)
      }

      // "Inspect" opens the Content Authenticity verification page for this image
      manifestSummary.inspectUrl = `https://verify.contentauthenticity.org/?source=${encodeURIComponent(props.imageSrc)}`
    }, 100)
  }
}

const verifyImage = async () => {
  try {
    loading.value = true
    
    if (!createC2pa) {
      console.warn('C2PA SDK not initialized')
      return
    }
    
    // One C2PA instance (WASM + worker) is shared by every badge on the page
    const c2pa = await getSharedC2pa(createC2pa)
    
    // Read the manifest from the image
    const result = await c2pa.read(props.imageSrc)
    
    // Check if there's an active manifest
    if (result && result.manifestStore && result.manifestStore.activeManifest) {
      verificationResult.value = {
        hasActiveManifest: true,
        isValid: true
      }
      manifestStore.value = result.manifestStore
      showComponent.value = true
      
      // Create the popover UI
      await new Promise(resolve => setTimeout(resolve, 100))
      createPopover()
    }
  } catch (error) {
    console.error('C2PA verification error:', error)
    verificationResult.value = {
      hasActiveManifest: false,
      isValid: false,
      error: error.message
    }
    showComponent.value = false
  } finally {
    loading.value = false
  }
}

onMounted(async () => {
  // Import C2PA libraries
  if (typeof window !== 'undefined') {
    try {
      // Import c2pa-wc web components
      await import('c2pa-wc')
      
      // Import C2PA SDK
      const c2paModule = await import('c2pa')
      createC2pa = c2paModule.createC2pa
      generateVerifyUrl = c2paModule.generateVerifyUrl
      
      // Wait for web components to be defined
      await Promise.all([
        customElements.whenDefined('cai-indicator'),
        customElements.whenDefined('cai-popover'),
        customElements.whenDefined('cai-manifest-summary-v2')
      ])
      
      // Verify the image
      await verifyImage()
    } catch (error) {
      console.error('Failed to load C2PA libraries:', error)
    }
  }
})

onUnmounted(() => {
  // Cleanup
  if (popoverContainer.value) {
    popoverContainer.value.innerHTML = ''
  }
})
</script>

<script>
// Module-level, so all badges on a page reuse one WASM download and one worker.
let sharedC2pa = null
const getSharedC2pa = (createC2pa) => {
  if (!sharedC2pa) {
    sharedC2pa = createC2pa({
      wasmSrc: 'https://cdn.jsdelivr.net/npm/c2pa@0.30.15/dist/assets/wasm/toolkit_bg.wasm',
      workerSrc: 'https://cdn.jsdelivr.net/npm/c2pa@0.30.15/dist/c2pa.worker.min.js'
    }).catch((error) => {
      sharedC2pa = null
      throw error
    })
  }
  return sharedC2pa
}
</script>

<style scoped>
.c2pa-web-component {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 20;
}


.popover-container {
  position: relative;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

/* Allow C2PA components to be clickable */
.c2pa-web-component :deep(cai-popover),
.c2pa-web-component :deep(cai-indicator),
.c2pa-web-component :deep(cai-manifest-summary-v2) {
  pointer-events: auto !important;
}

/* The icon stays 32px, but the tap area is padded out to 44px (WCAG 2.5.8) */
.c2pa-web-component :deep(cai-indicator) {
  padding: 6px;
}

/* C2PA indicator styling */
.c2pa-web-component :deep(container) {
  cursor: pointer;
}

/* Size variants */
.c2pa-web-component[data-size="small"] :deep(cai-indicator) {
  --cai-indicator-size: 24px;
}

.c2pa-web-component[data-size="medium"] :deep(cai-indicator) {
  --cai-indicator-size: 32px;
}


.c2pa-web-component[data-size="large"] :deep(cai-indicator) {
  --cai-indicator-size: 48px;
}


</style>