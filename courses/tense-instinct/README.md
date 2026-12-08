# Tense Instinct — інтерактивний курс усередині Inkwell

**Stop Translating. Start Thinking in English.** · A2–B1 · Teens 13–17 & Adults · 6 units · 10 lessons

## Як це підключено

| Файл | Роль |
|---|---|
| `courses/tense-instinct.js` | Метадані курсу й 10 уроків (`kind: 'interactive'`). Вантажиться разом з іншими курсами через `courses-index.js` |
| `courses/tense-instinct/*.jsx` | Код курсу. Вантажиться **лише при відкритті курсу**, компілюється Babel і кешується (`inkwell-mod:tense-instinct` у localStorage) |
| `courses/tense-instinct/ti.css` | Тема Midnight Academy (темна й світла), усі правила обмежені `.ti-root` |
| `courses/tense-instinct/lessons/` | Файли з контентом уроків: `ti-01.js` (The Big Picture), `ti-02.js` (Three Time Worlds), `ti-04.js` (The Perfect Connection); шаблон — `_template.js` |
| `courses/tense-instinct/ti-discovery.jsx` | Інтерактивні екрани Lesson 01 |
| `courses/tense-instinct/ti-worlds.jsx` | Інтерактивні екрани Lesson 02 (типи `tw-…`): Chrono Compass, Time Detective, Time Shift Lab, Broken Timeline, Roulette тощо |
| `courses/tense-instinct/assets/l02/` | Фото-сцени Lesson 02 (поки SVG-ілюстрації; список потрібних фото — `assets/l02/README.md`) |
| `courses/tense-instinct/ti-perfect.jsx` | Інтерактивні екрани Lesson 04 (типи `pf-…`): Reference Point Engine, drag & drop, Deadline Simulator, Timeline Repair, My Perfect Timeline тощо |
| `courses/tense-instinct/ti-perfect.css` | Стилі Lesson 04 (усе в `.ti-l04`). Підключається самим `ti-perfect.jsx`, спільний `ti.css` не змінено |
| `courses/tense-instinct/assets/l04/` | Фото й необов’язкове відео Lesson 04 (список кадрів і промпти — `assets/l04/README.md`) |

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

## Lesson 04 · The Perfect Connection

- Історія «The Broken Connection»: Chrono Compass знає КОЛИ й ЯК дивитися на дію, але втратив ЗВ’ЯЗКИ. Учень відновлює три модулі — Present / Past / Future Connection. 10 сцен + Mission Complete, ~45 хв.
- Головна модель: **Perfect = looking back from a reference point** (NOW → Present Perfect, момент у минулому → Past Perfect, момент у майбутньому → Future Perfect). Ситуація може бути завершеною, повторюваною або тривати до точки відліку.
- **Reference Point Engine** (`PfTimeline`): PAST · NOW · FUTURE, точка відліку, подія, Situation Bar, золотий зв’язок, стрілка «looking back». Маркери можна перетягувати (миша, дотик), рухати стрілками клавіатури або кнопками. NOW не рухається. Речення не генеруються — показуються лише заздалегідь перевірені правильні речення; якщо подія ПІСЛЯ точки відліку, система пояснює, чому це не Perfect.
- Drag & drop (`PfDropBoard`) — у Connect the Situation і What Happened First: перетягування або «натисни картку → натисни місце», × повертає картку.
- Пропуски й Challenge Mode перевіряються чесно: регістр, пробіли, прямі й «криві» апострофи, скорочення (I’ve = I have, hadn’t = had not, ’ll have = will have), кінцева пунктуація. **has ≠ have, saw ≠ seen** — не зливаються. Вільні речення (My Perfect Timeline) не оцінюються автоматично: чеклист самоперевірки, м’яка підказка про допоміжне дієслово й оцінка вчителя (✓ Good / ✎ Needs work).
- Teacher Mode: усі кроки відкриті, відповіді приховані до «Показати відповіді», у панелі вчителя — нові групи нотаток (Мета етапу, Типові помилки, Як пояснювати, Перехід, Час). Перемикачі на кожній сцені: Reset, Motion on/off (`inkwell-ti-l04-motion`, плюс системне prefers-reduced-motion), Sound.
- Прогрес: стан сцен — `lstate:ti-04`, завершення — `lesson:ti-04` у тій самій таблиці `tense_instinct_progress` (або в браузері, якщо таблиці немає). Модулі ONLINE = виконані сцени 04/05/06. «Restart this lesson» очищає лише Lesson 04.
- Урок завершується на Mission Complete (`completionCriteria.explicit`): усі сцени відвідано, ключові активності виконано, Instinct Challenge пройдено з будь-яким результатом. Досягнення «Perfect Instinct Unlocked» — лише з результатом 9/12 і вище.
- Фото: 14 кадрів (фони сцен 01–10 і 4 картки сцени 02) з анімаціями поверх (`PF_FX` у `ti-perfect.jsx`: імпульс «раніша подія → точка відліку»). Фінал поки з фото лабораторії Lesson 02, обкладинки ще немає. Деталі — `assets/l04/README.md`.

## Як додати урок

Дивись `lessons/_template.js`.
