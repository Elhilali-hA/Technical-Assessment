<script setup lang="ts">
import { computed } from 'vue'
import type { ActivityConfig } from '../../types/lesson'
import ActivityMultipleChoice from './ActivityMultipleChoice.vue'
import ActivityFillBlank from './ActivityFillBlank.vue'
import ActivityMatching from './ActivityMatching.vue'
import ActivityTrueFalse from './ActivityTrueFalse.vue'
import ActivityTextAnswer from './ActivityTextAnswer.vue'

const props = defineProps<{ activity: ActivityConfig }>()
const components = {
  'multiple-choice': ActivityMultipleChoice,
  'fill-blank': ActivityFillBlank,
  matching: ActivityMatching,
  'true-false': ActivityTrueFalse,
  'text-answer': ActivityTextAnswer,
}
const activeComponent = computed(() => components[props.activity.type])
</script>

<template>
  <component :is="activeComponent" :activity="activity" />
</template>
