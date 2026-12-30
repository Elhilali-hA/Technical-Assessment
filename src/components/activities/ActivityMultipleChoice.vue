<script setup lang="ts">
import { computed, ref } from 'vue'
import { Check, Circle } from '@lucide/vue'
import type { ActivityConfig } from '../../types/lesson'

const props = defineProps<{ activity: ActivityConfig }>()
const selected = ref<string | null>(null)
const checked = ref(false)
const correct = computed(() => checked.value && selected.value === props.activity.correctAnswer)
function check() {
  checked.value = true
}
</script>

<template>
  <section class="activity-card">
    <div class="activity-label">ACTIVITY <span>·</span> MULTIPLE CHOICE</div>
    <h2>{{ activity.prompt || 'Activity instructions' }}</h2>
    <div class="activity-options">
      <button v-for="option in activity.options || []" :key="option.id" class="activity-option" :class="{ selected: selected === option.id }" @click="selected = option.id; checked = false">
        <span class="option-radio"><Check v-if="selected === option.id" :size="12" /><Circle v-else :size="14" /></span>{{ option.label }}
      </button>
    </div>
    <button v-if="activity.correctAnswer !== undefined" class="activity-check" :disabled="!selected" @click="check">Check answer</button>
    <p v-if="checked" class="activity-feedback" :class="{ correct }">{{ correct ? activity.answerLabel : `Try again. ${activity.answerLabel}` }}</p>
    <p v-if="!activity.options?.length" class="activity-empty">Exercise content will be added here</p>
  </section>
</template>
