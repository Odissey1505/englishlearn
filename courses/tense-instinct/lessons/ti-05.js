/* ─────────────────────────────────────────────────────────────
 * Tense Instinct · Lesson 05 · The Duration Effect
 * The Story Behind the Result
 * A2–B1 (+ optional B2 challenges) · ~45 min · Teacher-Led + Self-Study
 *
 * Тут ЛИШЕ контент (дані): тексти, відповіді, пояснення, підказки,
 * переклади, нотатки вчителя і банк завдань. Інтерфейс — у
 * ti-duration.jsx (типи 'dr-…'), стилі — у ti-duration.css (.ti-l05).
 *
 * Історія «The Time Experiment»: Alex повертається до Chrono Lab після
 * відновлення Perfect Lens (L04). Лабораторія бачить РЕЗУЛЬТАТИ, але не
 * бачить ПРОЦЕСІВ, які до них привели, і того, як довго вони тривали.
 * Duration Module offline. Три експерименти (Present / Past / Future)
 * повертають три фрагменти Duration Lens.
 *
 * ГОЛОВНА МОДЕЛЬ:
 *   Time World → де точка відліку (NOW / момент у минулому / у майбутньому).
 *   Perspective → як ми дивимося на дію.
 *   Perfect Continuous = процес, що тривав / триває ДО точки відліку;
 *   часто підкреслює тривалість або пояснює видимі наслідки.
 *   Не обов’язково незавершена дія; FOR / SINCE не обов’язкові.
 *
 * ЗОБРАЖЕННЯ. Поки фото уроку немає, сцени показують SVG-ілюстрації
 * (без запитів до неіснуючих файлів), а брифінг і фінал — фото
 * лабораторії з Lesson 02. Щоб додати фото: поклади файл у assets/l05/
 * (16:9, .webp) і допиши назву (без .webp) у PHOTOS нижче.
 * Список кадрів і промпти — assets/l05/README.md.
 * ВІДЕО (необов’язкове): assets/l05/lesson05-intro.mp4 + VIDEO = true.
 *
 * ФОРМАТ ЗАВДАННЯ БАНКУ (сталий id — для прогресу, статистики й розподілу):
 *   gap:    { id, type:'gap', cat, world, level, ctx, ctxUk, template:'… {0} …',
 *             verb, gaps:[[прийнятні…]], model, why, whyUk }
 *   choice: { id, type:'choice', cat, world, level, ctx, ctxUk, prompt, options,
 *             answer, why, whyUk }
 *   error:  { id, type:'error', cat, world, broken, bad, fix, options, correct,
 *             accept, ecat, why, whyUk }
 *   ref:    { id, type:'ref', cat, sentence, answer:'present'|'past'|'future',
 *             refLabel, why, whyUk }
 *   speak:  { id, type:'speak', cat, world, prompt, promptUk, frame, model }
 *   order:  { id, type:'order', chips:[…], accept:[речення…] }
 * Відповіді порівнюються без урахування регістру, пробілів, апострофів,
 * кінцевої пунктуації й скорочень (I’ve = I have), але has ≠ have.
 * ───────────────────────────────────────────────────────────── */
