/* ─────────────────────────────────────────────────────────────
 * Tense Instinct · Lesson 04 · The Perfect Connection
 * It’s not just about when. It’s about the connection.
 * A2–B1 (with scaffolding) · ~45 min · Teacher-Led + Self-Study
 *
 * Тут ЛИШЕ контент (дані): тексти, відповіді, пояснення, підказки,
 * переклади й нотатки вчителя. Інтерфейс — у ti-perfect.jsx (типи 'pf-…'),
 * стилі — у ti-perfect.css (усе обмежено .ti-l04).
 *
 * Історія «The Broken Connection»: Alex (15) і Chrono Compass. Прилад
 * знає КОЛИ (Lesson 02) і ЯК ми бачимо дію (Lesson 03), але втратив
 * ЗВ’ЯЗКИ між подіями. Три модулі: PRESENT / PAST / FUTURE CONNECTION.
 *
 * ГОЛОВНА МОДЕЛЬ: Perfect = looking back from a reference point.
 *   NOW → Present Perfect · PAST moment → Past Perfect · FUTURE moment → Future Perfect
 *   Ситуація може бути завершеною, повторюваною або тривати до точки відліку.
 *
 * ЗОБРАЖЕННЯ. Поки фото уроку немає, кожна сцена показує власну SVG-
 * ілюстрацію (без запитів до неіснуючих файлів). Брифінг і фінал уже
 * використовують фото лабораторії з Lesson 02. Щоб додати фото Lesson 04:
 * поклади файл у assets/l04/ (16:9, .webp) і допиши його назву (без .webp)
 * у PHOTOS нижче. Список кадрів і промпти — assets/l04/README.md.
 * ВІДЕО (необов’язкове): поклади assets/l04/lesson-04-intro.mp4 і встанови
 * VIDEO = true нижче. Без файлу урок працює повністю.
 *
 * ФОРМАТ ЗАВДАННЯ (кожне має сталий id — для прогресу й статистики):
 *   { id, type, prompt, promptUk, options:[{id,text,uk}], answer | accept,
 *     explanation, explanationUk, hint, hintUk, ref: 'now'|'past'|'future',
 *     level: 1–3, cat: граматична категорія }
 * ТАЙМЛАЙН (t: 0…100, NOW = 50, ліворуч — раніше):
 *   { ref: { t, label }, events: [{ t, label }], bar: { from, to, label },
 *     refEvent: true (точка відліку — подія в Past Simple) }
 * ───────────────────────────────────────────────────────────── */
