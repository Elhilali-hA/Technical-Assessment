<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { ArrowUpRight, Clock3 } from '@lucide/vue'
import AppHeader from './components/AppHeader.vue'
import LessonSidebar from './components/LessonSidebar.vue'
import SlideCanvas from './components/SlideCanvas.vue'
import SlideControls from './components/SlideControls.vue'
import CreateSchoolModal from './components/CreateSchoolModal.vue'
import { lesson } from './data/lesson'

const STORAGE_KEY = 'lesson-studio-progress-v1'
const currentIndex = ref(0)
const completedIds = ref<string[]>([])
const sidebarOpen = ref(false)
const schoolModalOpen = ref(false)
const currentSlide = computed(() => lesson.slides[currentIndex.value])
const progressCount = computed(() => completedIds.value.length)

onMounted(() => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return
    const parsed: unknown = JSON.parse(stored)
    if (typeof parsed !== 'object' || parsed === null) return
    const state = parsed as { activeId?: unknown; completedIds?: unknown }
    if (typeof state.activeId === 'string') {
      const index = lesson.slides.findIndex((slide) => slide.id === state.activeId)
      if (index >= 0) currentIndex.value = index
    }
    if (Array.isArray(state.completedIds)) {
      completedIds.value = state.completedIds.filter(
        (id): id is string => typeof id === 'string' && lesson.slides.some((slide) => slide.id === id),
      )
    }
  } catch (error) {
    console.warn('Unable to restore lesson progress from local storage.', error)
  }
})

watch([currentIndex, completedIds], () => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      activeId: currentSlide.value.id,
      completedIds: completedIds.value,
    }))
  } catch (error) {
    console.warn('Unable to save lesson progress to local storage.', error)
  }
}, { deep: true })

function selectSlide(id: string) {
  const index = lesson.slides.findIndex((slide) => slide.id === id)
  if (index >= 0) currentIndex.value = index
  sidebarOpen.value = false
}

function goPrevious() {
  if (currentIndex.value > 0) currentIndex.value -= 1
}

function goNext() {
  if (currentIndex.value < lesson.slides.length - 1) {
    completedIds.value = [...new Set([...completedIds.value, currentSlide.value.id])]
    currentIndex.value += 1
  }
}

function completeLesson() {
  completedIds.value = [...new Set([...completedIds.value, currentSlide.value.id])]
}
</script>

<template>
  <div class="app-shell">
    <AppHeader
      :lesson-title="lesson.title"
      :menu-open="sidebarOpen"
      @toggle-menu="sidebarOpen = !sidebarOpen"
      @create-school="schoolModalOpen = true"
    />
    <div class="app-body">
      <LessonSidebar
        :slides="lesson.slides"
        :active-id="currentSlide.id"
        :completed-ids="completedIds"
        :open="sidebarOpen"
        @select="selectSlide"
        @close="sidebarOpen = false"
      />
      <main class="reader-main">
        <div class="reader-inner">
          <div class="reader-context">
            <div><div class="breadcrumb"><span>MY LEARNING</span><ArrowUpRight :size="12" /><strong>{{ lesson.title }}</strong></div>
              <p>{{ lesson.subtitle }}</p></div>
            <div class="time-chip"><Clock3 :size="14" /> Self-paced</div>
          </div>
          <div class="canvas-wrap">
            <SlideCanvas :slide="currentSlide" />
          </div>
          <SlideControls
            :current="currentIndex + 1"
            :total="lesson.slides.length"
            :is-completed="completedIds.includes(currentSlide.id)"
            @previous="goPrevious"
            @next="goNext"
            @complete="completeLesson"
          />
          <footer class="reader-footer"><span>Take your time. You’re right where you need to be.</span><span class="footer-progress">{{ progressCount }} / {{ lesson.slides.length }} COMPLETE</span></footer>
        </div>
      </main>
    </div>
    <CreateSchoolModal :open="schoolModalOpen" @close="schoolModalOpen = false" />
  </div>
</template>