(function () {
  var IMG = 'courses/tense-instinct/assets/l05/';
  var L02 = 'courses/tense-instinct/assets/l02/';
  var PHOTOS = [
    'exhausted-runner', 'wet-streets', 'dirty-mechanic', 'painted-wall-result', 'painting-process',
    'lens-combination', 'lesson05-engine', 'present-experiment', 'past-blackout', 'past-runner',
    'past-rain', 'past-bus-stop', 'past-computer', 'future-projection', 'lesson05-signals',
    'reading-result', 'reading-process', 'lesson05-writing', 'lesson05-models', 'lesson05-repair',
    // ще не завантажені: 'lesson05-cover', 'final-calibration', 'duration-restored'
  ];
  var VIDEO = false; // true — коли assets/l05/lesson05-intro.mp4 завантажено
  function photo(name) { return PHOTOS.indexOf(name) >= 0 ? IMG + name + '.webp' : null; }
  // Банер сцени: фото, якщо є; інакше SVG-ілюстрація (art) у кольорі сцени (tint)
  function bd(name, art, tint, alt, fallback, fx) {
    return { image: photo(name) || fallback || null, art: art, tint: tint, alt: alt, fx: fx || null };
  }
  // Картка-сцена: фото (якщо є) або SVG-мініатюра (scene)
  function pic(name, scene, alt, fx) { return { image: photo(name), scene: scene, alt: alt, fx: fx || null }; }
  /* ── Анімації поверх фото (fx) — показують, як працює час ──
   * world: present | past | future — де точка відліку
   * mode:  process — смуга процесу росте до точки відліку (Perfect Continuous)
   *        result  — ✓ і лічильник завершеної кількості (Perfect)
   * ending: 'stopped' — процес щойно припинився (наслідки видно зараз)
   * spots: [[x%, y%]…] — пульсуючі «докази» на фото; rain / heat / flicker /
   * sweep / scan / merge — атмосферні ефекти; reveal:'after' — підпис часу
   * з’являється лише після правильної відповіді (щоб не підказувати). */
  function fx(o) { return o; }

  var AB = function (a, b) { return [{ id: 'a', key: 'A', text: a }, { id: 'b', key: 'B', text: b }]; };
  var ABC = function (a, b, c) { return [{ id: 'a', key: 'A', text: a }, { id: 'b', key: 'B', text: b }, { id: 'c', key: 'C', text: c }]; };
  var YN = [{ id: 'yes', text: 'Yes', uk: 'Так' }, { id: 'no', text: 'No', uk: 'Ні' }];

  /* ── Три рівні підказок (Self-Study): зміст → точка відліку → структура ── */
  var LADDER = [
    { en: 'Think about the meaning: is it a result, or an activity and its duration?', uk: 'Подумай про зміст: це результат чи діяльність і її тривалість?' },
    { en: 'Find the reference point: NOW, a moment in the past, or a moment in the future?', uk: 'Знайди точку відліку: ЗАРАЗ, момент у минулому чи момент у майбутньому?' },
    { en: 'Build it: have / has / had / will have + been + verb-ing.', uk: 'Збери: have / has / had / will have + been + дієслово-ing.' },
  ];

  /* ── Дієслова: форми зберігаються явно (не «просто + ing») ──
   * Британський варіант курсу (practise, travelling); американські
   * варіанти (alt) приймаються у відповідях. */
  var VERBS = {
    study: { base: 'study', ing: 'studying', v3: 'studied' },
    work: { base: 'work', ing: 'working', v3: 'worked' },
    run: { base: 'run', ing: 'running', v3: 'run' },
    wait: { base: 'wait', ing: 'waiting', v3: 'waited' },
    repair: { base: 'repair', ing: 'repairing', v3: 'repaired' },
    play: { base: 'play', ing: 'playing', v3: 'played' },
    travel: { base: 'travel', ing: 'travelling', ingAlt: 'traveling', v3: 'travelled' },
    practise: { base: 'practise', ing: 'practising', ingAlt: 'practicing', v3: 'practised' },
    make: { base: 'make', ing: 'making', v3: 'made' },
    sit: { base: 'sit', ing: 'sitting', v3: 'sat' },
    lie: { base: 'lie', ing: 'lying', v3: 'lain' },
    swim: { base: 'swim', ing: 'swimming', v3: 'swum' },
    paint: { base: 'paint', ing: 'painting', v3: 'painted' },
    read: { base: 'read', ing: 'reading', v3: 'read' },
    write: { base: 'write', ing: 'writing', v3: 'written' },
    live: { base: 'live', ing: 'living', v3: 'lived' },
    learn: { base: 'learn', ing: 'learning', v3: 'learned' },
    test: { base: 'test', ing: 'testing', v3: 'tested' },
    build: { base: 'build', ing: 'building', v3: 'built' },
    rain: { base: 'rain', ing: 'raining', v3: 'rained' },
  };

  /* ── Duration Engine: дані симулятора (обчислення — у ti-duration.jsx) ──
   * Кожна дія має «короткий» (хвилини/години) і «довгий» (дні/тижні/роки)
   * варіант: інше доповнення й інша подія-точка відліку в минулому. */
  var ENGINE = {
    worlds: [
      { key: 'present', label: 'Present', uk: 'Теперішнє', tense: 'Present Perfect Continuous', aux: 'have / has' },
      { key: 'past', label: 'Past', uk: 'Минуле', tense: 'Past Perfect Continuous', aux: 'had' },
      { key: 'future', label: 'Future', uk: 'Майбутнє', tense: 'Future Perfect Continuous', aux: 'will have' },
    ],
    subjects: [
      { id: 'I', text: 'I', aux: 'have', uk: 'я' }, { id: 'He', text: 'He', aux: 'has', uk: 'він' }, { id: 'She', text: 'She', aux: 'has', uk: 'вона' },
      { id: 'We', text: 'We', aux: 'have', uk: 'ми' }, { id: 'They', text: 'They', aux: 'have', uk: 'вони' },
    ],
    activities: [
      { id: 'study', verb: 'study', icon: 'book', uk: 'вчитися',
        short: { obj: '', past: 'before the exam started', pastUk: 'до початку іспиту' },
        long: { obj: 'English', past: 'before the family moved to London', pastUk: 'до переїзду родини в Лондон' } },
      { id: 'work', verb: 'work', icon: 'flask', uk: 'працювати',
        short: { obj: 'on the project', past: 'before the power went out', pastUk: 'до того, як зникло світло' },
        long: { obj: 'at the lab', past: 'before the lab closed', pastUk: 'до закриття лабораторії' } },
      { id: 'run', verb: 'run', icon: 'activity', uk: 'бігати',
        short: { obj: '', past: 'before it started to rain', pastUk: 'до того, як почався дощ' },
        long: { obj: 'every morning', past: 'before the big race', pastUk: 'до великого забігу' } },
      { id: 'wait', verb: 'wait', icon: 'hourglass', uk: 'чекати',
        short: { obj: 'for the bus', past: 'before the bus finally arrived', pastUk: 'до того, як нарешті приїхав автобус' },
        long: { obj: 'for an answer', past: 'before the letter finally arrived', pastUk: 'до того, як нарешті прийшов лист' } },
      { id: 'repair', verb: 'repair', icon: 'wrench', uk: 'ремонтувати',
        short: { obj: 'the robot', past: 'before the alarm rang', pastUk: 'до того, як пролунала тривога' },
        long: { obj: 'the old car', past: 'before it finally started', pastUk: 'до того, як вона нарешті завелася' } },
      { id: 'play', verb: 'play', icon: 'ball', uk: 'грати',
        short: { obj: 'football', past: 'before the storm started', pastUk: 'до початку грози' },
        long: { obj: 'for the school team', past: 'before the final', pastUk: 'до фіналу' } },
      { id: 'travel', verb: 'travel', icon: 'plane', uk: 'подорожувати',
        short: { obj: '', past: 'before the train reached Lviv', pastUk: 'до того, як потяг прибув до Львова' },
        long: { obj: 'around Europe', past: 'before the money ran out', pastUk: 'до того, як скінчилися гроші' } },
      { id: 'practise', verb: 'practise', icon: 'music', uk: 'тренуватися (грати)',
        short: { obj: 'the piano', past: 'before the concert began', pastUk: 'до початку концерту' },
        long: { obj: 'the piano', past: 'before the big competition', pastUk: 'до великого конкурсу' } },
    ],
    units: [
      { key: 'minutes', sg: 'minute', pl: 'minutes', uk: 'хв', values: [5, 10, 15, 20, 30, 40, 45], scale: 'short' },
      { key: 'hours', sg: 'hour', pl: 'hours', uk: 'год', values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], scale: 'short' },
      { key: 'days', sg: 'day', pl: 'days', uk: 'дн.', values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], scale: 'long' },
      { key: 'weeks', sg: 'week', pl: 'weeks', uk: 'тиж.', values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], scale: 'long' },
      { key: 'years', sg: 'year', pl: 'years', uk: 'р.', values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], scale: 'long' },
    ],
    numbers: { 1: 'one', 2: 'two', 3: 'three', 4: 'four', 5: 'five', 6: 'six', 7: 'seven', 8: 'eight', 9: 'nine', 10: 'ten', 15: 'fifteen', 20: 'twenty', 30: 'thirty', 40: 'forty', 45: 'forty-five' },
    // Сталі «годинники» сценаріїв: NOW і точки відліку (години — 0…24)
    clocks: {
      present: { now: 18 },               // NOW = 6 p.m.
      past: { ref: 20 },                  // подія в минулому о 8 p.m. (учора)
      future: { now: 14, ref: 18 },       // NOW = 2 p.m., точка відліку = 6 p.m.
      days: { presentNow: 4, futureNow: 2, futureRef: 4 }, // 0 = Monday … 6 = Sunday (NOW = Friday; у Future NOW = Wednesday, точка = Friday)
      years: { present: 2026, pastRef: 2020, futureRef: 2030 },
      weeks: { futureAhead: 2 },          // «the end of the month» — через 2 тижні
    },
    weekdays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    weekdaysUk: ['понеділка', 'вівторка', 'середи', 'четверга', 'пʼятниці', 'суботи', 'неділі'],
  };

  /* ═══════════════════════════════════════════════════════════
   * БАНК ЗАВДАНЬ (core-завдання — перші в кожній категорії)
   * ═══════════════════════════════════════════════════════════ */
  function G(id, world, level, ctx, ctxUk, template, verb, gaps, model, why, whyUk) {
    return { id: id, type: 'gap', world: world, level: level, ctx: ctx, ctxUk: ctxUk, template: template, verb: verb,
      gaps: Array.isArray(gaps[0]) ? gaps : [gaps], model: model, why: why, whyUk: whyUk };
  }
  function C(id, world, level, ctx, ctxUk, prompt, opts, answer, why, whyUk) {
    return { id: id, type: 'choice', world: world, level: level, ctx: ctx, ctxUk: ctxUk, prompt: prompt,
      options: opts.length === 2 ? AB(opts[0], opts[1]) : ABC(opts[0], opts[1], opts[2]), answer: answer, why: why, whyUk: whyUk };
  }
  // FOR / SINCE: пояснення будується з «сигналу» (phrase)
  function F(id, world, prompt, answer, phrase, note, noteUk) {
    var isFor = answer === 'for';
    return { id: id, type: 'choice', world: world, level: 1, prompt: prompt, signal: true,
      options: [{ id: 'for', text: 'for' }, { id: 'since', text: 'since' }], answer: answer,
      why: (isFor ? '“' + phrase + '” is a period of time (How long?) → FOR.' : '“' + phrase + '” is a starting point (From when?) → SINCE.') + (note ? ' ' + note : ''),
      whyUk: (isFor ? '«' + phrase + '» — це тривалість (Як довго?) → FOR.' : '«' + phrase + '» — це початкова точка (Відколи?) → SINCE.') + (noteUk ? ' ' + noteUk : '') };
  }
  function E(id, world, level, broken, bad, fix, options, correct, ecat, why, whyUk, accept) {
    return { id: id, type: 'error', world: world, level: level, broken: broken, bad: bad, fix: fix, options: options, correct: correct,
      accept: accept || [correct], ecat: ecat, why: why, whyUk: whyUk };
  }
  function R(id, sentence, answer, refLabel, why, whyUk) {
    return { id: id, type: 'ref', world: answer, level: 1, sentence: sentence, answer: answer, refLabel: refLabel, why: why, whyUk: whyUk };
  }
  function S(id, world, prompt, promptUk, frame, model) {
    return { id: id, type: 'speak', world: world, level: 1, prompt: prompt, promptUk: promptUk, frame: frame, model: model };
  }
  function tag(list, cat) { list.forEach(function (t) { t.cat = cat; }); return list; }

  var NOWHY = 'The activity started before now and continues up to now. We focus on the activity and its duration.';

  var BANK = {
    /* ── Present Perfect Continuous (20) ── */
    ppc: tag([
      G('ppc01', 'present', 1, 'Emma started studying at 2 p.m. It is now 5 p.m.', 'Емма почала вчитися о 14:00. Зараз 17:00.',
        'Emma {0} for three hours.', 'study', ['has been studying'], 'Emma has been studying for three hours.',
        'She started before now (2 p.m.) and she is still studying now (5 p.m.). We focus on the activity and how long it has lasted.', 'Вона почала до «зараз» (о 14:00) і досі вчиться (17:00). Фокус — на діяльності й тому, як довго вона триває.'),
      G('ppc02', 'present', 1, 'The children are covered in mud.', 'Діти всі в багнюці.',
        'They {0} outside.', 'play', ['have been playing'], 'They have been playing outside.',
        'The mud is evidence NOW. A recent activity explains the present situation. We don’t need FOR or SINCE.', 'Багнюка — це доказ ЗАРАЗ. Недавня діяльність пояснює теперішню ситуацію. FOR чи SINCE не потрібні.'),
      G('ppc03', 'present', 2, 'I feel tired.', 'Я почуваюся втомленим.',
        'I feel tired because I {0} well lately.', 'not sleep', ['haven’t been sleeping'], 'I feel tired because I haven’t been sleeping well lately.',
        '“Lately” is a period up to now. The negative activity (not sleeping well) explains how I feel now: haven’t + been + sleeping.', '«Lately» — період аж до «зараз». Заперечна дія (погано сплю) пояснює, як я почуваюся зараз: haven’t + been + sleeping.'),
      G('ppc04', 'present', 1, 'Your friend arrives at the café and sees you at the table.', 'Твій друг приходить у кафе й бачить тебе за столиком.',
        '{0} you {1} long?', 'wait', [['Have'], ['been waiting']], 'Have you been waiting long?',
        'Your friend asks about an activity that started before now and continues up to now. Question order: Have + you + been + waiting?', 'Друг питає про дію, що почалася до «зараз» і триває досі. Порядок у питанні: Have + you + been + waiting?'),
      G('ppc05', 'present', 1, 'He started repairing the computer two hours ago, and he is still doing it.', 'Він почав ремонтувати комп’ютер дві години тому й досі цим займається.',
        'He {0} the computer for two hours.', 'repair', ['has been repairing'], 'He has been repairing the computer for two hours.',
        'The activity started two hours ago and is still in progress now. He → has been + repairing.', 'Дія почалася дві години тому й досі триває. He → has been + repairing.'),
      G('ppc06', 'present', 1, 'Your friend’s eyes are red, and there are tissues everywhere.', 'У друга червоні очі, а навколо повно серветок.',
        '{0} you {1}?', 'cry', [['Have'], ['been crying']], 'Have you been crying?',
        'The red eyes are evidence now. We ask about the recent activity that explains them.', 'Червоні очі — доказ зараз. Ми питаємо про недавню дію, що це пояснює.'),
      G('ppc07', 'present', 1, 'Max joined the school band in September. He still plays in it.', 'Макс приєднався до шкільного гурту у вересні. Він досі в ньому грає.',
        'Max {0} in the school band since September.', 'play', ['has been playing'], 'Max has been playing in the school band since September.',
        'September is the starting point, and the activity continues up to now.', 'Вересень — початкова точка, а діяльність триває до «зараз».'),
      G('ppc08', 'present', 1, 'It started raining this morning. It is still raining.', 'Дощ почався вранці. Він досі йде.',
        'It {0} since this morning.', 'rain', ['has been raining'], 'It has been raining since this morning.',
        'The rain started this morning and continues now: has been raining.', 'Дощ почався вранці й триває зараз: has been raining.'),
      G('ppc09', 'present', 1, 'Sofia and Mark started a phone call an hour ago. They are still talking.', 'Софія і Марк почали розмову годину тому. Вони досі говорять.',
        'They {0} on the phone for an hour.', 'talk', ['have been talking'], 'They have been talking on the phone for an hour.',
        'An activity that has lasted one hour up to now. They → have been + talking.', 'Дія, що триває годину аж до «зараз». They → have been + talking.'),
      G('ppc10', 'present', 2, 'You want to know how long your classmate’s guitar lessons have lasted.', 'Ти хочеш дізнатися, як довго однокласник уже вчиться грати на гітарі.',
        'How long {0} you {1} the guitar?', 'learn', [['have'], ['been learning']], 'How long have you been learning the guitar?',
        'A question about duration up to now: How long + have + you + been + learning?', 'Питання про тривалість до «зараз»: How long + have + you + been + learning?'),
      G('ppc11', 'present', 1, 'The kitchen smells wonderful, and Dad is in there.', 'На кухні чудово пахне, а тато там.',
        'Dad {0}.', 'cook', ['has been cooking'], 'Dad has been cooking.',
        'The smell is evidence of a recent activity. We don’t say how long — and that’s fine.', 'Запах — доказ недавньої дії. Ми не кажемо, як довго — і це нормально.'),
      G('ppc12', 'present', 2, 'Nina has exams this month, so she has no time for her hobby.', 'Цього місяця в Ніни іспити, тож на хобі немає часу.',
        'Nina {0} much recently.', 'not draw', ['hasn’t been drawing'], 'Nina hasn’t been drawing much recently.',
        'Over the recent period up to now, the activity hasn’t been happening much. She → hasn’t been + drawing.', 'За останній час (до «зараз») ця дія майже не відбувалася. She → hasn’t been + drawing.'),
      G('ppc13', 'present', 2, 'The match has just finished. The players are out of breath.', 'Матч щойно закінчився. Гравці задихаються.',
        'They {0} for ninety minutes.', 'run', ['have been running'], 'They have been running for ninety minutes.',
        'The running has just stopped, but we can still use Present Perfect Continuous: the activity explains the situation now. Spelling: run → running.', 'Біг щойно припинився, але ми все одно вживаємо Present Perfect Continuous: дія пояснює ситуацію зараз. Правопис: run → running.'),
      G('ppc14', 'present', 2, 'I moved to Kyiv in 2023. I still live here.', 'Я переїхав до Києва у 2023 році. Досі тут живу.',
        'I {0} in Kyiv since 2023.', 'live', ['have been living', 'have lived'], 'I have been living in Kyiv since 2023.',
        'Both “have been living” and “have lived” are correct here. The continuous form highlights the ongoing situation and its duration.', 'Тут правильні обидва варіанти: «have been living» і «have lived». Тривала форма підкреслює ситуацію, що триває, і її тривалість.'),
      G('ppc15', 'present', 1, 'Ben looks at his watch. The bus is very late.', 'Бен дивиться на годинник. Автобус дуже запізнюється.',
        'Ben {0} for the bus for forty minutes.', 'wait', ['has been waiting'], 'Ben has been waiting for the bus for forty minutes.',
        'He started waiting forty minutes ago and he is still waiting now.', 'Він почав чекати сорок хвилин тому й досі чекає.'),
      G('ppc16', 'present', 2, 'You want to know about your friend’s activities in the last few weeks.', 'Ти хочеш дізнатися, чим друг займався останні тижні.',
        'What {0} you {1} lately?', 'do', [['have'], ['been doing']], 'What have you been doing lately?',
        '“Lately” = the recent period up to now. Question: What + have + you + been + doing?', '«Lately» = останній час аж до «зараз». Питання: What + have + you + been + doing?'),
      G('ppc17', 'present', 1, 'Ollie’s fingers are covered in paint. He is in the art room.', 'Пальці Оллі в фарбі. Він у кабінеті мистецтва.',
        'Ollie {0}.', 'paint', ['has been painting'], 'Ollie has been painting.',
        'The paint on his fingers is evidence of the activity. The picture may not be finished.', 'Фарба на пальцях — доказ діяльності. Картина може бути ще не завершена.'),
      G('ppc18', 'present', 1, 'My sister and I started building a model city on Monday. We are still working on it.', 'Ми з сестрою почали будувати модель міста в понеділок і досі над нею працюємо.',
        'We {0} the model city since Monday.', 'build', ['have been building'], 'We have been building the model city since Monday.',
        'Monday is the starting point; the building continues now. The city isn’t finished.', 'Понеділок — початкова точка; будівництво триває. Місто ще не готове.'),
      G('ppc19', 'present', 1, 'Your phone battery is almost empty. You used it for videos all day.', 'Батарея телефону майже розряджена. Ти цілий день дивився відео.',
        'I {0} videos all day.', 'watch', ['have been watching'], 'I have been watching videos all day.',
        'The empty battery is the result now; the sentence describes the long activity that caused it.', 'Розряджена батарея — результат зараз; речення описує тривалу дію, що до цього призвела.'),
      G('ppc20', 'present', 1, 'The scientists started testing the machine at 9 a.m. It is noon, and they haven’t stopped.', 'Науковці почали тестувати машину о 9:00. Зараз полудень, і вони не зупинялися.',
        'The scientists {0} the machine since 9 a.m.', 'test', ['have been testing'], 'The scientists have been testing the machine since 9 a.m.',
        '9 a.m. is the starting point; the testing continues up to now.', '9:00 — початкова точка; тестування триває до «зараз».'),
    ], 'ppc'),

    /* ── Past Perfect Continuous (20) ── */
    pastpc: tag([
      G('pst01', 'past', 1, 'We started waiting at 9:00. The teacher arrived at 9:20.', 'Ми почали чекати о 9:00. Учитель прийшов о 9:20.',
        'Before the teacher arrived, we {0} for twenty minutes.', 'wait', ['had been waiting'], 'Before the teacher arrived, we had been waiting for twenty minutes.',
        'The reference point is in the past (the teacher arrived). The waiting continued up to that moment.', 'Точка відліку — у минулому (прийшов учитель). Очікування тривало аж до того моменту.'),
      G('pst02', 'past', 1, 'He was tired at breakfast.', 'Він був утомлений за сніданком.',
        'He was tired because he {0} all night.', 'work', ['had been working'], 'He was tired because he had been working all night.',
        'The past situation (tired at breakfast) is explained by a long activity before it.', 'Минулу ситуацію (втома за сніданком) пояснює тривала дія перед нею.'),
      G('pst03', 'past', 1, 'The engineers started testing at noon. The alarm rang at 3 p.m.', 'Інженери почали тестування опівдні. Тривога пролунала о 15:00.',
        'Before the alarm rang, the engineers {0} the system for three hours.', 'test', ['had been testing'], 'Before the alarm rang, the engineers had been testing the system for three hours.',
        'Noon → 3 p.m. = three hours of testing up to a past moment (the alarm).', 'Опівдні → 15:00 = три години тестування до моменту в минулому (тривоги).'),
      G('pst04', 'past', 2, 'She started studying only five minutes before the interruption.', 'Вона почала вчитися лише за п’ять хвилин до того, як її перервали.',
        'She {0} long before the interruption.', 'not study', ['hadn’t been studying'], 'She hadn’t been studying long before the interruption.',
        'Only five minutes — not a long time — before a past moment: hadn’t + been + studying.', 'Лише п’ять хвилин — недовго — до моменту в минулому: hadn’t + been + studying.'),
      G('pst05', 'past', 2, 'The travellers waited for help on the mountain road. You ask about their journey before help came.', 'Мандрівники чекали допомоги на гірській дорозі. Ти питаєш про їхню подорож до того, як прийшла допомога.',
        '{0} they {1} for long before help arrived?', 'travel', [['Had'], ['been travelling', 'been traveling']], 'Had they been travelling for long before help arrived?',
        'A question about an activity before a past moment: Had + they + been + travelling? (British: travelling; American: traveling.)', 'Питання про дію до моменту в минулому: Had + they + been + travelling? (брит. travelling; амер. traveling.)'),
      G('pst06', 'past', 1, 'The streets were wet when we went out.', 'Коли ми вийшли, вулиці були мокрі.',
        'It {0} all morning.', 'rain', ['had been raining'], 'It had been raining all morning.',
        'Past evidence (wet streets then) is explained by an earlier activity.', 'Доказ у минулому (тоді мокрі вулиці) пояснюється ще ранішою дією.'),
      G('pst07', 'past', 1, 'Mia’s eyes were red when I saw her yesterday.', 'Учора, коли я побачив Мію, у неї були червоні очі.',
        'She {0}.', 'cry', ['had been crying'], 'She had been crying.',
        'The reference point is yesterday, when I saw her. The crying happened before that moment.', 'Точка відліку — учора, коли я її побачив. Плач відбувався до того моменту.'),
      G('pst08', 'past', 1, 'Tom got to the bus stop at 8:00. The bus finally came at 8:40.', 'Том прийшов на зупинку о 8:00. Автобус нарешті приїхав о 8:40.',
        'Tom {0} for forty minutes when the bus finally came.', 'wait', ['had been waiting'], 'Tom had been waiting for forty minutes when the bus finally came.',
        '8:00 → 8:40: forty minutes of waiting up to a past moment.', '8:00 → 8:40: сорок хвилин очікування до моменту в минулому.'),
      G('pst09', 'past', 1, 'The film started at 7 p.m. The power went out at 8:30 p.m.', 'Фільм почався о 19:00. Світло зникло о 20:30.',
        'We {0} the film for an hour and a half when the power went out.', 'watch', ['had been watching'], 'We had been watching the film for an hour and a half when the power went out.',
        'The watching continued for 1.5 hours up to the power cut (a past moment).', 'Перегляд тривав півтори години до вимкнення світла (момент у минулому).'),
      G('pst10', 'past', 2, 'Anna played for the school team for three years. Then, last summer, she joined a new club.', 'Анна три роки грала за шкільну команду. Потім, минулого літа, перейшла в новий клуб.',
        'Before she joined the club, Anna {0} for the school team for three years.', 'play', ['had been playing'], 'Before she joined the club, Anna had been playing for the school team for three years.',
        'Three years of activity up to a past event (joining the club).', 'Три роки діяльності до події в минулому (переходу в клуб).'),
      G('pst11', 'past', 1, 'The computer started processing data at 6 p.m. It crashed at midnight.', 'Комп’ютер почав обробляти дані о 18:00. О півночі він зависнув.',
        'It {0} data for six hours when it crashed.', 'process', ['had been processing'], 'It had been processing data for six hours when it crashed.',
        'Six hours of processing up to the crash — a long activity that explains the past problem.', 'Шість годин обробки до збою — тривала дія, що пояснює проблему в минулому.'),
      G('pst12', 'past', 1, 'When the coach arrived, the players were already hot and sweaty.', 'Коли прийшов тренер, гравці вже були спітнілі.',
        'The players {0} for half an hour before the coach arrived.', 'train', ['had been training'], 'The players had been training for half an hour before the coach arrived.',
        'Training up to a past moment (the coach arrived) explains why they were hot.', 'Тренування до моменту в минулому (прихід тренера) пояснює, чому їм було жарко.'),
      G('pst13', 'past', 1, 'Mum was still in the kitchen when the guests arrived. The kitchen was hot.', 'Коли прийшли гості, мама ще була на кухні. На кухні було спекотно.',
        'Mum {0} all afternoon when the guests arrived.', 'bake', ['had been baking'], 'Mum had been baking all afternoon when the guests arrived.',
        'A long activity before a past moment (the guests arrived). Spelling: bake → baking.', 'Тривала дія до моменту в минулому (прихід гостей). Правопис: bake → baking.'),
      G('pst14', 'past', 2, 'You want to know how long your friend revised before the exam.', 'Ти хочеш дізнатися, як довго друг повторював матеріал до іспиту.',
        'How long {0} you {1} before the exam started?', 'revise', [['had'], ['been revising']], 'How long had you been revising before the exam started?',
        'A question about duration before a past point: How long + had + you + been + revising?', 'Питання про тривалість до точки в минулому: How long + had + you + been + revising?'),
      G('pst15', 'past', 2, 'Leo lived in Odesa from 2019 to 2024. Then he moved to Lviv.', 'Лео жив в Одесі з 2019 до 2024 року. Потім переїхав до Львова.',
        'Before he moved to Lviv, Leo {0} in Odesa for five years.', 'live', ['had been living', 'had lived'], 'Before he moved to Lviv, Leo had been living in Odesa for five years.',
        'Both “had been living” and “had lived” are correct: a situation lasting up to a past moment.', 'Правильні обидва: «had been living» і «had lived» — ситуація, що тривала до моменту в минулому.'),
      G('pst16', 'past', 2, 'Kate fell asleep at 9:50 p.m. The phone rang at 10 p.m.', 'Кейт заснула о 21:50. Телефон задзвонив о 22:00.',
        'Kate {0} for long when the phone rang.', 'not sleep', ['hadn’t been sleeping'], 'Kate hadn’t been sleeping for long when the phone rang.',
        'Only ten minutes of sleep before a past moment: hadn’t + been + sleeping.', 'Лише десять хвилин сну до моменту в минулому: hadn’t + been + sleeping.'),
      G('pst17', 'past', 1, 'The hikers started climbing at 7 a.m. They reached the top at noon.', 'Туристи почали підйом о 7:00. На вершину вони дісталися опівдні.',
        'They {0} for five hours when they reached the top.', 'climb', ['had been climbing'], 'They had been climbing for five hours when they reached the top.',
        '7 a.m. → noon = five hours of climbing up to a past moment.', '7:00 → полудень = п’ять годин підйому до моменту в минулому.'),
      G('pst18', 'past', 1, 'The band started playing loud music at 8 p.m. The neighbours called at 11 p.m.', 'Гурт почав гучно грати о 20:00. Сусіди подзвонили о 23:00.',
        'The band {0} loud music for three hours when the neighbours called.', 'play', ['had been playing'], 'The band had been playing loud music for three hours when the neighbours called.',
        'Three hours of activity before a past event — that’s why the neighbours called.', 'Три години діяльності до події в минулому — ось чому подзвонили сусіди.'),
      G('pst19', 'past', 2, 'Dan’s clothes were wet when he came home.', 'Коли Ден прийшов додому, його одяг був мокрий.',
        '{0} he {1} in the rain?', 'walk', [['Had'], ['been walking']], 'Had he been walking in the rain?',
        'We ask about an activity before a past moment (he came home): Had + he + been + walking?', 'Питаємо про дію до моменту в минулому (прийшов додому): Had + he + been + walking?'),
      G('pst20', 'past', 2, 'At the picnic, the ice cream was in the sun from 1 p.m. When we opened it at 2 p.m., it had melted.', 'На пікніку морозиво лежало на сонці з 13:00. Коли ми відкрили його о 14:00, воно розтануло.',
        'It {0} in the sun for an hour.', 'sit', ['had been sitting'], 'It had been sitting in the sun for an hour.',
        'An hour of “sitting” (staying) in the sun up to a past moment. Spelling: sit → sitting (double t).', 'Година «перебування» на сонці до моменту в минулому. Правопис: sit → sitting (подвоєне t).'),
    ], 'pastpc'),

    /* ── Future Perfect Continuous (16) ── */
    fpc: tag([
      G('fut01', 'future', 1, 'He starts work at 10 a.m. Reference point: 4 p.m.', 'Він починає працювати о 10:00. Точка відліку: 16:00.',
        'By 4 p.m., he {0} for six hours.', 'work', ['will have been working'], 'By 4 p.m., he will have been working for six hours.',
        '10 a.m. → 4 p.m. = six hours of work up to a future point.', '10:00 → 16:00 = шість годин роботи до точки в майбутньому.'),
      G('fut02', 'future', 1, 'She started studying English in September 2024. Reference point: September 2027.', 'Вона почала вчити англійську у вересні 2024. Точка відліку: вересень 2027.',
        'By September 2027, she {0} English for three years.', 'study', ['will have been studying'], 'By September 2027, she will have been studying English for three years.',
        'The activity started before now and will continue up to a future point: three years in total.', 'Діяльність почалася до «зараз» і триватиме до точки в майбутньому: разом три роки.'),
      G('fut03', 'future', 1, 'They leave at 8 a.m. Reference point: 11 a.m.', 'Вони вирушають о 8:00. Точка відліку: 11:00.',
        'By 11 a.m., they {0} for three hours.', 'travel', ['will have been travelling', 'will have been traveling'], 'By 11 a.m., they will have been travelling for three hours.',
        '8 a.m. → 11 a.m. = three hours of travelling up to a future point.', '8:00 → 11:00 = три години подорожі до точки в майбутньому.'),
      G('fut04', 'future', 1, 'Lena started at this school in June 2025. Reference point: June 2027.', 'Лєна почала навчання в цій школі в червні 2025. Точка відліку: червень 2027.',
        'By June 2027, Lena {0} at this school for two years.', 'study', ['will have been studying'], 'By June 2027, Lena will have been studying at this school for two years.',
        'Two years of studying up to a future point. “Will have been” is the same for every subject.', 'Два роки навчання до точки в майбутньому. «Will have been» — однаково для всіх осіб.'),
      G('fut05', 'future', 1, 'The marathon starts at 9 a.m. At noon, the runners will still be running.', 'Марафон починається о 9:00. Опівдні бігуни ще бігтимуть.',
        'By noon, the runners {0} for three hours.', 'run', ['will have been running'], 'By noon, the runners will have been running for three hours.',
        '9 a.m. → noon = three hours of running, measured at a future point. Spelling: running.', '9:00 → полудень = три години бігу, виміряні в точці майбутнього. Правопис: running.'),
      G('fut06', 'future', 2, 'Our family moved here in 2017. Reference point: next summer (2027).', 'Наша родина переїхала сюди у 2017. Точка відліку: наступне літо (2027).',
        'By next summer, we {0} here for ten years.', 'live', ['will have been living', 'will have lived'], 'By next summer, we will have been living here for ten years.',
        'Both “will have been living” and “will have lived” work: a situation lasting up to a future point.', 'Підходять обидва: «will have been living» і «will have lived» — ситуація, що триватиме до точки в майбутньому.'),
      G('fut07', 'future', 2, 'She starts work at 10 a.m. A full shift is eight hours.', 'Вона починає працювати о 10:00. Повна зміна — вісім годин.',
        'By 5 p.m., she {0} for a full eight hours yet.', 'not work', ['won’t have been working'], 'By 5 p.m., she won’t have been working for a full eight hours yet.',
        '10 a.m. → 5 p.m. is only seven hours, so the full eight hours won’t be complete: won’t + have been + working.', '10:00 → 17:00 — лише сім годин, тож повних восьми ще не буде: won’t + have been + working.'),
      G('fut08', 'future', 2, 'Your friend moved to this city ten years before next summer. Ask about it.', 'Друг переїхав у це місто за десять років до наступного літа. Запитай про це.',
        '{0} you {1} here for ten years by next summer?', 'live', [['Will'], ['have been living']], 'Will you have been living here for ten years by next summer?',
        'A question about duration up to a future point: Will + you + have been + living?', 'Питання про тривалість до точки в майбутньому: Will + you + have been + living?'),
      G('fut09', 'future', 1, 'The gamers started a tournament at 6 p.m. It will go on all night.', 'Геймери почали турнір о 18:00. Він триватиме всю ніч.',
        'By midnight, they {0} for six hours.', 'play', ['will have been playing'], 'By midnight, they will have been playing for six hours.',
        '6 p.m. → midnight = six hours of playing up to a future point.', '18:00 → північ = шість годин гри до точки в майбутньому.'),
      G('fut10', 'future', 2, 'Grandpa started repairing his old car in March. It is a long project.', 'Дідусь почав ремонтувати стару машину в березні. Це тривалий проєкт.',
        'By December, Grandpa {0} his car for nine months.', 'repair', ['will have been repairing'], 'By December, Grandpa will have been repairing his car for nine months.',
        'March → December = nine months of repairing, measured at a future point.', 'Березень → грудень = дев’ять місяців ремонту, виміряні в точці майбутнього.'),
      G('fut11', 'future', 1, 'The scientists start the test at 12 p.m. Reference point: 6 p.m.', 'Науковці починають тест о 12:00. Точка відліку: 18:00.',
        'By 6 p.m., the scientists {0} the machine for six hours.', 'test', ['will have been testing'], 'By 6 p.m., the scientists will have been testing the machine for six hours.',
        '12 p.m. → 6 p.m. = six hours of testing up to a future point.', '12:00 → 18:00 = шість годин тестування до точки в майбутньому.'),
      G('fut12', 'future', 2, 'Mark starts waiting at the airport at 2 p.m. His sister’s plane lands at 4 p.m.', 'Марк починає чекати в аеропорту о 14:00. Літак сестри приземляється о 16:00.',
        'When her plane lands, Mark {0} for two hours.', 'wait', ['will have been waiting'], 'When her plane lands, Mark will have been waiting for two hours.',
        'The reference point is a future event (the plane lands). The waiting will last two hours up to it.', 'Точка відліку — подія в майбутньому (приземлення). Очікування триватиме до неї дві години.'),
      G('fut13', 'future', 2, 'Ask your classmate about the end of the English course.', 'Запитай однокласника про кінець курсу англійської.',
        'How long {0} you {1} English by the end of the course?', 'learn', [['will'], ['have been learning']], 'How long will you have been learning English by the end of the course?',
        'Duration question with a future reference point: How long + will + you + have been + learning?', 'Питання про тривалість із точкою в майбутньому: How long + will + you + have been + learning?'),
      G('fut14', 'future', 2, 'Tomorrow the band starts rehearsing at 9 a.m. The concert begins at 7 p.m.', 'Завтра гурт починає репетицію о 9:00. Концерт о 19:00.',
        'By the time the concert begins, they {0} for ten hours.', 'rehearse', ['will have been rehearsing'], 'By the time the concert begins, they will have been rehearsing for ten hours.',
        '9 a.m. → 7 p.m. = ten hours up to a future event (the concert).', '9:00 → 19:00 = десять годин до події в майбутньому (концерту).'),
      G('fut15', 'future', 2, 'It started snowing two days ago. The forecast says it will snow until Friday — four days in total.', 'Сніг почав падати два дні тому. За прогнозом він падатиме до п’ятниці — разом чотири дні.',
        'By Friday, it {0} for four days.', 'snow', ['will have been snowing'], 'By Friday, it will have been snowing for four days.',
        'The activity started BEFORE now, but the reference point (Friday) is in the future. A future reference point doesn’t mean the activity starts in the future.', 'Дія почалася ДО «зараз», але точка відліку (п’ятниця) — у майбутньому. Точка в майбутньому не означає, що дія почнеться в майбутньому.'),
      G('fut16', 'future', 2, 'Kate began her podcast in 2024. She plans to continue it. Reference point: 2029.', 'Кейт почала свій подкаст у 2024. Вона планує продовжувати. Точка відліку: 2029.',
        'By 2029, Kate {0} her podcast for five years.', 'make', ['will have been making'], 'By 2029, Kate will have been making her podcast for five years.',
        'Five years of activity up to a future point. Spelling: make → making (drop the e).', 'П’ять років діяльності до точки в майбутньому. Правопис: make → making (без e).'),
    ], 'fpc'),

    /* ── FOR / SINCE (24) ── */
    forsince: tag([
      F('fs01', 'present', 'I have been studying ___ two hours.', 'for', 'two hours'),
      F('fs02', 'present', 'She has been working here ___ September.', 'since', 'September'),
      F('fs03', 'past', 'They had been waiting ___ thirty minutes before the train arrived.', 'for', 'thirty minutes'),
      F('fs04', 'present', 'He has been learning English ___ he was seven.', 'since', 'he was seven'),
      F('fs05', 'future', 'By next month, we will have been living here ___ five years.', 'for', 'five years'),
      F('fs06', 'present', 'It has been raining ___ Monday.', 'since', 'Monday'),
      F('fs07', 'present', 'We have been friends ___ primary school.', 'since', 'primary school', 'Here it means “since the time we were in primary school”.', 'Тут це означає «відтоді, як ми були в початковій школі».'),
      F('fs08', 'present', 'Tom has been playing the drums ___ a long time.', 'for', 'a long time'),
      F('fs09', 'present', 'I have known Ana ___ 2019.', 'since', '2019', 'This sentence is Present Perfect, not Perfect Continuous — FOR and SINCE work with both.', 'Це речення в Present Perfect, а не Perfect Continuous — FOR і SINCE працюють з обома.'),
      F('fs10', 'past', 'She had been driving ___ six hours when she stopped for coffee.', 'for', 'six hours'),
      F('fs11', 'present', 'They have been building the bridge ___ last spring.', 'since', 'last spring'),
      F('fs12', 'present', 'Have you been waiting ___ long?', 'for', 'long', '“For long” = for a long time.', '«For long» = довго.'),
      F('fs13', 'present', 'He hasn’t been feeling well ___ yesterday.', 'since', 'yesterday'),
      F('fs14', 'future', 'By 9 p.m., the team will have been training ___ three hours.', 'for', 'three hours'),
      F('fs15', 'present', 'My parents have had this car ___ ten years.', 'for', 'ten years', 'HAVE (= own) is a state verb, so we use Present Perfect here — FOR still describes the period.', 'HAVE (= мати, володіти) — дієслово стану, тому тут Present Perfect; FOR усе одно позначає період.'),
      F('fs16', 'present', 'The shop has been open ___ 8 a.m.', 'since', '8 a.m.'),
      F('fs17', 'past', 'We had been walking ___ dawn when we finally saw the lake.', 'since', 'dawn'),
      F('fs18', 'present', 'I have been practising this song ___ weeks.', 'for', 'weeks'),
      F('fs19', 'present', 'Emma has been working on her project ___ the beginning of the month.', 'since', 'the beginning of the month'),
      F('fs20', 'present', 'They have lived in Kharkiv ___ ages.', 'for', 'ages', '“Ages” = a very long time.', '«Ages» = дуже довго.'),
      F('fs21', 'present', 'The baby has been sleeping ___ twenty minutes.', 'for', 'twenty minutes'),
      F('fs22', 'present', 'He has been saving money ___ his last birthday.', 'since', 'his last birthday'),
      F('fs23', 'present', 'I haven’t been gaming much ___ the exams started.', 'since', 'the exams started'),
      F('fs24', 'present', 'Our teacher has been teaching at this school ___ almost twenty years.', 'for', 'almost twenty years'),
    ], 'forsince'),

    /* ── Perfect vs Perfect Continuous: обери фокус (24) ── */
    focus: tag([
      C('fc01', 'present', 1, 'You want to emphasise the number of emails you completed.', 'Ти хочеш підкреслити кількість написаних листів.',
        'Which sentence fits?', ['I have written ten emails.', 'I have been writing emails.'], 'a',
        'A number of completed things (ten emails) → Perfect.', 'Кількість завершених речей (десять листів) → Perfect.'),
      C('fc02', 'present', 1, 'You want to explain why your eyes are tired.', 'Ти хочеш пояснити, чому втомилися очі.',
        'Which sentence fits?', ['I have watched three videos.', 'I have been watching videos all evening.'], 'b',
        'Tired eyes are evidence of a long activity → Perfect Continuous.', 'Утомлені очі — доказ тривалої дії → Perfect Continuous.'),
      C('fc03', 'past', 1, 'You want to emphasise how long the workers were active before lunch.', 'Ти хочеш підкреслити, як довго робітники працювали до обіду.',
        'Which sentence fits?', ['They had repaired two machines.', 'They had been repairing machines for four hours.'], 'b',
        '“How long” = duration of the activity → Perfect Continuous (before a past point: had been).', '«Як довго» = тривалість дії → Perfect Continuous (до точки в минулому: had been).'),
      C('fc04', 'future', 1, 'You want to emphasise the number of tasks that will be completed by Friday.', 'Ти хочеш підкреслити кількість завдань, які буде виконано до п’ятниці.',
        'Which sentence fits?', ['I will have completed ten tasks.', 'I will have been working on tasks for five days.'], 'a',
        'A completed quantity by a future point → Future Perfect.', 'Виконана кількість до точки в майбутньому → Future Perfect.'),
      C('fc05', 'present', 2, 'You want to emphasise your experience of practising continuously over the last few months.', 'Ти хочеш підкреслити, що безперервно тренувався останні кілька місяців.',
        'Which sentence fits?', ['I have practised the song twenty times.', 'I have been practising the song for months.'], 'b',
        'A long, repeated activity over a period → Perfect Continuous. (“Twenty times” counts results → Perfect.)', 'Тривала, повторювана діяльність протягом періоду → Perfect Continuous. («Двадцять разів» — підрахунок → Perfect.)'),
      C('fc06', 'present', 1, 'You want to say how many kilometres you completed.', 'Ти хочеш сказати, скільки кілометрів ти подолав.',
        'Which sentence fits?', ['I have run ten kilometres.', 'I have been running all morning.'], 'a',
        'A completed distance (ten kilometres) → Perfect.', 'Подолана відстань (десять кілометрів) → Perfect.'),
      C('fc07', 'present', 1, 'You want to explain why you are out of breath.', 'Ти хочеш пояснити, чому задихаєшся.',
        'Which sentence fits?', ['I have been running.', 'I have run two laps.'], 'a',
        'Being out of breath is evidence of a recent activity → Perfect Continuous.', 'Задишка — доказ недавньої дії → Perfect Continuous.'),
      C('fc08', 'present', 1, 'You want to show that the room is finished and ready.', 'Ти хочеш показати, що кімната готова.',
        'Which sentence fits?', ['We have painted the room.', 'We have been painting the room.'], 'a',
        'The completed result (a finished room) → Perfect.', 'Завершений результат (готова кімната) → Perfect.'),
      C('fc09', 'present', 2, 'You want to explain the paint on your clothes. The room may not be finished.', 'Ти хочеш пояснити фарбу на одязі. Кімната може бути ще не готова.',
        'Which sentence fits?', ['I have painted the room.', 'I have been painting the room.'], 'b',
        'The activity explains the evidence; it doesn’t tell us if the room is finished → Perfect Continuous.', 'Діяльність пояснює доказ і не каже, чи кімната готова → Perfect Continuous.'),
      C('fc10', 'past', 1, 'You want to emphasise the number of pages they had finished before lunch.', 'Ти хочеш підкреслити, скільки сторінок вони написали до обіду.',
        'Which sentence fits?', ['They had written ten pages before lunch.', 'They had been writing all morning before lunch.'], 'a',
        'A completed quantity before a past point → Past Perfect.', 'Завершена кількість до точки в минулому → Past Perfect.'),
      C('fc11', 'past', 1, 'You want to explain why she was tired when you met her.', 'Ти хочеш пояснити, чому вона була втомлена, коли ви зустрілися.',
        'Which sentence fits?', ['She had been studying all night.', 'She had studied three chapters.'], 'a',
        'A long activity before a past moment explains the past situation → Past Perfect Continuous.', 'Тривала дія до моменту в минулому пояснює ту ситуацію → Past Perfect Continuous.'),
      C('fc12', 'future', 1, 'You want to talk about the number of models you will have by Friday.', 'Ти хочеш сказати, скільки моделей у вас буде до п’ятниці.',
        'Which sentence fits?', ['By Friday, we will have built three models.', 'By Friday, we will have been building models for a week.'], 'a',
        'An achieved quantity by a future point → Future Perfect.', 'Досягнута кількість до точки в майбутньому → Future Perfect.'),
      C('fc13', 'future', 2, 'You want to talk about how long the building activity will have lasted by Friday.', 'Ти хочеш сказати, як довго триватиме будівництво до п’ятниці.',
        'Which sentence fits?', ['By Friday, we will have built three models.', 'By Friday, we will have been building models for a week.'], 'b',
        'Accumulated duration of an activity by a future point → Future Perfect Continuous.', 'Накопичена тривалість дії до точки в майбутньому → Future Perfect Continuous.'),
      C('fc14', 'present', 1, 'You want to say the cake is ready to eat.', 'Ти хочеш сказати, що торт готовий.',
        'Which sentence fits?', ['Mum has baked a cake.', 'Mum has been baking.'], 'a',
        'A finished product (a cake ready to eat) → Perfect.', 'Готовий результат (торт, який можна їсти) → Perfect.'),
      C('fc15', 'present', 1, 'You want to explain why the kitchen is hot and smells of cake.', 'Ти хочеш пояснити, чому на кухні жарко й пахне тортом.',
        'Which sentence fits?', ['Mum has baked a cake.', 'Mum has been baking.'], 'b',
        'Heat and smell are evidence of a recent activity → Perfect Continuous.', 'Жар і запах — доказ недавньої діяльності → Perfect Continuous.'),
      C('fc16', 'present', 1, 'You want to say how many games your team has won this season.', 'Ти хочеш сказати, скільки ігор твоя команда виграла цього сезону.',
        'Which sentence fits?', ['We have won eight games this season.', 'We have been winning games this season.'], 'a',
        'A number (eight games) → Perfect.', 'Кількість (вісім ігор) → Perfect.'),
      C('fc17', 'present', 1, 'You want to explain why your eyes hurt.', 'Ти хочеш пояснити, чому болять очі.',
        'Which sentence fits?', ['I have been staring at my screen for hours.', 'I have looked at my screen.'], 'a',
        'A long activity explains the present problem → Perfect Continuous.', 'Тривала дія пояснює проблему зараз → Perfect Continuous.'),
      C('fc18', 'present', 1, 'You want to report a finished task: the bug is fixed now.', 'Ти хочеш повідомити про виконане завдання: помилку виправлено.',
        'Which sentence fits?', ['I have fixed the bug.', 'I have been fixing bugs all day.'], 'a',
        'The task is complete and the result matters now → Perfect.', 'Завдання виконане, і результат важливий зараз → Perfect.'),
      C('fc19', 'present', 2, 'You want to complain about a noisy activity that is still going on.', 'Ти хочеш поскаржитися на гучну діяльність, що досі триває.',
        'Which sentence fits?', ['The neighbours have been drilling since 7 a.m.!', 'The neighbours have drilled three holes.'], 'a',
        'An activity continuing for a long time up to now → Perfect Continuous.', 'Дія, що довго триває аж до «зараз» → Perfect Continuous.'),
      C('fc20', 'past', 2, 'You want to say how many goals he had scored in training before the match.', 'Ти хочеш сказати, скільки голів він забив на тренуванні до матчу.',
        'Which sentence fits?', ['He had scored five goals in training before the match.', 'He had been training for two hours before the match.'], 'a',
        'A completed number of goals before a past point → Past Perfect.', 'Завершена кількість голів до точки в минулому → Past Perfect.'),
      C('fc21', 'past', 1, 'You want to explain why the grass was wet that morning.', 'Ти хочеш пояснити, чому того ранку трава була мокра.',
        'Which sentence fits?', ['It had been raining.', 'It had rained twice that week.'], 'a',
        'Past evidence (wet grass) explained by an earlier activity → Past Perfect Continuous.', 'Доказ у минулому (мокра трава) пояснює рання дія → Past Perfect Continuous.'),
      C('fc22', 'present', 2, 'You want to emphasise a repeated activity in the recent period, not a total.', 'Ти хочеш підкреслити повторювану дію останнім часом, а не загальну кількість.',
        'Which sentence fits?', ['I have been reading a lot of comics lately.', 'I have read five comics.'], 'a',
        'A repeated activity over a recent period → Perfect Continuous.', 'Повторювана діяльність за останній час → Perfect Continuous.'),
      C('fc23', 'present', 2, 'You want to talk about how long you have known your best friend.', 'Ти хочеш сказати, як довго знаєш свого найкращого друга.',
        'Which sentence is correct?', ['I have known her for ten years.', 'I have been knowing her for ten years.'], 'a',
        'KNOW describes a state, not an activity, so we normally use Perfect, not Perfect Continuous.', 'KNOW описує стан, а не діяльність, тому зазвичай уживаємо Perfect, а не Perfect Continuous.'),
      C('fc24', 'future', 2, 'You want to say that the whole book will be finished by Sunday.', 'Ти хочеш сказати, що до неділі книжку буде дочитано повністю.',
        'Which sentence fits?', ['By Sunday, I will have read the whole book.', 'By Sunday, I will have been reading the book for a week.'], 'a',
        'A completed achievement by a future point → Future Perfect.', 'Завершене досягнення до точки в майбутньому → Future Perfect.'),
    ], 'focus'),

    /* ── Error correction (20) ── */
    errors: tag([
      E('er01', 'present', 1, 'She have been studying for two hours.', 'have', 'has', ['has', 'had', 'have'], 'She has been studying for two hours.', 'aux',
        'With she / he / it, Present Perfect Continuous uses has: she has been studying.', 'Із she / he / it — has: she has been studying.'),
      E('er02', 'past', 1, 'They had been wait for an hour before the bus arrived.', 'wait', 'waiting', ['waiting', 'waited', 'wait'], 'They had been waiting for an hour before the bus arrived.', 'ing',
        'After been, we need the -ing form: had been waiting.', 'Після been потрібна форма -ing: had been waiting.'),
      E('er03', 'present', 1, 'I have been working here since three years.', 'since', 'for', ['for', 'since', 'during'], 'I have been working here for three years.', 'forsince',
        '“Three years” is a period (How long?) → FOR. SINCE needs a starting point (since 2023).', '«Three years» — тривалість (Як довго?) → FOR. SINCE потребує початкової точки (since 2023).'),
      E('er04', 'future', 1, 'By June, he will has been studying here for two years.', 'will has', 'will have', ['will have', 'will has', 'will had'], 'By June, he will have been studying here for two years.', 'aux',
        'After will, the verb is always have: will have been — for every subject.', 'Після will — завжди have: will have been — для всіх осіб.'),
      E('er05', 'present', 2, 'I have been knowing him since 2020.', 'have been knowing', 'have known', ['have known', 'have been knowing', 'had knowing'], 'I have known him since 2020.', 'stative',
        'KNOW is a state verb. For the duration of a state, we use Perfect: have known.', 'KNOW — дієслово стану. Для тривалості стану вживаємо Perfect: have known.'),
      E('er06', 'present', 1, 'Have she been sleeping well lately?', 'Have', 'Has', ['Has', 'Have', 'Had'], 'Has she been sleeping well lately?', 'aux',
        'Question with she: Has + she + been + sleeping?', 'Питання із she: Has + she + been + sleeping?'),
      E('er07', 'past', 1, 'We had working for hours before the power went out.', 'had working', 'had been working', ['had been working', 'had working', 'have working'], 'We had been working for hours before the power went out.', 'been',
        'Perfect Continuous always needs BEEN: had + been + working.', 'Perfect Continuous завжди потребує BEEN: had + been + working.'),
      E('er08', 'present', 1, 'She hasn’t been work recently.', 'work', 'working', ['working', 'worked', 'work'], 'She hasn’t been working recently.', 'ing',
        'After been, use verb-ing: hasn’t been working.', 'Після been — дієслово-ing: hasn’t been working.'),
      E('er09', 'present', 1, 'He have been playing football since noon.', 'have', 'has', ['has', 'have', 'is'], 'He has been playing football since noon.', 'aux',
        'With he → has been.', 'Із he → has been.'),
      E('er10', 'present', 1, 'They has been waiting for an hour.', 'has', 'have', ['have', 'has', 'is'], 'They have been waiting for an hour.', 'aux',
        'With they → have been.', 'Із they → have been.'),
      E('er11', 'present', 1, 'I have been study all day.', 'study', 'studying', ['studying', 'studied', 'study'], 'I have been studying all day.', 'ing',
        'After been → verb-ing: studying.', 'Після been → дієслово-ing: studying.'),
      E('er12', 'present', 2, 'She has been runing for an hour.', 'runing', 'running', ['running', 'runing', 'runnning'], 'She has been running for an hour.', 'spelling',
        'Spelling: run → running (one vowel + one consonant → double the consonant).', 'Правопис: run → running (одна голосна + одна приголосна → подвоєння).'),
      E('er13', 'present', 1, 'We have been living here for 2015.', 'for', 'since', ['since', 'for', 'from'], 'We have been living here since 2015.', 'forsince',
        '2015 is a starting point (From when?) → SINCE.', '2015 — початкова точка (Відколи?) → SINCE.'),
      E('er14', 'future', 1, 'By noon, they will been working for four hours.', 'will been', 'will have been', ['will have been', 'will been', 'will be'], 'By noon, they will have been working for four hours.', 'been',
        'Future Perfect Continuous: will + have + been + verb-ing. Don’t forget HAVE.', 'Future Perfect Continuous: will + have + been + дієслово-ing. Не забувай HAVE.'),
      E('er15', 'past', 1, 'Had you be waiting long when the doors opened?', 'be', 'been', ['been', 'be', 'being'], 'Had you been waiting long when the doors opened?', 'been',
        'After had → been (not be): Had you been waiting?', 'Після had → been (а не be): Had you been waiting?'),
      E('er16', 'present', 2, 'She has been owning this car since 2020.', 'has been owning', 'has owned', ['has owned', 'has been owning', 'is owning'], 'She has owned this car since 2020.', 'stative',
        'OWN describes a state (possession), not an activity → Perfect: has owned.', 'OWN — стан (володіння), а не діяльність → Perfect: has owned.'),
      E('er17', 'present', 1, 'It has raining all day.', 'has raining', 'has been raining', ['has been raining', 'has raining', 'is raining'], 'It has been raining all day.', 'been',
        'Has + been + raining. Without BEEN the structure is broken.', 'Has + been + raining. Без BEEN конструкція «ламається».'),
      E('er18', 'present', 2, 'How long you have been learning English?', 'you have', 'have you', ['have you', 'you have', 'you has'], 'How long have you been learning English?', 'order',
        'In a question, the auxiliary comes before the subject: How long have you been…?', 'У питанні допоміжне дієслово стоїть перед підметом: How long have you been…?'),
      E('er19', 'past', 1, 'He had been sleep for ten hours when the alarm rang.', 'sleep', 'sleeping', ['sleeping', 'slept', 'sleep'], 'He had been sleeping for ten hours when the alarm rang.', 'ing',
        'After been → verb-ing: had been sleeping.', 'Після been → дієслово-ing: had been sleeping.'),
      E('er20', 'present', 1, 'I have been waiting since two hours.', 'since', 'for', ['for', 'since', 'from'], 'I have been waiting for two hours.', 'forsince',
        '“Two hours” is a period → FOR.', '«Two hours» — тривалість → FOR.'),
    ], 'errors'),

    /* ── Reference point recognition (15) ── */
    refpoint: tag([
      R('rp01', 'I have been waiting for twenty minutes.', 'present', 'NOW', 'have + been → we measure the waiting up to NOW.', 'have + been → вимірюємо очікування до ЗАРАЗ.'),
      R('rp02', 'She had been waiting for twenty minutes before the doors opened.', 'past', 'the doors opened', 'had + been → the reference point is a past moment: the doors opened.', 'had + been → точка відліку — момент у минулому: відчинилися двері.'),
      R('rp03', 'By noon, they will have been waiting for twenty minutes.', 'future', 'noon', 'will have + been → the reference point is in the future: noon.', 'will have + been → точка відліку в майбутньому: полудень.'),
      R('rp04', 'We had been playing for an hour when it started to snow.', 'past', 'it started to snow', 'had been → measured up to a past moment: when it started to snow.', 'had been → до моменту в минулому: коли почав падати сніг.'),
      R('rp05', 'My brother has been fixing his bike all morning.', 'present', 'NOW', 'has been → the activity leads up to now.', 'has been → діяльність триває до «зараз».'),
      R('rp06', 'By the end of the year, I will have been learning Spanish for two years.', 'future', 'the end of the year', 'will have been → a future reference point: the end of the year.', 'will have been → точка відліку в майбутньому: кінець року.'),
      R('rp07', 'They have been chatting online since lunch.', 'present', 'NOW', 'have been → from lunch up to now.', 'have been → від обіду до «зараз».'),
      R('rp08', 'The road was closed because workers had been repairing it all week.', 'past', 'the road was closed', 'had been → before a past situation (the road was closed).', 'had been → до ситуації в минулому (дорогу закрили).'),
      R('rp09', 'When you arrive, I will have been cooking for three hours.', 'future', 'when you arrive', 'will have been → up to a future event: when you arrive.', 'will have been → до події в майбутньому: коли ти приїдеш.'),
      R('rp10', 'Have you been running? You look hot.', 'present', 'NOW', 'Have … been → evidence now (you look hot).', 'Have … been → доказ зараз (тобі жарко).'),
      R('rp11', 'How long had she been living in Paris before she met him?', 'past', 'she met him', 'had … been → up to a past event: she met him.', 'had … been → до події в минулому: вона з ним познайомилася.'),
      R('rp12', 'By 2030, scientists will have been studying this planet for ten years.', 'future', '2030', 'will have been → a future reference point: 2030.', 'will have been → точка відліку в майбутньому: 2030.'),
      R('rp13', 'It’s been snowing since midnight.', 'present', 'NOW', 'It’s been = It has been → up to NOW.', 'It’s been = It has been → до ЗАРАЗ.'),
      R('rp14', 'I’d been reading for ages when the lights went out.', 'past', 'the lights went out', 'I’d been = I had been → up to a past moment.', 'I’d been = I had been → до моменту в минулому.'),
      R('rp15', 'This time next week, we’ll have been travelling for a month.', 'future', 'this time next week', 'We’ll have been = we will have been → up to a future point.', 'We’ll have been = we will have been → до точки в майбутньому.'),
    ], 'refpoint'),

    /* ── Speaking prompts (20) ── */
    speaking: tag([
      S('sp01', 'present', 'How long have you been learning English?', 'Як довго ти вивчаєш англійську?', 'I’ve been learning English for … / since …', 'I’ve been learning English for six years.'),
      S('sp02', 'present', 'What have you been doing recently?', 'Чим ти займався останнім часом?', 'Recently, I’ve been …', 'Recently, I’ve been preparing for a football tournament.'),
      S('sp03', 'present', 'Have you been watching any interesting series lately?', 'Чи дивишся ти останнім часом якийсь цікавий серіал?', 'Yes, I’ve been watching … / No, I haven’t been watching …', 'Yes, I’ve been watching a sci-fi series about time travel.'),
      S('sp04', 'present', 'Have you been playing any games recently?', 'Чи граєш ти останнім часом у якісь ігри?', 'I’ve been playing … for …', 'I’ve been playing a strategy game for two weeks.'),
      S('sp05', 'present', 'What have you been working on this week?', 'Над чим ти працюєш цього тижня?', 'This week, I’ve been working on …', 'This week, I’ve been working on a science project.'),
      S('sp06', 'present', 'Who have you been spending time with recently?', 'З ким ти проводиш час останнім часом?', 'I’ve been spending time with …', 'I’ve been spending a lot of time with my cousin.'),
      S('sp07', 'present', 'What music have you been listening to lately?', 'Яку музику ти слухаєш останнім часом?', 'Lately, I’ve been listening to …', 'Lately, I’ve been listening to old rock songs.'),
      S('sp08', 'present', 'What have you been learning outside school recently?', 'Чого ти вчишся поза школою останнім часом?', 'I’ve been learning (how to) …', 'I’ve been learning how to edit videos.'),
      S('sp09', 'present', 'Have you been reading anything interesting lately?', 'Чи читаєш ти останнім часом щось цікаве?', 'I’ve been reading …', 'I’ve been reading a fantasy book about dragons.'),
      S('sp10', 'present', 'Where have you been going after school recently?', 'Куди ти ходиш після школи останнім часом?', 'After school, I’ve been going to …', 'After school, I’ve been going to the swimming pool.'),
      S('sp11', 'present', 'How long have you been living in your town or city?', 'Як довго ти живеш у своєму місті?', 'I’ve been living in … for … / since …', 'I’ve been living in Lviv since I was born.'),
      S('sp12', 'past', 'Think of a time when you were very tired. What had you been doing?', 'Згадай, коли ти був дуже втомлений. Чим ти займався перед тим?', 'I was tired because I had been …', 'I was tired because I had been training for three hours.'),
      S('sp13', 'past', 'Before you started at this school, what had you been doing?', 'Чим ти займався до того, як почав навчатися в цій школі?', 'Before I started here, I had been …', 'Before I started here, I had been studying at a small village school.'),
      S('sp14', 'past', 'Think of a time when you had to wait for something. How long had you been waiting when it finally happened?', 'Згадай, як ти на щось чекав. Як довго ти вже чекав, коли це нарешті сталося?', 'I had been waiting for … when …', 'I had been waiting for an hour when my train finally arrived.'),
      S('sp15', 'future', 'By next year, how long will you have been learning English?', 'Як довго ти вивчатимеш англійську на наступний рік?', 'By next year, I will have been learning English for …', 'By next year, I will have been learning English for seven years.'),
      S('sp16', 'future', 'By your next birthday, how long will you have been doing your favourite hobby?', 'Як довго ти займатимешся улюбленим хобі на свій наступний день народження?', 'By my next birthday, I will have been … for …', 'By my next birthday, I will have been drawing for four years.'),
      S('sp17', 'future', 'By the end of this year, how long will you have been studying at your school?', 'Як довго ти навчатимешся у своїй школі на кінець цього року?', 'By the end of this year, I will have been studying at my school for …', 'By the end of this year, I will have been studying at my school for five years.'),
      S('sp18', 'future', 'By the end of this lesson, how long will we have been working?', 'Як довго ми працюватимемо на кінець цього уроку?', 'By the end of this lesson, we will have been working for …', 'By the end of this lesson, we will have been working for forty-five minutes.'),
      S('sp19', 'future', 'By the summer holidays, how long will you have been studying this school year?', 'Як довго ти навчатимешся в цьому навчальному році на літні канікули?', 'By the summer holidays, I will have been studying for … months.', 'By the summer holidays, I will have been studying for nine months.'),
      S('sp20', 'future', 'In 2030, what will you have been doing for many years?', 'Чим ти займатимешся вже багато років у 2030 році?', 'By 2030, I will have been … for … years.', 'By 2030, I will have been playing the guitar for ten years.'),
    ], 'speaking'),
  };

  /* ── Final challenge: 10 типів × 2 варіанти (20) ──
   * Перша спроба — канонічні варіанти «a»; «Retry» обирає варіант кожного
   * типу випадково (без повторення того самого набору поспіль). */
  var ASPECT_OPTS = [{ id: 'simple', text: 'Simple' }, { id: 'continuous', text: 'Continuous' }, { id: 'perfect', text: 'Perfect' }, { id: 'perfectContinuous', text: 'Perfect Continuous' }];
  var WORLD_OPTS = [{ id: 'past', text: 'Past' }, { id: 'present', text: 'Present' }, { id: 'future', text: 'Future' }];
  var FINAL_TYPES = [
    { id: 't1', title: 'Identify the Perspective', uk: 'Визнач перспективу' },
    { id: 't2', title: 'Identify the Time World', uk: 'Визнач світ часу' },
    { id: 't3', title: 'Complete the Sentence', uk: 'Доповни речення' },
    { id: 't4', title: 'Complete the Sentence', uk: 'Доповни речення' },
    { id: 't5', title: 'Future Projection', uk: 'Проєкція в майбутнє' },
    { id: 't6', title: 'Time Signal', uk: 'Сигнал часу' },
    { id: 't7', title: 'Meaning Choice', uk: 'Вибір змісту' },
    { id: 't8', title: 'Process Evidence', uk: 'Доказ процесу' },
    { id: 't9', title: 'Stative Verb', uk: 'Дієслово стану' },
    { id: 't10', title: 'Build the Sentence', uk: 'Збери речення' },
  ];
  function X(o) { o.cat = 'final'; o.level = o.level || 1; return o; }
  BANK.final = [
    X({ id: 'x1a', ft: 't1', type: 'choice', world: 'present', sentence: 'She has been practising the piano all morning.', prompt: 'Which perspective is this?', options: ASPECT_OPTS, answer: 'perfectContinuous',
      why: 'has + been + practising: an activity leading up to now → Perfect Continuous.', whyUk: 'has + been + practising: діяльність, що триває до «зараз» → Perfect Continuous.' }),
    X({ id: 'x1b', ft: 't1', type: 'choice', world: 'present', sentence: 'Alex has repaired the robot.', prompt: 'Which perspective is this?', options: ASPECT_OPTS, answer: 'perfect',
      why: 'has + repaired (V3), no been + -ing: a result connected to now → Perfect.', whyUk: 'has + repaired (V3), без been + -ing: результат, пов’язаний із «зараз» → Perfect.' }),
    X({ id: 'x2a', ft: 't2', type: 'choice', world: 'past', sentence: 'They had been travelling for hours before they reached the hotel.', prompt: 'Which time world is the reference point in?', options: WORLD_OPTS, answer: 'past',
      why: 'had been → the reference point is a past moment: they reached the hotel.', whyUk: 'had been → точка відліку — момент у минулому: вони дісталися готелю.' }),
    X({ id: 'x2b', ft: 't2', type: 'choice', world: 'future', sentence: 'By Friday, she will have been training for a month.', prompt: 'Which time world is the reference point in?', options: WORLD_OPTS, answer: 'future',
      why: 'will have been + “by Friday” → a future reference point.', whyUk: 'will have been + «by Friday» → точка відліку в майбутньому.' }),
    X({ id: 'x3a', ft: 't3', type: 'gap', world: 'present', template: 'He {0} for three hours and is still working.', verb: 'work', gaps: [['has been working']], model: 'He has been working for three hours and is still working.',
      why: 'Still working now → an activity leading up to NOW: has been working.', whyUk: 'Досі працює → діяльність до ЗАРАЗ: has been working.' }),
    X({ id: 'x3b', ft: 't3', type: 'gap', world: 'present', template: 'Look at the snow! It {0} all night.', verb: 'snow', gaps: [['has been snowing']], model: 'Look at the snow! It has been snowing all night.',
      why: 'The snow is evidence now of an activity up to now: has been snowing.', whyUk: 'Сніг — доказ зараз діяльності до «зараз»: has been snowing.' }),
    X({ id: 'x4a', ft: 't4', type: 'gap', world: 'past', template: 'Before the concert began, we {0} outside for an hour.', verb: 'wait', gaps: [['had been waiting']], model: 'Before the concert began, we had been waiting outside for an hour.',
      why: 'The reference point is a past event (the concert began) → had been waiting.', whyUk: 'Точка відліку — подія в минулому (початок концерту) → had been waiting.' }),
    X({ id: 'x4b', ft: 't4', type: 'gap', world: 'past', template: 'Her hands were dirty because she {0} in the garden.', verb: 'work', gaps: [['had been working']], model: 'Her hands were dirty because she had been working in the garden.',
      why: 'Past evidence (dirty hands then) explained by an earlier activity → had been working.', whyUk: 'Доказ у минулому (тоді брудні руки) пояснює рання дія → had been working.' }),
    X({ id: 'x5a', ft: 't5', type: 'gap', world: 'future', template: 'By next April, I {0} English for five years.', verb: 'learn', gaps: [['will have been learning']], model: 'By next April, I will have been learning English for five years.',
      why: '“By next April” is a future reference point → will have been learning.', whyUk: '«By next April» — точка відліку в майбутньому → will have been learning.' }),
    X({ id: 'x5b', ft: 't5', type: 'gap', world: 'future', template: 'By 6 p.m., the team {0} for four hours.', verb: 'train', gaps: [['will have been training']], model: 'By 6 p.m., the team will have been training for four hours.',
      why: '“By 6 p.m.” is a future reference point → will have been training.', whyUk: '«By 6 p.m.» — точка відліку в майбутньому → will have been training.' }),
    X({ id: 'x6a', ft: 't6', type: 'choice', world: 'present', signal: true, prompt: 'She has been working here ___ 2022.', options: [{ id: 'for', text: 'for' }, { id: 'since', text: 'since' }], answer: 'since',
      why: '2022 is a starting point → SINCE.', whyUk: '2022 — початкова точка → SINCE.' }),
    X({ id: 'x6b', ft: 't6', type: 'choice', world: 'present', signal: true, prompt: 'We have been waiting ___ forty minutes.', options: [{ id: 'for', text: 'for' }, { id: 'since', text: 'since' }], answer: 'for',
      why: '“Forty minutes” is a period → FOR.', whyUk: '«Forty minutes» — тривалість → FOR.' }),
    X({ id: 'x7a', ft: 't7', type: 'choice', world: 'present', ctx: 'You want to emphasise the number of completed paintings.', ctxUk: 'Ти хочеш підкреслити кількість завершених картин.', prompt: 'Which sentence fits?', options: AB('She has painted five pictures.', 'She has been painting all week.'), answer: 'a',
      why: 'A completed number → Perfect.', whyUk: 'Завершена кількість → Perfect.' }),
    X({ id: 'x7b', ft: 't7', type: 'choice', world: 'present', ctx: 'You want to emphasise how long you have been busy, not how many emails you wrote.', ctxUk: 'Ти хочеш підкреслити, як довго був зайнятий, а не скільки листів написав.', prompt: 'Which sentence fits?', options: AB('I have written twenty emails.', 'I have been writing emails all day.'), answer: 'b',
      why: 'Duration of the activity → Perfect Continuous.', whyUk: 'Тривалість діяльності → Perfect Continuous.' }),
    X({ id: 'x8a', ft: 't8', type: 'choice', world: 'present', ctx: 'His clothes are wet after a recent activity.', ctxUk: 'Його одяг мокрий після недавнього заняття.', prompt: 'Which sentence explains it?', options: AB('He usually swims.', 'He has been swimming.'), answer: 'b',
      why: 'Evidence now + recent activity → Present Perfect Continuous. (“Usually” = a habit, not an explanation.)', whyUk: 'Доказ зараз + недавня діяльність → Present Perfect Continuous. («Usually» — звичка, а не пояснення.)' }),
    X({ id: 'x8b', ft: 't8', type: 'choice', world: 'past', ctx: 'The ground was white when we woke up.', ctxUk: 'Коли ми прокинулися, земля була біла.', prompt: 'Which sentence explains it?', options: AB('It had been snowing.', 'It snows in winter.'), answer: 'a',
      why: 'Past evidence explained by an earlier activity → Past Perfect Continuous.', whyUk: 'Доказ у минулому пояснює рання діяльність → Past Perfect Continuous.' }),
    X({ id: 'x9a', ft: 't9', type: 'gap', world: 'present', level: 2, template: 'I {0} her since primary school.', verb: 'know', gaps: [['have known']], model: 'I have known her since primary school.',
      why: 'KNOW is a state verb → Present Perfect (have known), not Perfect Continuous.', whyUk: 'KNOW — дієслово стану → Present Perfect (have known), а не Perfect Continuous.',
      diagnose: [{ any: ['been knowing'], hint: 'KNOW is a state verb — it usually doesn’t take the continuous form.', hintUk: 'KNOW — дієслово стану, воно зазвичай не має тривалої форми.' }] }),
    X({ id: 'x9b', ft: 't9', type: 'gap', world: 'present', level: 2, template: 'He {0} this phone for three years.', verb: 'have', gaps: [['has had']], model: 'He has had this phone for three years.',
      why: 'HAVE meaning “own” is a state → Present Perfect: has had.', whyUk: 'HAVE у значенні «мати, володіти» — стан → Present Perfect: has had.',
      diagnose: [{ any: ['been having'], hint: 'Here HAVE means “own” — a state, not an activity.', hintUk: 'Тут HAVE означає «володіти» — це стан, а не діяльність.' }] }),
    X({ id: 'x10a', ft: 't10', type: 'order', world: 'future', level: 2, chips: ['By next summer,', 'they', 'will', 'have', 'been', 'living', 'here', 'for ten years'],
      accept: ['By next summer, they will have been living here for ten years.', 'They will have been living here for ten years by next summer.'],
      model: 'By next summer, they will have been living here for ten years.',
      why: 'will + have + been + living — the time expression can go at the start or at the end.', whyUk: 'will + have + been + living — вираз часу може стояти на початку або в кінці.' }),
    X({ id: 'x10b', ft: 't10', type: 'order', world: 'present', level: 2, chips: ['How long', 'have', 'you', 'been', 'learning', 'English?'],
      accept: ['How long have you been learning English?'], model: 'How long have you been learning English?',
      why: 'Question order: How long + have + you + been + learning?', whyUk: 'Порядок у питанні: How long + have + you + been + learning?' }),
  ];

  var BANK_META = {
    ppc: { label: 'Present Perfect Continuous', uk: 'Present Perfect Continuous', screen: 's04', min: 20 },
    pastpc: { label: 'Past Perfect Continuous', uk: 'Past Perfect Continuous', screen: 's05', min: 20 },
    fpc: { label: 'Future Perfect Continuous', uk: 'Future Perfect Continuous', screen: 's06', min: 16 },
    forsince: { label: 'FOR or SINCE', uk: 'FOR чи SINCE', screen: 's07', min: 24 },
    focus: { label: 'Perfect vs Perfect Continuous', uk: 'Perfect чи Perfect Continuous', screen: 's08', min: 24 },
    errors: { label: 'Error correction', uk: 'Виправлення помилок', screen: 's09', min: 20 },
    refpoint: { label: 'Reference point', uk: 'Точка відліку', screen: 's09', min: 15 },
    speaking: { label: 'Speaking prompts', uk: 'Говоріння', screen: 's04', min: 20 },
    final: { label: 'Final challenge', uk: 'Фінальний виклик', screen: 's10', min: 20 },
  };

  /* ── Розподіл завдань у Teacher-Led Mode ──
   * Кількість = учні × завдань на учня × множник етапу (≤ кількості
   * унікальних завдань у банку; інакше — попередження й корекція). */
  var CLASS = {
    presets: [
      { id: 'compact', label: 'Compact', uk: 'Стисло', perStudent: 1, mult: { ppc: 1, pastpc: 1, fpc: 1, forsince: 1, focus: 1, repair: 1, speaking: 1 } },
      { id: 'balanced', label: 'Balanced', uk: 'Збалансовано', perStudent: 2, mult: { ppc: 1, pastpc: 1, fpc: 1, forsince: 1, focus: 1, repair: 1, speaking: 1 } },
      { id: 'intensive', label: 'Intensive', uk: 'Інтенсивно', perStudent: 3, mult: { ppc: 1, pastpc: 1, fpc: 1, forsince: 1, focus: 1, repair: 1, speaking: 1 } },
    ],
    stages: [
      { key: 'ppc', label: 'Present Experiment practice', cats: ['ppc'], screen: 's04' },
      { key: 'pastpc', label: 'Past Experiment practice', cats: ['pastpc'], screen: 's05' },
      { key: 'fpc', label: 'Future Experiment practice', cats: ['fpc'], screen: 's06' },
      { key: 'forsince', label: 'FOR / SINCE practice', cats: ['forsince'], screen: 's07' },
      { key: 'focus', label: 'Result vs Process', cats: ['focus'], screen: 's08' },
      { key: 'repair', label: 'Timeline Repair', cats: ['errors', 'refpoint'], screen: 's09' },
      { key: 'speaking', label: 'Speaking prompts', cats: ['speaking'], screen: 's04' },
    ],
    maxStudents: 30,
  };

  /* ── Повна матриця (WORK): форми й контексти. Значення, структура й
   * таймлайни беруться з моделі курсу (TI_CELLS у ti-foundation.jsx). ── */
  var MATRIX = [
    { id: 'past-simple', iForm: 'I worked', hl: 'worked', example: 'I worked at a café last summer.', uk: 'Минулого літа я працював у кафе.' },
    { id: 'past-continuous', iForm: 'I was working', hl: 'was working', example: 'I was working when you called.', uk: 'Я працював, коли ти подзвонив.' },
    { id: 'past-perfect', iForm: 'I had worked', hl: 'had worked', example: 'I had worked there before, so I knew everyone.', uk: 'Я вже працював там раніше, тож усіх знав.' },
    { id: 'past-perfectContinuous', iForm: 'I had been working', hl: 'had been working', example: 'I had been working for hours, so I was exhausted.', uk: 'Я працював кілька годин поспіль, тож був виснажений.', isNew: true },
    { id: 'present-simple', iForm: 'I work', hl: 'work', example: 'I work at the lab on Mondays.', uk: 'Я працюю в лабораторії по понеділках.' },
    { id: 'present-continuous', iForm: 'I am working', hl: 'am working', example: 'I am working on the robot right now.', uk: 'Я саме зараз працюю над роботом.' },
    { id: 'present-perfect', iForm: 'I have worked', hl: 'have worked', example: 'I have worked with Alex before.', uk: 'Я вже працював з Алексом раніше.' },
    { id: 'present-perfectContinuous', iForm: 'I have been working', hl: 'have been working', example: 'I have been working all morning — I need a break.', uk: 'Я працюю з самого ранку — мені потрібна перерва.', isNew: true },
    { id: 'future-simple', iForm: 'I will work', hl: 'will work', example: 'I will work late tomorrow.', uk: 'Завтра я працюватиму допізна.' },
    { id: 'future-continuous', iForm: 'I will be working', hl: 'will be working', example: 'This time tomorrow, I will be working in the lab.', uk: 'Завтра в цей час я працюватиму в лабораторії.' },
    { id: 'future-perfect', iForm: 'I will have worked', hl: 'will have worked', example: 'By Friday, I will have worked forty hours this week.', uk: 'До п’ятниці я відпрацюю цього тижня сорок годин.' },
    { id: 'future-perfectContinuous', iForm: 'I will have been working', hl: 'will have been working', example: 'By 6 p.m., I will have been working for ten hours.', uk: 'О 18:00 я працюватиму вже десять годин.', isNew: true },
  ];

  window.INKWELL.tiLessons = window.INKWELL.tiLessons || {};
  window.INKWELL.tiLessons['ti-05'] = {
    id: 'ti-05',
    title: 'The Duration Effect',
    subtitle: 'The Story Behind the Result',
    level: 'A2–B1',
    objectives: [
      'Understand the central meaning of Perfect Continuous.',
      'Identify the reference point of an activity.',
      'Distinguish between a completed result and an ongoing or recent process.',
      'Understand how duration can accumulate over time.',
      'Recognise and form Present Perfect Continuous.',
      'Recognise and form Past Perfect Continuous.',
      'Recognise and form Future Perfect Continuous.',
      'Use FOR and SINCE correctly.',
      'Understand why stative verbs are generally not used in continuous forms.',
      'Choose between Perfect and Perfect Continuous based on intended meaning.',
      'Build correct affirmative, negative and interrogative sentences.',
      'Connect all four grammatical perspectives into one mental model.',
    ],
    estimatedDuration: 45,
    completionCriteria: { explicit: true },
    ladder: LADDER,
    verbs: VERBS,
    engine: ENGINE,
    bank: BANK,
    bankMeta: BANK_META,
    finalTypes: FINAL_TYPES,
    classSetup: CLASS,
    matrix: MATRIX,
    glossary: [
      { term: 'Reference point', en: 'the moment we look back from', uk: 'Точка відліку — момент, від якого ми дивимося назад.' },
      { term: 'Duration', en: 'how long an activity lasts', uk: 'Тривалість — як довго триває дія.' },
      { term: 'Evidence', en: 'something we can see now that shows an earlier activity', uk: 'Доказ — те, що ми бачимо зараз і що вказує на попередню дію.' },
      { term: 'State verb', en: 'a verb for a state, not an activity: know, own, believe', uk: 'Дієслово стану — означає стан, а не діяльність: know, own, believe.' },
    ],
    modules: [
      { key: 'present', label: 'Present Fragment', screen: 's04' },
      { key: 'past', label: 'Past Fragment', screen: 's05' },
      { key: 'future', label: 'Future Fragment', screen: 's06' },
    ],
    images: { cover: photo('lesson05-cover') },
    screens: [

      /* ═══ 01 · THE STRANGE RESULT ═══ */
      { id: 's01', type: 'dr-anomaly', section: 'Story', title: 'The Strange Result', minutes: 3, scene: 1,
        content: {
          kicker: 'Tense Instinct · Lesson 05 · The Duration Effect',
          heading: 'The Duration Effect',
          subtitle: 'The Story Behind the Result',
          subtitleUk: 'Історія, що стоїть за результатом',
          steps: ['System alert', 'What happened?'],
          backdrop: bd('lesson05-cover', 'clock', 'duration', 'Chrono Lab. The brass Chrono Compass stands between three glowing time portals. On a side screen an hourglass icon flickers: one module is offline.', L02 + 'lab-broken.webp'),
          video: VIDEO ? { src: IMG + 'lesson05-intro.mp4', poster: photo('lesson05-cover') || L02 + 'lab-broken.webp', alt: 'Intro video: Alex approaches the Chrono Compass, holographic timelines flicker, and a glowing module splits into three fragments. No dialogue.', overlay: 'DURATION MODULE OFFLINE' } : null,
          alertTitle: 'CHRONO LAB — SYSTEM ALERT',
          status: [
            { id: 'loc', label: 'TIME LOCATION', state: 'online' },
            { id: 'simple', label: 'SIMPLE LENS', state: 'online' },
            { id: 'cont', label: 'CONTINUOUS LENS', state: 'online' },
            { id: 'perfect', label: 'PERFECT LENS', state: 'online' },
            { id: 'duration', label: 'DURATION MODULE', state: 'offline' },
          ],
          alert: ['RESULT DETECTED.', 'PROCESS DATA MISSING.', 'DURATION MODULE OFFLINE.'],
          dialogue: [{ en: 'Something is wrong. We can see what happened, but we can’t see the story behind it.', uk: 'Щось не так. Ми бачимо, що сталося, але не бачимо історії, що стоїть за цим.' }],
          cta: 'Investigate the anomaly',
          scenarios: [
            { id: 'runner', title: 'The Exhausted Runner', titleUk: 'Виснажений бігун',
              pic: pic('exhausted-runner', 'runner', 'A tired athlete sits on a park bench at night, breathing heavily, a water bottle in his hand.',
                fx({ world: 'present', mode: 'process', ending: 'stopped', label: 'has been running', ref: 'NOW · out of breath', spots: [[46, 32], [62, 53]], reveal: 'after' })),
              prompt: 'Why is he so tired?', promptUk: 'Чому він такий утомлений?',
              options: ABC('He is going to run tomorrow.', 'He has been running.', 'He usually runs on Mondays.'), answer: 'b',
              hint: 'Which answer explains how he feels NOW?', hintUk: 'Яка відповідь пояснює, як він почувається ЗАРАЗ?',
              explanation: 'Exactly! His tiredness is connected to an activity that has been happening recently.', explanationUk: 'Саме так! Його втома пов’язана з дією, яка відбувалася щойно.' },
            { id: 'streets', title: 'The Wet Streets', titleUk: 'Мокрі вулиці',
              pic: pic('wet-streets', 'streets', 'A city street at night with wet pavements and reflections of street lights.',
                fx({ world: 'present', mode: 'process', label: 'has been raining', ref: 'NOW · wet streets', rain: true, spots: [[48, 82], [76, 79]], reveal: 'after' })),
              prompt: 'Why are the streets wet?', promptUk: 'Чому вулиці мокрі?',
              options: ABC('It has been raining.', 'It will rain next week.', 'It rains every winter.'), answer: 'a',
              hint: 'Look for a recent activity, not a future plan or a habit.', hintUk: 'Шукай недавню дію, а не план чи звичку.',
              explanation: 'The wet streets are evidence of a recent process.', explanationUk: 'Мокрі вулиці — доказ недавнього процесу.' },
            { id: 'mechanic', title: 'The Dirty Mechanic', titleUk: 'Механікиня в мастилі',
              pic: pic('dirty-mechanic', 'mechanic', 'A mechanic in dirty overalls and oily gloves stands beside a heavy engine.',
                fx({ world: 'present', mode: 'process', ending: 'stopped', label: 'has been repairing', ref: 'NOW · dirty hands', spots: [[24, 55], [35, 55], [62, 70]], reveal: 'after' })),
              prompt: 'Why are her hands dirty?', promptUk: 'Чому в неї брудні руки?',
              options: ABC('She repairs cars every day.', 'She will repair a car.', 'She has been repairing an engine.'), answer: 'c',
              hint: 'Which activity explains the oil on her hands right now?', hintUk: 'Яка дія пояснює мастило на її руках просто зараз?',
              explanation: 'We are interested in the activity that explains the present situation.', explanationUk: 'Нас цікавить діяльність, яка пояснює теперішню ситуацію.' },
          ],
          after: [{ en: 'These results tell us something about earlier activities. We need a new way to look at time.', uk: 'Ці результати щось розповідають про попередні дії. Нам потрібен новий спосіб дивитися на час.' }],
        },
        teacher: {
          objective: ['Занурити в історію й без правил викликати ідею: результат ЗАРАЗ → процес, що до нього привів.'],
          script: ['“Alex is back in Chrono Lab. The Perfect Lens works — but look: RESULT DETECTED, PROCESS DATA MISSING.”', '“Let’s investigate three strange results.”'],
          prompts: ['What can you see in the picture?', 'What happened before this moment?', 'Is the activity finished, or did it just stop?'],
          expected: ['Runner — B (He has been running). Streets — A (It has been raining). Mechanic — C (She has been repairing an engine).'],
          mistakes: ['Учні обирають звичку (usually / every day) — це правда, але вона не пояснює ситуацію ЗАРАЗ.'],
          tips: ['Не називайте час. Говоріть мовою історії: result → activity → story behind it.', 'Відео (якщо є) не стартує саме і без звуку; урок працює і без нього.'],
          followUps: ['Can you think of another “strange result”? (red eyes, a hot oven, a dead phone battery)'],
          transition: ['“These results tell us about earlier activities. We need a new lens.” → The Missing Lens.'],
          timing: ['~3 хв'],
        } },

      /* ═══ 02 · THE MISSING LENS ═══ */
      { id: 's02', type: 'dr-lens', section: 'Discover', title: 'The Missing Lens', minutes: 4, scene: 2,
        content: {
          kicker: 'Scene 02 · Discover',
          subtitle: 'Result or process? Two lenses become one.',
          subtitleUk: 'Результат чи процес? Дві лінзи стають однією.',
          backdrop: bd('lens-combination', 'circle', 'duration', 'Three glowing lens capsules — violet, blue and gold — connected by light around a brass Chrono Compass.', null, fx({ merge: true })),
          steps: ['Result or process?', 'Combine the lenses', 'Four perspectives'],
          contrast: {
            cards: [
              { id: 'result', label: 'Scenario 1', pic: pic('painted-wall-result', 'wall-done', 'A completely painted teal wall, smooth and finished. A paint roller rests on a tray.',
                fx({ world: 'present', mode: 'result', label: 'has painted', ref: 'NOW · finished', countLabel: 'finished' })),
                sentence: 'Alex has painted the wall.', hl: ['has painted'], uk: 'Алекс пофарбував стіну (і вона готова).', focus: 'The completed result.', focusUk: 'Завершений результат.' },
              { id: 'process', label: 'Scenario 2', pic: pic('painting-process', 'wall-painting', 'A painter in navy overalls is painting a wall with a roller. Part of the wall is still unpainted.',
                fx({ world: 'present', mode: 'process', label: 'has been painting · 3 hours', ref: 'NOW · not finished', spots: [[81, 24]], paint: true })),
                sentence: 'Alex has been painting the wall for three hours.', hl: ['has been painting'], uk: 'Алекс фарбує стіну вже три години.', focus: 'The activity and its duration.', focusUk: 'Діяльність і її тривалість.' },
            ],
            question: { id: 'q1', prompt: 'What is the main difference between these sentences?', promptUk: 'Яка головна різниця між цими реченнями?',
              options: ABC('The first sentence focuses on the result. The second focuses on the activity.', 'Both sentences describe a future activity.', 'The second sentence always means that the activity is finished.'), answer: 'a',
              hint: 'Look at the pictures: a finished wall vs. a person painting.', hintUk: 'Подивись на картинки: готова стіна і людина, що фарбує.',
              explanation: 'Perfect often highlights a result, achievement or completed amount. Perfect Continuous highlights an activity, its duration or evidence of recent activity.', explanationUk: 'Perfect часто підкреслює результат, досягнення чи завершену кількість. Perfect Continuous — діяльність, її тривалість або сліди недавньої дії.' },
            clarification: 'Perfect Continuous does not automatically mean that an activity is unfinished. It may still be happening, or it may have recently stopped.',
            clarificationUk: 'Perfect Continuous не означає автоматично, що дія незавершена. Вона може ще тривати або щойно припинитися.',
          },
          lenses: {
            perfect: { title: 'PERFECT LENS', desc: 'Connects an event to a reference point.', descUk: 'Пов’язує подію з точкою відліку.', learned: 'Lesson 04' },
            continuous: { title: 'CONTINUOUS LENS', desc: 'Focuses on an activity in progress.', descUk: 'Фокусується на дії в процесі.', learned: 'Lesson 03' },
            result: { title: 'PERFECT CONTINUOUS LENS UNLOCKED', concept: 'An activity leading up to a reference point.', conceptUk: 'Діяльність, що триває до точки відліку.',
              support: 'We look back from a point in time and focus on the process that has been happening.', supportUk: 'Ми дивимося назад від певного моменту часу й зосереджуємося на процесі, який тривав до цього моменту.' },
            help: 'Drag one lens onto the other — or select both lenses and press Combine.', helpUk: 'Перетягни одну лінзу на іншу — або вибери обидві й натисни Combine.',
          },
          perspectives: [
            { key: 'simple', label: 'Simple', sentence: 'I work.', hl: ['work'], focus: 'Habit or fact.', focusUk: 'Звичка або факт.', cell: 'present-simple' },
            { key: 'continuous', label: 'Continuous', sentence: 'I am working.', hl: ['am working'], focus: 'Activity in progress now.', focusUk: 'Дія в процесі зараз.', cell: 'present-continuous' },
            { key: 'perfect', label: 'Perfect', sentence: 'I have worked on the project.', hl: ['have worked'], focus: 'Previous work connected to now.', focusUk: 'Попередня робота, пов’язана з «зараз».', cell: 'present-perfect',
              note: 'Perfect doesn’t always mean finished: the work may continue later.', noteUk: 'Perfect не завжди означає «завершено»: робота може тривати й далі.' },
            { key: 'perfectContinuous', label: 'Perfect Continuous', sentence: 'I have been working on the project.', hl: ['have been working'], focus: 'The activity leading up to now.', focusUk: 'Діяльність, що триває до «зараз».', cell: 'present-perfectContinuous', isNew: true },
          ],
          formulaCard: [
            { k: 'perfect', en: 'PERFECT = connection to a reference point.', uk: 'PERFECT = зв’язок із точкою відліку.' },
            { k: 'continuous', en: 'CONTINUOUS = focus on an activity or process.', uk: 'CONTINUOUS = фокус на дії чи процесі.' },
            { k: 'pc', en: 'PERFECT CONTINUOUS = focus on a process leading up to a reference point.', uk: 'PERFECT CONTINUOUS = фокус на процесі, що триває до точки відліку.' },
          ],
        },
        teacher: {
          objective: ['Відкрити значення: Perfect (зв’язок із точкою відліку) + Continuous (процес) = процес до точки відліку.'],
          script: ['“Two sentences. Same wall. What’s different?”', '“The Perfect Lens connects. The Continuous Lens shows a process. What happens if we combine them?”'],
          prompts: ['Is the wall finished in picture 2?', 'Does sentence 2 tell us that the wall is finished?', 'What does the Perfect Lens do? And the Continuous Lens?'],
          ccq: ['Does “has been painting” always mean the job is unfinished? (No — it may have just stopped.)', 'Which sentence tells us about the result? (has painted)'],
          expected: ['Q: перша відповідь (result vs activity).', 'Lenses: учень з’єднує лінзи → PERFECT CONTINUOUS LENS UNLOCKED.'],
          mistakes: ['«Perfect Continuous = незавершена дія» — частково, але не завжди (щойно припинилася).', '«Perfect = завжди завершена дія» — ні: I have worked on the project (можу працювати й далі).'],
          tips: ['Не подавайте як формулу «1 + 1». Хай учні самі назвуть, що дає кожна лінза.', 'На екрані 4 перспектив перемикайте лінзи й просіть учнів пояснити різницю своїми словами.'],
          transition: ['“Now we have the lens. Let’s build timelines with it.” → Duration Engine.'],
          timing: ['~4 хв'],
        } },

      /* ═══ 03 · DURATION ENGINE ═══ */
      { id: 's03', type: 'dr-engine', section: 'Discover', title: 'Duration Engine', minutes: 5, scene: 3,
        content: {
          kicker: 'Scene 03 · Simulation',
          subtitle: 'Build a process. Choose where the reference point is. Watch the sentence change.',
          subtitleUk: 'Збери процес. Обери, де точка відліку. Подивись, як змінюється речення.',
          backdrop: bd('lesson05-engine', 'timeline', 'duration', 'A glowing holographic timeline: violet past, a bright blue NOW line and an amber future.', null, fx({ strip: true, world: 'present', label: 'process → reference point' })),
          steps: ['Build the timeline', 'Duration missions'],
          intro: 'Change any setting — the timeline, the sentence and the structure update instantly.',
          introUk: 'Зміни будь-яке налаштування — таймлайн, речення й структура оновлюються миттєво.',
          ending: {
            still: { label: 'Still happening', uk: 'Ще триває', example: 'She has been running for an hour.', context: 'She is still running.', contextUk: 'Вона досі біжить.' },
            stopped: { label: 'Recently stopped', uk: 'Щойно припинилося', example: 'She has been running.', context: 'She has just stopped and is out of breath.', contextUk: 'Вона щойно зупинилася й задихається.' },
            note: 'Both situations can use Present Perfect Continuous.', noteUk: 'Обидві ситуації можна описати Present Perfect Continuous.',
          },
          signals: { label: 'Time expression', none: 'none', note: 'FOR or SINCE is optional — the sentence is correct without it.', noteUk: 'FOR чи SINCE — необов’язкові: речення правильне й без них.' },
          missions: [
            { id: 'm1', text: 'Show an activity that started two hours ago and is continuing now.', textUk: 'Покажи дію, яка почалася дві години тому й триває зараз.',
              need: { world: 'present', unit: 'hours', amount: 2, ending: 'still' },
              tips: { world: 'Where is the reference point? It’s NOW.', unit: 'Choose hours.', amount: 'Two hours.', ending: 'Is it still happening?' },
              tipsUk: { world: 'Де точка відліку? ЗАРАЗ.', unit: 'Обери години.', amount: 'Дві години.', ending: 'Дія ще триває?' } },
            { id: 'm2', text: 'Show an activity that lasted three hours before another past event.', textUk: 'Покажи дію, що тривала три години до іншої події в минулому.',
              need: { world: 'past', unit: 'hours', amount: 3 },
              tips: { world: 'The reference point is a past event.', unit: 'Choose hours.', amount: 'Three hours.' },
              tipsUk: { world: 'Точка відліку — подія в минулому.', unit: 'Обери години.', amount: 'Три години.' } },
            { id: 'm3', text: 'Show an activity that will have continued for five hours by a future moment.', textUk: 'Покажи дію, яка до певного моменту в майбутньому триватиме вже п’ять годин.',
              need: { world: 'future', unit: 'hours', amount: 5 },
              tips: { world: 'The reference point is in the future.', unit: 'Choose hours.', amount: 'Five hours.' },
              tipsUk: { world: 'Точка відліку — у майбутньому.', unit: 'Обери години.', amount: 'П’ять годин.' } },
          ],
          missionsDone: 'Duration Engine calibrated. The first experiment is unlocked.',
          missionsDoneUk: 'Duration Engine відкалібровано. Перший експеримент відкрито.',
        },
        teacher: {
          objective: ['Через симуляцію побачити: та сама перспектива працює в трьох світах; змінюється лише точка відліку й допоміжне дієслово.'],
          script: ['“Choose Present. Change the duration — what happens to the timeline? To the sentence?”', '“Now switch to Past. What moved? What stayed the same?”'],
          prompts: ['Where is the reference point now?', 'When did the activity start?', 'What changed in the sentence when we moved to the Past?', 'In the Future mode, has the activity already started?'],
          ccq: ['In Future mode with 5 hours, does the activity start before or after NOW? (Before — at 1 p.m.; NOW is 2 p.m.)', 'Do we always need FOR or SINCE? (No.)'],
          expected: ['Місії: 1 — Present · 2 hours · Still happening; 2 — Past · 3 hours; 3 — Future · 5 hours. Будь-яка дія й підмет приймаються.'],
          mistakes: ['Думка, що майбутня точка відліку означає, що дія почнеться в майбутньому. Покажіть Future · 5 hours: початок до NOW.', 'have/has з he/she у Present — перемикайте підмет і звертайте увагу на has.'],
          tips: ['Перемикач «Still happening / Recently stopped» — для Present: обидва варіанти правильні.', 'Структурні кольори: підмет · допоміжне · been · V-ing · тривалість · точка відліку.', 'Кнопка 🔊 читає речення (голос браузера, без оцінювання вимови).'],
          followUps: ['B2: Make a negative or question with the same settings — say it aloud.'],
          transition: ['“The Engine is calibrated. Let’s restore the first experiment — the Present.”'],
          timing: ['~5 хв'],
        } },

      /* ═══ 04 · PRESENT EXPERIMENT ═══ */
      { id: 's04', type: 'dr-present', section: 'Experiments', title: 'Present Experiment', minutes: 6, scene: 4, module: 'present',
        content: {
          kicker: 'Scene 04 · Experiment 1 · Present',
          subtitle: 'An activity that started before now — and leads up to NOW.',
          subtitleUk: 'Дія, що почалася до «зараз» — і триває до ЗАРАЗ.',
          backdrop: bd('present-experiment', 'robot', 'present', 'A lab robot in Chrono Lab surrounded by holographic research panels.', null, fx({ strip: true, world: 'present', label: 'has been working · 6 h' })),
          steps: ['Discovery', 'Grammar architecture', 'Complete the experiment', 'Real-life connection'],
          dialogue: [
            { who: 'Alex', en: 'You look exhausted!', uk: 'Ти виглядаєш виснаженою!' },
            { who: 'Dr Rao', role: 'Scientist', en: 'I’ve been working on this experiment for six hours.', uk: 'Я працюю над цим експериментом уже шість годин.' },
          ],
          sentence: { text: 'I’ve been working on this experiment for six hours.', hl: ['’ve been working'], dur: 'for six hours' },
          timeline: { world: 'present', unit: 'hours', amount: 6, label: 'work on the experiment' },
          ccq: [
            { id: 'c1', prompt: 'Did the activity start before now?', promptUk: 'Дія почалася до «зараз»?', options: YN, answer: 'yes', hint: 'Six hours ago — is that before now?', hintUk: 'Шість годин тому — це до «зараз»?',
              explanation: 'Yes. She started six hours ago.', explanationUk: 'Так. Вона почала шість годин тому.' },
            { id: 'c2', prompt: 'Is the activity connected to now?', promptUk: 'Дія пов’язана з «зараз»?', options: YN, answer: 'yes', hint: 'Look at her face. Is she tired now?', hintUk: 'Подивись на її обличчя. Вона втомлена зараз?',
              explanation: 'Yes. The work leads up to now — and explains why she looks exhausted now.', explanationUk: 'Так. Робота триває до «зараз» і пояснює, чому вона зараз виснажена.' },
            { id: 'c3', prompt: 'Are we focusing on the process or a completed result?', promptUk: 'Ми зосереджуємося на процесі чи на завершеному результаті?', options: [{ id: 'process', text: 'The process' }, { id: 'result', text: 'A completed result' }], answer: 'process',
              hint: 'Is the experiment finished?', hintUk: 'Експеримент завершено?',
              explanation: 'The process: the work and how long it has lasted. The research is still unfinished.', explanationUk: 'Процес: робота і те, як довго вона триває. Дослідження ще не завершене.' },
          ],
          reveal: { name: 'Present Perfect Continuous', meaning: 'An activity that started before now and continues now, or has recently stopped.', meaningUk: 'Дія, що почалася до «зараз» і триває зараз або щойно припинилася.' },
          architecture: {
            world: 'present',
            forms: [
              { k: 'aff', label: 'Affirmative', sym: '+', formula: ['Subject', 'have / has', 'been', 'V-ing'], examples: ['I have been studying.', 'She has been working.'] },
              { k: 'neg', label: 'Negative', sym: '−', formula: ['Subject', 'have / has + not', 'been', 'V-ing'], examples: ['I haven’t been sleeping well.', 'He hasn’t been studying lately.'] },
              { k: 'q', label: 'Question', sym: '?', formula: ['Have / Has', 'subject', 'been', 'V-ing?'], examples: ['Have you been waiting long?', 'Has she been working all day?'] },
              { k: 'hl', label: 'How long…?', sym: '⏱', formula: ['How long', 'have / has', 'subject', 'been', 'V-ing?'], examples: ['How long have you been learning English?'] },
            ],
            contractions: ['I’ve been', 'You’ve been', 'He’s been', 'She’s been', 'We’ve been', 'They’ve been'],
            contractionsNote: 'He’s been = He HAS been (not “he is”).', contractionsNoteUk: 'He’s been = He HAS been (а не «he is»).',
            subjects: ['I', 'You', 'He', 'She', 'We', 'They'],
            verbs: ['study', 'work', 'wait', 'travel', 'practise'],
            rearrange: [
              { id: 'r1', chips: ['How long', 'have', 'you', 'been', 'learning', 'English?'], accept: ['How long have you been learning English?'] },
              { id: 'r2', chips: ['She', 'has', 'been', 'working', 'all day.'], accept: ['She has been working all day.'] },
            ],
          },
          tasks: { cat: 'ppc', core: ['ppc01', 'ppc02', 'ppc03', 'ppc04', 'ppc05'] },
          speaking: { cat: 'speaking', world: 'present', core: ['sp01', 'sp02', 'sp03', 'sp04', 'sp05'],
            starters: ['I’ve been … for …', 'I’ve been … since …', 'Recently, I’ve been …'] },
          restored: 'PRESENT DURATION FRAGMENT RESTORED',
        },
        teacher: {
          objective: ['Значення й форма Present Perfect Continuous: have/has + been + V-ing; заперечення, питання, How long…?'],
          script: ['“Alex enters the lab. The scientist looks exhausted. Listen…”', '“Did the activity start before now? Is it connected to now? Process or result?”'],
          prompts: ['When did she start?', 'Is she still working?', 'Why do we use has with she?'],
          ccq: ['Did she start before now? (Yes.)', 'Is she still working / did she just stop? (Still working — or just stopped; both OK.)', 'Is the experiment finished? (No — focus on the process.)'],
          expected: ['Tasks: 1 has been studying · 2 have been playing · 3 haven’t been sleeping · 4 Have … been waiting · 5 has been repairing.'],
          mistakes: ['*She have been…* — has/have.', '*I have been work* — немає -ing.', '*I have working* — немає been.', 'Плутанина he’s = he has / he is.'],
          tips: ['Розкривайте структуру поступово: кнопки + / − / ? / How long.', 'Говоріння: у Teacher Mode вибирайте учня (індикатор зверху), у Self-Study учні можуть говорити вголос або письмово.', 'Не оцінюємо вимову автоматично.'],
          followUps: ['Ask a partner: “How long have you been…?” and report back: “Olena has been…”'],
          extension: ['B2: Contrast “I’ve been reading your book” (activity, maybe unfinished) vs “I’ve read your book” (finished).'],
          transition: ['“Present fragment restored! Now let’s look back from a moment in the past.”'],
          timing: ['~6 хв'],
        } },

      /* ═══ 05 · PAST EXPERIMENT ═══ */
      { id: 's05', type: 'dr-past', section: 'Experiments', title: 'Past Experiment', minutes: 5, scene: 5, module: 'past',
        content: {
          kicker: 'Scene 05 · Experiment 2 · Past',
          subtitle: 'An activity that had been happening before a moment in the past.',
          subtitleUk: 'Дія, що тривала до моменту в минулому.',
          backdrop: bd('past-blackout', 'archive', 'past', 'Holographic memory panels from the night of the blackout: a dark city, a flashlight, candles and a radio.', null, fx({ strip: true, world: 'past', label: 'had been testing · 4 h', flicker: true })),
          steps: ['The blackout', 'Grammar architecture', 'Reconstruct the past', 'Past grammar challenge'],
          story: [
            { en: 'The laboratory lost power at 8 p.m.', uk: 'Лабораторія залишилася без світла о 20:00.' },
            { en: 'Before the blackout, the scientists had been testing the machine for four hours.', uk: 'До вимкнення світла науковці тестували машину вже чотири години.' },
          ],
          sentence: { text: 'Before the blackout, the scientists had been testing the machine for four hours.', hl: ['had been testing'], dur: 'for four hours', ref: 'Before the blackout' },
          timeline: { marks: [{ h: 16, label: '4 p.m. — Testing begins', uk: '16:00 — початок тестування' }, { h: 20, label: '8 p.m. — Blackout', uk: '20:00 — вимкнення світла', ref: true }], now: 'NOW — Alex investigates', nowUk: 'ЗАРАЗ — Алекс розслідує', bar: 'testing the machine' },
          ccq: [
            { id: 'c1', prompt: 'Did the testing begin before the blackout?', promptUk: 'Тестування почалося до вимкнення світла?', options: YN, answer: 'yes', hint: '4 p.m. or 8 p.m. — which is earlier?', hintUk: '16:00 чи 20:00 — що раніше?',
              explanation: 'Yes. It began at 4 p.m.; the blackout was at 8 p.m.', explanationUk: 'Так. Воно почалося о 16:00, а світло зникло о 20:00.' },
            { id: 'c2', prompt: 'How long did the testing continue before the blackout?', promptUk: 'Як довго тривало тестування до вимкнення світла?', options: ABC('Two hours', 'Four hours', 'Eight hours'), answer: 'b', hint: 'Count from 4 p.m. to 8 p.m.', hintUk: 'Порахуй від 16:00 до 20:00.',
              explanation: 'Four hours: 4 p.m. → 8 p.m.', explanationUk: 'Чотири години: 16:00 → 20:00.' },
            { id: 'c3', prompt: 'Is the reference point now or in the past?', promptUk: 'Точка відліку — зараз чи в минулому?', options: [{ id: 'now', text: 'Now' }, { id: 'past', text: 'In the past' }], answer: 'past', hint: 'We measure the testing up to which moment?', hintUk: 'До якого моменту ми вимірюємо тестування?',
              explanation: 'In the past: the blackout at 8 p.m.', explanationUk: 'У минулому: вимкнення світла о 20:00.' },
          ],
          reveal: { name: 'Past Perfect Continuous', meaning: 'An activity that had been happening before a particular point in the past.', meaningUk: 'Дія, що тривала до певного моменту в минулому.' },
          architecture: {
            world: 'past',
            forms: [
              { k: 'aff', label: 'Affirmative', sym: '+', formula: ['Subject', 'had', 'been', 'V-ing'], examples: ['She had been working for hours before the power went out.'] },
              { k: 'neg', label: 'Negative', sym: '−', formula: ['Subject', 'had + not', 'been', 'V-ing'], examples: ['They hadn’t been waiting long when the bus arrived.'] },
              { k: 'q', label: 'Question', sym: '?', formula: ['Had', 'subject', 'been', 'V-ing?'], examples: ['Had you been studying before the exam started?'] },
            ],
            note: 'HAD stays the same for every subject: I had been · she had been · they had been.', noteUk: 'HAD однакове для всіх осіб: I had been · she had been · they had been.',
            contractions: ['I’d been', 'You’d been', 'He’d been', 'She’d been', 'We’d been', 'They’d been'],
            contractionsNote: 'She’d been = She HAD been.', contractionsNoteUk: 'She’d been = She HAD been.',
            subjects: ['I', 'You', 'He', 'She', 'We', 'They'],
            verbs: ['work', 'wait', 'test', 'run', 'travel'],
            rearrange: [{ id: 'r1', chips: ['They', 'hadn’t', 'been', 'waiting', 'long', 'when the bus arrived.'], accept: ['They hadn’t been waiting long when the bus arrived.'] }],
          },
          detective: {
            prompt: 'Match each later situation with the earlier activity that explains it.', promptUk: 'Поєднай кожну пізнішу ситуацію з попередньою дією, яка її пояснює.',
            cases: [
              { id: 'k1', result: 'Leo was exhausted.', evidence: 'He had been running for two hours.', refLabel: 'Leo was exhausted', activity: 'running', amount: 2, unit: 'hours', pic: pic('past-runner', 'runner', 'An exhausted runner resting on a bench at sunset.') },
              { id: 'k2', result: 'The ground was wet.', evidence: 'It had been raining all night.', refLabel: 'the ground was wet', activity: 'raining', amount: 8, unit: 'hours', durLabel: 'all night', pic: pic('past-rain', 'streets', 'Heavy rain at night; the ground is covered in water.') },
              { id: 'k3', result: 'Mia was angry when the bus arrived.', evidence: 'She had been waiting for forty minutes.', refLabel: 'the bus arrived', activity: 'waiting', amount: 40, unit: 'minutes', pic: pic('past-bus-stop', 'busstop', 'Someone checks the time at a rainy bus stop; a bus is finally arriving.') },
              { id: 'k4', result: 'The computer was overheating.', evidence: 'It had been processing data for six hours.', refLabel: 'the computer was overheating', activity: 'processing data', amount: 6, unit: 'hours', pic: pic('past-computer', 'computer', 'An overheating computer with steam rising and a red thermometer.') },
            ],
            refQuestion: 'Where is the reference point?', refQuestionUk: 'Де точка відліку?',
            hint: 'Ask: which activity could cause this situation?', hintUk: 'Запитай себе: яка дія могла спричинити цю ситуацію?',
          },
          tasks: { cat: 'pastpc', core: ['pst01', 'pst02', 'pst03', 'pst04', 'pst05'] },
          restored: 'PAST DURATION FRAGMENT RESTORED',
        },
        teacher: {
          objective: ['Перенести ту саму перспективу в минуле: точка відліку — момент у минулому; had been + V-ing.'],
          script: ['“The lab lost power at 8 p.m. Before that… what had the scientists been doing? For how long?”'],
          prompts: ['When did the testing begin?', 'What is the reference point?', 'Where is NOW on the timeline?'],
          ccq: ['Is the reference point now? (No — 8 p.m., the blackout.)', 'Does HAD change with he/she? (No.)'],
          expected: ['Detective: Leo — running; ground — raining; Mia — waiting; computer — processing data. Reference point: a past moment in each case.', 'Tasks: 1 had been waiting · 2 had been working · 3 had been testing · 4 hadn’t been studying · 5 Had … been travelling/traveling.'],
          mistakes: ['*had been wait* — немає -ing.', '*had working* — немає been.', 'Учні ставлять точку відліку на NOW.'],
          tips: ['Покажіть, що структура та сама: змінилося лише допоміжне (have/has → had).', 'Drag & drop працює й кліками: натисни картку → натисни місце.'],
          followUps: ['Tell a short story: “I was tired yesterday because I had been…”'],
          transition: ['“Past fragment restored. One more — the future.”'],
          timing: ['~5 хв'],
        } },

      /* ═══ 06 · FUTURE EXPERIMENT ═══ */
      { id: 's06', type: 'dr-future', section: 'Experiments', title: 'Future Experiment', minutes: 4, scene: 6, module: 'future',
        content: {
          kicker: 'Scene 06 · Experiment 3 · Future',
          subtitle: 'An activity continuing for a period of time up to a future point.',
          subtitleUk: 'Дія, що триватиме певний час до моменту в майбутньому.',
          backdrop: bd('future-projection', 'clock', 'future', 'A holographic clock projected above a platform in Chrono Lab, a dashed line pointing to a future moment.', null, fx({ strip: true, world: 'future', label: 'will have been testing · 6 h', sweep: true })),
          steps: ['The future projection', 'Grammar architecture', 'Predict the duration', 'My future'],
          system: ['Experiment completion: 6 p.m.', 'Testing start: 12 p.m.'],
          dialogue: [{ en: 'By six o’clock, the scientists will have been testing the machine for six hours.', uk: 'О шостій науковці тестуватимуть машину вже шість годин.' }],
          sentence: { text: 'By six o’clock, the scientists will have been testing the machine for six hours.', hl: ['will have been testing'], dur: 'for six hours', ref: 'By six o’clock' },
          timeline: { now: 9, start: 12, ref: 18, bar: 'testing the machine' },
          ccq: [
            { id: 'c1', prompt: 'What is the future reference point?', promptUk: 'Яка точка відліку в майбутньому?', options: ABC('6 p.m.', '12 p.m.', 'NOW'), answer: 'a', hint: 'By which moment do we measure the duration?', hintUk: 'До якого моменту ми вимірюємо тривалість?',
              explanation: '6 p.m. — the experiment completion.', explanationUk: '18:00 — завершення експерименту.' },
            { id: 'c2', prompt: 'When does testing start?', promptUk: 'Коли починається тестування?', options: ABC('9 a.m.', '12 p.m.', '6 p.m.'), answer: 'b', hint: 'Read the system message.', hintUk: 'Прочитай системне повідомлення.',
              explanation: '12 p.m. (noon).', explanationUk: 'О 12:00 (опівдні).' },
            { id: 'c3', prompt: 'How long will testing have continued by that point?', promptUk: 'Як довго триватиме тестування до того моменту?', options: ABC('Three hours', 'Six hours', 'Twelve hours'), answer: 'b', hint: 'Count from 12 p.m. to 6 p.m.', hintUk: 'Порахуй від 12:00 до 18:00.',
              explanation: 'Six hours: 12 p.m. → 6 p.m.', explanationUk: 'Шість годин: 12:00 → 18:00.' },
          ],
          reveal: { name: 'Future Perfect Continuous', meaning: 'An activity continuing for a period of time up to a particular future point.', meaningUk: 'Дія, що триватиме певний час до конкретного моменту в майбутньому.' },
          frequency: 'This form is less frequent in everyday conversation than Present Perfect Continuous, but it follows the same grammatical logic.',
          frequencyUk: 'У повсякденній розмові ця форма трапляється рідше, ніж Present Perfect Continuous, але працює за тією самою логікою.',
          startNote: 'A future reference point doesn’t mean the activity starts in the future. It can start before now.',
          startNoteUk: 'Точка відліку в майбутньому не означає, що дія почнеться в майбутньому. Вона може початися ще до «зараз».',
          architecture: {
            world: 'future',
            forms: [
              { k: 'aff', label: 'Affirmative', sym: '+', formula: ['Subject', 'will have', 'been', 'V-ing'], examples: ['By June, I will have been studying here for two years.'] },
              { k: 'neg', label: 'Negative', sym: '−', formula: ['Subject', 'will not have', 'been', 'V-ing'], examples: ['By five o’clock, she won’t have been working for a full eight hours yet.'] },
              { k: 'q', label: 'Question', sym: '?', formula: ['Will', 'subject', 'have been', 'V-ing?'], examples: ['Will you have been living here for ten years by next summer?'] },
            ],
            note: 'WILL HAVE BEEN stays the same for every subject.', noteUk: 'WILL HAVE BEEN однакове для всіх осіб.',
            contractions: ['I’ll have been', 'She’ll have been', 'They’ll have been', 'won’t have been'],
            subjects: ['I', 'You', 'He', 'She', 'We', 'They'],
            verbs: ['study', 'work', 'live', 'travel', 'test'],
            rearrange: [{ id: 'r1', chips: ['Will', 'you', 'have', 'been', 'living', 'here', 'for ten years?'], accept: ['Will you have been living here for ten years?'] }],
          },
          missions: [
            { id: 'p1', start: '10 a.m.', ref: '4 p.m.', startH: 10, refH: 16, unit: 'hours', answer: 6, activity: 'work', subject: 'he',
              chips: ['By 4 p.m.,', 'he', 'will', 'have', 'been', 'working', 'for six hours'], accept: ['By 4 p.m., he will have been working for six hours.', 'He will have been working for six hours by 4 p.m.'],
              sentence: 'By 4 p.m., he will have been working for six hours.' },
            { id: 'p2', start: 'September 2024', ref: 'September 2027', startY: 2024, refY: 2027, unit: 'years', answer: 3, activity: 'study English', subject: 'she',
              chips: ['By September 2027,', 'she', 'will', 'have', 'been', 'studying', 'English', 'for three years'], accept: ['By September 2027, she will have been studying English for three years.', 'She will have been studying English for three years by September 2027.'],
              sentence: 'By September 2027, she will have been studying English for three years.' },
            { id: 'p3', start: '8 a.m.', ref: '11 a.m.', startH: 8, refH: 11, unit: 'hours', answer: 3, activity: 'travel', subject: 'they',
              chips: ['By 11 a.m.,', 'they', 'will', 'have', 'been', 'travelling', 'for three hours'], accept: ['By 11 a.m., they will have been travelling for three hours.', 'They will have been travelling for three hours by 11 a.m.'],
              sentence: 'By 11 a.m., they will have been travelling for three hours.' },
          ],
          tasks: { cat: 'fpc', core: ['fut07', 'fut08'] },
          speaking: { cat: 'speaking', world: 'future', core: ['sp15', 'sp16', 'sp17'], starters: ['By …, I will have been … for …'] },
          restored: 'FUTURE DURATION FRAGMENT RESTORED',
        },
        teacher: {
          objective: ['Та сама перспектива з точкою відліку в майбутньому: will have been + V-ing; обчислення тривалості.'],
          script: ['“The Compass shows a projection: testing starts at 12, the experiment ends at 6. By six o’clock…?”'],
          prompts: ['What is the reference point?', 'How many hours?', 'Has the activity started yet? Can it start before now?'],
          ccq: ['Is 6 p.m. the start or the reference point? (Reference point.)', 'Does “will have been” change with she? (No.)'],
          expected: ['Missions: 1 — six hours; 2 — three years; 3 — three hours.', 'Practice: won’t have been working · Will … have been living.'],
          mistakes: ['*will has been* · *will been* · *will have be*.', 'Неправильний підрахунок тривалості.'],
          tips: ['Скажіть прямо: у живій мові ця форма рідша, але логіка та сама.', 'Покажіть у Duration Engine (Future · 5 hours), що дія може початися до NOW.'],
          followUps: ['By the end of this year, how long will you have been…?'],
          transition: ['“Three fragments restored! But the signals FOR and SINCE are still confused…”'],
          timing: ['~4 хв'],
        } },

      /* ═══ 07 · FOR OR SINCE? ═══ */
      { id: 's07', type: 'dr-forsince', section: 'Practise', title: 'For or Since?', minutes: 3, scene: 7,
        content: {
          kicker: 'Scene 07 · Time Signals',
          subtitle: 'FOR measures a period. SINCE marks a starting point.',
          subtitleUk: 'FOR вимірює період. SINCE позначає початкову точку.',
          backdrop: bd('lesson05-signals', 'console', 'duration', 'A holographic signal console: a violet-to-amber wave under a glowing timeline.', null, fx({ strip: true, world: 'present', signal: true })),
          steps: ['Duration vs starting point', 'Time signal sorter', 'Repair the time signals'],
          discovery: {
            for: { title: 'FOR — HOW LONG?', titleUk: 'FOR — ЯК ДОВГО?', examples: ['two hours', 'three weeks', 'five years', 'a long time'], show: 'A highlighted interval', amounts: [2, 3, 5, 8] },
            since: { title: 'SINCE — FROM WHEN?', titleUk: 'SINCE — ВІДКОЛИ?', examples: ['Monday', '2020', '9 a.m.', 'I was a child'], show: 'A highlighted starting point' },
            main: [
              { en: 'FOR describes a period of time.', uk: 'FOR описує період часу.' },
              { en: 'SINCE identifies the starting point of an activity or situation.', uk: 'SINCE вказує на початкову точку дії чи ситуації.' },
              { en: 'Both can be used with Perfect and Perfect Continuous. They are not signals that only Perfect Continuous uses.', uk: 'Обидва вживаються з Perfect і Perfect Continuous. Вони не є ознакою лише Perfect Continuous.' },
            ],
            example: { for: 'I have been studying for three hours.', since: 'I have been studying since 3 p.m.', perfect: 'I have known her for five years.' },
          },
          sorter: {
            prompt: 'Sort the time signals: FOR or SINCE?', promptUk: 'Розсортуй сигнали часу: FOR чи SINCE?',
            items: [
              { id: 'i1', text: 'three hours', bin: 'for' }, { id: 'i2', text: 'Monday', bin: 'since' }, { id: 'i3', text: '2020', bin: 'since' },
              { id: 'i4', text: 'ten minutes', bin: 'for' }, { id: 'i5', text: 'last summer', bin: 'since' }, { id: 'i6', text: 'five years', bin: 'for' },
              { id: 'i7', text: 'I was a child', bin: 'since' }, { id: 'i8', text: '8 a.m.', bin: 'since' }, { id: 'i9', text: 'a long time', bin: 'for' },
              { id: 'i10', text: 'two weeks', bin: 'for' }, { id: 'i11', text: 'yesterday', bin: 'since' }, { id: 'i12', text: 'my last birthday', bin: 'since' },
            ],
            bins: [{ id: 'for', label: 'FOR', sub: 'How long? · a period', uk: 'Як довго? · період' }, { id: 'since', label: 'SINCE', sub: 'From when? · a starting point', uk: 'Відколи? · початкова точка' }],
            modes: { instant: 'Instant feedback', all: 'Check all at the end' },
          },
          tasks: { cat: 'forsince', core: ['fs01', 'fs02', 'fs03', 'fs04', 'fs05'] },
        },
        teacher: {
          objective: ['FOR + період, SINCE + початкова точка; обидва працюють і з Perfect, і з Perfect Continuous.'],
          script: ['“FOR answers How long? SINCE answers From when?”'],
          prompts: ['Is “Monday” a period or a point?', 'Is “a long time” a period or a point?', 'Can we use FOR with Present Perfect? (Yes: I have known her for five years.)'],
          expected: ['FOR: three hours, ten minutes, five years, a long time, two weeks.', 'SINCE: Monday, 2020, last summer, I was a child, 8 a.m., yesterday, my last birthday.', 'Repair: for · since · for · since · for.'],
          mistakes: ['*since three years* (дуже поширено через «з/протягом»).', '*for 2015*.', 'Думка, що FOR/SINCE «вимагають» Perfect Continuous.'],
          tips: ['Сортувальник працює і без перетягування: натисни сигнал → натисни FOR або SINCE.', 'Режим «Check all at the end» — для фронтальної роботи.'],
          transition: ['“Signals repaired. Now — the big question: result or process?”'],
          timing: ['~3 хв'],
        } },

      /* ═══ 08 · RESULT VS PROCESS ═══ */
      { id: 's08', type: 'dr-focus', section: 'Practise', title: 'Result vs Process', minutes: 5, scene: 8,
        content: {
          kicker: 'Scene 08 · The Meaning Battle',
          subtitle: 'Perfect or Perfect Continuous? It depends on your focus.',
          subtitleUk: 'Perfect чи Perfect Continuous? Це залежить від твого фокусу.',
          backdrop: bd('reading-process', 'memories', 'duration', 'A young man reading in an armchair beside a window at night.', null, fx({ strip: true, world: 'present', label: 'result ↔ process', versus: true })),
          steps: ['The meaning battle', 'Choose your focus', 'Both can be correct', 'Not every verb'],
          pairs: [
            { id: 'p1', theme: 'Reading', icon: 'book', pic: pic('reading-result', 'books', 'A stack of three finished books on a desk with a green tick.', fx({ world: 'present', mode: 'result', count: 3, countLabel: 'books', label: 'have read', ref: 'NOW' })),
              picB: pic('reading-process', 'reading', 'A young man reading in an armchair beside a window.', fx({ world: 'present', mode: 'process', label: 'have been reading', ref: 'NOW', spots: [[49, 52]] })),
              a: { text: 'I have read three books this month.', hl: ['have read'], focus: 'Completed quantity.', focusUk: 'Завершена кількість.', count: 3 },
              b: { text: 'I have been reading all afternoon.', hl: ['have been reading'], focus: 'Activity and duration.', focusUk: 'Діяльність і тривалість.' } },
            { id: 'p2', theme: 'Painting', icon: 'pen', pic: pic('painted-wall-result', 'wall-done', 'A finished painted wall.', fx({ world: 'present', mode: 'result', label: 'has painted', ref: 'NOW · finished', countLabel: 'finished' })),
              picB: pic('painting-process', 'wall-painting', 'Someone painting a wall; part of it is still unpainted.', fx({ world: 'present', mode: 'process', label: 'has been painting', ref: 'NOW · finished?', spots: [[81, 24]], paint: true })),
              a: { text: 'She has painted the room.', hl: ['has painted'], focus: 'Completed result.', focusUk: 'Завершений результат.' },
              b: { text: 'She has been painting the room.', hl: ['has been painting'], focus: 'Activity. The sentence does not tell us whether the room is finished.', focusUk: 'Діяльність. Речення не каже, чи кімната вже готова.' } },
            { id: 'p3', theme: 'Running', icon: 'activity', pic: pic('past-runner', 'runner', 'A runner resting after a five-kilometre run.', fx({ world: 'present', mode: 'result', count: 5, countLabel: 'km', label: 'has run', ref: 'NOW' })),
              picB: pic('exhausted-runner', 'runner', 'A runner out of breath after an hour of running.', fx({ world: 'present', mode: 'process', ending: 'stopped', label: 'has been running · 1 hour', ref: 'NOW', spots: [[46, 32]] })),
              a: { text: 'He has run five kilometres.', hl: ['has run'], focus: 'Completed distance.', focusUk: 'Подолана відстань.', count: 5 },
              b: { text: 'He has been running for an hour.', hl: ['has been running'], focus: 'Duration of the activity.', focusUk: 'Тривалість діяльності.' } },
            { id: 'p4', theme: 'Writing', icon: 'notes', pic: pic('lesson05-writing', 'pages', 'A row of finished pages with a pen.', fx({ world: 'past', mode: 'result', count: 10, countLabel: 'pages', label: 'had written', ref: 'lunch' })),
              picB: pic('lesson05-writing', 'pages', 'Pages and a pen — hours of writing before lunch.', fx({ world: 'past', mode: 'process', label: 'had been writing · 3 hours', ref: 'lunch' })),
              a: { text: 'They had written ten pages before lunch.', hl: ['had written'], focus: 'Completed quantity before a past point.', focusUk: 'Завершена кількість до точки в минулому.', count: 10 },
              b: { text: 'They had been writing for three hours before lunch.', hl: ['had been writing'], focus: 'Process and duration before a past point.', focusUk: 'Процес і тривалість до точки в минулому.' } },
            { id: 'p5', theme: 'Building', icon: 'wrench', pic: pic('lesson05-models', 'models', 'Three finished models — a cube, a pyramid and a sphere — on a table.', fx({ world: 'future', mode: 'result', count: 3, countLabel: 'models', label: 'will have built', ref: 'Friday' })),
              picB: pic('lesson05-models', 'models', 'Models on a lab table — a week of building by Friday.', fx({ world: 'future', mode: 'process', label: 'will have been building · a week', ref: 'Friday' })),
              a: { text: 'By Friday, we will have built three models.', hl: ['will have built'], focus: 'Achieved quantity by a future point.', focusUk: 'Досягнута кількість до точки в майбутньому.', count: 3 },
              b: { text: 'By Friday, we will have been building models for a week.', hl: ['will have been building'], focus: 'Accumulated activity duration by a future point.', focusUk: 'Накопичена тривалість діяльності до точки в майбутньому.' } },
          ],
          tasks: { cat: 'focus', core: ['fc01', 'fc02', 'fc03', 'fc04', 'fc05'] },
          both: {
            sentences: [{ text: 'I have lived here for five years.', hl: ['have lived'] }, { text: 'I have been living here for five years.', hl: ['have been living'] }],
            question: { id: 'b1', prompt: 'Which sentence is correct?', promptUk: 'Яке речення правильне?', options: ABC('Only the first', 'Only the second', 'Both'), answer: 'c',
              hint: 'Can a speaker choose the focus?', hintUk: 'Чи може мовець сам обрати фокус?',
              explanation: 'Both can be correct. The first presents the situation as a fact connected to the present. The second highlights its ongoing nature or duration.', explanationUk: 'Обидва можуть бути правильними. Перше подає ситуацію як факт, пов’язаний із теперішнім. Друге підкреслює, що вона триває, і її тривалість.' },
            more: [{ a: 'I have worked here since 2020.', b: 'I have been working here since 2020.' }],
            lesson: 'Tense choice can depend on the speaker’s intended focus.', lessonUk: 'Вибір часу може залежати від того, на чому мовець хоче зосередитися.',
          },
          stative: {
            title: 'NOT EVERY VERB LIKES THE CONTINUOUS LENS', titleUk: 'НЕ КОЖНЕ ДІЄСЛОВО «ЛЮБИТЬ» ЛІНЗУ CONTINUOUS',
            verbs: ['know', 'believe', 'understand', 'own', 'belong', 'need', 'prefer'],
            pairs: [
              { id: 'sv1', wrong: 'I have been knowing her for five years.', right: 'I have known her for five years.' },
              { id: 'sv2', wrong: 'She has been owning this car since 2020.', right: 'She has owned this car since 2020.' },
            ],
            explain: 'Some verbs usually describe states rather than activities. These verbs generally use Perfect rather than Perfect Continuous when describing duration.',
            explainUk: 'Деякі дієслова зазвичай описують стани, а не дії. Для тривалості з ними зазвичай уживаємо Perfect, а не Perfect Continuous.',
            wrongLabel: 'Incorrect in the intended ordinary meaning', wrongLabelUk: 'Неправильно у звичайному значенні',
            advanced: {
              title: 'Advanced Insight', text: 'Some verbs can have different meanings.', textUk: 'Деякі дієслова мають різні значення.',
              examples: [{ text: 'I have had this car for five years.', note: 'HAVE = own (a state)', noteUk: 'HAVE = володіти (стан)' }, { text: 'I have been having problems with this car.', note: 'HAVE = experience (an activity)', noteUk: 'HAVE = мати справу, переживати (дія)' }],
              more: 'So the rule has exceptions: think about the meaning, not just the verb.', moreUk: 'Тож правило має винятки: думай про значення, а не лише про дієслово.',
            },
            check: { id: 'sc1', prompt: 'Choose the natural sentence.', promptUk: 'Обери природне речення.', options: AB('I have been needing a new phone for months.', 'I have needed a new phone for months.'), answer: 'b',
              hint: 'Is NEED an activity or a state?', hintUk: 'NEED — це дія чи стан?',
              explanation: 'NEED usually describes a state, so we normally use Perfect: I have needed…', explanationUk: 'NEED зазвичай описує стан, тому зазвичай уживаємо Perfect: I have needed…' },
          },
        },
        teacher: {
          objective: ['Вибір за змістом: результат / кількість (Perfect) vs діяльність / тривалість / доказ (Perfect Continuous). Обидва можливі; дієслова стану.'],
          script: ['“Same verb, different focus. Which one counts? Which one shows the process?”'],
          prompts: ['Is the room finished in sentence B?', 'Which sentence has a number?', 'Can both be correct? When?'],
          ccq: ['Does “She has been painting the room” tell us the room is finished? (No.)', 'Can we say “I have been knowing her”? (Not in the ordinary meaning.)'],
          expected: ['Choose your focus: 1 A · 2 B · 3 B · 4 A · 5 B.', 'Both can be correct: Both.', 'Stative check: B (I have needed…).'],
          mistakes: ['Учні вважають, що лише один варіант правильний (live/work since…).', '*I have been knowing / owning / believing*.'],
          tips: ['На широкому екрані пари стоять поруч; у Focus Mode — по черзі (перемикайте A / B).', 'Advanced Insight — за бажанням для B2.'],
          extension: ['B2: think, see, taste — think (= believe) vs I’ve been thinking about it.'],
          transition: ['“Now the Compass detects corrupted sentences. Time to repair!”'],
          timing: ['~5 хв'],
        } },

      /* ═══ 09 · TIMELINE REPAIR ═══ */
      { id: 's09', type: 'dr-repair', section: 'Practise', title: 'Timeline Repair', minutes: 4, scene: 9,
        content: {
          kicker: 'Scene 09 · Repair',
          subtitle: 'Corrupted sentences detected. Find the damaged part and repair it.',
          subtitleUk: 'Виявлено пошкоджені речення. Знайди зіпсовану частину й виправ її.',
          backdrop: bd('lesson05-repair', 'console', 'duration', 'A wrench and a screwdriver on a glowing holographic repair panel under a timeline.', null, fx({ scan: true })),
          steps: ['Error detection', 'Find the reference point'],
          modes: [
            { id: 'guided', label: 'Guided', desc: 'Find the error, then choose the fix.', descUk: 'Знайди помилку, потім обери виправлення.' },
            { id: 'challenge', label: 'Challenge', desc: 'Find the error, then type the whole sentence.', descUk: 'Знайди помилку, потім напиши все речення.' },
          ],
          errors: { cat: 'errors', core: ['er01', 'er02', 'er03', 'er04', 'er05', 'er06', 'er07', 'er08'] },
          refs: { cat: 'refpoint', core: ['rp01', 'rp02', 'rp03'] },
          ecats: {
            aux: { en: 'Auxiliary (have / has / had / will have)', uk: 'допоміжне дієслово' },
            ing: { en: 'Verb-ing after been', uk: 'форма -ing після been' },
            been: { en: 'Missing or wrong BEEN', uk: 'відсутнє або неправильне BEEN' },
            forsince: { en: 'FOR vs SINCE', uk: 'FOR чи SINCE' },
            stative: { en: 'State verb in continuous form', uk: 'дієслово стану в тривалій формі' },
            spelling: { en: 'Spelling of -ing', uk: 'правопис -ing' },
            order: { en: 'Question word order', uk: 'порядок слів у питанні' },
          },
          ehints: {
            aux: { en: 'Check the helper verb: does it match the subject?', uk: 'Перевір допоміжне дієслово: чи пасує воно до підмета?' },
            ing: { en: 'What form comes after BEEN?', uk: 'Яка форма йде після BEEN?' },
            been: { en: 'Perfect Continuous always needs BEEN.', uk: 'Perfect Continuous завжди потребує BEEN.' },
            forsince: { en: 'Is it a period (How long?) or a starting point (From when?)?', uk: 'Це період (Як довго?) чи початкова точка (Відколи?)?' },
            stative: { en: 'Is this verb an activity or a state?', uk: 'Це дієслово — дія чи стан?' },
            spelling: { en: 'Check the spelling of the -ing form.', uk: 'Перевір правопис форми -ing.' },
            order: { en: 'In a question, the helper verb comes before the subject.', uk: 'У питанні допоміжне дієслово стоїть перед підметом.' },
          },
          feedback: { found: 'Error located!', foundUk: 'Помилку знайдено!', miss: 'That part is fine. Look again.', missUk: 'Ця частина правильна. Подивися ще.', ok: 'Sentence repaired!', okUk: 'Речення відновлено!', bad: 'Still corrupted — check the hint.', badUk: 'Досі пошкоджено — подивись підказку.' },
          refIntro: 'Read the sentence. Where is the reference point? (The tense name appears after you choose.)', refIntroUk: 'Прочитай речення. Де точка відліку? (Назва часу з’явиться після вибору.)',
        },
        teacher: {
          objective: ['Точність форми (has/have, been, -ing, FOR/SINCE, дієслова стану, порядок у питанні) і розпізнавання точки відліку до назви часу.'],
          script: ['“Some sentences are corrupted. First FIND the error — then repair it.”', '“Now: don’t name the tense. Just tell me where the reference point is.”'],
          prompts: ['Which word is wrong?', 'What should come after been?', 'Period or starting point?', 'NOW, past or future?'],
          expected: ['1 has · 2 waiting · 3 for · 4 will have · 5 have known · 6 Has · 7 had been working · 8 working.', 'Reference point: 1 NOW · 2 Past · 3 Future.'],
          mistakes: ['Учні виправляють не те слово — спершу просіть знайти помилку.', 'Назва часу замість логіки: спершу «де точка відліку?».'],
          tips: ['Guided — для фронтальної роботи; Challenge — письмово в чаті Zoom.', 'Порядок речень перемішується; кнопка «New order» перемішує ще раз.'],
          transition: ['“All fragments are ready. Final calibration!”'],
          timing: ['~4 хв'],
        } },

      /* ═══ 10 · THE FINAL EXPERIMENT ═══ */
      { id: 's10', type: 'dr-final', section: 'Challenge', title: 'The Final Experiment', minutes: 6, scene: 10,
        content: {
          kicker: 'Scene 10 · Final Calibration',
          subtitle: 'Prove that you understand the whole system.',
          subtitleUk: 'Доведи, що розумієш усю систему.',
          backdrop: bd('final-calibration', 'portals', 'duration', 'Alex stands in front of the Chrono Compass. Three restored duration fragments float around the central module.', L02 + 'lab-broken.webp'),
          status: ['DURATION FRAGMENTS: 3/3', 'FINAL CALIBRATION REQUIRED'],
          dialogue: [{ en: 'We’ve recovered the three fragments. Now we need to prove that we understand the whole system.', uk: 'Ми повернули три фрагменти. Тепер треба довести, що ми розуміємо всю систему.' }],
          cta: 'Begin Final Calibration',
          rule: 'Ten tasks. No timer. Your first answer counts for accuracy — you can still correct a mistake to learn from it.',
          ruleUk: 'Десять завдань. Без таймера. Для точності рахується перша відповідь — але помилку можна виправити, щоб навчитися.',
          feedbackModes: { each: 'Feedback after each task', end: 'Feedback at the end' },
          results: [
            { min: 9, title: 'Instinct Calibrated', uk: 'Інстинкт відкалібровано', msg: 'Excellent! You can see the process behind the result.', msgUk: 'Чудово! Ти бачиш процес за результатом.' },
            { min: 7, title: 'Strong Signal', uk: 'Сильний сигнал', msg: 'Very good. Review the tasks you missed and try again if you like.', msgUk: 'Дуже добре. Переглянь помилки й спробуй ще раз, якщо хочеш.' },
            { min: 5, title: 'Signal Detected', uk: 'Сигнал є', msg: 'Good start. Go back to the Duration Engine or the experiment you found hardest.', msgUk: 'Гарний початок. Повернись до Duration Engine або до найскладнішого експерименту.' },
            { min: 0, title: 'Recalibration Needed', uk: 'Потрібне перекалібрування', msg: 'That’s okay — mistakes are part of learning. Review the explanations and try again.', msgUk: 'Це нормально — помилки є частиною навчання. Переглянь пояснення й спробуй ще.' },
          ],
          restoration: ['DURATION MODULE RESTORED', 'PERFECT CONTINUOUS LENS UNLOCKED'],
          finalAlex: [
            { en: 'Now we can see not only what happened, but also the process behind it.', uk: 'Тепер ми бачимо не лише те, що сталося, а й процес, що до цього привів.' },
            { en: 'Four lenses. Three time worlds. One connected system.', uk: 'Чотири лінзи. Три світи часу. Одна пов’язана система.' },
          ],
        },
        teacher: {
          objective: ['Підсумкова перевірка: розпізнавання, форма, вибір змісту, сигнали часу, дієслова стану, порядок слів.'],
          script: ['“Ten tasks, no timer. Think about the reference point and the focus.”'],
          expected: ['Канонічний набір: 1 Perfect Continuous · 2 Past · 3 has been working · 4 had been waiting · 5 will have been learning · 6 since · 7 A · 8 B · 9 have known · 10 By next summer, they will have been living here for ten years.'],
          mistakes: ['Перфект без been; плутанина had/has; *have been knowing*.'],
          tips: ['«Feedback at the end» — щоб клас відповідав без підказок від правильних відповідей.', 'Retry Challenge дає інші варіанти завдань тих самих типів.', 'Точність першої спроби рахується окремо від виправлених відповідей.'],
          transition: ['“Duration Module restored! Let’s see the whole system.” → Tense Matrix.'],
          timing: ['~6 хв'],
        } },

      /* ═══ 11 · THE COMPLETE TENSE MATRIX ═══ */
      { id: 's11', type: 'dr-matrix', section: 'Summary', title: 'The Complete Tense Matrix', minutes: 3, scene: 11,
        content: {
          kicker: 'Summary · Lessons 01–05',
          subtitle: 'Three time worlds × four perspectives = one connected system.',
          subtitleUk: 'Три світи часу × чотири перспективи = одна пов’язана система.',
          intro: { timeLabel: 'Time worlds', aspectLabel: 'Perspectives', cta: 'Assemble the complete matrix' },
          compare: {
            title: 'Compare', world: 'Two perspectives · same time world', aspect: 'One perspective · three time worlds',
            presets: { world: { world: 'present', a: 'perfect', b: 'perfectContinuous' }, aspect: { aspect: 'perfectContinuous' } },
          },
          modelNote: 'This is a conceptual teaching model, not a complete description of English. You have completed the introductory exploration of all four perspectives — each tense still has more uses to discover.',
          modelNoteUk: 'Це навчальна модель, а не повний опис англійської. Ти завершив вступне дослідження всіх чотирьох перспектив — кожен час ще має інші вживання, які варто відкрити.',
        },
        teacher: {
          objective: ['Підсумок перших п’яти уроків: одна модель 3 × 4; Perfect Continuous — одна перспектива в трьох світах.'],
          script: ['“Five lessons ago, this was twelve separate tenses. Now — one system.”'],
          prompts: ['What do all Perfect Continuous forms have in common? (been + V-ing, a process up to a reference point)', 'What changes between them? (the reference point → have/has, had, will have)'],
          tips: ['Відкрийте порівняння: Present Perfect vs Present Perfect Continuous; потім Perfect Continuous у трьох світах.', 'Не обіцяйте «повне володіння»: це вступне концептуальне дослідження.'],
          timing: ['~3 хв'],
        } },

      /* ═══ 12 · WHAT CAN YOU SEE NOW? ═══ */
      { id: 's12', type: 'dr-reflect', section: 'Summary', title: 'What Can You See Now?', minutes: 2, scene: 12,
        content: {
          kicker: 'Reflection',
          subtitle: 'Choose the statements that are true for you.',
          subtitleUk: 'Обери твердження, які правдиві для тебе.',
          statements: [
            { id: 'r1', en: 'I understand the four grammatical perspectives.', uk: 'Я розумію чотири граматичні перспективи.' },
            { id: 'r2', en: 'I can identify the reference point.', uk: 'Я можу визначити точку відліку.' },
            { id: 'r3', en: 'I understand how duration works.', uk: 'Я розумію, як працює тривалість.' },
            { id: 'r4', en: 'I can distinguish between a result and a process.', uk: 'Я розрізняю результат і процес.' },
            { id: 'r5', en: 'I can use FOR and SINCE.', uk: 'Я вмію вживати FOR і SINCE.' },
            { id: 'r6', en: 'I need more practice.', uk: 'Мені потрібно більше практики.', practice: true },
          ],
          confidence: [
            { v: 1, en: 'Still confused.', uk: 'Досі плутаюся.' },
            { v: 2, en: 'I understand a little.', uk: 'Трохи розумію.' },
            { v: 3, en: 'I understand the main idea.', uk: 'Розумію головну ідею.' },
            { v: 4, en: 'I can use it with some help.', uk: 'Можу вживати з невеликою допомогою.' },
            { v: 5, en: 'I can use it confidently.', uk: 'Можу вживати впевнено.' },
          ],
          noData: 'Complete a few activities first — recommendations are based only on your real answers.', noDataUk: 'Спершу виконай кілька завдань — рекомендації будуються лише на твоїх реальних відповідях.',
        },
        teacher: {
          objective: ['Саморефлексія; рекомендації будуються лише з фактичних відповідей учня.'],
          tips: ['У Teacher Mode можна заповнити разом із класом — у прогрес нічого не записується.'],
          timing: ['~2 хв'],
        } },

      /* ═══ FINAL · LESSON COMPLETE ═══ */
      { id: 's13', type: 'dr-complete', section: 'Finish', title: 'Lesson 05 Complete', minutes: 1, scene: 13,
        content: {
          kicker: 'Lesson 05 Complete',
          heading: 'The Duration Effect',
          backdrop: bd('duration-restored', 'portals', 'duration', 'The fully restored Chrono Compass glows in the centre of Chrono Lab; all three portals are lit.', L02 + 'lab-restored.webp'),
          title: { name: 'The Time Architect', desc: 'You have explored all four grammatical perspectives across three time worlds.', descUk: 'Ти дослідив усі чотири граматичні перспективи в трьох світах часу.' },
          perspective: { name: 'Perfect Continuous', desc: 'a process leading up to a reference point', descUk: 'процес, що триває до точки відліку' },
          requirements: [
            { screen: 's03', label: 'Complete the Duration Engine missions' },
            { screen: 's04', label: 'Restore the Present fragment' },
            { screen: 's05', label: 'Restore the Past fragment' },
            { screen: 's06', label: 'Restore the Future fragment' },
            { screen: 's10', label: 'Finish the final calibration (any score)' },
          ],
          quote: 'Don’t just memorise time. Learn to see it.',
          quoteUk: 'Не просто запам’ятовуй час. Навчися його бачити.',
          motto: 'TENSE INSTINCT — DON’T MEMORISE TIME. LEARN TO SEE IT.',
          understanding: 'There are three time worlds and four grammatical perspectives. Perfect Continuous is not three unrelated tenses. It is one way of viewing a process from different points in time.',
          understandingUk: 'Є три світи часу і чотири граматичні перспективи. Perfect Continuous — це не три окремі часи, а один спосіб дивитися на процес із різних точок у часі.',
        },
        teacher: {
          objective: ['Підсумок: статистика, рекомендації, завершення уроку (для учня — у прогресі Tense Instinct).'],
          tips: ['У Teacher Mode завершення не записується в прогрес жодного учня.'],
          timing: ['~1 хв'],
        } },

      /* ═══ EXTRA · PRACTICE BANK (optional) ═══ */
      { id: 's14', type: 'dr-practice', section: 'Extra', title: 'Practice Bank', minutes: 10, scene: 14, optional: true,
        content: {
          kicker: 'Extra · Optional practice',
          subtitle: 'More validated tasks for review — not required to finish the lesson.',
          subtitleUk: 'Більше перевірених завдань для повторення — не обов’язково для завершення уроку.',
          cats: ['ppc', 'pastpc', 'fpc', 'forsince', 'focus', 'errors', 'refpoint', 'speaking'],
          perRound: 6,
        },
        teacher: {
          objective: ['Додаткова практика з банку (Self-Study або для розподілу між учнями).'],
          tips: ['Кожен раунд бере ще не бачені завдання категорії; коли їх не лишилося — коло починається знову.'],
        } },
    ],
  };
})();
