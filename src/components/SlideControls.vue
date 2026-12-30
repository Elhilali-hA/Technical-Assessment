<script setup lang="ts">
import { ArrowLeft, ArrowRight, Check } from '@lucide/vue'

defineProps<{ current: number; total: number; isCompleted: boolean }>()
const emit = defineEmits<{ previous: []; next: []; complete: [] }>()
</script>

<template>
  <div class="slide-controls">
    <button class="previous-button" :disabled="current === 1" @click="emit('previous')">
      <ArrowLeft :size="16" /><span>Previous</span>
    </button>
    <div class="control-position"><span>{{ String(current).padStart(2, '0') }}</span><i></i>{{ String(total).padStart(2, '0') }}</div>
    <button v-if="current < total" class="next-button" @click="emit('next')">
      <span>Next slide</span><ArrowRight :size="16" />
    </button>
    <button v-else class="next-button finish-button" :class="{ 'is-done': isCompleted }" @click="emit('complete')">
      <span>{{ isCompleted ? 'Completed' : 'Finish lesson' }}</span><Check :size="16" />
    </button>
  </div>
</template>
