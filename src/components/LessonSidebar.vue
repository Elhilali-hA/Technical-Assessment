<script setup lang="ts">
import { computed } from 'vue'
import { Check, Circle, LayoutGrid, X } from '@lucide/vue'
import type { LessonSlide } from '../types/lesson'
import ProgressBar from './ProgressBar.vue'

const props = defineProps<{
  slides: LessonSlide[]
  activeId: string
  completedIds: string[]
  open: boolean
}>()
const emit = defineEmits<{ select: [id: string]; close: [] }>()
const completed = computed(() => props.completedIds.length)
</script>

<template>
  <div v-if="open" class="sidebar-scrim" @click="emit('close')"></div>
  <aside class="lesson-sidebar" :class="{ 'sidebar-open': open }">
    <div class="sidebar-mobile-head">
      <span>Lesson outline</span>
      <button class="icon-button" aria-label="Close navigation" @click="emit('close')"><X :size="18" /></button>
    </div>
    <ProgressBar :current="slides.findIndex((slide) => slide.id === activeId) + 1" :total="slides.length" :completed="completed" />
    <div class="outline-heading">
      <div><span class="eyebrow">LESSON OUTLINE</span><h2>In this lesson</h2></div>
      <span class="slide-count">{{ slides.length }} slides</span>
    </div>
    <nav class="slide-list" aria-label="Slide navigation">
      <button
        v-for="slide in slides"
        :key="slide.id"
        class="slide-nav-item"
        :class="{ active: activeId === slide.id, done: completedIds.includes(slide.id) }"
        :aria-current="activeId === slide.id ? 'step' : undefined"
        @click="emit('select', slide.id)"
      >
        <span class="slide-nav-number">
          <Check v-if="completedIds.includes(slide.id)" :size="14" :stroke-width="2.5" />
          <span v-else>{{ String(slide.number).padStart(2, '0') }}</span>
        </span>
        <span class="slide-nav-title">{{ slide.title }}</span>
        <Circle v-if="activeId === slide.id && !completedIds.includes(slide.id)" class="current-indicator" :size="7" fill="currentColor" />
      </button>
    </nav>
    <div class="sidebar-tip">
      <div class="tip-icon"><LayoutGrid :size="17" /></div>
      <div><strong>One step at a time</strong><p>Your progress is saved automatically.</p></div>
    </div>
    <div class="sidebar-footer"><span class="footer-status-dot"></span> YOUR LEARNING SPACE</div>
  </aside>
</template>
