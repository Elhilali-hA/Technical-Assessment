<script setup lang="ts">
import { ref } from 'vue'
import type { LessonWordwall } from '../types/lesson'

defineProps<{ activity: LessonWordwall }>()
const loading = ref(true)
const failed = ref(false)

function loaded() {
  loading.value = false
}

function failedToLoad() {
  loading.value = false
  failed.value = true
}
</script>

<template>
  <section class="wordwall-activity" aria-label="Wordwall learning activity">
    <div v-if="loading" class="wordwall-loading" role="status">Loading activity…</div>
    <div v-if="failed" class="wordwall-error" role="alert">The Wordwall activity could not be loaded.</div>
    <iframe
      :src="activity.src"
      :title="activity.title"
      allow="fullscreen *"
      allowfullscreen
      loading="eager"
      @load="loaded"
      @error="failedToLoad"
    ></iframe>
  </section>
</template>
