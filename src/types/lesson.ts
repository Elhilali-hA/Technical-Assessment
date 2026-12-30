export type SlideLayout = 'welcome' | 'content' | 'visual' | 'split' | 'focus' | 'practice' | 'reflection'

export type ActivityType = 'multiple-choice' | 'fill-blank' | 'matching' | 'true-false' | 'text-answer'

export interface ContentSection {
  id: string
  heading?: string
  body?: string
}

export interface SlideImage {
  src?: string
  alt: string
  caption?: string
}

export interface ActivityOption {
  id: string
  label: string
}

export interface MatchingPair {
  id: string
  left: string
  right: string
}

export interface ActivityConfig {
  type: ActivityType
  prompt: string
  options?: ActivityOption[]
  pairs?: MatchingPair[]
  placeholder?: string
  correctAnswer?: string | boolean
  answerLabel?: string
  feedback?: string
  explanation?: string
}

export interface VocabularyItem {
  word: string
  meaning: string
  image?: string
  imageAlt?: string
}

export interface ApologyStage {
  id: string
  accent: 'red' | 'green' | 'purple'
  title: string
  description: string
  dialogue: string
  expressions: string[]
  image: {
    src: string
    alt: string
    positionX: number
    positionY: number
  }
}

export interface LessonVideo {
  src: string
  originalUrl: string
  title: string
  blockedNote?: string
}

export interface LessonEmbed {
  src: string
  fallbackUrl: string
  title: string
  unavailableNote: string
}

export interface LessonWordwall {
  src: string
  originalUrl: string
  title: string
}

export interface LessonSlide {
  id: string
  number: number
  layout: SlideLayout
  title: string
  subtitle?: string
  sections: ContentSection[]
  image?: SlideImage
  activity?: ActivityConfig
  activities?: ActivityConfig[]
  dialogue?: string[]
  sentences?: string[]
  vocabulary?: VocabularyItem[]
  apologyStages?: ApologyStage[]
  video?: LessonVideo
  embed?: LessonEmbed
  wordwall?: LessonWordwall
  missingContent?: string[]
}

export interface Lesson {
  id: string
  title: string
  subtitle: string
  slides: LessonSlide[]
}
