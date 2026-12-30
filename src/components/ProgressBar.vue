<script setup lang="ts">
import { computed } from 'vue'
import { Check } from '@lucide/vue'

const props = defineProps<{ current: number; total: number; completed: number }>()
const percent = computed(() => Math.round((props.completed / props.total) * 100))
</script>

<template>
  <section class="progress-card" aria-label="Lesson progress">
    <div class="progress-copy">
      <div class="progress-heading"><span>YOUR PROGRESS</span><strong>{{ percent }}%</strong></div>
      <div class="progress-track"><div class="progress-fill" :style="{ width: `${percent}%` }"></div></div>
      <div class="progress-caption">{{ completed }} of {{ total }} slides completed</div>
    </div>
    <div class="progress-badge" :class="{ complete: completed === total }">
      <Check :size="17" :stroke-width="2.5" />
    </div>
  </section>
</template>
