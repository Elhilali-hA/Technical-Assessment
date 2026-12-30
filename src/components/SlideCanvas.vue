<script setup lang="ts">
import { watch } from 'vue'
import { ArrowDownRight, Image as ImageIcon, Sparkles } from '@lucide/vue'
import type { LessonSlide } from '../types/lesson'
import { useSpeechSynthesis } from '../composables/useSpeechSynthesis'
import ActivityRenderer from './activities/ActivityRenderer.vue'
import LessonVideo from './LessonVideo.vue'
import LessonEmbed from './LessonEmbed.vue'
import ApologyLesson from './ApologyLesson.vue'
import VocabularyLesson from './VocabularyLesson.vue'
import PronunciationPhrase from './PronunciationPhrase.vue'
import WordwallActivity from './WordwallActivity.vue'

const props = defineProps<{ slide: LessonSlide }>()
const { cancel } = useSpeechSynthesis()

watch(
  () => props.slide.id,
  (currentId, previousId) => {
    if (previousId === 'slide-03' && currentId !== 'slide-03') cancel()
  },
)
</script>

<template>
  <article class="slide-canvas" :class="`layout-${slide.layout}`">
    <div class="slide-topline">
      <span class="slide-kicker"><span class="kicker-mark"></span> ENGLISH LESSON</span>
      <span class="slide-number">{{ String(slide.number).padStart(2, '0') }} <span>/ 07</span></span>
    </div>
    <Transition name="slide-content" mode="out-in">
      <div :key="slide.id" class="slide-content">
        <div class="slide-heading-wrap">
          <div class="title-mark"></div>
          <h1>{{ slide.title }}</h1>
          <p v-if="slide.subtitle" class="slide-placeholder">{{ slide.subtitle }}</p>
        </div>
        <div v-if="slide.id === 'slide-07' && slide.wordwall" class="wordwall-only-content">
          <WordwallActivity :activity="slide.wordwall" />
        </div>
        <div v-else class="slide-material" :class="{ 'split-material': slide.layout === 'split' }">
          <section v-if="slide.image" class="image-placeholder" aria-label="Illustration placeholder">
            <div class="image-orbit orbit-one"></div>
            <div class="image-orbit orbit-two"></div>
            <div class="image-placeholder-inner">
              <div class="image-icon"><ImageIcon :size="24" :stroke-width="1.7" /></div>
              <span>{{ slide.image.alt }}</span>
              <small>VISUAL SPACE</small>
            </div>
            <ArrowDownRight class="image-sparkle sparkle-one" :size="23" />
            <Sparkles class="image-sparkle sparkle-two" :size="18" />
          </section>
          <div v-if="slide.sections.length" class="content-sections">
            <section v-for="section in slide.sections" :key="section.id" class="content-section">
              <h2>{{ section.heading }}</h2><p>{{ section.body }}</p>
            </section>
          </div>
          <LessonVideo v-if="slide.video" :video="slide.video" />
          <LessonEmbed v-if="slide.embed" :embed="slide.embed" />
          <ApologyLesson v-if="slide.apologyStages" :stages="slide.apologyStages" />
          <div v-if="slide.dialogue?.length" class="dialogue-list">
            <PronunciationPhrase
              v-for="(line, index) in slide.dialogue"
              :key="index"
              :text="line"
              variant="dialogue"
            />
          </div>
          <div v-if="slide.sentences?.length" class="sentence-list">
            <p v-for="(sentence, index) in slide.sentences" :key="index">{{ sentence }}</p>
          </div>
          <VocabularyLesson v-if="slide.vocabulary?.length" :items="slide.vocabulary" />
          <!-- <div v-if="slide.missingContent?.length" class="missing-content-card">
            <strong>Original Canva content unavailable</strong>
            <p v-for="item in slide.missingContent" :key="item">{{ item }}</p>
          </div> -->
          <ActivityRenderer v-if="slide.activity" :activity="slide.activity" />
          <div v-if="slide.activities?.length" class="activity-stack">
            <ActivityRenderer v-for="(activity, index) in slide.activities" :key="index" :activity="activity" />
          </div>
          <section v-if="!slide.activity && !slide.activities?.length && !slide.sections.length && !slide.video && !slide.embed && !slide.apologyStages && !slide.dialogue?.length && !slide.sentences?.length && !slide.vocabulary?.length && !slide.missingContent?.length" class="empty-content-card" :class="{ 'focus-card': slide.layout === 'focus' }">
            <div class="empty-card-icon"><Sparkles :size="18" /></div>
            <div><strong>Add your content here</strong><p v-if="slide.layout === 'practice'">Exercise content will be added here</p></div>
            <span class="empty-card-lines"><i></i><i></i><i></i></span>
          </section>
        </div>
        <div class="slide-bottomnote"><span>Boston English Center</span><span>LEARN AT YOUR OWN PACE</span></div>
      </div>
    </Transition>
  </article>
</template>
