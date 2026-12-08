/* ─────────────────────────────────────────────────────────────
 * Course: TENSE INSTINCT · A2–B1 · Teens 13–17 & Adults
 * ─────────────────────────────────────────────────────────────
 * Інтерактивний курс (kind: 'interactive'). Цей файл містить ЛИШЕ
 * метадані курсу й уроків — він вантажиться разом з іншими курсами.
 *
 * Сам інтерфейс курсу (лендинг, roadmap, програвач уроків, Tense
 * Explorer, Tense Gym) живе в courses/tense-instinct/ і вантажиться
 * ТІЛЬКИ коли курс відкривають (див. module нижче).
 *
 * Як додати контент уроку пізніше:
 *   1. Створи courses/tense-instinct/lessons/ti-01.js
 *      (шаблон — courses/tense-instinct/lessons/_template.js)
 *   2. У потрібному уроці нижче встанови:
 *        status: 'ready',
 *        contentFile: 'courses/tense-instinct/lessons/ti-01.js'
 *   Програвач уроків переписувати не потрібно.
 * ───────────────────────────────────────────────────────────── */

(function () {
  // Спільні поля, щоб загальні частини Inkwell (сітки, прогрес учня)
  // коректно показували уроки цього курсу.
  function lesson(o) {
    return Object.assign({
      type: 'Grammar',
      accent: 'plum',
      updated: 'Coming soon',
      status: 'coming-soon',      // 'coming-soon' | 'ready'
      contentFile: null,          // шлях до файлу з екранами уроку
      estimatedDuration: null,    // хв — заповнимо, коли буде контент
      pptUrl: null, notesUrl: null,
    }, o);
  }

  window.INKWELL.courses.push({
    id: 'tense-instinct',
    kind: 'interactive',
    cardVariant: 'midnight',

    title: 'Tense Instinct',
    subtitle: 'Stop Translating. Start Thinking in English.',
    tagline: 'Understand the meaning. Master the patterns. Build your instinct.',
    description: 'An interactive journey through English tenses. Discover how time, aspect, and context work together, then train your instinct through visual explanations, real-life situations, and speaking challenges.',
    category: 'Grammar / Tenses',

    // Сумісність зі старими фільтрами (один рядок) + мультизначення
    level: 'Pre-Intermediate',
    levels: ['Pre-Intermediate', 'Intermediate'],
    levelLabel: 'A2–B1',
    age: 'Teens 13–17',
    ages: ['Teens 13–17', 'Adults'],
    ageLabel: 'Teens & Adults',
    accent: 'plum',

    // Лінивий модуль: вантажиться лише при відкритті курсу.
    // Усі .jsx компілюються разом в одній області видимості.
    module: {
      id: 'tense-instinct',
      css: 'courses/tense-instinct/ti.css',
      files: [
        'courses/tense-instinct/ti-foundation.jsx',
        'courses/tense-instinct/ti-exercises.jsx',
        'courses/tense-instinct/ti-explorer.jsx',
        'courses/tense-instinct/ti-gym.jsx',
        'courses/tense-instinct/ti-lesson.jsx',
        'courses/tense-instinct/ti-scene.jsx',
        'courses/tense-instinct/ti-discovery.jsx',
        'courses/tense-instinct/ti-worlds.jsx',      // Lesson 02 · Three Time Worlds
        'courses/tense-instinct/ti-lenses.jsx',      // Lesson 03 · The Two Lenses (після ti-worlds — використовує Tw*)
        'courses/tense-instinct/ti-perfect.jsx',     // Lesson 04 · The Perfect Connection (стилі: ti-perfect.css)
        'courses/tense-instinct/ti-duration.jsx',    // Lesson 05 · The Duration Effect (після ti-perfect — використовує Pf*; стилі: ti-duration.css)
        'courses/tense-instinct/ti-app.jsx',
      ],
    },

    units: [
      {
        id: 'ti-u1', number: 1, title: 'The Big Picture', subtitle: 'Уся система часів одним поглядом',
        theme: 'indigo',
        lessons: [
          lesson({
            id: 'ti-01', number: 1, title: 'The Big Picture', titleUk: 'Загальна картина: як насправді працюють англійські часи',
            description: 'How English tenses really work. One story, three time worlds, four perspectives.',
            tags: ['tenses', 'system', 'aspect'],
            status: 'ready',
            contentFile: 'courses/tense-instinct/lessons/ti-01.js',
            estimatedDuration: 30,
            updated: 'Nov 2026',
            plannedSections: ['Welcome', 'The Tense Illusion', 'Three Time Worlds', 'Four Ways to See an Action', 'The Tense Matrix', 'Tense Lab', 'Instinct Challenge', 'Your First Tense Instinct', 'The Final Discovery'],
          }),
        ],
      },
      {
        id: 'ti-u2', number: 2, title: 'Time Worlds', subtitle: 'Минуле, теперішнє, майбутнє',
        theme: 'blue',
        lessons: [
          lesson({
            id: 'ti-02', number: 2, title: 'Three Time Worlds', titleUk: 'Три світи часу',
            subtitle: 'Think in time before you think in grammar.',
            description: 'Think in time before you think in grammar. Help Alex repair the Chrono Compass and explore Past, Present and Future.',
            tags: ['past', 'present', 'future', 'time-worlds'],
            level: 'A1–A2',
            status: 'ready',
            contentFile: 'courses/tense-instinct/lessons/ti-02.js',
            estimatedDuration: 33,
            updated: 'Nov 2026',
            plannedSections: ['Mission Briefing', 'Activate the Time Portal', 'Explore the Three Worlds', 'Time Detective', 'One Story, Three Worlds', 'The Time Shift Lab', 'Broken Timeline', 'My Three Time Worlds', 'Instinct Challenge', 'Mission Complete', 'Time Portal Roulette (optional)'],
          }),
        ],
      },
      {
        id: 'ti-u3', number: 3, title: 'Aspect Worlds', subtitle: 'Як ми дивимось на дію',
        theme: 'violet',
        lessons: [
          lesson({
            id: 'ti-03', number: 3, title: 'The Two Lenses: Simple vs Continuous', titleUk: 'Дві лінзи: Simple проти Continuous',
            subtitle: 'Choose a time world. Then choose how you see the action.',
            description: 'Time is only half the story. Help Alex repair the Simple and Continuous lenses of the Chrono Compass and see every action as a whole or in progress.',
            tags: ['simple', 'continuous', 'aspect', 'lenses'],
            level: 'A2–B1',
            status: 'ready',
            contentFile: 'courses/tense-instinct/lessons/ti-03.js',
            estimatedDuration: 39,
            updated: 'Nov 2026',
            plannedSections: ['Mission Briefing', 'Activate the Two Lenses', 'Present World', 'Past World', 'Future World', 'The Six Perspectives Lab', 'Context Detective', 'Repair the Timeline', 'My Life Through Two Lenses', 'Instinct Challenge', 'Mission Complete'],
          }),
          lesson({
            id: 'ti-04', number: 4, title: 'The Perfect Connection', titleUk: 'Perfect: зв’язок із точкою відліку',
            subtitle: 'Looking back from a reference point',
            description: 'Discover how earlier situations connect to the past, the present, and the future. Restore the three Perfect Connections and unlock the next level of your tense instinct.',
            tags: ['perfect', 'reference-point', 'present-perfect', 'past-perfect', 'future-perfect'],
            level: 'A2–B1',
            status: 'ready',
            contentFile: 'courses/tense-instinct/lessons/ti-04.js',
            estimatedDuration: 45,
            cover: 'courses/tense-instinct/assets/l04/lesson-04-cover.webp',
            updated: 'Nov 2026',
            plannedSections: ['Mission Briefing', 'The Perfect Mystery', 'Reference Point Lab', 'The Present Connection', 'The Past Connection', 'The Future Connection', 'Three Connections Lab', 'Timeline Repair', 'My Perfect Timeline', 'Instinct Challenge', 'Mission Complete'],
          }),
          lesson({
            id: 'ti-05', number: 5, title: 'The Duration Effect', titleUk: 'Perfect Continuous: історія, що стоїть за результатом',
            subtitle: 'The Story Behind the Result',
            description: 'Results tell a story. Help Alex restore the Duration Module and discover how Perfect Continuous shows the process — and its duration — leading up to a reference point.',
            tags: ['perfect-continuous', 'duration', 'for-since', 'present-perfect-continuous', 'past-perfect-continuous', 'future-perfect-continuous'],
            level: 'A2–B1',
            status: 'ready',
            contentFile: 'courses/tense-instinct/lessons/ti-05.js',
            estimatedDuration: 45,
            cover: 'courses/tense-instinct/assets/l01/lab-present-perfectContinuous.webp',
            updated: 'Dec 2026',
            plannedSections: ['The Strange Result', 'The Missing Lens', 'Duration Engine', 'Present Experiment', 'Past Experiment', 'Future Experiment', 'For or Since?', 'Result vs Process', 'Timeline Repair', 'The Final Experiment', 'The Complete Tense Matrix', 'What Can You See Now?', 'Lesson Complete', 'Practice Bank (optional)'],
          }),
        ],
      },
      {
        id: 'ti-u4', number: 4, title: 'Tense Battles', subtitle: 'Пари, які найчастіше плутають',
        theme: 'teal',
        lessons: [
          lesson({
            id: 'ti-06', number: 6, title: 'Tense Battles I', titleUk: 'Битви часів I',
            description: 'Present contrasts and Past Simple vs Present Perfect.',
            tags: ['contrast', 'present-perfect', 'past-simple'],
            plannedSections: ['Cover', 'Warm-up', 'Tense comparison', 'Error correction', 'Reflex challenge', 'Summary'],
          }),
          lesson({
            id: 'ti-07', number: 7, title: 'Tense Battles II', titleUk: 'Битви часів II',
            description: 'Past contrasts, future forms, and mixed contexts.',
            tags: ['contrast', 'past', 'future'],
            plannedSections: ['Cover', 'Story introduction', 'Tense comparison', 'Practice', 'Dialogue', 'Summary'],
          }),
        ],
      },
      {
        id: 'ti-u5', number: 5, title: 'Real-Life Reflexes', subtitle: 'Швидкі реакції в живій мові',
        theme: 'gold',
        lessons: [
          lesson({
            id: 'ti-08', number: 8, title: 'Think Fast, Speak Naturally', titleUk: 'Думай швидко, говори природно',
            description: 'Quick reactions and spontaneous conversations.',
            tags: ['speaking', 'reflex'],
            plannedSections: ['Cover', 'Warm-up', 'Reflex challenge', 'Interactive dialogue', 'Speaking', 'Summary'],
          }),
          lesson({
            id: 'ti-09', number: 9, title: 'The Story Switch Challenge', titleUk: 'Виклик: зміни історію',
            description: 'Storytelling, timelines, and unexpected twists.',
            tags: ['storytelling', 'narrative-tenses'],
            plannedSections: ['Cover', 'Story introduction', 'Story mission', 'Interactive timeline', 'Speaking', 'Summary'],
          }),
        ],
      },
      {
        id: 'ti-u6', number: 6, title: 'The Instinct Test', subtitle: 'Фінальна місія',
        theme: 'rose',
        lessons: [
          lesson({
            id: 'ti-10', number: 10, title: 'The Final Instinct Mission', titleUk: 'Фінальна місія інстинкту',
            description: 'Final assessment and personalized mastery feedback.',
            type: 'Exam',
            tags: ['assessment', 'mastery'],
            plannedSections: ['Cover', 'Mission briefing', 'Mixed challenges', 'Speaking mission', 'Mastery feedback', 'Completion'],
          }),
        ],
      },
    ],
  });
})();
