# Tense Instinct — інтерактивний курс усередині Inkwell

**Stop Translating. Start Thinking in English.** · A2–B1 · Teens 13–17 & Adults · 6 units · 10 lessons

## Як це підключено

| Файл | Роль |
|---|---|
| `courses/tense-instinct.js` | Метадані курсу й 10 уроків (`kind: 'interactive'`). Вантажиться разом з іншими курсами через `courses-index.js` |
| `courses/tense-instinct/*.jsx` | Код курсу. Вантажиться **лише при відкритті курсу**, компілюється Babel і кешується (`inkwell-mod:tense-instinct` у localStorage) |
| `courses/tense-instinct/ti.css` | Тема Midnight Academy (темна й світла), усі правила обмежені `.ti-root` |
| `courses/tense-instinct/lessons/` | Файли з контентом уроків: `ti-01.js` (The Big Picture), `ti-02.js` (Three Time Worlds), `ti-03.js` (The Two Lenses); шаблон — `_template.js` |
| `courses/tense-instinct/ti-discovery.jsx` | Інтерактивні екрани Lesson 01 |
| `courses/tense-instinct/ti-worlds.jsx` | Інтерактивні екрани Lesson 02 (типи `tw-…`): Chrono Compass, Time Detective, Time Shift Lab, Broken Timeline, Roulette тощо |
| `courses/tense-instinct/assets/l02/` | Фото-сцени Lesson 02 (поки SVG-ілюстрації; список потрібних фото — `assets/l02/README.md`) |
| `courses/tense-instinct/ti-lenses.jsx` | Інтерактивні екрани Lesson 03 (типи `ln-…`): Lens Switch, Six Perspectives Lab, Context Detective, Repair the Timeline, Instinct Challenge тощо |
| `courses/tense-instinct/ti-perfect.jsx` | Інтерактивні екрани Lesson 04 (типи `pf-…`), стилі — `ti-perfect.css` |
| `courses/tense-instinct/ti-duration.jsx` | Інтерактивні екрани Lesson 05 (типи `dr-…`): Duration Engine, Lens merge, Timeline Repair, Final Experiment, Tense Matrix, розподіл завдань; стилі — `ti-duration.css` |
| `courses/tense-instinct/assets/l05/` | Фото Lesson 05 (20 webp; 3 кадри ще не надані) і опис анімацій `fx` — `assets/l05/README.md` |
| `courses/tense-instinct/assets/l03/` | Фото-сцени Lesson 03 (поки вбудовані SVG; список — `assets/l03/README.md`). Фони світів і лабораторії — з `assets/l02/` |

Правки в `index.html` (позначені коментарями):

- `isInteractiveCourse` / `courseLevels` / `courseAges`;
- мультирівневі фільтри;
- `MidnightCourseCard`;
- `InteractiveCourseHost` разом із `loadInteractiveModule`;
- маршрут `#/tense-instinct/...`.

## Адреси (працюють після refresh і як прямі посилання)

- `#/tense-instinct` — лендинг
- `#/tense-instinct/lesson/ti-03` — урок; `…/ti-03/5` — конкретний екран
- `#/tense-instinct/explorer/past-perfect`, `…/explorer/compare/past-simple/present-perfect`
- `#/tense-instinct/gym`, `…/gym/battles`
- `#/tense-instinct/gallery` — галерея всіх 20 шаблонів (для вчителя)

## Прогрес

- **Учні:** таблиця `tense_instinct_progress` у Supabase. Поки таблиці немає — прогрес зберігається в браузері, а після її створення автоматично переноситься в акаунт. SQL є на лендингу курсу в блоці «Teacher tools».
- **Вчитель:** працює демо-сесія лише в пам'яті. Демонстрація на уроці ніколи не записує прогрес.
- Порожні уроки («Coming soon») не створюють записів прогресу і не можуть бути завершені.
- Доступ до курсу й уроків видає той самий механізм Inkwell: `course_access` і `lesson_access`.

## Lesson 02 · Three Time Worlds

