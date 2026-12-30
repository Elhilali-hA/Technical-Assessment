<script setup lang="ts">
import { computed, ref } from 'vue'
import { Check } from '@lucide/vue'
import type { ActivityConfig } from '../../types/lesson'

const props = defineProps<{ activity: ActivityConfig }>()
const selectedLeft = ref<string | null>(null)
const matches = ref<Record<string, string>>({})
const pairs = computed(() => props.activity.pairs || [])

function matchedLeft(rightId: string) {
  return Object.entries(matches.value).find(([, id]) => id === rightId)?.[0]
}

function chooseLeft(id: string) {
  if (matches.value[id]) {
    delete matches.value[id]
    matches.value = { ...matches.value }
  }
  selectedLeft.value = id
}

function chooseRight(id: string) {
  if (!selectedLeft.value) return
  matches.value = { ...matches.value, [selectedLeft.value]: id }
  selectedLeft.value = null
}
</script>

<template>
  <section class="activity-card">
    <div class="activity-label">ACTIVITY <span>·</span> MATCHING</div>
    <h2>{{ activity.prompt || 'Activity instructions' }}</h2>
    <div v-if="pairs.length" class="matching-list">
      <div class="matching-column">
        <button v-for="pair in pairs" :key="pair.id" class="matching-item" :class="{ selected: selectedLeft === pair.id, matched: matches[pair.id] }" @click="chooseLeft(pair.id)">
          <span>{{ pair.left }}</span><Check v-if="matches[pair.id]" :size="13" />
        </button>
      </div>
      <div class="matching-column">
        <button v-for="pair in pairs" :key="pair.id" class="matching-item" :class="{ matched: matchedLeft(pair.id) }" :disabled="!selectedLeft || Boolean(matchedLeft(pair.id))" @click="chooseRight(pair.id)">
          <span>{{ pair.right }}</span><Check v-if="matchedLeft(pair.id)" :size="13" />
        </button>
      </div>
    </div>
    <p v-else class="activity-empty">Exercise content will be added here</p>
  </section>
</template>
