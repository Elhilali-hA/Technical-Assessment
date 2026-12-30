<script setup lang="ts">
import { ExternalLink } from '@lucide/vue'
import type { LessonEmbed } from '../types/lesson'

defineProps<{ embed: LessonEmbed }>()
</script>

<template>
  <section class="lesson-embed" aria-label="Embedded learning activity">
    <div class="embed-note">{{ embed.unavailableNote }}</div>
    <div class="embed-frame">
      <iframe
        :src="embed.src"
        :title="embed.title"
        allow="fullscreen"
        allowfullscreen
        loading="lazy"
      ></iframe>
    </div>
    <a class="original-media-link" :href="embed.fallbackUrl" target="_blank" rel="noopener noreferrer">
      Open original activity <ExternalLink :size="12" />
    </a>
  </section>
</template>
