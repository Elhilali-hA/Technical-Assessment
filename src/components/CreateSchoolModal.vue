<script setup lang="ts">
import { GraduationCap, X } from '@lucide/vue'

defineProps<{ open: boolean }>()
const emit = defineEmits<{ close: [] }>()
</script>

<template>
  <Teleport to="body">
    <div v-if="open" class="school-modal-backdrop" @click.self="emit('close')">
      <section class="school-modal" role="dialog" aria-modal="true" aria-labelledby="create-school-title">
        <button class="icon-button school-modal-close" aria-label="Close Create your school" @click="emit('close')">
          <X :size="18" />
        </button>
        <div class="school-modal-icon"><GraduationCap :size="27" /></div>
        <span class="school-modal-eyebrow">Boston English Center</span>
        <h2 id="create-school-title">Create your school</h2>
        <p>Build a shared learning space for your teachers and students.</p>
        <div class="school-coming-soon">Coming soon</div>
        <button class="school-modal-action" @click="emit('close')">Got it</button>
      </section>
    </div>
  </Teleport>
</template>
