# Lesson 04 · The Perfect Connection — зображення й відео

## Що вже підключено (грудень 2026)

- **14 фото** (1600×900, .webp): фони сцен 01–10 (`lesson-04-mission` … `lesson-04-challenge`) і 4 картки сцени 02 (`lesson-04-card-*`).
- **Mission Complete (11)** поки показує фото лабораторії з Lesson 02 (`assets/l02/lab-restored.webp`) з намальованими поверх золотими зв’язками. **Обкладинки** (`lesson-04-cover`) ще немає.
- Якщо фото не завантажиться, автоматично повернеться SVG-ілюстрація.

## Анімації поверх фото

Для кожного фото є шар анімацій — `PF_FX` у `ti-perfect.jsx` (за назвою файлу). Координати — у кадрі 1600×900, тому **при заміні фото з іншою композицією координати треба оновити**.

| Кадр | Що показує анімація |
|---|---|
| mission | Розірвані зв’язки мерехтять, іскри в розривах, компас у тривозі (червоне світло) |
| mystery | Слід ключа (раніше) → імпульс до замка → червоний сигнал зараз · мітка NOW |
| reference-lab | Імпульс від ранішої події до NOW (Present Perfect) і до точки в майбутньому (Future Perfect) |
| present | Імпульс від панелі завдання до робота → очі робота спалахують · мітка NOW |
| past | Рання подія спалахує → імпульс → момент у минулому |
| future | Обідок годинника рухається; імпульс від центру до кола дедлайну · мітка BY 8 P.M. |
| three-connections | PAST · NOW · FUTURE світяться по черзі, імпульси по всіх зв’язках |
| repair | Розірвані дуги «домальовуються» до точок відліку |
| personal-timeline | Спогади й цілі підсвічуються, імпульси до NOW і до точки в майбутньому |
| challenge | Усі три зв’язки працюють, компас пульсує |
| card-key-yesterday / card-robot-yesterday | Акцент на ЧАС (календар) · мітка YESTERDAY |
| card-door-now / card-robot-now | Акцент на РЕЗУЛЬТАТ ЗАРАЗ (замок, сигнали робота) · мітка NOW |

- Банери сцен 02–10 обрізаються з 16:9 до смуги; що саме видно, задає `fy` (0 — верх кадру, 1 — низ) у `PF_FX`.
- Мітки показуються лише праворуч (зліва — заголовок сцени) і ховаються на вузьких екранах.
- Motion off / системне «менше руху» → лишаються тільки фото й мітки.

## Як додати фото

1. Збережи файл сюди як `<назва>.webp` (16:9, бажано 1600×900, до 250 КБ).
2. У `lessons/ti-04.js` розкоментуй/допиши назву (без `.webp`) у масиві `PHOTOS` угорі файлу.
3. Готово. На зображеннях **не повинно бути тексту**: заголовки, репліки, консоль статусу й таймлайни — це HTML/SVG поверх фото.

## Персонаж

**Alex**, 15 років, темне волосся, темно-синє худі (navy hoodie), джинси — такий самий, як у Lesson 02–03. Реалістичний кінематографічний стиль, природна анатомія рук і обличчя, без тексту на зображенні. Використовуй той самий референс зовнішності Alex для всіх кадрів.

## Потрібні кадри (12)

