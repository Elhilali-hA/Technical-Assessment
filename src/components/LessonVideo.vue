<script setup lang="ts">
import { ref } from 'vue'
import { ExternalLink } from '@lucide/vue'
import type { LessonVideo } from '../types/lesson'

defineProps<{ video: LessonVideo }>()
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
  <section class="lesson-video" aria-label="Lesson video">
    <div v-if="video.blockedNote" class="video-blocked-note">{{ video.blockedNote }}</div>
    <div class="video-frame">
      <div v-if="loading" class="video-loading" role="status">Loading player…</div>
      <div v-if="failed" class="video-error" role="alert">The player could not be loaded. Use the original activity link below.</div>
      <iframe
        :src="video.src"
        :title="video.title"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen
        loading="lazy"
        @load="loaded"
        @error="failedToLoad"
      ></iframe>
    </div>
    <a class="original-media-link" :href="video.originalUrl" target="_blank" rel="noopener noreferrer">
      Open original activity <ExternalLink :size="12" />
    </a>
  </section>
</template>
