import { readonly, ref } from 'vue'

const activePhrase = ref<string | null>(null)
const unsupported = ref(false)

function supported() {
  unsupported.value = typeof window === 'undefined' || !('speechSynthesis' in window)
  return !unsupported.value
}

function cancel() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel()
  }
  activePhrase.value = null
}

function speak(text: string) {
  if (!supported()) return
  window.speechSynthesis.cancel()
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'en-US'
  utterance.rate = 0.9
  utterance.pitch = 1
  utterance.onstart = () => {
    activePhrase.value = text
  }
  utterance.onend = () => {
    if (activePhrase.value === text) activePhrase.value = null
  }
  utterance.onerror = () => {
    if (activePhrase.value === text) activePhrase.value = null
  }
  activePhrase.value = text
  window.speechSynthesis.speak(utterance)
}

export function useSpeechSynthesis() {
  return {
    activePhrase: readonly(activePhrase),
    unsupported: readonly(unsupported),
    supported,
    speak,
    cancel,
  }
}