- 10 обов’язкових екранів + 1 необов’язковий (Time Portal Roulette, `optional: true`).
- Урок завершується на екрані «Mission Complete» (`completionCriteria.explicit`): усі екрани відвідано, ключові активності виконано, Instinct Challenge пройдено (будь-який результат) і три питання рефлексії. Бейдж «Time Explorer» — локальна ілюстрація уроку; завершення пишеться в той самий прогрес Tense Instinct (`lesson:ti-02`).
- Вільні відповіді не перевіряються «штучним інтелектом»: речення-трансформації й пропуски порівнюються з наборами прийнятних відповідей (без урахування регістру, пунктуації, пробілів і скорочень), а невідомі варіанти учень порівнює зі зразком сам.
- Звук вимкнено за замовчуванням (`inkwell-ti-sound` у localStorage).

## Lesson 03 · The Two Lenses: Simple vs Continuous

- Історія «The Broken Lens»: Chrono Compass знає КОЛИ, але втратив дві лінзи — 📸 Simple і 🎬 Continuous. 12 екранів, ~39 хв.
- Екрани: Mission Briefing · One Action. Two Views · Lens Switch · Present / Past / Future World · Six Perspectives Lab · Context Detective · Repair the Timeline · My Life Through Two Lenses · Instinct Challenge · Mission Complete.
- Урок завершується на «Mission Complete» (`completionCriteria.explicit`): усі екрани відвідано, ключові активності виконано (`done` у стані кожного екрана), Instinct Challenge пройдено з будь-яким результатом і рефлексію відкрито. Бейдж «Perspective Master» — SVG у коді.
- Instinct Challenge: 10 питань із банку 22, кожен раунд покриває всі шість часів; рахуються лише перші відповіді; «New round» перемішує заново. Діагностика (сильні сторони / що повторити) будується лише з фактичних відповідей.
- Teacher Mode: у панелі вчителя з’явилася група «CCQ — перевірка розуміння» (поле `teacher.ccq` у даних екрана). У Teacher Mode кроки екранів можна пропускати; «Next student» на екрані 10 бере список учнів із панелі вчителя.
- Граматика на екранах світів відкривається лише кнопкою «Reveal grammar» (після обговорення). Відкриту граматику учень бачить у «Lens notes» на наступних екранах.
- Кольори лінз: Simple — золото, Continuous — ціан; кольори світів — з Lesson 02. Колір ніколи не є єдиним сигналом (завжди є іконка й підпис).

## Lesson 05 · The Duration Effect

- Історія «The Time Experiment»: лабораторія бачить результати, але не процеси; Duration Module offline. 13 екранів + Practice Bank (optional), ~45 хв.
- Екрани: The Strange Result · The Missing Lens · Duration Engine · Present / Past / Future Experiment · For or Since? · Result vs Process · Timeline Repair · The Final Experiment · The Complete Tense Matrix · What Can You See Now? · Lesson Complete.
- Завершення — `completionCriteria.explicit`: усі сцени відвідано, Duration Engine-місії, три фрагменти (Present/Past/Future) і фінальна калібровка (будь-який результат). Титул «The Time Architect» — лише титул завершення уроку (окремої системи досягнень/XP у курсі немає).
- Банк: 179 перевірених завдань (`bank` у `lessons/ti-05.js`): PPC 20, Past PC 20, Future PC 16, FOR/SINCE 24, Perfect vs PC 24, помилки 20, точка відліку 15, говоріння 20, фінал 20 (10 типів × 2).
- Перша спроба кожного завдання пишеться один раз у `lstate:ti-05._log` (і в загальну статистику курсу), виправлення — окремо. Рекомендації й «Review Mistakes» будуються лише з цього логу.
- Teacher-Led · Smart Task Distribution: кнопка **Class** у панелі сцени (у Teacher Mode). Учні × завдань на учня × множник етапу; пресети Compact / Balanced / Intensive / Custom; попередження, якщо в банку менше унікальних завдань; індикатор черги з «Skip» і порядком учнів. Налаштування класу живуть у пам’яті уроку; «Remember this setup» зберігає їх у `inkwell-ti-l05-class` (лише цей браузер).
- Невеликі зворотно сумісні розширення спільних компонентів: `PfHints` (ladder), `PfGapItem` (ladder, msgs, item.why), `PfFrame` (tools, будь-який `*-complete`), `ctx.focus` у LessonPlayer, `TenseMatrixBoard` (позначка `isNew`). Уроки 01–04 не змінюються.

## Як додати урок

Дивись `lessons/_template.js`.
