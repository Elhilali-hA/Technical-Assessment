<script setup lang="ts">
import { onBeforeUnmount } from 'vue'
import { Image as ImageIcon } from '@lucide/vue'
import type { VocabularyItem } from '../types/lesson'
import PronunciationPhrase from './PronunciationPhrase.vue'
import { useSpeechSynthesis } from '../composables/useSpeechSynthesis'

defineProps<{ items: VocabularyItem[] }>()
const { cancel } = useSpeechSynthesis()
onBeforeUnmount(cancel)
</script>

<template>
  <section class="vocabulary-grid" aria-label="Visual vocabulary">
    <article v-for="item in items" :key="item.word" class="vocabulary-card">
      <div class="vocabulary-image">
        <img v-if="item.image" :src="item.image" :alt="item.imageAlt || item.word" loading="lazy" />
        <div v-else class="vocabulary-image-placeholder">
          <ImageIcon :size="22" />
          <span>Image URL</span>
          <small>Add in lesson data</small>
        </div>
      </div>
      <div class="vocabulary-card-copy">
        <PronunciationPhrase :text="item.word" />
        <p>{{ item.meaning }}</p>
      </div>
    </article>
  </section>
</template>
