<script setup lang="ts">
import { onBeforeUnmount } from 'vue'
import { Check, MessageCircle, Sparkles, X } from '@lucide/vue'
import type { ApologyStage } from '../types/lesson'
import PronunciationPhrase from './PronunciationPhrase.vue'
import { useSpeechSynthesis } from '../composables/useSpeechSynthesis'

defineProps<{ stages: ApologyStage[] }>()
const { cancel } = useSpeechSynthesis()
onBeforeUnmount(cancel)
</script>

<template>
  <section class="apology-lesson" aria-label="Apologies in a restaurant">
    <article
      v-for="(stage, stageIndex) in stages"
      :key="stage.id"
      class="apology-stage"
      :class="`accent-${stage.accent}`"
    >
      <div class="stage-number">{{ String(stageIndex + 1).padStart(2, '0') }}</div>
      <div class="stage-icon">
        <MessageCircle v-if="stage.accent === 'red'" :size="21" />
        <Check v-else-if="stage.accent === 'green'" :size="21" />
        <X v-else :size="21" />
      </div>
      <h2>{{ stage.title }}</h2>
      <p class="stage-description">{{ stage.description }}</p>
      <div
        class="apology-section-image"
        role="img"
        :aria-label="stage.image.alt"
        :style="{
          backgroundImage: `url('${stage.image.src}')`,
          backgroundPosition: `${stage.image.positionX}% ${stage.image.positionY}%`,
          backgroundSize: 'cover',
        }"
      ></div>
      <div class="dialogue-block">
        <span class="dialogue-label"><Sparkles :size="12" /> Dialogue</span>
        <PronunciationPhrase :text="stage.dialogue" />
      </div>
      <div class="expression-heading">
        <span>Useful expressions</span>
        <i></i>
      </div>
      <div class="expression-list">
        <div v-for="(expression, index) in stage.expressions" :key="expression" class="expression-item">
          <span class="expression-index">{{ index + 1 }}</span>
          <PronunciationPhrase :text="expression" />
        </div>
      </div>
    </article>
  </section>
</template>
