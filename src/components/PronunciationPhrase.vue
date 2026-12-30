<script setup lang="ts">
import { computed } from 'vue'
import { Volume2 } from '@lucide/vue'
import { useSpeechSynthesis } from '../composables/useSpeechSynthesis'

const props = defineProps<{ text: string; variant?: 'default' | 'dialogue' }>()
const { activePhrase, unsupported, supported, speak } = useSpeechSynthesis()
const active = computed(() => activePhrase.value === props.text)
const unavailable = computed(() => unsupported.value || (supported() && false))

function pronounce() {
  if (supported()) speak(props.text)
}
</script>

<template>
  <button
    class="pronunciation-phrase"
    :class="{ active, 'dialogue-pronunciation': variant === 'dialogue' }"
    type="button"
    :disabled="unavailable"
    :title="unavailable ? 'Speech synthesis is unavailable in this browser' : `Play pronunciation: ${text}`"
    :aria-label="`Play English pronunciation: ${text}`"
    :aria-pressed="active"
    @click="pronounce"
  >
    <span>{{ text }}</span>
    <Volume2 :size="15" :stroke-width="2" />
  </button>
  <span v-if="unavailable" class="speech-unavailable" role="status">Speech unavailable</span>
</template>
