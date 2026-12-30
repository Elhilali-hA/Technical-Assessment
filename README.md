test developmente 

 Subject: Front-End Developer – Technical Assessment

Hello,

As part of our recruitment process, we would like you to complete a technical assessment before proceeding to an interview with our technical team.

1. Project Overview

Your task is to design and develop a modern, visually appealing, and interactive digital English lesson.

Explore our existing lesson reader to understand its structure, navigation, and learning experience.

https://bostonenglishcenter.com/free-english-materials/my-information-and-my-resume

You are encouraged to improve the existing visual experience and demonstrate your creativity and UI/UX design skills.

2. Content Reference

Implement all seven slides and their activities from the following Canva presentation.

https://canva.link/ieqa42ktcyr4bkv

The Canva presentation is provided as a content reference only. You are expected to create your own professional visual design.

3. Design Requirements

Design quality is the primary focus of this assessment. We expect the following qualities in your work.

- A modern, polished, and professional interface.
- Excellent typography, spacing, alignment, and visual hierarchy.
- A consistent color palette and visual identity.
- Creative use of illustrations, icons, and visual elements.
- Engaging interactive exercises with clear visual feedback.
- Smooth transitions and thoughtful micro-interactions.
- A fully responsive experience across desktop, tablet, and mobile devices.

Every slide should feel carefully designed and ready for production.

4. Technical Requirements

- Maintain the existing reader's general structure and navigation.
- Implement all required activities and interactions.
- Write clean, reusable, and maintainable code.

You are free to choose your preferred technologies and frameworks.

5. Evaluation Criteria

- Visual design and creativity — 40%
- User experience and attention to detail — 20%
- Responsiveness — 15%
- Functionality and interactivity — 15%
- Code quality and organization — 10%

6. Submission

Please provide both of the following.

- A working live demo deployed on Vercel, Netlify, or an equivalent platform, accessible directly through a browser without installation or configuration.
- A GitHub repository containing your complete source code and a brief README.

Successful candidates will be invited to a technical interview to present their work and explain their design and technical decisions.

Best of luck, and we look forward to seeing your creativity!

Kind regards,
Boston English Center
Recruitment Team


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