| Файл | Де в уроці | Промпт |
|---|---|---|
| `lesson-04-cover.webp` | Обкладинка уроку (метадані курсу, постер відео) | A cinematic photorealistic futuristic time laboratory, Alex standing in front of three enormous holographic time portals, glowing golden connections between past, present and future, atmospheric lighting, dramatic depth, elegant science-fiction environment, wide cinematic composition, realistic textures, no text, 16:9. |
| `lesson-04-mission.webp` | 01 · Mission Briefing (замінює фото з L02) | Alex inside a damaged futuristic laboratory, broken holographic connections, malfunctioning Chrono Compass, floating energy particles, dramatic but welcoming educational science-fiction atmosphere, realistic human anatomy, cinematic lighting, no text, 16:9. |
| `lesson-04-mystery.webp` | 02 · The Perfect Mystery (банер) | Alex standing in front of a locked futuristic laboratory door, searching for a missing access key, realistic expression of confusion, cinematic science-fiction corridor, atmospheric lighting, no text, 16:9. |
| `lesson-04-reference-lab.webp` | 03 · Reference Point Lab (банер) | A premium futuristic laboratory with an enormous horizontal holographic timeline, three glowing time zones, golden energy connecting different moments, elegant cinematic composition, realistic environment, no text, 16:9. |
| `lesson-04-present.webp` | 04 · The Present Connection | Alex examining a repaired futuristic robot in a realistic science-fiction laboratory, blue and cyan holograms, golden energy connection between a previous event and the current situation, cinematic lighting, no text, 16:9. |
| `lesson-04-past.webp` | 05 · The Past Connection | Alex analysing holographic recordings of two earlier events, purple and violet time laboratory, floating historical data, mysterious atmosphere, realistic cinematic science fiction, no text, 16:9. |
| `lesson-04-future.webp` | 06 · The Future Connection | Alex preparing the Chrono Compass before an important deadline, futuristic golden laboratory, glowing clock mechanism, advanced technological equipment, warm amber lighting, realistic cinematic composition, no text, 16:9. |
| `lesson-04-three-connections.webp` | 07 · Three Connections Lab | Three interconnected futuristic time portals inside an enormous circular laboratory, violet, cyan and amber light connected by golden energy threads, symmetrical cinematic composition, realistic science-fiction architecture, no text, 16:9. |
| `lesson-04-repair.webp` | 08 · Timeline Repair | Alex repairing a damaged holographic timeline console, broken golden energy connections gradually being restored, futuristic tools, floating particles, dramatic cinematic lighting, realistic textures, no text, 16:9. |
| `lesson-04-personal-timeline.webp` | 09 · My Perfect Timeline | A futuristic interactive personal timeline surrounded by floating visual memories of travel, friendship, education, hobbies and future achievements, warm inspirational cinematic atmosphere, realistic science-fiction environment, no text, 16:9. |
| `lesson-04-challenge.webp` | 10 · Instinct Challenge | Alex standing before the nearly restored Chrono Compass, three illuminated time portals, powerful golden energy, dramatic final mission atmosphere, realistic cinematic lighting, no text, 16:9. |
| `lesson-04-complete.webp` | Mission Complete (замінює фото з L02) | A fully restored futuristic time laboratory, Alex proudly standing in front of a powerful Chrono Compass, three time portals connected by brilliant golden energy, celebratory but elegant atmosphere, cinematic photorealism, no text, 16:9. |

**Банери сцен 02–10** показуються широкою смугою з затемненням ліворуч (там текст заголовка). Тримай головний об’єкт кадру ближче до центру або правої частини.

**Кольори світла** (так само позначені в інтерфейсі): Past — фіолетовий, Present — ціан, Future — бурштин/помаранчевий, Perfect-зв’язок — золото.

## Необов’язкове вступне відео (8–10 с)

1. Збережи файл як `assets/l04/lesson-04-intro.mp4` (H.264, 1920×1080 або 1280×720, без звуку або з тихим фоном).
2. У `lessons/ti-04.js` встанови `var VIDEO = true;`.
3. На брифінгу з’явиться кнопка **Watch the intro (10 s)** з Play / Pause / Replay / Sound / Fullscreen / Skip. Відео не стартує само і вимкнене зі звуком за замовчуванням. Постер — `lesson-04-cover.webp` (або фото лабораторії L02).

Якщо файлу немає або він не відтворюється, урок просто показує зображення — кнопка зникає.

Промпт:

> A cinematic photorealistic science-fiction sequence inside a futuristic time laboratory. Alex stands in front of three glowing holographic time portals. Suddenly, the golden energy connections between the portals break, causing the Chrono Compass to malfunction. The laboratory lights flicker. Alex looks at the damaged device with surprise and determination. Slow cinematic camera movement, realistic character anatomy, dramatic blue and violet lighting, high-quality visual effects, no spoken dialogue, no text, 16:9, 8–10 seconds.

## Що НЕ є фото-слотами

Міні-ілюстрації на картках The Perfect Mystery (ключ, двері, робот), Reference Point Engine, конструктори структури, Deadline Simulator, бейджі досягнень і консоль Chrono Compass — це елементи інтерфейсу (SVG/HTML у коді).
