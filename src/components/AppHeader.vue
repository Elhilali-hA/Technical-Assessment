<script setup lang="ts">
import { BookOpen, ChevronDown, GraduationCap, Menu, Moon, MoreHorizontal, Sun } from '@lucide/vue'
import { useTheme } from '../composables/useTheme'

defineProps<{ lessonTitle: string; menuOpen: boolean }>()
const emit = defineEmits<{ toggleMenu: []; createSchool: [] }>()
const { theme, toggleTheme } = useTheme()
</script>

<template>
  <header class="app-header">
    <div class="brand-lockup">
      <button class="mobile-menu icon-button" aria-label="Toggle lesson navigation" @click="emit('toggleMenu')">
        <Menu :size="19" />
      </button>
      <div class="brand-mark"><BookOpen :size="19" :stroke-width="2.2" /></div>
      <span class="brand-name">Boston English<span> Center</span></span>
    </div>
    <div class="header-divider"></div>
    <button class="lesson-switcher" aria-label="Current lesson">
      <span class="lesson-switcher-label">YOUR LESSON</span>
      <span class="lesson-switcher-title">{{ lessonTitle }} <ChevronDown :size="14" /></span>
    </button>
    <div class="header-actions">
      <div class="save-state"><span class="save-dot"></span> Progress saved</div>
      <button class="school-button" aria-label="Create your school" @click="emit('createSchool')">
        <GraduationCap :size="16" />
        <span>Create your school</span>
      </button>
      <button class="icon-button theme-toggle" :aria-label="theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'" @click="toggleTheme">
        <Sun v-if="theme === 'dark'" :size="18" />
        <Moon v-else :size="18" />
      </button>
      <button class="icon-button more-button" aria-label="More options"><MoreHorizontal :size="21" /></button>
      <div class="avatar" aria-label="Learner profile">H</div>
    </div>
  </header>
</template>
