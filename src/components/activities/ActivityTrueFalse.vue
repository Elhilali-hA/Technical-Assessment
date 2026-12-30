<script setup lang="ts">
import { computed, ref } from 'vue'
import type { ActivityConfig } from '../../types/lesson'
const props = defineProps<{ activity: ActivityConfig }>()
const answer = ref<boolean | null>(null)
const checked = ref(false)
const correct = computed(() => checked.value && answer.value === props.activity.correctAnswer)
</script>

<template>
  <section class="activity-card">
    <div class="activity-label">ACTIVITY <span>·</span> TRUE / FALSE</div>
    <h2>{{ activity.prompt || 'Activity instructions' }}</h2>
    <div class="true-false-actions">
      <button :class="{ selected: answer === true }" @click="answer = true; checked = false">True</button>
      <button :class="{ selected: answer === false }" @click="answer = false; checked = false">False</button>
    </div>
    <button v-if="activity.correctAnswer !== undefined" class="activity-check" :disabled="answer === null" @click="checked = true">Check answer</button>
    <p v-if="checked" class="activity-feedback" :class="{ correct }">{{ correct ? activity.answerLabel : `Try again. ${activity.answerLabel}` }}</p>
  </section>
</template>
