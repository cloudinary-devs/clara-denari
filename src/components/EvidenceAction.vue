<template>
  <div class="game-action-container">
    <button
      v-if="unlocked && !collected"
      class="bg-black text-primary border-2 border-sage px-6 py-3 rounded-lg hover:bg-sage hover:text-black transition-colors duration-200 font-bold text-lg"
      style="text-shadow: 0 0 5px rgba(0, 255, 0, 0.5);"
      @click="performAction"
    >
      {{ buttonText }}
    </button>
  </div>
</template>

<script>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue';
import { addEvidence, getEvidence } from '../utils/secretAgentHelpers.js';
import evidenceData from '../data/secret_agent_items.json';
import { useSa } from '../i18n/sa';

export default {
  name: 'EvidenceAction',
  props: {
    id: {
      type: String,
      default: ''
    },
    actionType: {
      type: String,
      default: 'item', // 'item' logs a piece of evidence, 'text' is a text-only action (e.g. rejecting a counterfeit)
      validator: (value) => ['item', 'text'].includes(value)
    },
    label: {
      type: String,
      default: ''
    },
    resultText: {
      type: String,
      default: ''
    },
    // A lab key ('S1'..): hide the button until the Secret Agent has signed off that lab.
    requires: {
      type: String,
      default: ''
    }
  },
  setup(props) {
    const { t } = useSa();
    const collected = ref(false);
    const unlocked = ref(!props.requires);

    const refresh = () => {
      if (props.requires) {
        try {
          unlocked.value = JSON.parse(localStorage.getItem('secret_agent_verified') || '{}')[props.requires] === true;
        } catch {
          unlocked.value = false;
        }
      }
      if (props.actionType === 'item') collected.value = getEvidence().includes(String(props.id));
    };

    onMounted(() => {
      refresh();
      window.addEventListener('agent_verified', refresh);
    });
    onBeforeUnmount(() => window.removeEventListener('agent_verified', refresh));

    const item = computed(() => {
      if (props.actionType === 'item') {
        return evidenceData.find(item => item.id == parseInt(props.id));
      }
      return null;
    });

    const buttonText = computed(() => {
      if (props.actionType === 'item' && item.value) {
        return props.label || t(`sa.evidence.${item.value.id}.button`, {}, `${item.value.instructions} ${item.value.name}`);
      }
      return props.label || 'Investigate';
    });

    const performAction = () => {
      if (props.actionType === 'item' && item.value) {
        addEvidence(props.id);

        const result = props.resultText || t(`sa.evidence.${item.value.id}.result`, {}, item.value.result);
        if (typeof window !== 'undefined' && window.showNotificationPanel) {
          window.showNotificationPanel(result, 4000);
        }
      } else if (props.actionType === 'text') {
        if (typeof window !== 'undefined' && window.showNotificationPanel) {
          window.showNotificationPanel(props.resultText || 'Noted.', 4000);
        }
      }

      collected.value = true;
    };

    return {
      collected,
      unlocked,
      buttonText,
      performAction
    };
  }
};
</script>
