# Boston English Center · English Reader

A responsive Vue 3 + TypeScript lesson-reader interface. The lesson ships with seven deliberately empty slide records. No lesson or Canva content is included.

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build`; preview it with `npm run preview`.

## Project structure

```text
src/
  components/
    activities/       Configurable activity renderer and activity types
    AppHeader.vue
    LessonSidebar.vue
    ProgressBar.vue
    SlideCanvas.vue
    SlideControls.vue
  data/lesson.ts      The seven centralized slide records
  types/lesson.ts     Lesson, slide, layout, and activity interfaces
  App.vue             Reader state, navigation, and local persistence
  main.ts
  styles.css
```

## Adding lesson material later

Edit `src/data/lesson.ts` to populate slide titles, content sections, images, or activity configuration. Keep slide presentation in `SlideCanvas.vue` and reusable interactions in `src/components/activities/`. Activity data is typed in `src/types/lesson.ts`. The reader stores the selected slide and completed slide IDs in browser local storage.
