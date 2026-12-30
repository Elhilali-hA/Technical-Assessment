<script setup lang="ts">
import { ref } from 'vue'
import type { ActivityConfig } from '../../types/lesson'
defineProps<{ activity: ActivityConfig }>()
const answer = ref('')
</script>

<template>
  <section class="activity-card">
    <div class="activity-label">ACTIVITY <span>·</span> TEXT ANSWER</div>
    <h2>{{ activity.prompt || 'Activity instructions' }}</h2>
    <textarea v-model="answer" class="activity-textarea" :placeholder="activity.placeholder || 'Add your content here'" aria-label="Text answer"></textarea>
    <span class="answer-count">{{ answer.length }} characters</span>
  </section>
</template>