(function () {
  var IMG = 'courses/tense-instinct/assets/l04/';
  var L02 = 'courses/tense-instinct/assets/l02/';
  var PHOTOS = [
    // 'lesson-04-cover' — обкладинки ще немає; 'lesson-04-complete' — поки фото лабораторії з Lesson 02
    'lesson-04-mission', 'lesson-04-mystery', 'lesson-04-reference-lab',
    'lesson-04-present', 'lesson-04-past', 'lesson-04-future', 'lesson-04-three-connections',
    'lesson-04-repair', 'lesson-04-personal-timeline', 'lesson-04-challenge',
    // картки сцени 02 (The Perfect Mystery)
    'lesson-04-card-key-yesterday', 'lesson-04-card-door-now', 'lesson-04-card-robot-yesterday', 'lesson-04-card-robot-now',
  ];
  var VIDEO = false; // true — коли assets/l04/lesson-04-intro.mp4 завантажено
  function photo(name) { return PHOTOS.indexOf(name) >= 0 ? IMG + name + '.webp' : null; }
  // Анімації поверх фото — PF_FX у ti-perfect.jsx (за назвою файлу).
  // art: варіант SVG-ілюстрації (portals | timeline | door | clock | robot | archive | circle | console | memories)
  // tint: past | present | future | gold — колір світла сцени
  function bd(name, art, tint, alt, fallback) {
    return { image: photo(name) || fallback || null, art: art, tint: tint, alt: alt };
  }
  function tl(ref, events, extra) {
    var o = { ref: ref, events: events || [] };
    if (extra) for (var k in extra) o[k] = extra[k];
    return o;
  }
  var NOW = { t: 50, label: 'NOW' };
  var REF_OPTS = [
    { id: 'now', text: 'NOW', uk: 'зараз' },
    { id: 'past', text: 'A past moment', uk: 'момент у минулому' },
    { id: 'future', text: 'A future moment', uk: 'момент у майбутньому' },
  ];
  var CONN_OPTS = [
    { id: 'now', text: 'Present Connection', uk: 'зв’язок із теперішнім' },
    { id: 'past', text: 'Past Connection', uk: 'зв’язок із минулим' },
    { id: 'future', text: 'Future Connection', uk: 'зв’язок із майбутнім' },
  ];
  var AB = function (a, b) { return [{ id: 'a', key: 'A', text: a }, { id: 'b', key: 'B', text: b }]; };
  var ABC = function (a, b, c) { return [{ id: 'a', key: 'A', text: a }, { id: 'b', key: 'B', text: b }, { id: 'c', key: 'C', text: c }]; };
  // Три рівні підказок (Self-Study) — однакові для всіх складних завдань
  var LADDER = [
    { en: 'Find the reference point.', uk: 'Знайди точку відліку.' },
    { en: 'Are we looking back from now, the past, or the future?', uk: 'Ми дивимося назад від «зараз», від минулого чи від майбутнього?' },
    { en: 'Choose the correct auxiliary and add V3.', uk: 'Обери правильне допоміжне дієслово й додай V3.' },
  ];

  window.INKWELL.tiLessons = window.INKWELL.tiLessons || {};
  window.INKWELL.tiLessons['ti-04'] = {
    id: 'ti-04',
    title: 'The Perfect Connection',
    subtitle: 'It’s not just about when. It’s about the connection.',
    level: 'A2–B1',
    objectives: [
      'Understand the general meaning of the Perfect Aspect: looking back from a reference point.',
      'Identify the reference point in a situation.',
      'Understand the connection between an earlier situation and a reference point.',
      'Distinguish Present Perfect, Past Perfect and Future Perfect.',
      'Build basic Perfect structures: have / has / had / will have + V3.',
      'Choose the correct Perfect tense from the context.',
      'Understand that Perfect does not always describe a completed action.',
      'Use Perfect tenses to talk about your own life.',
    ],
    estimatedDuration: 45,
    completionCriteria: { explicit: true },
    ladder: LADDER,
    glossary: [
      { term: 'Reference point', en: 'the moment we look back from', uk: 'Точка відліку — момент, від якого ми дивимося назад.' },
      { term: 'Past participle (V3)', en: 'the third form of a verb: finished, lost, seen', uk: 'Дієприкметник минулого часу — третя форма дієслова.' },
      { term: 'Auxiliary', en: 'the helper verb: have / has / had / will have', uk: 'Допоміжне дієслово: have / has / had / will have.' },
    ],
    modules: [
      { key: 'present', label: 'Present Connection', screen: 's04' },
      { key: 'past', label: 'Past Connection', screen: 's05' },
      { key: 'future', label: 'Future Connection', screen: 's06' },
    ],
    images: { cover: photo('lesson-04-cover') },
    screens: [

      /* ═══ 01 · MISSION BRIEFING ═══ */
      { id: 's01', type: 'pf-briefing', section: 'Mission', title: 'Mission Briefing', minutes: 2, scene: 1,
        content: {
          kicker: 'Tense Instinct · Lesson 04 · The Perfect Connection',
          heading: 'The Perfect Connection',
          subtitle: 'It’s not just about when. It’s about the connection.',
          subtitleUk: 'Справа не лише в тому, КОЛИ. Справа у ЗВ’ЯЗКУ.',
          backdrop: bd('lesson-04-mission', 'portals', 'gold', 'Three glowing glass capsules — violet, cyan and amber — in a dark laboratory, with the brass Chrono Compass in front. The golden dashed connections between them are broken.', L02 + 'lab-broken.webp'),
          video: VIDEO ? { src: IMG + 'lesson-04-intro.mp4', poster: photo('lesson-04-cover') || photo('lesson-04-mission') || L02 + 'lab-broken.webp', alt: 'Intro video: the golden connections between three time portals break, and the Chrono Compass malfunctions. No dialogue.' } : null,
          status: [
            { id: 'scan', label: 'SYSTEM SCANNING…', state: 'scan' },
            { id: 'loc', label: 'TIME LOCATION', state: 'online' },
            { id: 'simple', label: 'SIMPLE LENS', state: 'online' },
            { id: 'cont', label: 'CONTINUOUS LENS', state: 'online' },
            { id: 'perfect', label: 'PERFECT CONNECTION', state: 'offline' },
          ],
          error: 'CONNECTION ERROR DETECTED',
          dialogue: [
            { en: 'Something is wrong with the Chrono Compass.', uk: 'З Chrono Compass щось не так.' },
            { en: 'It knows when things happen.', uk: 'Він знає, КОЛИ щось відбувається.' },
            { en: 'It knows how to look at events.', uk: 'Він знає, ЯК дивитися на події.' },
            { en: 'But it doesn’t understand how events are connected.', uk: 'Але він не розуміє, як події пов’язані між собою.' },
            { en: 'We need to restore the missing connections.', uk: 'Нам треба відновити втрачені зв’язки.' },
          ],
          mission: 'Restore the three Perfect Connections.',
          missionUk: 'Віднови три зв’язки Perfect.',
          warmup: {
            id: 'w1',
            prompt: 'Can something that happened yesterday be important today?',
            promptUk: 'Чи може те, що сталося вчора, бути важливим сьогодні?',
            options: [
              { id: 'yes', text: 'Yes, definitely.', uk: 'Так, звісно.', reply: 'Exactly. Let’s see an example.', replyUk: 'Саме так. Подивімося на приклад.' },
              { id: 'some', text: 'Sometimes.', uk: 'Іноді.', reply: 'Good thinking. Let’s look at a time when it is.', replyUk: 'Слушна думка. Подивімося, коли так буває.' },
              { id: 'no', text: 'No, never.', uk: 'Ні, ніколи.', reply: 'Hmm… let’s test that idea with Alex.', replyUk: 'Хм… перевірмо цю думку разом з Alex.' },
            ],
            situation: [
              { en: 'Yesterday, Alex lost his key.', uk: 'Учора Alex загубив свій ключ.', when: 'Yesterday' },
              { en: 'Today, he cannot open the laboratory door.', uk: 'Сьогодні він не може відчинити двері лабораторії.', when: 'Today' },
            ],
            alex: [
              { en: 'The action happened yesterday. But the problem exists now.', uk: 'Дія сталася вчора. Але проблема існує зараз.' },
              { en: 'That’s the connection we need to understand.', uk: 'Саме цей зв’язок нам і треба зрозуміти.' },
            ],
          },
          cta: 'START THE MISSION',
        },
        teacher: {
          objective: ['Занурити учнів в історію й без правил викликати ідею: минула дія може мати значення ЗАРАЗ.'],
          script: ['“Something is wrong with the Chrono Compass. It knows WHEN. It knows HOW we look at an action. But it doesn’t understand how events are connected.”', '“Let’s start with a question…”'],
          prompts: ['Can something that happened yesterday be important today?', 'Can you think of an example from your life?'],
          expected: ['Будь-яка відповідь приймається — це питання на думку, а не тест.', 'Приклади учнів: I broke my phone yesterday — it doesn’t work today. I forgot my homework — the teacher is angry now.'],
          mistakes: ['Учні можуть одразу казати «Present Perfect = завершена дія». Не виправляйте ще — це правило ми свідомо замінимо моделлю «погляд назад від точки відліку».'],
          tips: ['Не називайте час Present Perfect на цьому етапі. Говоріть мовою історії: action / problem / connection.', 'Анімацію статусу можна пропустити кнопкою «Show all».'],
          transition: ['“The action happened yesterday, but the problem exists NOW. Let’s investigate this connection.” → Next.'],
          timing: ['~2 хв'],
        } },

      /* ═══ 02 · THE PERFECT MYSTERY ═══ */
      { id: 's02', type: 'pf-mystery', section: 'Discover', title: 'The Perfect Mystery', minutes: 4, scene: 2,
        content: {
          kicker: 'Scene 02 · Discover',
          subtitle: 'Two sentences. The same action. A different connection.',
          subtitleUk: 'Два речення. Та сама дія. Різний зв’язок.',
          backdrop: bd('lesson-04-mystery', 'door', 'present', 'A locked laboratory door with a glowing blue frame. The card reader shows a red light, and only the outline of a missing key is left on the floor.'),
          steps: ['The lost key', 'The robot', 'The formula', 'Discovery'],
          cmp1: {
            cards: [
              { id: 'a', label: 'Sentence A', tense: 'Past Simple', text: 'I lost my key yesterday.', hl: ['lost', 'yesterday'], uk: 'Я загубив ключ учора.', art: 'key-yesterday', image: photo('lesson-04-card-key-yesterday'), alt: 'A golden key lies on the floor; dashed lines show how it fell. A calendar with a tick marks yesterday.', caption: 'Yesterday: the key falls out of Alex’s pocket.', captionUk: 'Учора: ключ випадає з кишені Alex.' },
              { id: 'b', label: 'Sentence B', tense: 'Present Perfect', text: 'I’ve lost my key.', hl: ['’ve lost'], uk: 'Я загубив ключ (і тепер його немає).', art: 'door-now', image: photo('lesson-04-card-door-now'), alt: 'A young man stands in front of a locked laboratory door and wonders what to do. The card reader shows a red light.', caption: 'Now: Alex is standing at a locked door. No key.', captionUk: 'Зараз: Alex стоїть перед зачиненими дверима. Ключа немає.' },
            ],
            questions: [
              { id: 'm1', prompt: 'Did both actions happen before now?', promptUk: 'Обидві дії сталися до теперішнього моменту?', options: [{ id: 'yes', text: 'Yes' }, { id: 'no', text: 'No' }], answer: 'yes',
                hint: 'Was the key lost in the future?', hintUk: 'Хіба ключ загубиться в майбутньому?',
                explanation: 'Yes. In both sentences Alex lost the key before now.', explanationUk: 'Так. В обох реченнях Alex загубив ключ до «зараз».', level: 1, cat: 'meaning' },
              { id: 'm2', prompt: 'Which sentence tells us WHEN it happened?', promptUk: 'Яке речення каже, КОЛИ це сталося?', options: AB('Sentence A', 'Sentence B'), answer: 'a',
                hint: 'Look for a time word.', hintUk: 'Пошукай слово часу.',
                explanation: 'Sentence A has a finished time: “yesterday”.', explanationUk: 'У реченні A є завершений час: «yesterday».', level: 1, cat: 'meaning' },
              { id: 'm3', prompt: 'Which sentence focuses on the PRESENT problem?', promptUk: 'Яке речення зосереджене на проблемі ЗАРАЗ?', options: AB('Sentence A', 'Sentence B'), answer: 'b',
                hint: 'Which sentence matches the picture of the locked door?', hintUk: 'Яке речення пасує до картинки із зачиненими дверима?',
                explanation: 'Sentence B. The speaker is thinking about now: no key, the door is locked.', explanationUk: 'Речення B. Мовець думає про «зараз»: ключа немає, двері зачинені.', level: 2, cat: 'meaning' },
              { id: 'm4', prompt: 'Which sentence creates a connection with NOW?', promptUk: 'Яке речення створює зв’язок із «ЗАРАЗ»?', options: AB('Sentence A', 'Sentence B'), answer: 'b',
                hint: 'The connection links an earlier action with the present situation.', hintUk: 'Зв’язок поєднує попередню дію з теперішньою ситуацією.',
                explanation: 'Sentence B: an earlier action (losing the key) + the present situation (no key now).', explanationUk: 'Речення B: попередня дія (загубив ключ) + теперішня ситуація (ключа немає зараз).', level: 2, cat: 'meaning' },
            ],
            tl: { a: tl(NOW, [{ t: 30, label: 'lose the key' }], { ruler: 'yesterday', noConnection: true }), b: tl(NOW, [{ t: 30, label: 'lose the key' }]) },
          },
          cmp2: {
            cards: [
              { id: 'a', label: 'Sentence A', tense: 'Past Simple', text: 'Alex repaired the robot yesterday.', hl: ['repaired', 'yesterday'], uk: 'Alex полагодив робота вчора.', art: 'robot-yesterday', image: photo('lesson-04-card-robot-yesterday'), alt: 'A small robot on a workbench with a wrench and a calendar: the repair work happened yesterday.', caption: 'A past event: yesterday, in the workshop.', captionUk: 'Подія в минулому: учора, у майстерні.' },
              { id: 'b', label: 'Sentence B', tense: 'Present Perfect', text: 'Alex has repaired the robot.', hl: ['has repaired'], uk: 'Alex полагодив робота (і зараз він працює).', art: 'robot-now', image: photo('lesson-04-card-robot-now'), alt: 'The repaired robot glows and sends out signals. It is working now.', caption: 'Now: the robot is working.', captionUk: 'Зараз: робот працює.' },
            ],
            questions: [
              { id: 'm5', prompt: 'Sentence A — what is the speaker interested in?', promptUk: 'Речення A — що цікавить мовця?', options: AB('The specific past time', 'The connection with the present'), answer: 'a',
                hint: 'Sentence A says “yesterday”.', hintUk: 'У реченні A є «yesterday».',
                explanation: 'Sentence A focuses on a past event and when it happened.', explanationUk: 'Речення A зосереджене на події в минулому і на тому, коли вона сталася.', level: 2, cat: 'meaning' },
              { id: 'm6', prompt: 'Sentence B — what is the speaker interested in?', promptUk: 'Речення B — що цікавить мовця?', options: AB('The specific past time', 'The connection with the present'), answer: 'b',
                hint: 'Sentence B has no time word. Look at the picture: what is true now?', hintUk: 'У реченні B немає слова часу. Подивися на картинку: що правда зараз?',
                explanation: 'Sentence B connects an earlier event with the present situation: the robot works now.', explanationUk: 'Речення B пов’язує попередню подію з теперішньою ситуацією: робот працює зараз.', level: 2, cat: 'meaning' },
            ],
            note: 'Careful! Sentence A doesn’t say the robot is broken now. It may still work. The difference is the speaker’s focus: a past time (A) or a connection with now (B).',
            noteUk: 'Обережно! Речення A не означає, що робот зараз зламаний. Він, можливо, працює. Різниця — у фокусі мовця: час у минулому (A) чи зв’язок із «зараз» (B).',
          },
          formula: {
            id: 'm7', prompt: 'Perfect = Earlier Situation + ________', promptUk: 'Perfect = попередня ситуація + ________',
            options: [{ id: 'random', text: 'A random time', uk: 'випадковий час' }, { id: 'ref', text: 'A reference point', uk: 'точка відліку' }, { id: 'now', text: 'An action happening right now', uk: 'дія, що відбувається просто зараз' }, { id: 'habit', text: 'A habit', uk: 'звичка' }],
            answer: 'ref', hint: 'In Sentence B, we looked back from NOW. NOW was our… ?', hintUk: 'У реченні B ми дивилися назад від «ЗАРАЗ». «Зараз» було нашою… ?',
            explanation: 'Yes! A reference point — the moment we look back from.', explanationUk: 'Так! Точка відліку — момент, від якого ми дивимося назад.', level: 2, cat: 'concept',
          },
          discovery: {
            title: 'Perfect means looking back from a reference point.',
            text: 'It’s about what happened, what has been true, or what has existed before or up to that point.',
            uk: 'Perfect означає, що ми дивимося назад від певної точки відліку. Ідеться про те, що сталося, що було правдою або що існувало до цієї точки (або аж до неї).',
          },
        },
        teacher: {
          objective: ['Учні самі відкривають ідею Perfect: попередня ситуація + точка відліку. Правило — лише в кінці.'],
          script: ['“Look at two sentences. Same action — Alex lost his key. What’s the difference?”'],
          prompts: ['Did both actions happen before now?', 'Which sentence tells us when?', 'Which sentence is about the problem now?', 'What is the speaker interested in — the time or the connection?'],
          expected: ['1 — Yes. 2 — A. 3 — B. 4 — B.', 'Robot: A — the specific past time; B — the connection with the present.', 'Formula: A reference point.'],
          mistakes: ['«Past Simple — це коли дія вже не важлива зараз». Неправда: «I lost my key yesterday» теж може мати наслідки. Різниця — у фокусі й перспективі мовця.', '«Present Perfect — це завжди результат». На наступних екранах побачимо досвід і стан, що триває.'],
          tips: ['Тримайте назви часів прихованими, доки учні не дадуть відповіді (картки показують їх після кроку).', 'Ключова фраза для дошки: Perfect = looking back from a reference point.', 'Переклад відкриття — кнопка «Show translation» або перемикач UA.'],
          transition: ['“If Perfect means looking back from a point — can this point move?” → Reference Point Lab.'],
          timing: ['~4 хв: 1,5 хв — ключ, 1 хв — робот, 1,5 хв — формула й відкриття.'],
        } },

      /* ═══ 03 · REFERENCE POINT LAB ═══ */
      { id: 's03', type: 'pf-reflab', section: 'Discover', title: 'Reference Point Lab', minutes: 6, scene: 3,
        content: {
          kicker: 'Scene 03 · The Reference Point Engine',
          subtitle: 'Move the reference point. Watch the connection.',
          subtitleUk: 'Переміщуй точку відліку. Стеж за зв’язком.',
          backdrop: bd('lesson-04-reference-lab', 'timeline', 'gold', 'A holographic timeline: violet past, a bright NOW line and amber future. Golden arcs connect earlier moments to later points.'),
          steps: ['Three reference points', 'Free exploration', 'Mini challenge'],
          model: { en: 'Earlier situation → Reference point', uk: 'Попередня ситуація → точка відліку' },
          modelNote: 'Time goes left → right. But Perfect LOOKS BACK ← from the reference point.',
          modelNoteUk: 'Час іде зліва направо. Але Perfect ДИВИТЬСЯ НАЗАД ← від точки відліку.',
          states: [
            { key: 'past', button: 'PAST REFERENCE', tense: 'Past Perfect', aux: 'had', v3: 'finished',
              sentence: 'Alex had finished the experiment before Mia arrived.', hl: ['had finished'], refHl: 'Mia arrived', uk: 'Alex закінчив експеримент до того, як прийшла Mia.',
              earlier: 'Alex finishes the experiment.', earlierUk: 'Alex закінчує експеримент.', refLabel: 'Mia arrives', refLabelUk: 'приходить Mia',
              explanation: 'We are looking back from a past moment.', explanationUk: 'Ми дивимося назад від моменту в минулому.',
              detail: 'Both events are in the past. “Mia arrived” is our reference point.', detailUk: 'Обидві події — у минулому. «Mia arrived» — наша точка відліку.',
              tl: tl({ t: 36, label: 'Mia arrives' }, [{ t: 20, label: 'finish the experiment' }], { refEvent: true }) },
            { key: 'now', button: 'PRESENT REFERENCE', tense: 'Present Perfect', aux: 'has', v3: 'finished',
              sentence: 'Alex has finished the experiment.', hl: ['has finished'], uk: 'Alex закінчив експеримент (результат є зараз).',
              earlier: 'Alex finishes the experiment.', earlierUk: 'Alex закінчує експеримент.', refLabel: 'NOW', refLabelUk: 'ЗАРАЗ',
              explanation: 'The experiment happened before now. We are interested in its connection with the present.', explanationUk: 'Експеримент відбувся до «зараз». Нас цікавить його зв’язок із теперішнім.',
              detail: 'The reference point is NOW.', detailUk: 'Точка відліку — ЗАРАЗ.',
              tl: tl(NOW, [{ t: 32, label: 'finish the experiment' }]) },
            { key: 'future', button: 'FUTURE REFERENCE', tense: 'Future Perfect', aux: 'will have', v3: 'finished',
              sentence: 'Alex will have finished the experiment by 8 p.m.', hl: ['will have finished'], refHl: 'by 8 p.m.', uk: 'Alex закінчить експеримент до 20:00.',
              earlier: 'Finishing the experiment.', earlierUk: 'Завершення експерименту.', refLabel: '8 p.m.', refLabelUk: '20:00',
              explanation: 'We are looking back from an imagined future moment.', explanationUk: 'Ми дивимося назад від уявного моменту в майбутньому.',
              detail: 'Imagine it’s 8 p.m. Look back: the experiment is already finished.', detailUk: 'Уяви, що вже 20:00. Подивися назад: експеримент уже закінчено.',
              tl: tl({ t: 84, label: '8 p.m.' }, [{ t: 68, label: 'finish the experiment' }]) },
          ],
          explore: {
            intro: 'Drag the markers or use the buttons. NOW stays fixed.',
            introUk: 'Перетягуй позначки або користуйся кнопками. «ЗАРАЗ» не рухається.',
            kinds: [{ id: 'event', label: 'Single event', uk: 'одна подія' }, { id: 'bar', label: 'Continuing situation', uk: 'ситуація, що триває' }],
            refLabels: { past: 'Mia arrives', now: 'NOW', future: '8 p.m.' },
            eventLabels: { event: 'finish the experiment', bar: 'be in the lab' },
            sentences: {
              'now-event': { tense: 'Present Perfect', text: 'Alex has finished the experiment.', hl: ['has finished'], uk: 'Alex закінчив експеримент.', why: 'Looking back from NOW: the experiment is complete before now.', whyUk: 'Погляд назад від «зараз»: експеримент завершено до теперішнього моменту.' },
              'now-bar': { tense: 'Present Perfect', text: 'Alex has been in the lab since 9 a.m.', hl: ['has been'], uk: 'Alex у лабораторії з 9 ранку (і досі там).', why: 'The situation started before now and continues up to now.', whyUk: 'Ситуація почалася до «зараз» і триває аж до теперішнього моменту.' },
              'past-event': { tense: 'Past Perfect', text: 'Alex had finished the experiment before Mia arrived.', hl: ['had finished'], uk: 'Alex закінчив експеримент до приходу Mia.', why: 'Looking back from a past moment: Mia’s arrival.', whyUk: 'Погляд назад від моменту в минулому: приходу Mia.' },
              'past-bar': { tense: 'Past Perfect', text: 'Alex had been in the lab for hours when Mia arrived.', hl: ['had been'], uk: 'Alex був у лабораторії вже кілька годин, коли прийшла Mia.', why: 'The situation continued up to a past moment.', whyUk: 'Ситуація тривала аж до моменту в минулому.' },
              'future-event': { tense: 'Future Perfect', text: 'Alex will have finished the experiment by 8 p.m.', hl: ['will have finished'], uk: 'Alex закінчить експеримент до 20:00.', why: 'Looking back from a future moment: 8 p.m.', whyUk: 'Погляд назад від моменту в майбутньому: 20:00.' },
              'future-bar': { tense: 'Future Perfect', text: 'By 8 p.m., Alex will have been in the lab all day.', hl: ['will have been'], uk: 'До 20:00 Alex пробуде в лабораторії весь день.', why: 'The situation continues up to a future moment.', whyUk: 'Ситуація триватиме аж до моменту в майбутньому.' },
            },
            beforeNowNote: 'The experiment is already finished NOW. From now, Alex would usually just say: “I’ve finished it.” Future Perfect is most useful for things still ahead of us.',
            beforeNowNoteUk: 'Експеримент уже закінчено ЗАРАЗ. Тож Alex сказав би просто: «I’ve finished it.» Future Perfect найкорисніший для того, що ще попереду.',
            invalid: 'The situation is AFTER the reference point. Perfect looks back, so the earlier situation must come before the reference point. Move it to the left.',
            invalidUk: 'Ситуація розташована ПІСЛЯ точки відліку. Perfect дивиться назад, тож попередня ситуація має бути перед точкою відліку. Пересунь її ліворуч.',
          },
          mini: [
            { id: 'r1', sentence: 'I have cleaned my room.', hl: ['have cleaned'], uk: 'Я прибрав свою кімнату.', prompt: 'Where is the reference point?', promptUk: 'Де точка відліку?', options: REF_OPTS, answer: 'now', ref: 'now', level: 1, cat: 'reference',
              hint: 'have / has + V3 → we look back from…', hintUk: 'have / has + V3 → ми дивимося назад від…',
              explanation: 'NOW. Present Perfect looks back from the present.', explanationUk: 'ЗАРАЗ. Present Perfect дивиться назад від теперішнього.',
              tl: tl(NOW, [{ t: 30, label: 'clean my room' }]) },
            { id: 'r2', sentence: 'I had cleaned my room before my friends arrived.', hl: ['had cleaned'], uk: 'Я прибрав кімнату до того, як прийшли друзі.', prompt: 'Where is the reference point?', promptUk: 'Де точка відліку?', options: REF_OPTS, answer: 'past', ref: 'past', level: 1, cat: 'reference',
              hint: 'When did the friends arrive?', hintUk: 'Коли прийшли друзі?',
              explanation: 'A past moment: when my friends arrived.', explanationUk: 'Момент у минулому: коли прийшли друзі.',
              tl: tl({ t: 34, label: 'friends arrive' }, [{ t: 18, label: 'clean my room' }], { refEvent: true }) },
            { id: 'r3', sentence: 'I will have cleaned my room by tomorrow morning.', hl: ['will have cleaned'], uk: 'Я приберу кімнату до завтрашнього ранку.', prompt: 'Where is the reference point?', promptUk: 'Де точка відліку?', options: REF_OPTS, answer: 'future', ref: 'future', level: 1, cat: 'reference',
              hint: 'Look at “by tomorrow morning”.', hintUk: 'Подивися на «by tomorrow morning».',
              explanation: 'A future moment: tomorrow morning.', explanationUk: 'Момент у майбутньому: завтрашній ранок.',
              tl: tl({ t: 84, label: 'tomorrow morning' }, [{ t: 68, label: 'clean my room' }]) },
          ],
          takeaway: 'The reference point changes. The Perfect idea stays the same.',
          takeawayUk: 'Точка відліку змінюється. Ідея Perfect лишається тією самою.',
        },
        teacher: {
          objective: ['Показати, що Perfect — одна ідея з трьома точками відліку: NOW, момент у минулому, момент у майбутньому.'],
          script: ['“Here is our Reference Point Engine. Time moves left to right. But Perfect looks BACK from a reference point.”', '“Press PRESENT REFERENCE. Where is the reference point? What do we look back at?”'],
          prompts: ['Where is the reference point now?', 'What is the earlier situation?', 'What changes when the reference point moves? What stays the same?', 'Free exploration: “Put the event AFTER the reference point. What happens? Why?”'],
          expected: ['Present: NOW; Past: Mia arrives; Future: 8 p.m.', 'Змінюється допоміжне дієслово (has → had → will have); V3 (finished) лишається.', 'Mini challenge: 1 — NOW, 2 — a past moment, 3 — a future moment.'],
          mistakes: ['Учні плутають хронологію і перспективу: стрілка «looking back» іде справа наліво, а час — зліва направо.', '«Past Perfect — це дуже давнє минуле». Ні: це погляд назад від моменту в минулому, хоч би й учорашнього.'],
          tips: ['Покажіть на екрані «Earlier situation → Reference point», потім проведіть рукою назад від точки відліку.', 'У режимі вільного дослідження речення не генеруються: система показує лише заздалегідь перевірені правильні речення.', 'Тривалі дії можуть також бути в Perfect Continuous — це окрема тема наступних уроків.'],
          transition: ['“The reference point changes. The Perfect idea stays the same. Let’s repair the first module — the Present Connection.”'],
          timing: ['~6 хв: 2 хв — три стани, 2 хв — вільне дослідження, 2 хв — міні-челендж.'],
        } },

      /* ═══ 04 · THE PRESENT CONNECTION ═══ */
      { id: 's04', type: 'pf-present', section: 'Connections', title: 'The Present Connection', minutes: 5, scene: 4, module: 'present',
        content: {
          kicker: 'Scene 04 · Module 1 · Present Connection',
          subtitle: 'Present Perfect = looking back from NOW.',
          subtitleUk: 'Present Perfect = погляд назад від «ЗАРАЗ».',
          backdrop: bd('lesson-04-present', 'robot', 'present', 'A small robot on a glowing platform. A golden line connects an earlier task panel to the robot, which is working now.'),
          steps: ['Build it', 'Three connections', 'Connect the situation', 'Choose the focus'],
          dialogue: [
            { en: 'Let’s start with the present.', uk: 'Почнімо з теперішнього.' },
            { en: 'Sometimes we look back because something before now is important to us now.', uk: 'Іноді ми дивимося назад, бо щось, що було до «зараз», важливе для нас зараз.' },
          ],
          builder: {
            formula: ['Subject', 'have / has', 'V3'],
            subjects: [
              { id: 'I', text: 'I', aux: 'have', short: 'I’ve' }, { id: 'You', text: 'You', aux: 'have', short: 'You’ve' }, { id: 'We', text: 'We', aux: 'have', short: 'We’ve' }, { id: 'They', text: 'They', aux: 'have', short: 'They’ve' },
              { id: 'He', text: 'He', aux: 'has', short: 'He’s' }, { id: 'She', text: 'She', aux: 'has', short: 'She’s' }, { id: 'It', text: 'It', aux: 'has', short: 'It’s' }, { id: 'Alex', text: 'Alex', aux: 'has', short: null },
            ],
            verbs: [{ base: 'finish', v3: 'finished' }, { base: 'lose', v3: 'lost' }, { base: 'see', v3: 'seen' }, { base: 'break', v3: 'broken' }, { base: 'visit', v3: 'visited' }],
            note: 'I / You / We / They → have · He / She / It → has',
            noteUk: 'I / You / We / They → have · He / She / It (і одна особа: Alex) → has',
          },
          connections: [
            { id: 'A', title: 'Present result', titleUk: 'Результат зараз', sentence: 'I’ve broken my phone.', hl: ['’ve broken'], uk: 'Я розбив телефон.', meaning: 'The phone doesn’t work now.', meaningUk: 'Телефон зараз не працює.', icon: 'phone',
              tl: tl(NOW, [{ t: 30, label: 'break my phone' }], { resultLabel: 'broken phone' }) },
            { id: 'B', title: 'Life experience', titleUk: 'Життєвий досвід', sentence: 'I’ve visited Italy three times.', hl: ['’ve visited'], uk: 'Я тричі був в Італії.', meaning: 'These experiences are part of my life up to now.', meaningUk: 'Цей досвід — частина мого життя аж до «зараз».', icon: 'plane',
              tl: tl(NOW, [{ t: 12, label: '1' }, { t: 24, label: '2' }, { t: 38, label: '3' }], { lifeSpan: { from: 4, label: 'my life up to now' } }) },
            { id: 'C', title: 'Continuing situation', titleUk: 'Ситуація триває', sentence: 'I’ve lived here for five years.', hl: ['’ve lived'], uk: 'Я живу тут уже п’ять років.', meaning: 'I started living here five years ago, and I still live here.', meaningUk: 'Я почав тут жити п’ять років тому — і досі тут живу.', icon: 'home',
              tl: tl(NOW, [], { bar: { from: 14, label: 'live here', fromLabel: '5 years ago', continues: true } }) },
          ],
          notFinished: 'Perfect does not always mean finished.',
          notFinishedUk: 'Perfect не завжди означає «завершено».',
          match: {
            id: 'match', prompt: 'Connect each situation with the right explanation.', promptUk: 'Поєднай кожну ситуацію з правильним поясненням.',
            items: [
              { id: 'p1', text: 'I’ve lost my wallet.' },
              { id: 'p2', text: 'She’s tried sushi.' },
              { id: 'p3', text: 'We’ve known each other for six years.' },
              { id: 'p4', text: 'He’s finished his homework.' },
            ],
            targets: [
              { id: 't1', text: 'The speaker doesn’t have the wallet now.', uk: 'У мовця зараз немає гаманця.' },
              { id: 't2', text: 'She has this life experience.', uk: 'У неї є такий життєвий досвід.' },
              { id: 't3', text: 'We are still connected by a continuing relationship.', uk: 'Нас досі пов’язують стосунки, що тривають.' },
              { id: 't4', text: 'The homework is complete now.', uk: 'Домашнє завдання зараз виконане.' },
            ],
            answer: { p1: 't1', p2: 't2', p3: 't3', p4: 't4' },
            explanations: { p3: 'We met six years ago, and we still know each other. The relationship continues up to now — it is not finished!', p3Uk: 'Ми познайомилися шість років тому — і досі знайомі. Стосунки тривають до «зараз» — вони не завершені!' },
            hint: 'Ask: Is it a result now? An experience? Or is it still continuing?', hintUk: 'Запитай себе: це результат зараз? Досвід? Чи ситуація досі триває?',
            ref: 'now', level: 2, cat: 'present-meaning',
          },
          focus: [
            { id: 'f1', prompt: 'Alex can’t enter the laboratory. He ______.', promptUk: 'Alex не може зайти до лабораторії. Він ______.', options: AB('lost his key yesterday', 'has lost his key'), answer: 'b', ref: 'now', level: 2, cat: 'choice',
              hint: 'Which answer connects the action with the problem NOW?', hintUk: 'Яка відповідь пов’язує дію з проблемою ЗАРАЗ?',
              explanation: '“Has lost” focuses on the present result: no key now. (“Lost his key yesterday” is also correct English, but it focuses on WHEN.)', explanationUk: '«Has lost» зосереджене на результаті зараз: ключа немає. («Lost his key yesterday» — теж правильна англійська, але фокус там на тому, КОЛИ.)' },
            { id: 'f2', prompt: 'I ______ Paris in 2023.', promptUk: 'Я ______ Париж у 2023 році.', options: AB('visited', 'have visited'), answer: 'a', ref: 'past', level: 2, cat: 'choice',
              hint: 'Is “in 2023” a finished time?', hintUk: '«In 2023» — це завершений час?',
              explanation: '“In 2023” is a specific finished past time, so we use Past Simple: “I visited Paris in 2023.”', explanationUk: '«In 2023» — конкретний завершений час у минулому, тому — Past Simple: «I visited Paris in 2023».' },
            { id: 'f3', prompt: 'She ______ three books so far this month.', promptUk: 'Цього місяця вона вже ______ три книжки.', options: AB('read', 'has read'), answer: 'b', ref: 'now', level: 2, cat: 'choice',
              hint: '“So far this month” = from the start of the month up to now.', hintUk: '«So far this month» = від початку місяця і до «зараз».',
              explanation: '“So far this month” is a period up to now — the month isn’t finished. Present Perfect: “has read”.', explanationUk: '«So far this month» — період аж до «зараз», місяць ще не закінчився. Present Perfect: «has read».' },
            { id: 'f4', prompt: 'We ______ each other since childhood.', promptUk: 'Ми ______ одне одного з дитинства.', options: AB('have known', 'knew'), answer: 'a', ref: 'now', level: 2, cat: 'choice',
              hint: '“Since childhood” — from a point in the past up to now.', hintUk: '«Since childhood» — від моменту в минулому і до «зараз».',
              explanation: 'The situation started in childhood and continues now: “have known”.', explanationUk: 'Ситуація почалася в дитинстві і триває зараз: «have known».' },
          ],
          restored: 'PRESENT CONNECTION RESTORED',
        },
        teacher: {
          objective: ['Форма have/has + V3 і три типи зв’язку з «зараз»: результат, досвід, ситуація, що триває.'],
          script: ['“Let’s start with the present. Click different subjects — what happens to the helper verb?”', '“Look at three cards. Are all of them finished actions?”'],
          prompts: ['When do we use has? When do we use have?', 'Is the phone working now?', 'How many times? Is that a list of experiences?', 'Do I still live here?'],
          expected: ['He / She / It → has; I / You / We / They → have.', 'Connect: 1 — no wallet now; 2 — life experience; 3 — continuing relationship; 4 — homework complete.', 'Focus: 1 — B (has lost), 2 — A (visited), 3 — B (has read), 4 — A (have known).'],
          mistakes: ['*She have finished* — плутанина have/has.', '*I have seen him yesterday* — Present Perfect із завершеним часом (yesterday, in 2023, last year).', 'Учні думають, що «I’ve lived here for five years» означає, що людина вже не живе тут.'],
          tips: ['Підкресліть: «Perfect does not always mean finished». Покажіть смугу (Situation Bar), що доходить до «зараз».', 'Завдання 1 у Choose the Focus: обидва варіанти можливі в мові, але лише B зосереджене на проблемі зараз — це хороша нагода поговорити про фокус мовця.', 'Слова на кшталт «so far», «since» допомагають, але вирішує зміст.'],
          transition: ['“Present Connection restored! But what if we look back from a moment in the past?” → Past Connection.'],
          timing: ['~5 хв'],
        } },

      /* ═══ 05 · THE PAST CONNECTION ═══ */
      { id: 's05', type: 'pf-past', section: 'Connections', title: 'The Past Connection', minutes: 4, scene: 5, module: 'past',
        content: {
          kicker: 'Scene 05 · Module 2 · Past Connection',
          subtitle: 'Past Perfect = looking back from a past reference point.',
          subtitleUk: 'Past Perfect = погляд назад від точки відліку в минулому.',
          backdrop: bd('lesson-04-past', 'archive', 'past', 'Floating violet panels in a dark laboratory. A golden line links an earlier record to a later moment in the past.'),
          steps: ['Two records', 'The structure', 'What happened first?', 'Build the connection'],
          records: [
            { id: 'stop', time: '7:00', text: 'The robot stopped working.', uk: 'Робот перестав працювати.' },
            { id: 'arrive', time: '7:30', text: 'Alex arrived.', uk: 'Alex прийшов.' },
          ],
          firstQ: { id: 'p0', prompt: 'Which event happened first?', promptUk: 'Яка подія сталася першою?', answer: 'stop', ref: 'past', level: 1, cat: 'order',
            hint: 'Look at the times on the records.', hintUk: 'Подивися на час на записах.',
            explanation: 'The robot stopped at 7:00. Alex arrived later, at 7:30.', explanationUk: 'Робот зупинився о 7:00. Alex прийшов пізніше — о 7:30.' },
          built: { text: 'When Alex arrived, the robot had already stopped working.', hl: ['had already stopped'], refHl: 'When Alex arrived', uk: 'Коли Alex прийшов, робот уже перестав працювати.' },
          tl: tl({ t: 34, label: 'Alex arrives · 7:30' }, [{ t: 18, label: 'robot stops · 7:00' }], { refEvent: true, speaker: 'the speaker tells the story', shift: true }),
          tlLegend: [
            { k: 'event', en: 'Past Perfect action: had stopped', uk: 'дія в Past Perfect: had stopped' },
            { k: 'ref', en: 'Past Simple reference event: arrived', uk: 'подія-точка відліку в Past Simple: arrived' },
            { k: 'now', en: 'NOW: the speaker tells the story', uk: 'ЗАРАЗ: мовець розповідає історію' },
          ],
          shiftNote: 'We move our viewpoint from NOW into the past — and look back from there.',
          shiftNoteUk: 'Ми тимчасово переносимо свою точку зору із «зараз» у минуле — і дивимося назад звідти.',
          structure: {
            formula: ['Subject', 'had', 'V3'],
            note: 'had is the same for ALL subjects.', noteUk: 'had — однакове для ВСІХ підметів.',
            subjects: ['I', 'You', 'He', 'She', 'It', 'We', 'They', 'Alex'],
            examples: ['I had finished.', 'She had finished.', 'They had finished.'],
            forms: { aff: 'I had finished.', neg: 'I hadn’t finished.', q: 'Had you finished?' },
          },
          cases: [
            { id: 'c1', sentence: 'When I arrived at the cinema, the movie had started.', hl: ['had started'], uk: 'Коли я прийшов у кінотеатр, фільм уже почався.',
              cards: [{ id: 'x', text: 'The movie started.' }, { id: 'y', text: 'I arrived at the cinema.' }], first: 'x', ref: 'past', level: 1, cat: 'order',
              explanation: 'The movie started first. My arrival is the past reference point.', explanationUk: 'Спершу почався фільм. Мій прихід — точка відліку в минулому.' },
            { id: 'c2', sentence: 'She was hungry because she hadn’t eaten breakfast.', hl: ['hadn’t eaten'], uk: 'Вона була голодна, бо не поснідала.',
              cards: [{ id: 'x', text: 'She was hungry.' }, { id: 'y', text: 'She didn’t eat breakfast.' }], first: 'y', ref: 'past', level: 2, cat: 'order',
              explanation: 'First: she didn’t eat breakfast. Later: she was hungry. (A negative can be the earlier situation too!)', explanationUk: 'Спершу: вона не поснідала. Пізніше: вона була голодна. (Заперечення теж може бути попередньою ситуацією!)' },
            { id: 'c3', sentence: 'They had left before we got there.', hl: ['had left'], uk: 'Вони пішли ще до того, як ми туди дісталися.',
              cards: [{ id: 'x', text: 'We got there.' }, { id: 'y', text: 'They left.' }], first: 'y', ref: 'past', level: 1, cat: 'order',
              explanation: 'They left first. Then we got there.', explanationUk: 'Спершу пішли вони. Потім дісталися ми.' },
            { id: 'c4', sentence: 'Alex couldn’t open the file because he had forgotten the password.', hl: ['had forgotten'], uk: 'Alex не зміг відкрити файл, бо забув пароль.',
              cards: [{ id: 'x', text: 'Alex forgot the password.' }, { id: 'y', text: 'Alex couldn’t open the file.' }], first: 'x', ref: 'past', level: 2, cat: 'order',
              explanation: 'Alex forgot the password first. That’s why he couldn’t open the file later.', explanationUk: 'Спершу Alex забув пароль. Тому згодом він не зміг відкрити файл.' },
          ],
          slots: [{ id: 'first', label: '1 · Earlier situation', uk: 'раніше' }, { id: 'second', label: '2 · Reference point', uk: 'точка відліку' }],
          build: [
            { id: 'b1', template: 'When I arrived, my friends {0} already {1}.', verb: 'leave', gaps: [['had'], ['left']], model: 'When I arrived, my friends had already left.', uk: 'Коли я прийшов, мої друзі вже пішли.', ref: 'past', level: 2, cat: 'form',
              diagnose: [{ any: ['have', 'has'], hint: 'We look back from a PAST moment (“When I arrived”). Use had.', hintUk: 'Ми дивимося назад від моменту в МИНУЛОМУ («When I arrived»). Використай had.' }, { any: ['leaved', 'leave', 'leaving'], hint: 'The V3 of leave is left.', hintUk: 'V3 дієслова leave — left.' }] },
            { id: 'b2', template: 'She was tired because she {0} well the night before.', verb: 'not sleep', gaps: [['hadn’t slept', 'had not slept']], model: 'She was tired because she hadn’t slept well the night before.', uk: 'Вона була втомлена, бо погано спала напередодні вночі.', ref: 'past', level: 2, cat: 'form',
              diagnose: [{ any: ['didn’t sleep', 'did not sleep'], hint: 'That’s possible in speech, but here we practise Past Perfect: had not + V3.', hintUk: 'Так можна сказати, але тут ми тренуємо Past Perfect: had not + V3.' }, { any: ['sleeped', 'sleep'], hint: 'The V3 of sleep is slept.', hintUk: 'V3 дієслова sleep — slept.' }, { any: ['haven’t', 'hasn’t', 'have not', 'has not'], hint: 'We look back from a PAST moment. Use had.', hintUk: 'Ми дивимося назад від моменту в МИНУЛОМУ. Використай had.' }] },
            { id: 'b3', template: 'Alex understood the problem because he {0} something similar before.', verb: 'see', gaps: [['had seen']], model: 'Alex understood the problem because he had seen something similar before.', uk: 'Alex зрозумів проблему, бо вже бачив щось подібне раніше.', ref: 'past', level: 2, cat: 'form',
              diagnose: [{ any: ['had saw', 'saw'], hint: 'Use V3: see → saw → seen.', hintUk: 'Потрібна V3: see → saw → seen.' }, { any: ['has seen', 'have seen'], hint: 'We look back from a PAST moment (“understood”). Use had.', hintUk: 'Ми дивимося назад від моменту в МИНУЛОМУ («understood»). Використай had.' }] },
          ],
          teachNote: 'We use Past Perfect when we look back from a past moment and want to make the earlier situation clear.',
          teachNoteUk: 'Past Perfect вживаємо, коли дивимося назад від моменту в минулому і хочемо чітко показати попередню ситуацію.',
          teachNote2: 'It is not a rule for every first action. When the order is already clear (“I opened the door and went in”), Past Simple is fine.',
          teachNote2Uk: 'Це не правило «для кожної першої дії». Коли порядок і так зрозумілий («I opened the door and went in»), Past Simple — цілком нормально.',
          restored: 'PAST CONNECTION RESTORED',
        },
        teacher: {
          objective: ['Past Perfect як погляд назад від моменту в минулому; форма had + V3; уміння знайти, що сталося раніше.'],
          script: ['“Two records. Which event happened first?”', '“Now we tell the story from NOW. But we move our viewpoint into the past — to the moment Alex arrived — and look back.”'],
          prompts: ['What happened first?', 'What is the past reference point?', 'Does had change with he / she / they?'],
          expected: ['Records: the robot stopped (7:00) first.', 'Cases: 1 — the movie started; 2 — she didn’t eat breakfast; 3 — they left; 4 — Alex forgot the password.', 'Build: had … left; hadn’t slept; had seen.'],
          mistakes: ['*had saw*, *had went* — V2 замість V3.', '«Past Perfect потрібен для кожної першої з двох дій» — ні; лише коли ми дивимося назад від моменту в минулому й хочемо показати попередню ситуацію.', 'Плутанина, яка дія раніша, у реченнях із because / when.'],
          tips: ['Перетягування карток можна замінити натисканням: картка → слот.', 'Друга частина нотатки (Past Simple теж ок) — для сильніших учнів; її можна просто прочитати.'],
          transition: ['“Past Connection restored! One module left — and it’s in the future.”'],
          timing: ['~4 хв'],
        } },

      /* ═══ 06 · THE FUTURE CONNECTION ═══ */
      { id: 's06', type: 'pf-future', section: 'Connections', title: 'The Future Connection', minutes: 4, scene: 6, module: 'future',
        content: {
          kicker: 'Scene 06 · Module 3 · Future Connection',
          subtitle: 'Future Perfect = looking back from a future reference point.',
          subtitleUk: 'Future Perfect = погляд назад від точки відліку в майбутньому.',
          backdrop: bd('lesson-04-future', 'clock', 'future', 'A large glowing clock showing eight o’clock. A golden line runs from the centre of the clock to a deadline circle.'),
          steps: ['The deadline', 'The structure', 'Deadline Simulator', 'Complete the prediction'],
          dialogue: [
            { en: 'We have a deadline.', uk: 'У нас дедлайн.' },
            { en: 'The Chrono Compass must be ready by 8 p.m.', uk: 'Chrono Compass має бути готовий до 20:00.' },
            { en: 'Let’s imagine that it’s already 8 p.m. and look back.', uk: 'Уявімо, що вже 20:00, і подивімося назад.' },
          ],
          example: { text: 'By 8 p.m., Alex will have repaired the Chrono Compass.', hl: ['will have repaired'], refHl: 'By 8 p.m.', uk: 'До 20:00 Alex полагодить Chrono Compass.' },
          tl: tl({ t: 84, label: '8 p.m. · deadline' }, [{ t: 70, label: 'repair complete' }], { nowLabel: 'NOW · 2 p.m.', shift: true }),
          tlLegend: [
            { k: 'now', en: 'NOW: 2 p.m.', uk: 'ЗАРАЗ: 14:00' },
            { k: 'event', en: 'Expected repair completion', uk: 'очікуване завершення ремонту' },
            { k: 'ref', en: '8 p.m. deadline — the reference point', uk: 'дедлайн 20:00 — точка відліку' },
          ],
          structure: {
            formula: ['Subject', 'will have', 'V3'],
            note: 'will have is the same for ALL subjects. Never “will has”.', noteUk: 'will have — однакове для ВСІХ підметів. Ніколи не «will has».',
            subjects: ['I', 'You', 'He', 'She', 'It', 'We', 'They', 'Alex'],
            examples: ['I will have finished.', 'She will have finished.', 'They will have finished.'],
            forms: { aff: 'I will have finished.', neg: 'I won’t have finished.', q: 'Will you have finished?' },
          },
          sim: {
            now: 14, min: 15, max: 23,
            intro: 'It’s 2 p.m. now. Look at Alex’s plan. Which tasks will be done by the deadline?',
            introUk: 'Зараз 14:00. Подивися на план Alex. Які завдання буде виконано до дедлайну?',
            tasks: [
              { id: 'robot', task: 'Repair the robot', taskUk: 'Полагодити робота', v3: 'repaired', obj: 'the robot', done: 16, deadline: 18 },
              { id: 'exp', task: 'Finish the experiment', taskUk: 'Завершити експеримент', v3: 'finished', obj: 'the experiment', done: 19, deadline: 20 },
              { id: 'charge', task: 'Charge the compass', taskUk: 'Зарядити компас', v3: 'charged', obj: 'the compass', done: 21, deadline: 20 },
            ],
            q: 'Will it be done by the deadline?', qUk: 'Чи буде це зроблено до дедлайну?',
            hint: 'Compare the two times: is the expected completion before (or at) the deadline?', hintUk: 'Порівняй два часи: очікуване завершення — до дедлайну (або рівно в дедлайн)?',
            playNote: 'Now change the deadlines. Watch the sentence change.', playNoteUk: 'Тепер змінюй дедлайни. Стеж, як змінюється речення.',
            byNote: '“By 8 p.m.” = at 8 p.m. or earlier.', byNoteUk: '«By 8 p.m.» = о 20:00 або раніше.',
          },
          predict: [
            { id: 'd1', template: 'By Friday, we {0} the project.', verb: 'finish', gaps: [['will have finished']], model: 'By Friday, we will have finished the project.', uk: 'До п’ятниці ми закінчимо проєкт.', ref: 'future', level: 2, cat: 'form',
              diagnose: [{ any: ['will finish'], hint: 'Look back from Friday: will have + V3.', hintUk: 'Подивися назад від п’ятниці: will have + V3.' }, { any: ['will has', 'will had'], hint: 'Use will have with every subject.', hintUk: 'Використовуй will have з будь-яким підметом.' }, { any: ['will have finish'], hint: 'Add V3: finished.', hintUk: 'Додай V3: finished.' }] },
            { id: 'd2', template: 'By next year, she {0} enough money for a laptop.', verb: 'save', gaps: [['will have saved']], model: 'By next year, she will have saved enough money for a laptop.', uk: 'До наступного року вона назбирає достатньо грошей на ноутбук.', ref: 'future', level: 2, cat: 'form',
              diagnose: [{ any: ['will has', 'will had'], hint: 'Use will have with every subject — even she.', hintUk: 'Використовуй will have з будь-яким підметом — навіть із she.' }, { any: ['will save'], hint: 'Look back from next year: will have + V3.', hintUk: 'Подивися назад від наступного року: will have + V3.' }, { any: ['will have save'], hint: 'Add V3: saved.', hintUk: 'Додай V3: saved.' }] },
            { id: 'd3', template: 'By the time you arrive, I {0} dinner.', verb: 'cook', gaps: [['will have cooked']], model: 'By the time you arrive, I will have cooked dinner.', uk: 'Поки ти прийдеш, я вже приготую вечерю.', ref: 'future', level: 3, cat: 'form',
              diagnose: [{ any: ['will cook'], hint: 'Imagine the moment you arrive and look back: will have + V3.', hintUk: 'Уяви момент, коли ти прийдеш, і подивися назад: will have + V3.' }, { any: ['will have cook'], hint: 'Add V3: cooked.', hintUk: 'Додай V3: cooked.' }] },
          ],
          insight: {
            text: 'By next June, I will have lived here for ten years.', hl: ['will have lived'], uk: 'Наступного червня буде десять років, як я тут живу.',
            note: 'Future Perfect can also show how long a situation will have lasted at a future point.', noteUk: 'Future Perfect також може показати, як довго ситуація триватиме на певний момент у майбутньому.',
            tl: tl({ t: 82, label: 'next June' }, [], { bar: { from: 12, label: 'live here', fromLabel: 'ten years before June' } }),
            pc: 'For some long actions, English also uses Perfect Continuous (“will have been working”). That’s a different lesson — not today’s topic.',
            pcUk: 'Для деяких тривалих дій англійська вживає й Perfect Continuous («will have been working»). Це тема іншого уроку — не сьогоднішня.',
          },
          restored: 'FUTURE CONNECTION RESTORED',
        },
        teacher: {
          objective: ['Future Perfect як погляд назад від уявного моменту в майбутньому; will have + V3; «by» = до певного моменту.'],
          script: ['“We have a deadline: 8 p.m. Let’s imagine that it’s already 8 p.m. and look back.”'],
          prompts: ['What is the reference point?', 'Will the robot be repaired by 6 p.m.? How do you know?', 'What happens if we move the deadline to 3 p.m.?'],
          expected: ['Simulator: robot — yes (4 p.m. ≤ 6 p.m.); experiment — yes (7 p.m. ≤ 8 p.m.); compass — no (9 p.m. > 8 p.m.).', 'Predictions: will have finished; will have saved; will have cooked.'],
          mistakes: ['*will has finished* — will має бути з have для всіх підметів.', '*will have finish* — бракує V3.', '«By 8 p.m.» розуміють як «рівно о 20:00». Насправді — о 20:00 або раніше.'],
          tips: ['У симуляторі змінюйте дедлайн кнопками «−1 h / +1 h» і просіть учнів сказати речення вголос до того, як воно з’явиться.', 'Речення з for ten years показує, що Future Perfect теж може описувати тривалість, а не лише завершення.'],
          transition: ['“All three modules are online! Now let’s connect them into one system.” → Three Connections Lab.'],
          timing: ['~4 хв'],
        } },

      /* ═══ 07 · THREE CONNECTIONS LAB ═══ */
      { id: 's07', type: 'pf-matrix', section: 'Connect', title: 'Three Connections Lab', minutes: 4, scene: 7,
        content: {
          kicker: 'Scene 07 · One system',
          subtitle: 'Three reference points. One Perfect idea.',
          subtitleUk: 'Три точки відліку. Одна ідея Perfect.',
          backdrop: bd('lesson-04-three-connections', 'circle', 'gold', 'Three glass capsules — violet for the past, cyan for the present, amber for the future — joined by golden connections around the Chrono Compass.'),
          steps: ['The Perfect Matrix', 'Connection Detector'],
          cards: [
            { key: 'now', tense: 'Present Perfect', refText: 'NOW', aux: 'have / has', auxIn: 'have', v3: 'finished', example: 'I have finished the project.', uk: 'Я закінчив проєкт.',
              tl: tl(NOW, [{ t: 32, label: 'finish the project' }]) },
            { key: 'past', tense: 'Past Perfect', refText: 'PAST', aux: 'had', auxIn: 'had', v3: 'finished', example: 'I had finished the project before the meeting.', refHl: 'before the meeting', uk: 'Я закінчив проєкт ще до зустрічі.',
              tl: tl({ t: 34, label: 'the meeting' }, [{ t: 18, label: 'finish the project' }], { refEvent: true }) },
            { key: 'future', tense: 'Future Perfect', refText: 'FUTURE', aux: 'will have', auxIn: 'will have', v3: 'finished', example: 'I will have finished the project by Friday.', refHl: 'by Friday', uk: 'Я закінчу проєкт до п’ятниці.',
              tl: tl({ t: 84, label: 'Friday' }, [{ t: 68, label: 'finish the project' }]) },
          ],
          constant: 'V3 stays the same.', constantUk: 'V3 не змінюється.',
          changing: 'The auxiliary changes the time perspective: have / has → had → will have.', changingUk: 'Допоміжне дієслово змінює часову перспективу: have / has → had → will have.',
          insight: 'Three different reference points. One Perfect idea.', insightUk: 'Три різні точки відліку. Одна ідея Perfect.',
          detector: [
            { id: 'x1', sentence: 'She has finished her homework.', hl: ['has finished'], uk: 'Вона виконала домашнє завдання.', answer: 'now', ref: 'now', level: 1, cat: 'reference',
              explanation: 'has + V3 → looking back from NOW.', explanationUk: 'has + V3 → погляд назад від «ЗАРАЗ».', tl: tl(NOW, [{ t: 32, label: 'finish homework' }]) },
            { id: 'x2', sentence: 'The train had left before we arrived.', hl: ['had left'], uk: 'Потяг поїхав ще до того, як ми прибули.', answer: 'past', ref: 'past', level: 1, cat: 'reference',
              explanation: 'had + V3 → looking back from a past moment: when we arrived.', explanationUk: 'had + V3 → погляд назад від моменту в минулому: коли ми прибули.', tl: tl({ t: 34, label: 'we arrive' }, [{ t: 18, label: 'the train leaves' }], { refEvent: true }) },
            { id: 'x3', sentence: 'By Monday, I’ll have read the book.', hl: ['’ll have read'], uk: 'До понеділка я прочитаю книжку.', answer: 'future', ref: 'future', level: 1, cat: 'reference',
              explanation: '’ll have + V3 → looking back from a future moment: Monday.', explanationUk: '’ll have + V3 → погляд назад від моменту в майбутньому: понеділка.', tl: tl({ t: 84, label: 'Monday' }, [{ t: 66, label: 'read the book' }]) },
            { id: 'x4', sentence: 'I have known him for years.', hl: ['have known'], uk: 'Я знаю його вже багато років.', answer: 'now', ref: 'now', level: 2, cat: 'reference', continuing: true,
              explanation: 'Present Connection. I still know him — the situation continues up to now. It is not finished!', explanationUk: 'Зв’язок із теперішнім. Я досі його знаю — ситуація триває до «зараз». Вона не завершена!',
              tl: tl(NOW, [], { bar: { from: 14, label: 'know him', fromLabel: 'years ago', continues: true } }) },
            { id: 'x5', sentence: 'They had never seen snow before that trip.', hl: ['had never seen'], uk: 'До тієї поїздки вони ніколи не бачили снігу.', answer: 'past', ref: 'past', level: 2, cat: 'reference',
              explanation: 'had + V3 → looking back from a past moment: that trip. (Their life up to the trip — no snow.)', explanationUk: 'had + V3 → погляд назад від моменту в минулому: тієї поїздки. (Усе життя до поїздки — жодного снігу.)',
              tl: tl({ t: 36, label: 'that trip' }, [], { refEvent: true, bar: { from: 6, label: 'never seen snow', ghost: true } }) },
            { id: 'x6', sentence: 'By next June, she’ll have worked here for five years.', hl: ['’ll have worked'], uk: 'Наступного червня буде п’ять років, як вона тут працює.', answer: 'future', ref: 'future', level: 2, cat: 'reference', continuing: true,
              explanation: 'Future Connection. The situation continues up to next June — she may keep working here after that.', explanationUk: 'Зв’язок із майбутнім. Ситуація триває аж до наступного червня — і, можливо, після нього теж.',
              tl: tl({ t: 82, label: 'next June' }, [], { bar: { from: 22, label: 'work here', fromLabel: 'five years before', continues: true } }) },
          ],
          continuingNote: 'Not finished at the reference point!', continuingNoteUk: 'Не завершено в точці відліку!',
        },
        teacher: {
          objective: ['Об’єднати три часи в одну систему: V3 сталий, допоміжне дієслово задає точку відліку.'],
          script: ['“Click the three cards. What changes? What stays the same?”'],
          prompts: ['Which part of the structure never changes?', 'Which part tells us where the reference point is?', 'In sentence 4 — do I still know him?'],
          expected: ['V3 stays; the auxiliary changes: have/has → had → will have.', 'Detector: 1 — Present, 2 — Past, 3 — Future, 4 — Present (continuing), 5 — Past, 6 — Future (continuing).'],
          mistakes: ['Визначення часу лише за «маркерами» (before, by). Дивимося на всю структуру й зміст.', 'Думка, що речення 4 і 6 описують завершені дії.'],
          tips: ['Під час переходу між картками зверніть увагу: блок V3 стоїть на місці, змінюється лише допоміжне дієслово.', 'Речення 4 і 6 позначені як «not finished» — обговоріть їх окремо.'],
          transition: ['“Our system is connected — but some sentences got damaged. Let’s repair them.”'],
          timing: ['~4 хв'],
        } },

      /* ═══ 08 · TIMELINE REPAIR ═══ */
      { id: 's08', type: 'pf-repair', section: 'Practise', title: 'Timeline Repair', minutes: 4, scene: 8,
        content: {
          kicker: 'Scene 08 · Repair',
          subtitle: 'Some connections were damaged. Find the broken part and repair it.',
          subtitleUk: 'Деякі зв’язки пошкоджено. Знайди зламану частину й виправ її.',
          backdrop: bd('lesson-04-repair', 'console', 'gold', 'A holographic console under a timeline. Some golden connections are faint and broken; one already glows again.'),
          modes: [
            { id: 'guided', label: 'Guided Mode', uk: 'з вибором', desc: 'Choose the correct part.', descUk: 'Обери правильну частину.' },
            { id: 'challenge', label: 'Challenge Mode', uk: 'самостійно', desc: 'Write the whole correct sentence.', descUk: 'Напиши все речення правильно.' },
          ],
          feedback: { ok: 'Connection repaired!', okUk: 'Зв’язок відновлено!', bad: 'Connection unstable. Check the reference point or verb form.', badUk: 'Зв’язок нестабільний. Перевір точку відліку або форму дієслова.' },
          categories: {
            aux: { en: 'Auxiliary (have / has / will have)', uk: 'допоміжне дієслово' },
            v3: { en: 'Past participle (V3)', uk: 'третя форма дієслова (V3)' },
            time: { en: 'Finished past time (Past Simple)', uk: 'завершений час у минулому' },
          },
          errors: [
            { id: 'e1', broken: 'She have finished her work.', bad: 'have', options: ['has', 'have', 'had been'], fix: 'has', correct: 'She has finished her work.', accept: ['She has finished her work.'], ref: 'now', level: 1, cat: 'aux',
              explanation: 'Use has with she.', explanationUk: 'Із she вживаємо has.' },
            { id: 'e2', broken: 'I have saw that movie.', bad: 'saw', options: ['seen', 'see', 'saw'], fix: 'seen', correct: 'I have seen that movie.', accept: ['I have seen that movie.'], ref: 'now', level: 1, cat: 'v3',
              explanation: 'Perfect uses the past participle: see → saw → seen.', explanationUk: 'Perfect вживає дієприкметник минулого часу: see → saw → seen.' },
            { id: 'e3', broken: 'When we arrived, the movie had start.', bad: 'start', options: ['started', 'starting', 'start'], fix: 'started', correct: 'When we arrived, the movie had started.', accept: ['When we arrived, the movie had started.', 'When we arrived, the movie had already started.'], ref: 'past', level: 1, cat: 'v3',
              explanation: 'Use had + V3: had started.', explanationUk: 'Потрібно had + V3: had started.' },
            { id: 'e4', broken: 'By Friday, I will has finished the project.', bad: 'will has', options: ['will have', 'will has', 'will had'], fix: 'will have', correct: 'By Friday, I will have finished the project.', accept: ['By Friday, I will have finished the project.'], ref: 'future', level: 1, cat: 'aux',
              explanation: 'Use will have with every subject.', explanationUk: 'will have — з будь-яким підметом.' },
            { id: 'e5', broken: 'I have visited London last year.', bad: 'have visited', options: ['visited', 'have visited', 'had visit'], fix: 'visited', correct: 'I visited London last year.', accept: ['I visited London last year.', 'Last year I visited London.', 'Last year, I visited London.'],
              alt: [{ text: 'I have visited London.', note: 'Also correct! Without “last year”, Present Perfect works: it’s a life experience.', noteUk: 'Теж правильно! Без «last year» Present Perfect підходить: це життєвий досвід.' }],
              ref: 'past', level: 2, cat: 'time',
              explanation: '“Last year” is a specific finished past time, so we use Past Simple.', explanationUk: '«Last year» — конкретний завершений час у минулому, тому вживаємо Past Simple.' },
            { id: 'e6', broken: 'She had never saw snow before that trip.', bad: 'saw', options: ['seen', 'see', 'saw'], fix: 'seen', correct: 'She had never seen snow before that trip.', accept: ['She had never seen snow before that trip.'], ref: 'past', level: 1, cat: 'v3',
              explanation: 'The past participle of see is seen.', explanationUk: 'V3 дієслова see — seen.' },
            { id: 'e7', broken: 'We have know each other for ten years.', bad: 'know', options: ['known', 'knew', 'know'], fix: 'known', correct: 'We have known each other for ten years.', accept: ['We have known each other for ten years.'], ref: 'now', level: 1, cat: 'v3',
              explanation: 'The past participle of know is known.', explanationUk: 'V3 дієслова know — known.' },
            { id: 'e8', broken: 'By tomorrow, he will have finish the report.', bad: 'finish', options: ['finished', 'finishing', 'finish'], fix: 'finished', correct: 'By tomorrow, he will have finished the report.', accept: ['By tomorrow, he will have finished the report.'], ref: 'future', level: 1, cat: 'v3',
              explanation: 'Use will have + V3: will have finished.', explanationUk: 'Потрібно will have + V3: will have finished.' },
          ],
        },
        teacher: {
          objective: ['Закріпити форму: узгодження допоміжного дієслова, V3, Present Perfect vs завершений час у минулому.'],
          script: ['“Some sentences are damaged. The broken part is flickering. Can you repair it?”'],
          prompts: ['What’s wrong with the auxiliary?', 'Is this V2 or V3?', 'Is there a finished time in the sentence?'],
          expected: ['1 has · 2 seen · 3 started · 4 will have · 5 visited (або: «I have visited London.» без last year) · 6 seen · 7 known · 8 finished.'],
          mistakes: ['V2 замість V3 (saw/seen, knew/known).', 'have/has після he/she.', '*will has*.', 'Present Perfect із last year / yesterday / in 2023.'],
          tips: ['Guided Mode — для слабших учнів або для фронтальної роботи; Challenge Mode — для письма в чаті Zoom.', 'Статистика наприкінці показує найчастіший тип помилки — використайте її для короткого повторення.'],
          transition: ['“All connections repaired! Now let’s connect Perfect to YOUR life.”'],
          timing: ['~4 хв'],
        } },

      /* ═══ 09 · MY PERFECT TIMELINE ═══ */
      { id: 's09', type: 'pf-personal', section: 'Speak', title: 'My Perfect Timeline', minutes: 5, scene: 9,
        content: {
          kicker: 'Scene 09 · Your life',
          subtitle: 'Look back from now, from the past and from the future — in your own life.',
          subtitleUk: 'Подивися назад від «зараз», від минулого й від майбутнього — у власному житті.',
          backdrop: bd('lesson-04-personal-timeline', 'memories', 'gold', 'A personal timeline: photos of places and memories before NOW, future goals after it, joined by golden arcs.'),
          zones: [
            { key: 'now', title: 'Looking Back from NOW', uk: 'Погляд назад від «ЗАРАЗ»', aux: 'have / has + V3',
              questions: [
                { en: 'What have you already done today?', uk: 'Що ти вже зробив(-ла) сьогодні?' },
                { en: 'What interesting places have you visited?', uk: 'Які цікаві місця ти відвідав(-ла)?' },
                { en: 'What have you learned recently?', uk: 'Чого ти навчився(-лася) нещодавно?' },
                { en: 'How long have you known your best friend?', uk: 'Скільки часу ти знаєш свого найкращого друга / свою найкращу подругу?' },
              ],
              starters: ['Today, I’ve already…', 'I’ve visited…', 'I’ve recently learned…', 'I’ve known my best friend for…'],
              model: 'I’ve already finished my homework today.' },
            { key: 'past', title: 'Looking Back from the PAST', uk: 'Погляд назад від МИНУЛОГО', aux: 'had + V3',
              questions: [
                { en: 'What had you done before today’s English lesson started?', uk: 'Що ти зробив(-ла) до початку сьогоднішнього уроку англійської?' },
                { en: 'What had you learned before you started secondary school?', uk: 'Чого ти навчився(-лася) до того, як пішов(-ла) у середню школу?' },
                { en: 'Had you ever travelled abroad before your last birthday?', uk: 'Чи подорожував(-ла) ти за кордон до свого минулого дня народження?' },
              ],
              starters: ['Before this lesson started, I had…', 'Before I started secondary school, I had…', 'Before my last birthday, I had / hadn’t…'],
              model: 'Before this lesson started, I had played a computer game.' },
            { key: 'future', title: 'Looking Back from the FUTURE', uk: 'Погляд назад від МАЙБУТНЬОГО', aux: 'will have + V3',
              questions: [
                { en: 'What will you have done by the end of today?', uk: 'Що ти встигнеш зробити до кінця дня?' },
                { en: 'What will you have learned by the end of this year?', uk: 'Чого ти навчишся до кінця цього року?' },
                { en: 'What will you have achieved by the age of 25?', uk: 'Чого ти досягнеш до 25 років?' },
              ],
              starters: ['By the end of today, I’ll have…', 'By the end of this year, I’ll have…', 'By the age of 25, I’ll have…'],
              model: 'By the end of this year, I’ll have improved my English.' },
          ],
          selfCheck: [
            { en: 'I used the right auxiliary for my reference point.', uk: 'Я вжив(-ла) правильне допоміжне дієслово для своєї точки відліку.' },
            { en: 'I used V3 (the third form).', uk: 'Я вжив(-ла) V3 (третю форму).' },
            { en: 'My sentence is true for me.', uk: 'Моє речення правдиве про мене.' },
          ],
          honest: 'We can’t check free sentences automatically. Use the checklist and compare with the model.',
          honestUk: 'Вільні речення неможливо перевірити автоматично. Скористайся чеклистом і порівняй зі зразком.',
          need: 'Add at least one sentence to each part of your timeline.', needUk: 'Додай принаймні одне речення в кожну частину своєї шкали часу.',
        },
        teacher: {
          objective: ['Перенести граматику в особистий досвід: учні говорять і пишуть про своє життя з трьох точок відліку.'],
          script: ['“Now it’s your timeline. Choose a question, start with a sentence starter and tell us something true.”'],
          prompts: ['What have you already done today?', 'What had you done before this lesson started?', 'What will you have achieved by the age of 25?', 'Follow-up: How long have you known…? Why?'],
          expected: ['Відповіді відкриті. Слухайте: правильне допоміжне дієслово + V3 для обраної точки відліку.', 'Зразки: I’ve already finished my homework today. / Before this lesson started, I had played a computer game. / By the end of this year, I’ll have improved my English.'],
          mistakes: ['*I have done it yesterday* у частині NOW.', '*Before the lesson, I have played…* — потрібне had.', '*By 25, I will achieve…* — для погляду назад потрібне will have + V3.'],
          tips: ['У Teacher Mode біля кожного речення є оцінка вчителя: ✓ Good / ✎ Needs work. Вона не зберігається в прогресі учня.', 'Можна писати речення від імені учнів (вони диктують у Zoom), а потім обговорити.', 'Перемикач «Учні» у панелі вчителя допомагає викликати наступного учня.'],
          transition: ['“Great timelines! The Chrono Compass is almost ready. One final test.”'],
          timing: ['~5 хв'],
        } },

      /* ═══ 10 · INSTINCT CHALLENGE ═══ */
      { id: 's10', type: 'pf-challenge', section: 'Challenge', title: 'Instinct Challenge', minutes: 7, scene: 10,
        content: {
          kicker: 'Scene 10 · Final test',
          subtitle: '12 questions · 4 rounds · Trust your tense instinct.',
          subtitleUk: '12 питань · 4 раунди · Довірся своєму інстинкту часу.',
          backdrop: bd('lesson-04-challenge', 'portals', 'gold', 'The three capsules glow brightly. Golden connections link the past, the present and the future around the Chrono Compass.'),
          dialogue: [
            { en: 'You’ve restored all three connections.', uk: 'Ти відновив(-ла) усі три зв’язки.' },
            { en: 'Now let’s see if you can recognise them without my help.', uk: 'Тепер подивімося, чи зможеш ти розпізнати їх без моєї допомоги.' },
            { en: 'Trust your tense instinct.', uk: 'Довірся своєму інстинкту часу.' },
          ],
          rule: 'Only your first answer to each question counts. Hints are allowed.',
          ruleUk: 'Зараховується лише перша відповідь на кожне питання. Підказки дозволено.',
          rounds: [
            { id: 'R1', title: 'Round 1 · Find the Reference Point', uk: 'Знайди точку відліку' },
            { id: 'R2', title: 'Round 2 · Choose the Correct Structure', uk: 'Обери правильну структуру' },
            { id: 'R3', title: 'Round 3 · Understand the Meaning', uk: 'Зрозумій значення' },
            { id: 'R4', title: 'Round 4 · Build Your Instinct', uk: 'Розвивай інстинкт' },
          ],
          questions: [
            { id: 'q1', round: 'R1', type: 'choice', sentence: 'I’ve never tried surfing.', prompt: 'Where is the reference point?', promptUk: 'Де точка відліку?',
              options: [{ id: 'now', text: 'NOW' }, { id: 'past', text: 'A past reference point' }, { id: 'future', text: 'A future reference point' }], answer: 'now', ref: 'now', level: 1, cat: 'reference',
              explanation: '’ve (have) + V3: my life experience up to NOW.', explanationUk: '’ve (have) + V3: мій досвід аж до «ЗАРАЗ».' },
            { id: 'q2', round: 'R1', type: 'choice', sentence: 'She had finished before we arrived.', prompt: 'Where is the reference point?', promptUk: 'Де точка відліку?',
              options: [{ id: 'now', text: 'NOW' }, { id: 'past', text: 'A past reference point' }, { id: 'future', text: 'A future reference point' }], answer: 'past', ref: 'past', level: 1, cat: 'reference',
              explanation: 'had + V3: we look back from a past moment — when we arrived.', explanationUk: 'had + V3: дивимося назад від моменту в минулому — коли ми прибули.' },
            { id: 'q3', round: 'R1', type: 'choice', sentence: 'By next month, they will have completed the course.', prompt: 'Where is the reference point?', promptUk: 'Де точка відліку?',
              options: [{ id: 'now', text: 'NOW' }, { id: 'past', text: 'A past reference point' }, { id: 'future', text: 'A future reference point' }], answer: 'future', ref: 'future', level: 1, cat: 'reference',
              explanation: 'will have + V3: we look back from a future moment — next month.', explanationUk: 'will have + V3: дивимося назад від моменту в майбутньому — наступного місяця.' },
            { id: 'q4', round: 'R2', type: 'choice', prompt: 'Alex can’t find his phone. He ______ it.', promptUk: 'Alex не може знайти телефон. Він ______ його.',
              options: ABC('has lost', 'had lost', 'will have lost'), answer: 'a', ref: 'now', level: 2, cat: 'structure',
              explanation: 'The problem is NOW (he can’t find it), so we look back from now: has lost.', explanationUk: 'Проблема — ЗАРАЗ (він не може його знайти), тож дивимося назад від «зараз»: has lost.' },
            { id: 'q5', round: 'R2', type: 'choice', prompt: 'When the teacher arrived, the students ______ the task.', promptUk: 'Коли прийшов учитель, учні вже ______ завдання.',
              options: ABC('have finished', 'had finished', 'will have finished'), answer: 'b', ref: 'past', level: 2, cat: 'structure',
              explanation: 'The reference point is a past moment (the teacher arrived): had finished.', explanationUk: 'Точка відліку — момент у минулому (прийшов учитель): had finished.' },
            { id: 'q6', round: 'R2', type: 'choice', prompt: 'By the end of tomorrow, we ______ all the lessons planned for this week.', promptUk: 'До кінця завтрашнього дня ми ______ усі уроки, заплановані на цей тиждень.',
              options: ABC('have completed', 'had completed', 'will have completed'), answer: 'c', ref: 'future', level: 2, cat: 'structure',
              explanation: 'The reference point is in the future (the end of tomorrow): will have completed.', explanationUk: 'Точка відліку — у майбутньому (кінець завтрашнього дня): will have completed.' },
            { id: 'q7', round: 'R3', type: 'choice', sentence: 'I’ve lived here for five years.', prompt: 'Does this necessarily mean the person has stopped living here?', promptUk: 'Чи обов’язково це означає, що людина вже тут не живе?',
              options: AB('Yes.', 'No.'), answer: 'b', ref: 'now', level: 2, cat: 'meaning',
              explanation: 'No. The situation continues up to now — the person probably still lives here.', explanationUk: 'Ні. Ситуація триває до «зараз» — людина, найімовірніше, досі тут живе.' },
            { id: 'q8', round: 'R3', type: 'choice', sentence: 'When I arrived, she had left.', prompt: 'Which event happened first?', promptUk: 'Яка подія сталася першою?',
              options: AB('I arrived.', 'She left.'), answer: 'b', ref: 'past', level: 2, cat: 'meaning',
              explanation: 'She left first (had left). My arrival is the past reference point.', explanationUk: 'Спершу вона пішла (had left). Мій прихід — точка відліку в минулому.' },
            { id: 'q9', round: 'R3', type: 'choice', sentence: 'By 10 p.m., I’ll have finished my homework.', prompt: 'When should the homework be complete?', promptUk: 'Коли домашнє завдання має бути виконане?',
              options: ABC('After 10 p.m.', 'By 10 p.m.', 'Only at exactly 10 p.m.'), answer: 'b', ref: 'future', level: 2, cat: 'meaning',
              explanation: '“By 10 p.m.” = at 10 p.m. or earlier.', explanationUk: '«By 10 p.m.» = о 22:00 або раніше.' },
            { id: 'q10', round: 'R4', type: 'gap', template: 'I’m hungry. I {0} anything today.', verb: 'not eat', gaps: [['haven’t eaten', 'have not eaten']], model: 'I’m hungry. I haven’t eaten anything today.', ref: 'now', level: 3, cat: 'build',
              diagnose: [{ any: ['didn’t eat', 'did not eat'], hint: '“Today” isn’t finished — look back from NOW.', hintUk: '«Today» ще не закінчився — дивимося назад від «ЗАРАЗ».' }, { any: ['hadn’t', 'had not'], hint: 'The problem is NOW (I’m hungry).', hintUk: 'Проблема — ЗАРАЗ (я голодний).' }, { any: ['ate', 'eat'], hint: 'Use V3: eat → ate → eaten.', hintUk: 'Потрібна V3: eat → ate → eaten.' }],
              explanation: '“I’m hungry” is NOW, and “today” isn’t finished: haven’t eaten.', explanationUk: '«I’m hungry» — це ЗАРАЗ, і «today» ще триває: haven’t eaten.' },
            { id: 'q11', round: 'R4', type: 'gap', template: 'He knew the ending because he {0} the film before.', verb: 'see', gaps: [['had seen']], model: 'He knew the ending because he had seen the film before.', ref: 'past', level: 3, cat: 'build',
              diagnose: [{ any: ['has seen', 'have seen'], hint: '“He knew” is in the past — look back from there.', hintUk: '«He knew» — це минуле; дивимося назад звідти.' }, { any: ['saw'], hint: 'Use V3: see → saw → seen.', hintUk: 'Потрібна V3: see → saw → seen.' }],
              explanation: 'We look back from a past moment (he knew): had seen.', explanationUk: 'Дивимося назад від моменту в минулому (he knew): had seen.' },
            { id: 'q12', round: 'R4', type: 'gap', template: 'By next June, she {0} enough money to buy a laptop.', verb: 'save', gaps: [['will have saved']], model: 'By next June, she will have saved enough money to buy a laptop.', ref: 'future', level: 3, cat: 'build',
              diagnose: [{ any: ['will has', 'will had'], hint: 'Use will have with every subject.', hintUk: 'will have — з будь-яким підметом.' }, { any: ['will save'], hint: 'Look back from next June: will have + V3.', hintUk: 'Подивися назад від наступного червня: will have + V3.' }],
              explanation: 'We look back from a future moment (next June): will have saved.', explanationUk: 'Дивимося назад від моменту в майбутньому (next June): will have saved.' },
          ],
          results: [
            { min: 11, title: 'Perfect Connection Master', uk: 'Майстер зв’язків Perfect', msg: 'Outstanding! Your Perfect instinct is strong.', msgUk: 'Чудово! Твій інстинкт Perfect дуже сильний.' },
            { min: 9, title: 'Time Connection Expert', uk: 'Експерт часових зв’язків', msg: 'Great work! You can see the connections clearly.', msgUk: 'Чудова робота! Ти чітко бачиш зв’язки.' },
            { min: 7, title: 'Chrono Explorer', uk: 'Хронодослідник', msg: 'Good progress! Review the mistakes and try again.', msgUk: 'Хороший поступ! Переглянь помилки й спробуй ще раз.' },
            { min: 0, title: 'Connection Trainee', uk: 'Стажер зв’язків', msg: 'Every expert starts here. Revisit the Reference Point Lab and try again.', msgUk: 'Кожен експерт починав саме так. Повернися до Reference Point Lab і спробуй ще раз.' },
          ],
          instinctMin: 9,
        },
        teacher: {
          objective: ['Перевірити розуміння й форму без підтримки; отримати чесну статистику за точками відліку й типами завдань.'],
          script: ['“You’ve restored all three connections. Now — without my help. Trust your tense instinct.”'],
          prompts: ['Before you answer: where is the reference point?'],
          expected: ['R1: NOW · past · future. R2: A · B · C. R3: No · She left · By 10 p.m. R4: haven’t eaten · had seen · will have saved.'],
          mistakes: ['q9: «By 10 p.m.» як «рівно о 22:00».', 'q10: *didn’t eat anything today* — день ще не закінчився.', 'q12: *will has saved*.'],
          tips: ['Зараховується лише перша відповідь. Підказки не змінюють бал.', 'Після тесту відкрийте «Review Mistakes» на спільному екрані й обговоріть 2–3 найпоширеніші помилки.', 'Демонстрація вчителя не записує результат у прогрес учнів.'],
          transition: ['“Complete Lesson” → фінальна анімація Mission Complete.'],
          timing: ['~7 хв'],
        } },

      /* ═══ FINAL · MISSION COMPLETE ═══ */
      { id: 's11', type: 'pf-complete', section: 'Finish', title: 'Mission Complete', minutes: 2, scene: 11,
        content: {
          kicker: 'Lesson 04 · Mission Complete',
          backdrop: bd('lesson-04-complete', 'portals', 'gold', 'A fully restored time laboratory. Alex stands proudly in front of the powerful Chrono Compass. Three time portals are connected by brilliant golden energy.', L02 + 'lab-restored.webp'),
          sequence: ['PRESENT CONNECTION — ONLINE', 'PAST CONNECTION — ONLINE', 'FUTURE CONNECTION — ONLINE', 'SYNCHRONISING…', 'ALL CONNECTIONS RESTORED', 'CHRONO COMPASS ONLINE'],
          dialogue: [
            { en: 'We did it!', uk: 'У нас вийшло!' },
            { en: 'You’ve restored the Perfect Connections.', uk: 'Ти відновив(-ла) зв’язки Perfect.' },
            { en: 'Now you can look back from the past, the present, or the future.', uk: 'Тепер ти можеш дивитися назад від минулого, теперішнього чи майбутнього.' },
            { en: 'Time isn’t just about separate events.', uk: 'Час — це не лише окремі події.' },
            { en: 'It’s about how they are connected.', uk: 'Це про те, як вони пов’язані.' },
          ],
          card: {
            title: 'THE PERFECT INSTINCT',
            rows: [
              { key: 'now', tense: 'Present Perfect', text: 'Looking back from NOW.', uk: 'Погляд назад від «ЗАРАЗ».', form: 'have / has + V3' },
              { key: 'past', tense: 'Past Perfect', text: 'Looking back from the PAST.', uk: 'Погляд назад від МИНУЛОГО.', form: 'had + V3' },
              { key: 'future', tense: 'Future Perfect', text: 'Looking back from the FUTURE.', uk: 'Погляд назад від МАЙБУТНЬОГО.', form: 'will have + V3' },
            ],
            note: 'Perfect does not always mean completed.', noteUk: 'Perfect не завжди означає «завершено».',
            motto: 'The reference point changes. The Perfect idea stays the same.', mottoUk: 'Точка відліку змінюється. Ідея Perfect лишається тією самою.',
          },
          achievements: [
            { id: 'explorer', label: 'Reference Point Explorer', uk: 'Дослідник точок відліку', screen: 's03', how: 'Complete the Reference Point Lab', howUk: 'Пройди Reference Point Lab' },
            { id: 'present', label: 'Present Connection Restored', uk: 'Зв’язок із теперішнім відновлено', screen: 's04', how: 'Complete the Present Connection', howUk: 'Пройди Present Connection' },
            { id: 'past', label: 'Past Connection Restored', uk: 'Зв’язок із минулим відновлено', screen: 's05', how: 'Complete the Past Connection', howUk: 'Пройди Past Connection' },
            { id: 'future', label: 'Future Connection Restored', uk: 'Зв’язок із майбутнім відновлено', screen: 's06', how: 'Complete the Future Connection', howUk: 'Пройди Future Connection' },
            { id: 'instinct', label: 'Perfect Instinct Unlocked', uk: 'Інстинкт Perfect розблоковано', challenge: 's10', how: 'Score 9 / 12 or more in the Instinct Challenge', howUk: 'Набери 9 / 12 або більше в Instinct Challenge' },
          ],
          requirements: [
            { screen: 's02', label: 'Discover the Perfect formula (The Perfect Mystery)' },
            { screen: 's03', label: 'Complete the Reference Point Lab mini challenge' },
            { screen: 's04', label: 'Restore the Present Connection' },
            { screen: 's05', label: 'Restore the Past Connection' },
            { screen: 's06', label: 'Restore the Future Connection' },
            { screen: 's07', label: 'Finish the Connection Detector' },
            { screen: 's08', label: 'Repair all 8 damaged sentences' },
            { screen: 's09', label: 'Add sentences to all three parts of My Perfect Timeline' },
            { screen: 's10', label: 'Finish the Instinct Challenge (any score)' },
          ],
        },
        teacher: {
          objective: ['Підсумок, рефлексія, досягнення відповідно до фактичних результатів.'],
          script: ['“We did it! Look at the Perfect Instinct card. Read it with me.”'],
          prompts: ['What is a reference point?', 'Does Perfect always mean finished? Give an example.', 'Which connection was the most difficult for you?'],
          expected: ['The moment we look back from.', 'No — I’ve lived here for five years / We’ve known each other for six years.'],
          mistakes: [],
          tips: ['Досягнення «Perfect Instinct Unlocked» відкривається лише з результатом 9/12 і вище — його можна заробити повторною спробою.', 'Демо вчителя не позначає урок завершеним для учнів.'],
          transition: ['Return to Course → наступний урок курсу.'],
          timing: ['~2 хв'],
        } },
    ],
  };
})();
