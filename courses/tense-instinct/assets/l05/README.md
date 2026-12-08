# Lesson 05 · The Duration Effect — зображення й відео

## Стан (грудень 2026)

Додано **20 фото** (усі 1600×900 webp, загалом ~1,7 МБ): `exhausted-runner`, `wet-streets`, `dirty-mechanic`, `painted-wall-result`, `painting-process`, `lens-combination`, `lesson05-engine` (написи на фото заблюрені — урок накладає власні HTML-підписи), `present-experiment`, `past-blackout`, `past-runner`, `past-rain`, `past-bus-stop`, `past-computer`, `future-projection`, `lesson05-signals`, `reading-result`, `reading-process`, `lesson05-writing`, `lesson05-models`, `lesson05-repair`.

Ще **не надано** (урок працює без них): `lesson05-cover`, `final-calibration`, `duration-restored` — там зараз фото лабораторії з Lesson 02.

### Анімації поверх фото (`fx`)

Кожне використання фото в `lessons/ti-05.js` може мати `fx({...})`; рендер — `DrFx` у `ti-duration.jsx`, стилі — секція «fx» у `ti-duration.css`. Анімації — HTML/CSS поверх фото (саме фото не змінюється), вимикаються кнопкою Motion і `prefers-reduced-motion`.

| Поле | Що робить |
|---|---|
| `strip` | `present` / `past` / `future` / `signal` / `versus` — скляна смуга-таймлайн; `mode: 'process'` — смуга тривалості росте до точки відліку, `'result'` — ✓ результат + пунктир до точки |
| `label`, `ref`, `note` | текст смуги: форма дієслова, точка відліку (NOW / lunch / Friday), наслідок |
| `spots: [[x%, y%]]` | пульсуючі кола на доказах (руки, калюжі, піт) |
| `stopped` | процес щойно зупинився — смуга заповнена, без «продовження» |
| `count`, `countLabel` | ✓-лічильник результату («3 books», «finished») |
| `reveal: 'after'` | ефект з’являється після правильної відповіді |
| `paint`, `rain`, `flicker`, `sweep`, `merge`, `scan` | атмосферні ефекти сцени |

## Як додати фото

1. Збережи файл сюди як `<назва>.webp` (16:9, бажано 1600×900, до 250 КБ).
2. У `lessons/ti-05.js` розкоментуй/допиши назву (без `.webp`) у масиві `PHOTOS` угорі файлу.
3. На зображеннях **не повинно бути тексту**.

## Персонаж

**Alex**, 15 років, темне волосся, темно-синє худі, джинси — як у Lesson 02–04. Реалістичний кінематографічний стиль, природна анатомія, без тексту.

## Опис кадрів (промпти)

| Файл | Де в уроці | Що в кадрі |
|---|---|---|
| `lesson05-cover.webp` | Екран 01 (замість фото L02), обкладинка | Alex inside Chrono Lab, surrounded by incomplete glowing timelines and a futuristic duration module that flickers; cinematic, no text, 16:9 |
| `exhausted-runner.webp` | 01 · Scenario A; 08 · Running | Tired athlete sitting on a park bench after running, breathing heavily, water bottle, realistic sweat, soft daylight |
| `wet-streets.webp` | 01 · Scenario B | Realistic city street just after rainfall, puddles, cloudy sky, reflections, rain has stopped |
| `dirty-mechanic.webp` | 01 · Scenario C | Female mechanic with oil-covered hands beside a partially repaired engine, workshop lighting |
| `painted-wall-result.webp` | 02 · Scenario 1; 08 · Painting A | A completely and evenly painted wall, roller resting on a clean tray |
| `painting-process.webp` | 02 · Scenario 2; 08 · Painting B | Alex painting a wall, paint on his hoodie, several sections still unpainted |
| `lens-combination.webp` | 02 · банер | Golden Perfect lens and teal Continuous lens as holograms merging above the Chrono Compass |
| `present-experiment.webp` | 04 · банер | Exhausted scientist (Dr Rao, woman, 30s) at a futuristic lab desk, screens with unfinished research |
| `past-blackout.webp` | 05 · банер | Chrono Lab during a power outage, red emergency lights, Alex examining a holographic recording |
| `past-runner.webp` | 05 · Case 1; 08 · Running A | Exhausted runner in a past-event reconstruction (slightly desaturated, violet tint) |
| `past-rain.webp` | 05 · Case 2 | Wet ground and grass after a night of rain, early morning |
| `past-bus-stop.webp` | 05 · Case 3 | Frustrated teenage girl waiting at a bus stop, looking at her watch |
| `past-computer.webp` | 05 · Case 4 | Overheating computer with a hot glowing case in a dim server corner |
| `future-projection.webp` | 06 · банер | Holographic projection of Chrono Lab several hours into the future, amber light |
| `reading-result.webp` | 08 · Reading A | A completed stack of three books on a desk |
| `reading-process.webp` | 08 · банер, Reading B | Teenager reading beside a window in afternoon light |
| `final-calibration.webp` | 10 · банер/інтро | Alex before the Chrono Compass, three glowing duration fragments (violet, cyan, amber) floating around it |
| `duration-restored.webp` | Lesson Complete | The fully restored Chrono Compass glowing, all portals lit, calm triumphant mood |

Додаткові (вже додані): `lesson05-engine`, `lesson05-signals`, `lesson05-repair`, `lesson05-writing`, `lesson05-models`.

## Необов’язкове вступне відео (6–8 с)

1. Збережи як `assets/l05/lesson05-intro.mp4` (H.264, 1280×720 або 1920×1080, без звуку або тихо).
2. У `lessons/ti-05.js` встанови `var VIDEO = true;`.
3. На першому екрані з’явиться кнопка **Watch the intro (8 s)**; відео не стартує саме, звук вимкнений; поверх відео — HTML-напис «DURATION MODULE OFFLINE».

Промпт:

> Cinematic photorealistic science-fiction shot inside a futuristic time laboratory. Alex (15, dark hair, navy hoodie) approaches a brass Chrono Compass. Holographic timelines flicker; a glowing module separates into three fragments (violet, cyan, amber) and the laboratory lighting subtly dims as the module fails. Slow camera move, no dialogue, no text, 16:9, 6–8 seconds.
