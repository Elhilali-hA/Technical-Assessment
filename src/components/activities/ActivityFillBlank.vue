<script setup lang="ts">
import { computed, ref } from 'vue'
import type { ActivityConfig } from '../../types/lesson'
const props = defineProps<{ activity: ActivityConfig }>()
const answer = ref('')
const checked = ref(false)
const correct = computed(() => checked.value && answer.value.trim().toLowerCase() === String(props.activity.correctAnswer).toLowerCase())
</script>

<template>
  <section class="activity-card">
    <div class="activity-label">ACTIVITY <span>·</span> FILL IN THE BLANK</div>
    <h2>{{ activity.prompt || 'Activity instructions' }}</h2>
    <input v-model="answer" class="activity-input" type="text" :placeholder="activity.placeholder || 'Add your content here'" aria-label="Fill in the blank response" @input="checked = false" />
    <button v-if="activity.correctAnswer !== undefined" class="activity-check" :disabled="!answer.trim()" @click="checked = true">Check answer</button>
    <p v-if="checked" class="activity-feedback" :class="{ correct }">{{ correct ? activity.answerLabel : `Try again. ${activity.answerLabel}` }}</p>
  </section>
</template>
