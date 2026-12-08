/* ═══════════════════════════════════════════════════════════════
 * TENSE INSTINCT · Lesson 05 · The Duration Effect — компоненти
 * Історія «The Time Experiment»: Alex + Chrono Lab + Duration Module.
 * Контент і банк завдань — у lessons/ti-05.js, стилі — у
 * ti-duration.css (.ti-l05 / dr-*), стан — через ctx.sstate / ctx.setS.
 *
 *  drModel / DrTimeline — таймлайн тривалості: початок, процес, точка
 *                 відліку, NOW (може бути до, всередині чи після процесу)
 *  drEngineModel / DrEngine — Duration Engine (Present / Past / Future,
 *                 дія, підмет, тривалість, одиниці, «ще триває / щойно
 *                 припинилося», FOR / SINCE / без сигналу)
 *  drBuild      — генератор речень із явно збережених форм дієслів
 *  DrTask       — універсальне завдання банку (gap / choice / ref / error /
 *                 speak / order) з логом першої спроби й виправлень
 *  DrTaskSet    — набір завдань етапу: core (Self-Study) або розподіл між
 *                 учнями (Teacher-Led · Smart Task Distribution)
 *  + 14 екранів (тип 'dr-…'), зареєстровані в TI_SCREEN_TEMPLATES.
 *
 * Перевикористовує: PfFrame, PfBackdrop, PfRestored, PfModules, PfGapItem,
 * PfHints, PfQSeq, PfDropBoard, PfVideo, usePfSteps, PfNext, pfScreen,
 * usePfModuleDone, usePfMotion, usePfTween, usePfWidth, pfMatch, pfSeeded
 * (ti-perfect.jsx); DiscoveryQuestion, DiscoveryBanner, TenseMatrixBoard
 * (ti-discovery.jsx); TwSoundToggle, twPlay (ti-worlds.jsx); Timeline,
 * tiCell, SpeakButton (ti-foundation.jsx). Префікс Dr/dr — без конфліктів.
 * ═══════════════════════════════════════════════════════════════ */

/* ── Стилі уроку: окремий файл (спільні ti.css / ti-perfect.css не змінюються) ── */
const DR_CSS = 'courses/tense-instinct/ti-duration.css?v=20261206';
(function drLoadStyles() {
  try {
    if (typeof document === 'undefined' || document.querySelector('link[data-dr-css]')) return;
    const l = document.createElement('link');
    l.rel = 'stylesheet'; l.href = DR_CSS; l.setAttribute('data-dr-css', '1');
    document.head.appendChild(l);
  } catch (e) {}
})();

/* ── Додаткова група нотаток вчителя (спільна панель Teacher Studio) ── */
(function drTeacherGroups() {
  if (typeof TI_TEACHER_GROUPS === 'undefined') return;
  if (!TI_TEACHER_GROUPS.some(x => x[0] === 'extension')) {
    const i = TI_TEACHER_GROUPS.findIndex(x => x[0] === 'transition');
    TI_TEACHER_GROUPS.splice(i < 0 ? TI_TEACHER_GROUPS.length : i, 0, ['extension', 'Додаткові завдання (розширення)']);
  }
})();

Object.assign(TI_ICON_PATHS, {
  music: <><path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" /></>,
  lens: <><circle cx="11" cy="11" r="7" /><path d="M8 9a4 4 0 0 1 4-2" /><line x1="21" y1="21" x2="16" y2="16" /></>,
  merge: <><circle cx="8" cy="12" r="5" /><circle cx="16" cy="12" r="5" /></>,
  sort: <><path d="M3 6h18M6 12h12M9 18h6" /></>,
  sliders: <><line x1="4" y1="21" x2="4" y2="14" /><line x1="4" y1="10" x2="4" y2="3" /><line x1="12" y1="21" x2="12" y2="12" /><line x1="12" y1="8" x2="12" y2="3" /><line x1="20" y1="21" x2="20" y2="16" /><line x1="20" y1="12" x2="20" y2="3" /><line x1="1" y1="14" x2="7" y2="14" /><line x1="9" y1="8" x2="15" y2="8" /><line x1="17" y1="16" x2="23" y2="16" /></>,
  skip: <><polygon points="5 4 15 12 5 20 5 4" /><line x1="19" y1="5" x2="19" y2="19" /></>,
});
// Колір сцен уроку: Perfect Continuous (рожевий курсу) — для SVG-ілюстрацій PfArt
if (typeof PF_TINT !== 'undefined') PF_TINT.duration = '#F472B6';

/* ═══ Утиліти ══════════════════════════════════════════════════ */
const DR_WORLDS = ['past', 'present', 'future'];
const DR_ZONE_OF = { present: 'now', past: 'past', future: 'future' }; // ключі зон із L04
const DR_TENSE = { present: 'Present Perfect Continuous', past: 'Past Perfect Continuous', future: 'Future Perfect Continuous' };
const DR_WLABEL = { past: 'PAST', present: 'NOW', future: 'FUTURE' };
const DR_MSGS = { ok: 'Process restored!', okRetry: 'Yes — restored!', bad: 'Not quite — the process signal is unstable. Try again.' };
const drPad = (n) => String(n).padStart(2, '0');
const drCap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);
const drSpeakText = (t) => String(t || '').replace(/[’‘]/g, "'");

// Лексика уроку (lesson content) — ctx.lesson задається обгорткою pfScreen
const drL = (ctx) => ctx.lesson || {};
const drIndexCache = new WeakMap();
function drIndex(L) {
  if (!L || !L.bank) return {};
  if (drIndexCache.has(L)) return drIndexCache.get(L);
  const m = {}; Object.keys(L.bank).forEach(k => L.bank[k].forEach(t => { m[t.id] = t; }));
  drIndexCache.set(L, m); return m;
}
const drItem = (L, id) => drIndex(L)[id];

/* Числа й тривалість: «three hours», «one hour», «forty-five minutes» */
function drNum(L, n) { const w = ((L.engine || {}).numbers || {})[n]; return w || String(n); }
function drDur(L, amount, unitKey) {
  const u = ((L.engine || {}).units || []).find(x => x.key === unitKey) || { sg: unitKey, pl: unitKey };
  return `${drNum(L, amount)} ${amount === 1 ? u.sg : u.pl}`;
}
// Годинник: хвилини від півночі → «5:15 p.m.» / «6 p.m.»; українською — 24 год
function drClockMin(m) {
  const t = ((Math.round(m) % 1440) + 1440) % 1440; const h = Math.floor(t / 60), mm = t % 60;
  const h12 = h % 12 === 0 ? 12 : h % 12; const ap = h < 12 ? 'a.m.' : 'p.m.';
  return mm ? `${h12}:${drPad(mm)} ${ap}` : (h === 12 ? '12 p.m.' : h === 0 ? '12 a.m.' : `${h12} ${ap}`);
}
function drClockUk(m) { const t = ((Math.round(m) % 1440) + 1440) % 1440; return `${Math.floor(t / 60)}:${drPad(t % 60)}`; }

/* ── Нормалізація для «збери речення»: без регістру й пунктуації ── */
function drNormOrder(s) {
  return String(s || '').toLowerCase().replace(/[’‘`]/g, "'").replace(/[.,!?;:]+/g, ' ').replace(/\s+/g, ' ').trim();
}

/* ── Лог першої спроби й виправлень (lstate._log) ──
 * Перша відповідь на кожне завдання рахується один раз (і йде в загальну
 * статистику курсу через ctx.onResult); виправлення після помилки — окремо. */
function drFirst(ctx, item, ok, extra) {
  const log = ctx.lstate._log || {};
  const id = (extra && extra.logId) || item.id;
  if (log[id] && log[id].first != null) return false;
  ctx.onResult({ correct: ok, score: ok ? 1 : 0, exercise: { id: `l05-${id}`, tags: { skill: (extra && extra.skill) || 'understanding', aspect: 'perfectContinuous', world: item.world || 'present' } } });
  ctx.setLState('_log', p => ({ ...(p || {}), [id]: { first: !!ok, cat: (extra && extra.cat) || item.cat, world: item.world, at: new Date().toISOString() } }));
  return true;
}
function drFixed(ctx, id) {
  ctx.setLState('_log', p => { const cur = (p || {})[id]; if (!cur || cur.first !== false || cur.corrected) return p || {}; return { ...p, [id]: { ...cur, corrected: true } }; });
}

/* Драбина підказок для конкретного завдання: 3-й рівень відкриває частину відповіді */
function drLadder(ctx, item) {
  const base = drL(ctx).ladder || PF_LADDER;
  if (!item || !item.gaps) return base;
  const first = String((item.gaps[0] || [])[0] || '').split(' ')[0];
  const form = { present: 'have / has + been + verb-ing', past: 'had + been + verb-ing', future: 'will have + been + verb-ing' }[item.world] || '';
  const third = first ? { en: `${form ? form + '. ' : ''}The answer starts with “${first} …”.`, uk: `${form ? form + '. ' : ''}Відповідь починається з «${first} …».` } : base[2];
  return [base[0], base[1], third];
}

/* ═══ Генератор речень (явні форми дієслів, без «просто + ing») ═══
 * world: present | past | future · form: aff | neg | q | hl
 * Повертає частини з типами для кольорового конструктора. */
const DR_SUBJ_AUX = { I: 'have', You: 'have', We: 'have', They: 'have', He: 'has', She: 'has', It: 'has' };
const DR_SHORT = { I: 'I', You: 'You', We: 'We', They: 'They', He: 'He', She: 'She', It: 'It' };
function drVerb(L, key) { const v = (L.verbs || {})[key]; return v || { base: key, ing: key + 'ing' }; }
function drAux(world, subj) { return world === 'past' ? 'had' : world === 'future' ? 'will have' : (DR_SUBJ_AUX[subj] || 'has'); }
function drLow(subj) { return subj === 'I' ? 'I' : (DR_SHORT[subj] ? subj.toLowerCase() : subj); }
function drBuild(L, { world, subj, verb, form = 'aff', obj = '', dur = '', ref = '', refFirst = false }) {
  const v = drVerb(L, verb);
  const aux = drAux(world, subj);
  const parts = [];
  const add = (k, t) => { if (t) parts.push({ k, t }); };
  const tail = () => { add('obj', obj); add('dur', dur); };
  if (form === 'q' || form === 'hl') {
    if (form === 'hl') add('wh', 'How long');
    if (world === 'future') { add('aux', form === 'q' ? 'Will' : 'will'); add('subj', drLow(subj)); add('aux', 'have'); }
    else { const a = form === 'q' ? drCap(aux) : aux; add('aux', a); add('subj', drLow(subj)); }
    add('been', 'been'); add('ing', v.ing); add('obj', obj); if (form !== 'hl') add('dur', dur);
    if (ref && !refFirst) add('ref', ref);
    const text = parts.map(p => p.t).join(' ') + '?';
    return { parts, text, end: '?' };
  }
  if (refFirst && ref) add('ref', ref);
  add('subj', refFirst && ref ? drLow(subj) : subj);
  const auxShown = form === 'neg' ? ({ have: 'haven’t', has: 'hasn’t', had: 'hadn’t', 'will have': 'won’t have' }[aux]) : aux;
  add('aux', auxShown); add('been', 'been'); add('ing', v.ing); tail();
  if (ref && !refFirst) add('ref', ref);
  let text = parts.map(p => p.t).join(' ');
  text = drCap(text.replace(/,\s*$/, '')) + '.';
  return { parts, text, end: '.' };
}
// Коротка форма: I’ve been / She’s been / I’d been / They’ll have been
function drContract(L, o) {
  const r = drBuild(L, o);
  if (o.form !== 'aff' || o.subj === 'Alex') return null;
  const s = o.refFirst && o.ref ? drLow(o.subj) : o.subj;
  const aux = drAux(o.world, o.subj);
  const short = aux === 'have' ? '’ve' : aux === 'has' ? '’s' : aux === 'had' ? '’d' : '’ll have';
  return r.text.replace(new RegExp(`\\b${s} ${aux}\\b`), `${s}${short}`);
}

/* ═══ Модель таймлайна тривалості ═══════════════════════════════
 * t — у «кроках» одиниці (години, хвилини, дні, тижні, роки).
 * { unit, start:{t,label}, ref:{t,label,kind}, now:{t,label}|{off:'right'},
 *   bar:{label,ending:'still'|'stopped'}, durLabel, world, fmt(t) }
 * ═══════════════════════════════════════════════════════════════ */
function drModel(o) {
  const start = o.start, ref = o.ref, now = o.now || null;
  const pts = [start.t, ref.t]; if (now && now.t != null) pts.push(now.t);
  let lo = Math.min(...pts), hi = Math.max(...pts);
  const span = Math.max(1e-6, hi - lo);
  const pad = Math.max(span * 0.12, o.minPad != null ? o.minPad : 0.6);
  lo -= pad; hi += pad;
  if (now && now.off === 'right') hi += span * 0.32 + pad;
  return { ...o, lo, hi, span };
}

// Модель Duration Engine з налаштувань; усе узгоджено: початок = точка відліку − тривалість
function drEngineModel(L, cfg) {
  const E = L.engine || {};
  const unit = (E.units || []).find(u => u.key === cfg.unit) || (E.units || [])[1];
  const a = cfg.amount;
  const act = (E.activities || []).find(x => x.id === cfg.act) || (E.activities || [])[0];
  const varnt = act[unit.scale] || act.short;
  const subj = (E.subjects || []).find(s => s.id === cfg.subj) || (E.subjects || [])[0];
  const C = E.clocks || {};
  const W = cfg.world;
  const wd = E.weekdays || [], wdUk = E.weekdaysUk || [];
  const wday = (i) => wd[((i % 7) + 7) % 7];
  let s, r, n = null, nowOff = false, fmt = (t) => String(t), fmtUk = fmt, refText = '', refLabel = '', sinceText = null, startUk = '';
  if (unit.key === 'hours' || unit.key === 'minutes') {
    const k = unit.key === 'hours' ? 60 : 1;
    const toMin = (t) => t * k;
    fmt = (t) => drClockMin(toMin(t)); fmtUk = (t) => drClockUk(toMin(t));
    if (W === 'present') { n = (C.present.now * 60) / k; r = n; }
    else if (W === 'past') { r = (C.past.ref * 60) / k; nowOff = true; }
    else { n = unit.key === 'hours' ? (C.future.now * 60) / k : (C.future.ref * 60 - 30) / k; r = (C.future.ref * 60) / k; }
    s = r - a;
    if (W === 'future') refText = `By ${fmt(r)},`;
    refLabel = W === 'present' ? `NOW · ${fmt(r)}` : W === 'past' ? `${varnt.past.replace(/^before /, '')} · ${fmt(r)}` : fmt(r);
    sinceText = fmt(s); startUk = `о ${fmtUk(s)}`;
  } else if (unit.key === 'days') {
    if (W === 'present') { n = C.days.presentNow; r = n; }
    else if (W === 'past') { r = 0; nowOff = true; }
    else { n = C.days.futureNow; r = C.days.futureRef; }
    s = r - a;
    fmt = (t) => (W === 'past' ? (t === r ? '' : `${r - t} days earlier`) : (t < 0 ? `last ${wday(t)}` : wday(t)));
    fmtUk = (t) => (W === 'past' ? `за ${r - t} дн. до того` : `з ${wdUk[((t % 7) + 7) % 7] || ''}`);
    if (W === 'future') refText = `By ${wday(r)},`;
    refLabel = W === 'present' ? `NOW · ${wday(r)}` : W === 'past' ? varnt.past.replace(/^before /, '') : wday(r);
    if (W === 'present' && a < 7) sinceText = wday(s);
    startUk = fmtUk(s);
  } else if (unit.key === 'weeks') {
    if (W === 'present') { n = 0; r = 0; }
    else if (W === 'past') { r = 0; nowOff = true; }
    else { n = 0; r = (C.weeks || {}).futureAhead || 2; }
    s = r - a;
    fmt = (t) => { const d = W === 'past' ? r - t : n - t; if (W === 'past') return t === r ? '' : `${d} week${d === 1 ? '' : 's'} earlier`; return d === 0 ? 'now' : d > 0 ? `${d} week${d === 1 ? '' : 's'} ago` : `in ${-d} week${d === -1 ? '' : 's'}`; };
    fmtUk = (t) => { const d = (W === 'past' ? r : n) - t; return d > 0 ? `${d} тиж. тому` : d < 0 ? `через ${-d} тиж.` : 'зараз'; };
    if (W === 'future') refText = 'By the end of the month,';
    refLabel = W === 'present' ? 'NOW · this week' : W === 'past' ? varnt.past.replace(/^before /, '') : 'end of the month';
    startUk = fmtUk(s);
  } else {
    if (W === 'present') { n = C.years.present; r = n; }
    else if (W === 'past') { r = C.years.pastRef; nowOff = true; }
    else { n = C.years.present; r = C.years.futureRef; }
    s = r - a;
    fmt = (t) => String(t); fmtUk = (t) => `у ${t} році`;
    if (W === 'future') refText = `By ${r},`;
    refLabel = W === 'present' ? `NOW · ${r}` : W === 'past' ? `${varnt.past.replace(/^before /, '')} · ${r}` : String(r);
    if (W === 'present') sinceText = String(s);
    startUk = fmtUk(s);
  }
  const ending = W === 'present' ? (cfg.ending || 'still') : null;
  const signal = cfg.signal === 'since' && !sinceText ? 'for' : (cfg.signal || 'for');
  const durWords = drDur(L, a, unit.key);
  const dur = signal === 'for' ? `for ${durWords}` : signal === 'since' ? `since ${sinceText}` : '';
  const ref = W === 'past' ? varnt.past : W === 'future' ? refText : '';
  const o = { world: W, subj: subj.id, verb: act.verb, obj: varnt.obj, dur, ref, refFirst: W === 'future', form: 'aff' };
  const built = drBuild(L, o);
  const short = drContract(L, o);
  const v = drVerb(L, act.verb);
  const startBeforeNow = n != null && s < n - 1e-9;
  const startAfterNow = n != null && s > n + 1e-9;
  const durUk = `${a} ${unit.uk}`;
  const varntUk = varnt.pastUk || '';
  const uk = W === 'present'
    ? `Дія почалася ${startUk} і ${ending === 'stopped' ? 'щойно припинилася — але її наслідки видно зараз' : 'триває до «зараз»'} (${durUk}).`
    : W === 'past'
      ? `Точка відліку — у минулому: ${varntUk}. Дія тривала ${durUk} аж до цього моменту.`
      : `Точка відліку — у майбутньому (${unit.key === 'hours' || unit.key === 'minutes' ? fmtUk(r) : refLabel}). До неї дія триватиме ${durUk}${startBeforeNow ? '; вона почалася ще до «зараз»' : startAfterNow ? '; вона почнеться пізніше, ніж «зараз»' : ''}.`;
  const refExplain = W === 'present'
    ? `Reference point: NOW (${fmt(r)}). The activity started ${unit.key === 'hours' || unit.key === 'minutes' ? 'at ' : ''}${fmt(s)}${ending === 'stopped' ? ' and has just stopped' : ' and is still happening'}.`
    : W === 'past'
      ? `Reference point: a moment in the past — ${varnt.past.replace(/^before /, '')}${unit.key === 'hours' || unit.key === 'minutes' || unit.key === 'years' ? ` (${fmt(r)})` : ''}. The activity had been happening for ${durWords} up to that moment.`
      : `Reference point: ${unit.key === 'weeks' ? 'the end of the month' : refLabel} — in the future. The activity ${startBeforeNow ? 'started before NOW' : startAfterNow ? 'starts after NOW' : 'starts right NOW'} and will have continued for ${durWords} by then.`;
  const actLabel = `${v.ing}${varnt.obj ? ' ' + varnt.obj : ''}`;
  const model = drModel({
    unit: unit.key, world: W,
    start: { t: s, label: unit.key === 'days' && W !== 'past' ? fmt(s) : fmt(s) },
    ref: { t: r, label: refLabel, kind: W },
    now: nowOff ? { off: 'right', label: 'NOW' } : { t: n, label: 'NOW', tag: W === 'future' && (unit.key === 'hours' || unit.key === 'minutes' || unit.key === 'years') ? fmt(n) : null },
    bar: { label: actLabel, ending },
    durLabel: durWords,
    minPad: unit.key === 'minutes' ? 3 : 0.6,
    tick: unit.key === 'minutes' ? (a > 20 ? 10 : 5) : 1,
  });
  return { model, built, short, sinceOk: !!sinceText && W === 'present', signal, uk, refExplain, unit, act, subj, varnt, startBeforeNow, startAfterNow, durWords, ending };
}

/* ═══ DrTimeline — таймлайн тривалості (SVG у реальних пікселях) ═══ */
function DrTimeline({ model, anim = true, compact, className, caption, showLookBack = true, highlight }) {
  const [box, Wd] = usePfWidth(280);
  const uid = useMemo(() => 'drt' + Math.random().toString(36).slice(2, 8), []);
  const m = model;
  const sT = usePfTween(m.start.t, anim);
  const rT = usePfTween(m.ref.t, anim);
  const nT = usePfTween(m.now && m.now.t != null ? m.now.t : null, anim);
  const lo = usePfTween(m.lo, anim), hi = usePfTween(m.hi, anim);
  const narrow = Wd < 560;
  const H = compact ? 200 : 230;
  const Y = compact ? 118 : 132;
  const pad = narrow ? 18 : 30;
  const X = (t) => pad + ((t - lo) / Math.max(1e-6, hi - lo)) * (Wd - pad * 2);
  const fs = narrow ? 11.5 : 13;
  const tw = (txt, f = fs) => String(txt || '').length * f * 0.56;
  const fit = (x, txt, f = fs) => { const w = tw(txt, f) / 2 + 4; return clamp(x, w, Wd - w); };
  const xs = X(sT), xr = X(rT);
  const stopped = m.bar && m.bar.ending === 'stopped';
  const xe = stopped ? xr - Math.min(26, (xr - xs) * 0.18) : xr;
  const nowOff = m.now && m.now.off === 'right';
  const xn = nowOff ? Wd - pad - 6 : (nT != null ? X(nT) : null);
  const ticks = [];
  const step = m.tick || 1;
  for (let t = Math.ceil(lo / step) * step; t <= hi; t += step) { if (nowOff && X(t) > Wd - pad - 40) break; ticks.push(t); }
  const pulses = anim ? [0, 1, 2] : [];
  const zoneSplit = nowOff ? Wd - pad - 26 : xn;
  const refAtNow = !nowOff && nT != null && Math.abs(nT - rT) < 1e-6;
  const startLbl = m.start.label;
  const lblY = Y + 34;
  const aria = caption || `Timeline. The activity (${m.bar ? m.bar.label : ''}) starts${startLbl ? ` ${startLbl}` : ''} and continues for ${m.durLabel || 'a period'} up to the reference point: ${m.ref.label}.${stopped ? ' It has just stopped.' : ''}${nowOff ? ' NOW is later, outside this timeline.' : ''}`;
  return (
    <figure ref={box} className={cx('dr-tl', compact && 'is-compact', narrow && 'is-narrow', anim && 'is-anim', `is-${m.world || 'present'}`, highlight && `dr-hl-${highlight}`, className)}>
      <svg width={Wd} height={H} viewBox={`0 0 ${Wd} ${H}`} role="img" aria-label={aria}>
        <defs>
          <linearGradient id={`${uid}-bar`} x1="0" x2="1"><stop offset="0" className="dr-stop-a" /><stop offset="1" className="dr-stop-b" /></linearGradient>
          <linearGradient id={`${uid}-fade`} x1="0" x2="1"><stop offset="0" className="dr-stop-b" stopOpacity="0.7" /><stop offset="1" className="dr-stop-b" stopOpacity="0" /></linearGradient>
          <filter id={`${uid}-glow`} x="-20%" y="-200%" width="140%" height="500%"><feGaussianBlur stdDeviation="3" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
          <marker id={`${uid}-ah`} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" className="dr-ah" /></marker>
        </defs>
        {/* Зони: минуле / майбутнє відносно NOW */}
        {zoneSplit != null && <>
          <rect x={pad - 12} y={8} width={Math.max(0, zoneSplit - pad + 12)} height={H - 16} rx="14" className="dr-tl-zone is-past" />
          {!nowOff && <rect x={zoneSplit} y={8} width={Math.max(0, Wd - pad + 12 - zoneSplit)} height={H - 16} rx="14" className="dr-tl-zone is-future" />}
        </>}
        {/* Вісь часу (напрям — праворуч) */}
        <line x1={pad - 8} y1={Y} x2={Wd - pad + 6} y2={Y} className="dr-tl-axis" markerEnd={`url(#${uid}-ah)`} />
        <text x={Wd - pad + 2} y={Y + 22} textAnchor="end" className="dr-tl-small">time</text>
        {ticks.map(t => <line key={t} x1={X(t)} y1={Y - 4} x2={X(t)} y2={Y + 4} className="dr-tl-tick" />)}
        {nowOff && <g className="dr-tl-break" transform={`translate(${Wd - pad - 34} ${Y})`}><path d="M -6 8 L 0 -8 M 4 8 L 10 -8" /></g>}
        {/* NOW */}
        {xn != null && (
          <g className={cx('dr-tl-now', refAtNow && 'is-ref')}>
            <line x1={xn} y1={34} x2={xn} y2={Y + 12} />
            <rect x={xn - (narrow ? 20 : 24)} y={12} width={narrow ? 40 : 48} height={20} rx="10" />
            <text x={xn} y={26.5} textAnchor="middle">NOW</text>
            {m.now.sub && <text x={fit(xn, m.now.sub, fs - 1)} y={H - 10} textAnchor="middle" className="dr-tl-small">{m.now.sub}</text>}
            {m.now.tag && <text x={Math.min(xn + (narrow ? 24 : 30), Wd - tw(m.now.tag, fs - 1) - 4)} y={26.5} textAnchor="start" className="dr-tl-small">{m.now.tag}</text>}
          </g>
        )}
        {/* Процес: від початку до точки відліку */}
        <g className={cx('dr-tl-bar', stopped && 'is-stopped')}>
          <rect x={xs} y={Y - 9} width={Math.max(4, xe - xs)} height={18} rx="9" fill={`url(#${uid}-bar)`} filter={`url(#${uid}-glow)`} className="dr-tl-barfill" />
          {pulses.map(i => <circle key={i} cx={xs} cy={Y} r="3.4" className="dr-tl-pulse" style={{ '--dx': `${Math.max(4, xe - xs - 6)}px`, '--i': i }} />)}
          {!stopped && m.world === 'present' && m.bar && m.bar.ending === 'still' && <rect x={xr} y={Y - 7} width={Math.min(54, Wd - pad - xr)} height={14} rx="7" fill={`url(#${uid}-fade)`} className="dr-tl-cont" />}
          {stopped && <g className="dr-tl-evidence" aria-hidden="true">{[0, 1, 2].map(i => <circle key={i} cx={xr} cy={Y} r={6 + i * 6} style={{ '--i': i }} />)}</g>}
          <circle cx={xs} cy={Y} r="6.5" className="dr-tl-start" />
          {m.bar && m.bar.label && <text x={fit((xs + xe) / 2, m.bar.label)} y={Y - 20} textAnchor="middle" className="dr-tl-label">{m.bar.label}</text>}
        </g>
        {/* Скоба тривалості */}
        {m.durLabel && (xe - xs) > 30 && (
          <g className="dr-tl-brace">
            <path d={`M ${xs} ${Y + 14} L ${xs} ${Y + 20} L ${xe} ${Y + 20} L ${xe} ${Y + 14}`} />
            <text x={fit((xs + xe) / 2, m.durLabel, fs)} y={Y + 37} textAnchor="middle">{m.durLabel}{stopped ? ' · just stopped' : ''}</text>
          </g>
        )}
        {startLbl && <text x={fit(xs, startLbl, fs - 1)} y={(m.durLabel && (xe - xs) > 30) ? Y + 56 : lblY} textAnchor="middle" className="dr-tl-sub">{startLbl}</text>}
        {/* Погляд назад від точки відліку */}
        {showLookBack && xr - xs > 70 && (
          <path d={`M ${xr - 4} ${Y - 40} Q ${(xr + xs) / 2} ${Y - (compact ? 70 : 82)} ${xs + 4} ${Y - 38}`} className="dr-tl-look" markerEnd={`url(#${uid}-ah)`} />
        )}
        {/* Точка відліку */}
        <g className={cx('dr-tl-ref', `is-${m.ref.kind || m.world}`)}>
          <line x1={xr} y1={Y - 46} x2={xr} y2={Y + 12} className="dr-tl-beam" />
          <rect x={xr - 9} y={Y - 9} width="18" height="18" rx="3" transform={`rotate(45 ${xr} ${Y})`} />
          <text x={fit(xr, 'REFERENCE POINT', fs - 3)} y={Y - 52} textAnchor="middle" className="dr-tl-cap">REFERENCE POINT</text>
          <text x={fit(xr, m.ref.label, fs - 0.5)} y={(m.durLabel && (xe - xs) > 30) ? Y + 74 : Y + 52} textAnchor="middle" className="dr-tl-reflabel">{m.ref.label}</text>
        </g>
      </svg>
      <figcaption className="ti-sr-only">{aria}</figcaption>
    </figure>
  );
}

/* ═══ Сцени: фото або SVG-ілюстрація (чітко позначений плейсхолдер) ═══ */
function DrScene({ kind }) {
  const u = useTwUid('drs');
  const sky = { streets: ['#253047', '#0C1222'], busstop: ['#2B2240', '#0B0F1E'], reading: ['#2E2A3E', '#0E1020'] }[kind] || ['#1A2440', '#080C18'];
  const person = (x, y, s = 1, pose = 'stand', extra) => (
    <g transform={`translate(${x} ${y}) scale(${s})`} className="dr-sc-person">
      <circle cy={-58} r={13} className="dr-sc-skin" />
      {pose === 'sit'
        ? <path d="M -16 -42 q 16 -8 32 0 l 4 30 l 18 4 l 0 26 l -8 0 l -2 -18 l -28 -2 z" className="dr-sc-hoodie" />
        : <path d="M -18 -42 q 18 -8 36 0 l 6 44 l -12 0 l 0 40 l -8 0 l -4 -36 l -4 36 l -8 0 l 0 -40 l -12 0 z" className="dr-sc-hoodie" />}
      {extra}
    </g>
  );
  return (
    <svg viewBox="0 0 320 180" className={cx('dr-scene', `is-${kind}`)} aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs><linearGradient id={`${u}-g`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sky[0]} /><stop offset="1" stopColor={sky[1]} /></linearGradient></defs>
      <rect width="320" height="180" fill={`url(#${u}-g)`} />
      {kind === 'runner' && <>
        <circle cx="262" cy="38" r="18" className="dr-sc-sun" />
        <rect x="70" y="122" width="160" height="10" rx="4" className="dr-sc-wood" /><rect x="84" y="132" width="8" height="26" className="dr-sc-wood" /><rect x="208" y="132" width="8" height="26" className="dr-sc-wood" />
        {person(150, 120, 0.95, 'sit', <><path d="M -6 -66 q -10 4 -14 -6" className="dr-sc-line" /></>)}
        {[0, 1, 2].map(i => <path key={i} d={`M ${168 + i * 9} ${50 + i * 6} q 3 6 0 10 q -3 -4 0 -10`} className="dr-sc-drop" style={{ '--i': i }} />)}
        <rect x="186" y="96" width="9" height="20" rx="3" className="dr-sc-bottle" />
        <path d="M 20 170 h 280" className="dr-sc-ground" />
      </>}
      {kind === 'streets' && <>
        <path d="M 30 50 q 20 -20 46 -6 q 18 -16 40 2 q 18 -4 22 12 z" className="dr-sc-cloud" /><path d="M 190 40 q 24 -18 50 -4 q 22 -12 40 6 z" className="dr-sc-cloud" />
        {[[20, 70, 50, 90], [80, 52, 46, 108], [240, 64, 60, 96]].map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} className="dr-sc-building" />)}
        <path d="M 0 160 h 320 v 20 h -320 z" className="dr-sc-road" />
        {[[70, 166, 34], [170, 170, 46], [262, 165, 26]].map(([x, y, rx], i) => <ellipse key={i} cx={x} cy={y} rx={rx} ry={5} className="dr-sc-puddle" style={{ '--i': i }} />)}
        {[0, 1, 2, 3, 4].map(i => <line key={i} x1={150 + i * 18} y1={70 + (i % 2) * 12} x2={146 + i * 18} y2={82 + (i % 2) * 12} className="dr-sc-rainstop" />)}
      </>}
      {kind === 'mechanic' && <>
        <rect x="150" y="96" width="120" height="60" rx="8" className="dr-sc-engine" /><rect x="164" y="80" width="40" height="18" rx="4" className="dr-sc-engine" /><circle cx="236" cy="126" r="16" className="dr-sc-gear" />
        {person(96, 120, 1, 'stand', <><rect x="-28" y="-26" width="12" height="12" rx="4" className="dr-sc-oil" /><rect x="16" y="-26" width="12" height="12" rx="4" className="dr-sc-oil" /></>)}
        <g transform="translate(132 150) rotate(-24)" className="dr-sc-tool"><rect x="0" y="-3" width="40" height="6" rx="3" /><circle cx="44" r="7" /></g>
        <path d="M 10 170 h 300" className="dr-sc-ground" />
      </>}
      {(kind === 'wall-done' || kind === 'wall-painting') && <>
        <rect x="24" y="22" width="272" height="128" className="dr-sc-wall" />
        {kind === 'wall-done'
          ? <><rect x="24" y="22" width="272" height="128" className="dr-sc-paint" /><g transform="translate(210 150)" className="dr-sc-tool"><rect x="0" y="0" width="60" height="10" rx="3" /><rect x="12" y="-14" width="30" height="12" rx="4" className="dr-sc-roller" /></g></>
          : <><rect x="24" y="22" width="150" height="128" className="dr-sc-paint" />{[0, 1, 2].map(i => <rect key={i} x={174 + i * 14} y={22 + i * 18} width="10" height={60 - i * 14} className="dr-sc-paint is-streak" />)}
              {person(236, 128, 0.92, 'stand', <><rect x="22" y="-70" width="8" height="40" className="dr-sc-tool" /><rect x="14" y="-86" width="24" height="14" rx="4" className="dr-sc-roller" /><circle cx="-6" cy="-30" r="3" className="dr-sc-oil is-paint" /></>)}</>}
        <path d="M 10 170 h 300" className="dr-sc-ground" />
      </>}
      {kind === 'books' && <>
        <rect x="40" y="140" width="240" height="10" rx="4" className="dr-sc-wood" />
        {[0, 1, 2].map(i => <rect key={i} x={110 + i * 4} y={118 - i * 22} width={100 - i * 8} height={20} rx="3" className={`dr-sc-book is-${i}`} />)}
        <path d="M 236 70 l 12 12 l 26 -28" className="dr-sc-tick" />
      </>}
      {kind === 'reading' && <>
        <rect x="200" y="20" width="96" height="86" rx="6" className="dr-sc-window" /><line x1="248" y1="20" x2="248" y2="106" className="dr-sc-frame" /><line x1="200" y1="63" x2="296" y2="63" className="dr-sc-frame" />
        <circle cx="270" cy="44" r="10" className="dr-sc-sun is-low" />
        {person(130, 128, 1, 'sit', <rect x="10" y="-40" width="26" height="18" rx="2" className="dr-sc-book is-1" />)}
        <rect x="80" y="138" width="110" height="12" rx="5" className="dr-sc-wood" />
      </>}
      {kind === 'busstop' && <>
        <rect x="210" y="40" width="6" height="120" className="dr-sc-pole" /><rect x="196" y="30" width="34" height="22" rx="4" className="dr-sc-sign" />
        <circle cx="70" cy="46" r="20" className="dr-sc-clock" /><path d="M 70 46 v -12 M 70 46 l 10 6" className="dr-sc-hand" />
        {person(150, 124, 1, 'stand', <path d="M -18 -40 l -10 -14" className="dr-sc-line" />)}
        <path d="M 0 164 h 320" className="dr-sc-ground" />
      </>}
      {kind === 'computer' && <>
        <rect x="90" y="30" width="140" height="92" rx="8" className="dr-sc-monitor" /><rect x="100" y="40" width="120" height="70" rx="4" className="dr-sc-screen" />
        <rect x="150" y="122" width="20" height="18" className="dr-sc-pole" /><rect x="120" y="140" width="80" height="8" rx="3" className="dr-sc-pole" />
        {[0, 1, 2].map(i => <path key={i} d={`M ${130 + i * 26} 26 q 6 -10 0 -18 q -6 -8 0 -16`} className="dr-sc-heat" style={{ '--i': i }} />)}
        <rect x="262" y="60" width="12" height="70" rx="6" className="dr-sc-thermo" /><rect x="264" y="76" width="8" height="52" rx="4" className="dr-sc-oil is-hot" />
      </>}
      {kind === 'pages' && <>
        <rect x="40" y="146" width="240" height="8" rx="3" className="dr-sc-wood" />
        {Array.from({ length: 6 }, (_, i) => <rect key={i} x={96 + i * 3} y={60 + i * 12} width="120" height="80" rx="3" className="dr-sc-page" transform={`rotate(${(i % 3) - 1} 156 ${100 + i * 12})`} />)}
        <g transform="translate(236 66) rotate(-35)" className="dr-sc-tool"><rect x="0" y="-3" width="56" height="6" rx="3" /></g>
      </>}
      {kind === 'models' && <>
        <rect x="30" y="140" width="260" height="10" rx="4" className="dr-sc-wood" />
        <rect x="60" y="100" width="50" height="40" rx="4" className="dr-sc-model" /><path d="M 140 140 l 22 -46 l 22 46 z" className="dr-sc-model is-2" /><circle cx="240" cy="116" r="24" className="dr-sc-model is-3" />
      </>}
      <g className="dr-sc-tag"><rect x="6" y="6" width="60" height="16" rx="8" /><text x="36" y="17.5" textAnchor="middle">illustration</text></g>
    </svg>
  );
}
function DrPic({ pic, className, big, revealed = true, noFx }) {
  const p = pic || {};
  const [failed, setFailed] = useState(null);
  const usePhoto = !!p.image && failed !== p.image;
  return (
    <figure className={cx('dr-pic', big && 'is-big', usePhoto && 'is-photo', className)}>
      {usePhoto
        ? <img src={p.image} alt={p.alt || ''} loading="lazy" decoding="async" onError={() => setFailed(p.image)} />
        : <div className="dr-pic-art" role="img" aria-label={p.alt || ''}><DrScene kind={p.scene} /></div>}
      {p.fx && !noFx && <DrFx fx={p.fx} revealed={revealed} />}
    </figure>
  );
}

/* ═══ Анімації поверх фото: як працює час (fx з lessons/ti-05.js) ═══
 * Сцена (stage) — 16:9 по центру, як object-fit: cover, тож координати
 * «доказів» у % збігаються з фото за будь-якої висоти картки.
 * Смуга часу: процес росте до точки відліку (Perfect Continuous) або
 * ✓ + лічильник завершеної кількості (Perfect). Без руху — статичний вигляд. */
const DR_FX_POS = {
  process: { present: { s: 10, r: 86, n: 86 }, past: { s: 8, r: 58, n: 92 }, future: { s: 22, r: 86, n: 40 } },
  result: { present: { d: 46, r: 86, n: 86 }, past: { d: 30, r: 58, n: 92 }, future: { d: 72, r: 86, n: 34 } },
};
function DrFxStrip({ fx, compact }) {
  const W = fx.world || 'present';
  const mode = fx.mode || 'process';
  const P = (DR_FX_POS[mode] || DR_FX_POS.process)[W];
  const stopped = fx.ending === 'stopped';
  const tense = mode === 'result'
    ? { present: 'Present Perfect', past: 'Past Perfect', future: 'Future Perfect' }[W]
    : DR_TENSE[W];
  return (
    <div className={cx('dr-fx-strip', `is-${W}`, `m-${mode}`, stopped && 'is-stopped', compact && 'is-compact')} aria-hidden="true">
      <div className="dr-fx-strip-l"><b>{fx.label}</b>{fx.ref && <span>→ {fx.ref}</span>}{!compact && <small>{tense}</small>}</div>
      <div className="dr-fx-track">
        <i className="dr-fx-axis" />
        <i className="dr-fx-now" style={{ left: `${P.n}%` }}><em>NOW</em></i>
        {mode === 'process' ? (
          <>
            <span className="dr-fx-fill" style={{ left: `${P.s}%`, width: `${(stopped ? P.r - 5 : P.r) - P.s}%` }} />
            <i className="dr-fx-start" style={{ left: `${P.s}%` }} />
            {!stopped && W === 'present' && <span className="dr-fx-cont" style={{ left: `${P.r}%` }} />}
            {stopped && <i className="dr-fx-ripple" style={{ left: `${P.r}%` }} />}
          </>
        ) : (
          <>
            <i className="dr-fx-done" style={{ left: `${P.d}%` }}>✓</i>
            <span className="dr-fx-link" style={{ left: `${P.d}%`, width: `${P.r - P.d}%` }} />
          </>
        )}
        <i className="dr-fx-ref" style={{ left: `${P.r}%` }} />
      </div>
    </div>
  );
}
function DrFxCount({ fx, anim }) {
  const target = fx.count || 0;
  const [n, setN] = useState(anim && target ? 0 : target);
  useEffect(() => {
    if (!anim || !target) { setN(target); return; }
    let k = 0; setN(0);
    const t = setInterval(() => { k += 1; setN(k); if (k >= target) clearInterval(t); }, Math.max(90, 900 / target));
    return () => clearInterval(t);
  }, [anim, target]);
  return (
    <div className="dr-fx-count" aria-hidden="true">
      <span className="dr-fx-tick">✓</span>
      {target ? <b>{n}</b> : null}<small>{fx.countLabel || 'done'}</small>
    </div>
  );
}
function DrFx({ fx, revealed = true, banner }) {
  const { anim } = usePfMotion();
  const showStrip = fx.label && (fx.reveal !== 'after' || revealed);
  return (
    <div className={cx('dr-fx', banner && 'is-banner', !anim && 'is-still')} aria-hidden="true">
      <div className="dr-fx-stage">
        {(fx.spots || []).map(([x, y], i) => <i key={i} className="dr-fx-spot" style={{ left: `${x}%`, top: `${y}%`, '--i': i }} />)}
        {fx.paint && <i className="dr-fx-paint" />}
        {fx.sweep && <i className="dr-fx-sweep" />}
        {fx.merge && <><i className="dr-fx-ring is-gold" /><i className="dr-fx-ring is-teal" /><i className="dr-fx-ring is-rose" /></>}
      </div>
      {fx.rain && <i className="dr-fx-rain" />}
      {fx.flicker && <i className="dr-fx-flicker" />}
      {fx.scan && <i className="dr-fx-scan" />}
      {fx.signal && (
        <div className="dr-fx-strip is-present is-signal is-compact">
          <div className="dr-fx-strip-l"><b className="is-for">for three hours</b><b className="is-since">since 3 p.m.</b></div>
          <div className="dr-fx-track"><i className="dr-fx-axis" /><span className="dr-fx-fill" style={{ left: '20%', width: '66%' }} /><i className="dr-fx-start" style={{ left: '20%' }} /><i className="dr-fx-now" style={{ left: '86%' }}><em>NOW</em></i><i className="dr-fx-ref" style={{ left: '86%' }} /></div>
        </div>
      )}
      {(fx.strip || (showStrip && !banner)) && !fx.signal && fx.label && <DrFxStrip fx={{ mode: 'process', ...fx }} compact={banner} />}
      {!banner && fx.mode === 'result' && <DrFxCount fx={fx} anim={anim} />}
    </div>
  );
}
if (typeof PF_BD_FX !== 'undefined') PF_BD_FX.render = (fx) => <DrFx fx={fx} banner />;

/* ═══ Діалог: Alex і інші персонажі (стиль реплік Alex з L02) ═══ */
function DrDialogue({ lines, showUk, count }) {
  const shown = (lines || []).slice(0, count == null ? (lines || []).length : count);
  return (
    <div className="dr-dlg" aria-live="polite">
      {shown.map((l, i) => {
        const who = l.who || 'Alex';
        return (
          <div key={i} className={cx('tw-alex dr-dlg-row', who !== 'Alex' && 'is-other')} style={{ '--d': `${i * 0.12}s` }}>
            <div className="tw-alex-avatar" aria-hidden="true"><span>{who.replace(/^Dr /, '').charAt(0)}</span></div>
            <div className="tw-alex-lines">
              <div className="tw-alex-name">{who}{l.role ? <small> · {l.role}</small> : null}</div>
              <p className="tw-alex-line">“{l.en}” {l.speak !== false && <SpeakButton text={drSpeakText(l.en)} />}<Uk show={showUk} block>{l.uk}</Uk></p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ── Речення з позначками: Perfect Continuous (рожевий), тривалість, точка відліку ── */
function DrSent({ text, hl, dur, refHl, className }) {
  const marks = [];
  if (refHl) marks.push({ s: refHl, k: 'ref' });
  if (dur) marks.push({ s: dur, k: 'dur' });
  [].concat(hl || []).forEach(h => marks.push({ s: h, k: 'pc' }));
  return (
    <span className={cx('dr-sent', className)}>
      {twSegments(text, marks).map((g, i) => g.key
        ? <mark key={i} className={g.key.split(' ').map(k => `dr-m-${k}`).join(' ')}>{g.t}</mark>
        : <React.Fragment key={i}>{g.t}</React.Fragment>)}
    </span>
  );
}
function DrSay({ text, hl, dur, refHl, uk, showUk, big, className }) {
  return (
    <div className={cx('dr-say', big && 'is-big', className)}>
      <p className="dr-say-t">“<DrSent text={text} hl={hl} dur={dur} refHl={refHl} />” <SpeakButton text={drSpeakText(text)} /></p>
      <Uk show={showUk} block>{uk}</Uk>
    </div>
  );
}

/* ── Конструктор структури: кольорові частини речення ── */
const DR_PART_LABEL = { wh: 'Question word', subj: 'Subject', aux: 'Helper', been: 'been', ing: 'Verb-ing', obj: 'Object', dur: 'Duration', ref: 'Reference point' };
function DrStructure({ parts, end = '.', label = true, animKey }) {
  return (
    <div className="dr-struct" aria-label={`Structure: ${parts.map(p => `${DR_PART_LABEL[p.k]} “${p.t}”`).join(', ')}`} key={animKey}>
      {parts.map((p, i) => (
        <span key={i} className={cx('dr-part', `is-${p.k}`)} style={{ '--i': i }}>
          <span className="dr-part-t">{p.t}{i === parts.length - 1 ? end : ''}</span>
          {label && <span className="dr-part-l">{DR_PART_LABEL[p.k]}</span>}
        </span>
      ))}
    </div>
  );
}

/* ═══ DrOrder — «збери речення» (кліки або клавіатура, без перетягування) ═══
 * item: { id, chips:[…], accept:[…], model }; st: { placed:[i…], tries, done, how } */
function DrOrder({ item, st = {}, onChange, onFirst, reveal, showUk, hideExpl, locked, saveOnly, label }) {
  const order = useMemo(() => pfSeeded(item.chips.map((_, i) => i), `${item.id}-${st.seed || 0}`), [item.id, st.seed]);
  const placed = st.placed || [];
  const pool = order.filter(i => !placed.includes(i));
  const done = !!st.done;
  const joined = placed.map(i => item.chips[i]).join(' ');
  const ok = (item.accept || [item.model]).some(a => drNormOrder(a) === drNormOrder(joined));
  const set = (patch) => onChange({ ...st, ...patch });
  const check = () => {
    if (done || placed.length < item.chips.length) return;
    const tries = (st.tries || 0) + 1;
    if (!st.tries && onFirst) onFirst(ok);
    set({ tries, done: ok || !!saveOnly, how: ok ? 'ok' : (saveOnly ? 'saved' : undefined), bad: !ok && !saveOnly });
    twPlay(ok ? 'ok' : 'soft');
  };
  return (
    <div className={cx('dr-order', done && 'is-done', st.bad && !done && 'is-bad')}>
      {label && <p className="ti-instructions">{label}</p>}
      <div className="dr-order-line" aria-label="Your sentence" aria-live="polite">
        {placed.length ? placed.map(i => (
          <button key={i} type="button" className="dr-chip is-placed" disabled={done || locked} onClick={() => set({ placed: placed.filter(x => x !== i), bad: false })} aria-label={`Remove “${item.chips[i]}”`}>{item.chips[i]}</button>
        )) : <span className="ti-muted">Tap the words in the right order.</span>}
      </div>
      {!done && (
        <div className="dr-order-pool" role="group" aria-label="Words">
          {pool.map(i => <button key={i} type="button" className="dr-chip" disabled={locked} onClick={() => set({ placed: [...placed, i], bad: false })}>{item.chips[i]}</button>)}
        </div>
      )}
      {!done && !locked && (
        <div className="ti-ex-actions">
          <TiButton variant="primary" size="sm" icon="check" disabled={placed.length < item.chips.length} onClick={check}>{saveOnly ? 'Save answer' : 'Check'}</TiButton>
          {placed.length > 0 && <TiButton size="sm" icon="refresh" onClick={() => set({ placed: [], bad: false })}>Clear</TiButton>}
          {!saveOnly && (st.tries || 0) >= 2 && <TiButton size="sm" icon="eye" onClick={() => set({ done: true, how: 'shown' })}>Show answer</TiButton>}
        </div>
      )}
      <div aria-live="polite">
        {st.bad && !done && <div className="ti-feedback is-mid"><div className="ti-feedback-title"><TiIcon name="refresh" size={16} /> Not quite. Check the order of the helper verbs: have → been → verb-ing.</div><Uk show={showUk} block>Перевір порядок: have → been → дієслово-ing.</Uk></div>}
        {done && st.how === 'ok' && <div className="ti-feedback is-good"><div className="ti-feedback-title"><TiIcon name="check" size={16} /> Sentence built!</div>{!hideExpl && item.why && <p>{item.why}</p>}{!hideExpl && <Uk show={showUk} block>{item.whyUk}</Uk>}</div>}
        {done && st.how === 'shown' && <div className="ti-feedback is-info"><div className="ti-feedback-title"><TiIcon name="eye" size={16} /> {item.model || (item.accept || [])[0]}</div>{!hideExpl && item.why && <p>{item.why}</p>}</div>}
        {!done && reveal && <p className="pf-note is-reveal"><TiIcon name="eye" size={14} /> {item.model || (item.accept || [])[0]}</p>}
      </div>
    </div>
  );
}

/* ═══ DrRepairCard — знайди пошкоджену частину, потім виправ ═══ */
function DrRepairCard({ e, st = {}, mode, ctx, onChange, fb, ehints }) {
  const tokens = useMemo(() => {
    const out = []; let pos = 0;
    e.broken.split(' ').forEach((w) => { out.push({ w, a: pos, b: pos + w.length }); pos += w.length + 1; });
    return out;
  }, [e.id]);
  const bi = e.broken.indexOf(e.bad); const be = bi + e.bad.length;
  const inBad = (t) => t.a < be && t.b > bi;
  const opts = useMemo(() => pfSeeded(e.options, e.id), [e.id]);
  const found = !!st.found;
  const done = !!st.done;
  const set = (patch) => onChange({ ...st, ...patch });
  const logFirst = (ok) => { if (st.firstLogged) return {}; drFirst(ctx, e, ok && !st.misses, { skill: 'accuracy' }); return { firstLogged: true }; };
  const tap = (t) => {
    if (found || done) return;
    if (inBad(t)) { set({ found: true, tap: null }); twPlay('ok'); }
    else { set({ misses: (st.misses || 0) + 1, tap: t.a }); twPlay('soft'); }
  };
  const finish = (ok, extra) => {
    const first = logFirst(ok);
    if (ok && (st.tries || st.misses)) drFixed(ctx, e.id);
    set({ ...first, ...extra, tries: (st.tries || 0) + 1, done: ok, how: ok ? 'ok' : undefined, msg: ok ? 'ok' : 'bad', level: ok ? st.level : Math.min(3, (st.level || 0) + 1) });
    twPlay(ok ? 'ok' : 'soft');
  };
  const pick = (o) => { if (!done) finish(o === e.fix, { picks: [...(st.picks || []), o] }); };
  const val = st.value == null ? e.broken : st.value;
  const check = () => { if (!done && String(val).trim()) finish(pfMatch(val, e.accept)); };
  const L = drL(ctx);
  const hintExtra = ehints && ehints[e.ecat];
  return (
    <article className={cx('dr-rcard', done && 'is-done', st.msg === 'bad' && !done && 'is-unstable')}>
      <div className="dr-rcard-top">
        <span className={cx('pf-zone-tag', `is-${DR_ZONE_OF[e.world] || 'now'}`)}>{DR_WLABEL[e.world]}</span>
        <span className="dr-rcard-status">{done ? <><TiIcon name="check" size={14} /> Repaired</> : found ? <><TiIcon name="target" size={14} /> Error located</> : <><TiIcon name="alert" size={14} /> Corrupted</>}</span>
      </div>
      {!done && !found && <p className="ti-muted dr-rcard-help"><TiIcon name="search" size={14} /> Tap the part of the sentence that is wrong.</p>}
      <p className="dr-rcard-s" role={!found && !done ? 'group' : undefined} aria-label={done ? e.correct : `Corrupted sentence: ${e.broken}`}>
        {done
          ? <DrSent text={st.how === 'ok' || st.how === 'shown' ? e.correct : e.correct} hl={[e.fix]} />
          : tokens.map((t, i) => (
            <React.Fragment key={i}>
              {found
                ? <span className={cx('dr-tok', inBad(t) && 'is-bad')}>{t.w}</span>
                : <button type="button" className={cx('dr-tok is-btn', st.tap === t.a && 'is-miss', ctx.revealAnswers && inBad(t) && 'is-reveal')} onClick={() => tap(t)}>{t.w}</button>}
              {i < tokens.length - 1 ? ' ' : ''}
            </React.Fragment>
          ))}
      </p>
      <div aria-live="polite">
        {!found && !done && st.tap != null && <p className="pf-note"><TiIcon name="refresh" size={14} /> {fb.miss}<Uk show={ctx.showUk}>{` · ${fb.missUk}`}</Uk></p>}
        {found && !done && !st.tries && <p className="pf-note is-ok"><TiIcon name="check" size={14} /> {fb.found}<Uk show={ctx.showUk}>{` · ${fb.foundUk}`}</Uk></p>}
      </div>
      {found && !done && mode === 'guided' && (
        <div className="pf-ropts" role="group" aria-label={`Replace “${e.bad}” with…`} data-ti-keys>
          <span className="ti-muted">Replace <b>“{e.bad}”</b> with:</span>
          {opts.map(o => { const tried = (st.picks || []).includes(o); const isAns = o === e.fix; return <button key={o} type="button" className={cx('ti-option is-small', tried && !isAns && 'is-wrong', ctx.revealAnswers && isAns && 'is-answer')} disabled={tried} onClick={() => pick(o)}>{o}</button>; })}
        </div>
      )}
      {found && !done && mode === 'challenge' && (
        <div className="pf-rinput">
          <label className="ti-muted" htmlFor={`drr-${e.id}`}>Edit the sentence and check it:</label>
          <div className="tw-afield-row">
            <input id={`drr-${e.id}`} className="ti-input" value={val} autoComplete="off" autoCapitalize="off" spellCheck="false"
              onChange={(ev) => set({ value: ev.target.value, msg: null })} onKeyDown={(ev) => { if (ev.key === 'Enter') { ev.preventDefault(); check(); } }} />
            <TiButton variant="primary" icon="check" onClick={check}>Check</TiButton>
          </div>
        </div>
      )}
      <div aria-live="polite">
        {!done && st.msg === 'bad' && <div className="ti-feedback is-mid"><div className="ti-feedback-title"><TiIcon name="refresh" size={16} /> {fb.bad}</div><Uk show={ctx.showUk} block>{fb.badUk}</Uk></div>}
        {!done && found && <PfHints level={st.level || 0} showUk={ctx.showUk} ladder={L.ladder} extra={hintExtra} />}
        {!done && ctx.revealAnswers && <p className="pf-note is-reveal"><TiIcon name="eye" size={14} /> {e.correct}</p>}
        {done && <div className={cx('ti-feedback', st.how === 'ok' ? 'is-good' : 'is-info')}><div className="ti-feedback-title"><TiIcon name={st.how === 'ok' ? 'check' : 'eye'} size={16} /> {st.how === 'ok' ? fb.ok : `Answer: ${e.correct}`}</div>
          {!ctx.hideExplanation && <p>{e.why}</p>}<Uk show={ctx.showUk} block>{e.whyUk}</Uk></div>}
      </div>
      {!done && (
        <div className="ti-ex-actions">
          {found && (st.level || 0) < 3 && <TiButton size="sm" icon="hint" onClick={() => set({ level: (st.level || 0) + 1 })}>{st.level ? 'Next hint' : 'Hint'}</TiButton>}
          {!found && (st.misses || 0) >= 2 && <TiButton size="sm" icon="target" onClick={() => set({ found: true })}>Show the error</TiButton>}
          {found && (st.tries || 0) > 0 && <TiButton size="sm" icon="eye" onClick={() => { const first = logFirst(false); set({ ...first, done: true, how: 'shown', msg: null }); }}>Show answer</TiButton>}
        </div>
      )}
    </article>
  );
}

/* ═══ Говоріння: без автоматичного оцінювання вимови ═══ */
const DR_STRUCT_RE = {
  present: /\b(have|has|'s)( not| never| just| recently| really| always)? been [a-z]+ing\b/,
  past: /\bhad( not| never| just)? been [a-z]+ing\b/,
  future: /\bwill( not)? have been [a-z]+ing\b/,
};
function DrSpeakCard({ item, st = {}, onChange, ctx }) {
  const set = (patch) => onChange({ ...st, ...patch });
  const txt = st.text || '';
  const norm = pfNorm(txt);
  const found = (DR_STRUCT_RE[item.world] || DR_STRUCT_RE.present).test(norm);
  const anyPC = Object.values(DR_STRUCT_RE).some(r => r.test(norm));
  return (
    <div className={cx('dr-speak', st.done && 'is-done')}>
      <p className="dr-speak-q"><TiIcon name="mic" size={18} /> <span>{item.prompt}</span> <SpeakButton text={drSpeakText(item.prompt)} /></p>
      <Uk show={ctx.showUk} block>{item.promptUk}</Uk>
      <p className="dr-frame"><TiIcon name="message" size={15} /> <span>{item.frame}</span></p>
      {ctx.teacherMode ? (
        <div className="ti-ex-actions">
          <TiButton variant={st.done ? 'ghost' : 'primary'} size="sm" icon="check" onClick={() => set({ done: true, spoken: true })} disabled={!!st.spoken}>{st.spoken ? 'Answered' : 'Mark as answered'}</TiButton>
          <TiButton size="sm" icon="eye" onClick={() => set({ model: !st.model })} aria-expanded={!!st.model}>{st.model ? 'Hide example' : 'Example answer'}</TiButton>
        </div>
      ) : (
        <>
          <label className="ti-muted dr-speak-l" htmlFor={`drs-${item.id}`}>Say your answer aloud. Typing is optional:</label>
          <textarea id={`drs-${item.id}`} className="ti-input dr-speak-in" rows={2} value={txt} placeholder={item.frame.replace(/ \/ .*/, '')} onChange={(e) => set({ text: e.target.value, checked: false })} />
          <div className="ti-ex-actions">
            <TiButton size="sm" variant="primary" icon="check" disabled={!txt.trim()} onClick={() => set({ checked: true, done: true })}>Check the structure</TiButton>
            <TiButton size="sm" icon="mic" onClick={() => set({ done: true, spoken: true })} disabled={!!st.spoken}>{st.spoken ? 'Said aloud ✓' : 'I said it aloud'}</TiButton>
            <TiButton size="sm" icon="eye" onClick={() => set({ model: !st.model, done: true })} aria-expanded={!!st.model}>{st.model ? 'Hide example' : 'Example answer'}</TiButton>
          </div>
          <div aria-live="polite">
            {st.checked && txt.trim() && (found
              ? <div className="ti-feedback is-good"><div className="ti-feedback-title"><TiIcon name="check" size={16} /> I can see a Perfect Continuous structure in your answer.</div><p className="ti-muted">This is only a structure check — it doesn’t judge your ideas or pronunciation.</p></div>
              : <div className="ti-feedback is-mid"><div className="ti-feedback-title"><TiIcon name="hint" size={16} /> {anyPC ? 'Good structure — but this question needs a different reference point.' : 'Try to use the sentence frame.'}</div><p>{item.frame}</p><p className="ti-muted">This is only a structure check — it doesn’t judge your ideas or pronunciation.</p></div>)}
          </div>
        </>
      )}
      {st.model && <p className="ti-quote dr-model">{item.model} <SpeakButton text={drSpeakText(item.model)} /></p>}
    </div>
  );
}

/* ═══ Точка відліку: спершу логіка, потім назва часу ═══ */
function drRefModel(world, refLabel) {
  if (world === 'present') return drModel({ world, start: { t: -3, label: 'starts' }, ref: { t: 0, label: 'NOW', kind: 'present' }, now: { t: 0 }, bar: { label: 'activity', ending: 'still' } });
  if (world === 'past') return drModel({ world, start: { t: -6, label: 'starts' }, ref: { t: -3, label: refLabel || 'a past moment', kind: 'past' }, now: { t: 0 }, bar: { label: 'activity' } });
  return drModel({ world, start: { t: -1, label: 'starts' }, ref: { t: 3, label: refLabel || 'a future moment', kind: 'future' }, now: { t: 0 }, bar: { label: 'activity' } });
}
function DrRefTask({ item, st = {}, onChange, ctx }) {
  const { anim } = usePfMotion();
  const done = !!st.done;
  const picks = st.picks || [];
  const set = (patch) => onChange({ ...st, ...patch });
  const choose = (w) => {
    if (done) return;
    const ok = w === item.answer;
    if (!picks.length) drFirst(ctx, item, ok, { skill: 'recognition' });
    else if (ok) drFixed(ctx, item.id);
    set({ picks: [...picks, w], done: ok, how: ok ? 'ok' : undefined, view: w });
    twPlay(ok ? 'ok' : 'soft');
  };
  const view = done ? item.answer : (st.view || null);
  return (
    <div className="dr-reftask">
      <p className="dr-qsent is-big">“{item.sentence}” <SpeakButton text={drSpeakText(item.sentence)} /></p>
      <p className="dr-qprompt">Where is the reference point?<Uk show={ctx.showUk} block>Де точка відліку?</Uk></p>
      <div className="dr-worldbtns" role="group" aria-label="Time world" data-ti-keys>
        {DR_WORLDS.map(w => {
          const tried = picks.includes(w); const isAns = w === item.answer;
          return (
            <button key={w} type="button" className={cx('dr-worldbtn', `is-${w}`, tried && (isAns ? 'is-right' : 'is-wrong'), done && isAns && 'is-answer', !done && ctx.revealAnswers && isAns && 'is-answer')} disabled={done || tried} onClick={() => choose(w)}>
              <b>{w === 'present' ? 'Present / NOW' : drCap(w)}</b><small>{{ past: 'a past moment', present: 'now', future: 'a future moment' }[w]}</small>
            </button>
          );
        })}
      </div>
      <div aria-live="polite">
        {!done && picks.length > 0 && <div className="ti-feedback is-mid"><div className="ti-feedback-title"><TiIcon name="refresh" size={16} /> Look at the helper verb: have/has, had or will have?</div><Uk show={ctx.showUk} block>Подивися на допоміжне дієслово: have/has, had чи will have?</Uk></div>}
        {done && <div className={cx('ti-feedback', 'is-good')}><div className="ti-feedback-title"><TiIcon name="check" size={16} /> {DR_TENSE[item.answer]}</div>{!ctx.hideExplanation && <p>{item.why}</p>}<Uk show={ctx.showUk} block>{item.whyUk}</Uk></div>}
      </div>
      {done && <DrTimeline model={drRefModel(item.answer, item.refLabel)} anim={anim} compact />}
    </div>
  );
}

/* ═══ DrTask — універсальне завдання банку ═══ */
function drTaskDone(item, st) {
  if (!st) return false;
  if (item.type === 'choice') return qDone(st);
  return !!st.done;
}
function DrChoiceTask({ item, st = {}, onChange, ctx }) {
  const L = drL(ctx);
  const lad = L.ladder || PF_LADDER;
  const level = st.hlevel || 0;
  const third = item.signal ? { en: 'Period (How long?) → for · Starting point (From when?) → since.', uk: 'Період (Як довго?) → for · Початкова точка (Відколи?) → since.' } : { en: 'Result or quantity → Perfect · Activity, duration or evidence → Perfect Continuous.', uk: 'Результат чи кількість → Perfect · Діяльність, тривалість чи доказ → Perfect Continuous.' };
  const ladder = [lad[0], lad[1], third];
  const promptNode = (
    <>
      {item.ctx && <span className="dr-ctx-line"><TiIcon name="target" size={14} /> {item.ctx}<Uk show={ctx.showUk} block>{item.ctxUk}</Uk></span>}
      {item.sentence && <span className="dr-qsent">“{item.sentence}”</span>}
      <span className={cx('dr-qprompt', item.signal && 'is-signal')}>{item.signal ? String(item.prompt).split('___').map((p, i, a) => <React.Fragment key={i}>{p}{i < a.length - 1 && <span className="dr-blank">{qDone(st) ? item.answer : '___'}</span>}</React.Fragment>) : item.prompt}</span>
    </>
  );
  const q = { id: item.id, prompt: promptNode, promptUk: item.promptUk, options: item.options, answer: item.answer, explanation: ctx.hideExplanation ? null : item.why, explanationUk: ctx.hideExplanation ? null : item.whyUk };
  return (
    <div className="dr-task is-choice">
      <DiscoveryQuestion key={item.id} q={q} st={st} reveal={ctx.revealAnswers} showUk={ctx.showUk}
        onFirst={(ok) => drFirst(ctx, item, ok, { skill: 'understanding' })}
        onChange={(v) => { onChange({ ...v, hlevel: st.hlevel }); if (v.solved && (v.tries || []).length > 1) drFixed(ctx, item.id); }} />
      {!qDone(st) && (
        <div className="ti-ex-actions">
          {level < 3 && <TiButton size="sm" icon="hint" onClick={() => onChange({ ...st, hlevel: level + 1 })}>{level ? 'Next hint' : 'Hint'}</TiButton>}
        </div>
      )}
      {!qDone(st) && <PfHints level={level} showUk={ctx.showUk} ladder={ladder} />}
    </div>
  );
}
function DrTask({ item, st, onChange, ctx, number, mode, ehints, fb }) {
  if (!item) return <p className="ti-muted">Task not found.</p>;
  if (item.type === 'gap') return (
    <div className="dr-task is-gap">
      {item.ctx && <p className="dr-ctx-line"><TiIcon name="target" size={14} /> {item.ctx}<Uk show={ctx.showUk} block>{item.ctxUk}</Uk></p>}
      <PfGapItem key={item.id} item={item} st={st || {}} number={number} reveal={ctx.revealAnswers} showUk={ctx.showUk} hideExpl={ctx.hideExplanation}
        ladder={drLadder(ctx, item)} msgs={DR_MSGS}
        onFirst={(ok) => drFirst(ctx, item, ok, { skill: 'production' })}
        onChange={(v) => { onChange(v); if (v.done && v.how === 'ok' && (v.tries || 0) > 1) drFixed(ctx, item.id); }} />
    </div>
  );
  if (item.type === 'choice') return <DrChoiceTask item={item} st={st} onChange={onChange} ctx={ctx} />;
  if (item.type === 'ref') return <DrRefTask item={item} st={st} onChange={onChange} ctx={ctx} />;
  if (item.type === 'error') return <DrRepairCard key={`${item.id}-${mode}`} e={item} st={st} mode={mode || 'guided'} ctx={ctx} onChange={onChange} fb={fb || { found: 'Error located!', foundUk: 'Помилку знайдено!', miss: 'That part is fine. Look again.', missUk: 'Ця частина правильна.', ok: 'Sentence repaired!', okUk: 'Речення відновлено!', bad: 'Still corrupted.', badUk: 'Досі пошкоджено.' }} ehints={ehints} />;
  if (item.type === 'speak') return <DrSpeakCard item={item} st={st} onChange={onChange} ctx={ctx} />;
  if (item.type === 'order') return (
    <DrOrder item={item} st={st} onChange={(v) => { onChange(v); if (v.done && v.how === 'ok' && (v.tries || 0) > 1) drFixed(ctx, item.id); }} reveal={ctx.revealAnswers} showUk={ctx.showUk} hideExpl={ctx.hideExplanation}
      onFirst={(ok) => drFirst(ctx, item, ok, { skill: 'production' })} />
  );
  return null;
}

/* ═══ Teacher-Led · Smart Task Distribution (рівень уроку) ═══════
 * Стан класу — у lstate._class (у Teacher Mode лише в пам’яті уроку,
 * спільний для Workspace і Focus); налаштування можна запам’ятати в цьому
 * браузері (inkwell-ti-l05-class). Кількість завдань етапу:
 *   учні × завдань на учня × множник етапу  (≤ унікальних у банку). */
const DR_CLASS_KEY = 'inkwell-ti-l05-class';
const DrUi = React.createContext({ open: () => {} });
function drClassOf(ctx) { return ctx.lstate._class || {}; }
function drClassCount(cls, stageKey) {
  const m = (cls.mult || {})[stageKey];
  return (cls.n || 0) * (cls.perStudent || 1) * (m == null ? 1 : m);
}
function drStudentName(cls, k) { const nm = (cls.names || [])[k]; return nm && nm.trim() ? nm.trim() : `Student ${k + 1}`; }
function drStudentOrder(cls) {
  const n = cls.n || 0;
  const o = (cls.order || []).filter(i => i < n);
  for (let i = 0; i < n; i++) if (!o.includes(i)) o.push(i);
  return o;
}
function useDrDistribution(ctx, stageKey, cat, core, bank) {
  const cls = drClassOf(ctx);
  const on = !!(ctx.teacherMode && cls.on && stageKey);
  const multKey = JSON.stringify(cls.mult || {});
  return useMemo(() => {
    const ids = bank.map(t => t.id);
    const coreIn = (core || []).filter(id => ids.includes(id));
    if (!on) return { ids: coreIn.length ? coreIn : ids.slice(0, 5), distributed: false };
    const wanted = drClassCount(cls, stageKey);
    const rest = pfSeeded(ids.filter(id => !coreIn.includes(id)), `${cls.seed || 's'}-${cat}`);
    const all = [...coreIn, ...rest];
    return { ids: all.slice(0, Math.min(wanted, all.length)), distributed: true, wanted, available: all.length, short: wanted > all.length };
  }, [on, cls.n, cls.perStudent, multKey, cls.seed, cat, stageKey, bank.length]);
}

// Невеликий індикатор поточного учня: хто відповідає на це завдання
function DrTurn({ ctx, setKey, index, total }) {
  const cls = drClassOf(ctx);
  const order = drStudentOrder(cls);
  if (!order.length) return null;
  const off = ((cls.offsets || {})[setKey]) || 0;
  const who = order[(index + off) % order.length];
  const skip = () => ctx.setLState('_class', p => ({ ...p, offsets: { ...((p || {}).offsets || {}), [setKey]: off + 1 } }));
  return (
    <span className="dr-turn" aria-live="polite">
      <TiIcon name="users" size={14} /> <b>{drStudentName(cls, who)}</b><span className="ti-muted"> · task {index + 1}/{total}</span>
      <button type="button" className="dr-turn-skip" onClick={skip} title="Skip this student (the next student answers)"><TiIcon name="skip" size={12} /> Skip</button>
    </span>
  );
}

function DrClassSetup({ ctx, onClose }) {
  const L = drL(ctx);
  const CS = L.classSetup || { presets: [], stages: [], maxStudents: 30 };
  const saved = (() => { try { return JSON.parse(localStorage.getItem(DR_CLASS_KEY) || 'null'); } catch (e) { return null; } })();
  const cur = drClassOf(ctx);
  const init = cur.n ? cur : (saved || { n: 4, perStudent: 2, preset: 'balanced', mult: { ...((CS.presets.find(p => p.id === 'balanced') || {}).mult || {}) }, names: [] });
  const [d, setD] = useState({ n: init.n || 4, perStudent: init.perStudent || 2, preset: init.preset || 'custom', mult: { ...(init.mult || {}) }, names: [...(init.names || [])], order: [...(init.order || [])] });
  const [remember, setRemember] = useState(!!saved);
  const ref = useRef(null);
  useEffect(() => { const el = ref.current && ref.current.querySelector('input,button'); if (el) el.focus(); }, []);
  // Доступні унікальні завдання етапу (говоріння: окремо для Present і Future)
  const avail = (st) => [].concat(...st.cats.map(c => (c === 'speaking'
    ? ['present', 'future'].map(w => ({ cat: `${w} prompts`, n: (L.bank.speaking || []).filter(t => t.world === w).length }))
    : [{ cat: c, n: (L.bank[c] || []).length }])));
  const order = drStudentOrder(d);
  const setN = (n) => setD(x => ({ ...x, n: clamp(Math.round(n) || 1, 1, CS.maxStudents || 30), preset: x.preset }));
  const applyPreset = (p) => setD(x => ({ ...x, preset: p.id, perStudent: p.perStudent, mult: { ...p.mult } }));
  const move = (pos, dir) => setD(x => { const o = drStudentOrder(x); const j = pos + dir; if (j < 0 || j >= o.length) return x; [o[pos], o[j]] = [o[j], o[pos]]; return { ...x, order: o }; });
  const loadRoster = () => { try { const r = JSON.parse(localStorage.getItem('inkwell-ti-roster') || '[]'); if (r.length) setD(x => ({ ...x, n: clamp(r.length, 1, CS.maxStudents || 30), names: r.slice(0, CS.maxStudents || 30), order: [] })); } catch (e) {} };
  const apply = (on) => {
    const next = { ...d, on, seed: cur.seed || Math.random().toString(36).slice(2, 8), offsets: on ? {} : (cur.offsets || {}) };
    ctx.setLState('_class', () => next);
    try { if (remember) localStorage.setItem(DR_CLASS_KEY, JSON.stringify({ n: d.n, perStudent: d.perStudent, preset: d.preset, mult: d.mult, names: d.names, order: d.order })); else localStorage.removeItem(DR_CLASS_KEY); } catch (e) {}
    onClose();
  };
  const reseed = () => { ctx.setLState('_class', p => ({ ...(p || {}), seed: Math.random().toString(36).slice(2, 8) })); };
  return (
    <div className="dr-modal" role="dialog" aria-modal="true" aria-labelledby="dr-class-t" onKeyDown={(e) => { if (e.key === 'Escape') { e.preventDefault(); onClose(); } }}>
      <div className="dr-modal-card" ref={ref}>
        <div className="dr-modal-head">
          <h3 id="dr-class-t" className="ti-h3"><TiIcon name="users" size={18} /> Teacher-Led setup · task distribution</h3>
          <TiButton size="sm" icon="x" onClick={onClose} aria-label="Close" />
        </div>
        <p className="ti-muted">Practice stages give each student their own tasks: <b>students × tasks per student × stage multiplier</b>. Story and discovery screens are not affected.<Uk show={ctx.showUk} block>Етапи практики дають кожному учневі власні завдання. Історія й екрани відкриття не змінюються.</Uk></p>
        <div className="dr-setup-grid">
          <label className="dr-field"><span>Number of students</span>
            <span className="dr-stepper"><button type="button" onClick={() => setN(d.n - 1)} aria-label="Fewer students">−</button><input type="number" min="1" max={CS.maxStudents || 30} value={d.n} onChange={(e) => setN(e.target.value)} /><button type="button" onClick={() => setN(d.n + 1)} aria-label="More students">+</button></span>
          </label>
          <label className="dr-field"><span>Tasks per student</span>
            <span className="dr-stepper"><button type="button" onClick={() => setD(x => ({ ...x, perStudent: clamp(x.perStudent - 1, 1, 5), preset: 'custom' }))} aria-label="Fewer tasks">−</button><input type="number" min="1" max="5" value={d.perStudent} onChange={(e) => setD(x => ({ ...x, perStudent: clamp(parseInt(e.target.value, 10) || 1, 1, 5), preset: 'custom' }))} /><button type="button" onClick={() => setD(x => ({ ...x, perStudent: clamp(x.perStudent + 1, 1, 5), preset: 'custom' }))} aria-label="More tasks">+</button></span>
          </label>
        </div>
        <div className="dr-presets" role="radiogroup" aria-label="Preset">
          {CS.presets.map(p => <button key={p.id} type="button" role="radio" aria-checked={d.preset === p.id} className={cx('ti-chip', d.preset === p.id && 'is-on')} onClick={() => applyPreset(p)}>{p.label} <small>· {p.perStudent}/student</small></button>)}
          <button type="button" role="radio" aria-checked={d.preset === 'custom'} className={cx('ti-chip', d.preset === 'custom' && 'is-on')} onClick={() => setD(x => ({ ...x, preset: 'custom' }))}>Custom</button>
        </div>
        <table className="dr-setup-table">
          <thead><tr><th scope="col">Practice stage</th><th scope="col">Multiplier</th><th scope="col">Tasks</th></tr></thead>
          <tbody>
            {CS.stages.map(st => {
              const m = d.mult[st.key] == null ? 1 : d.mult[st.key];
              const want = d.n * d.perStudent * m;
              const av = avail(st);
              const shortOf = av.filter(a => want > a.n);
              return (
                <tr key={st.key} className={shortOf.length ? 'is-short' : ''}>
                  <th scope="row">{st.label}</th>
                  <td><span className="dr-stepper is-small"><button type="button" aria-label={`Lower multiplier for ${st.label}`} onClick={() => setD(x => ({ ...x, preset: 'custom', mult: { ...x.mult, [st.key]: clamp(m - 1, 0, 3) } }))}>−</button><b>×{m}</b><button type="button" aria-label={`Raise multiplier for ${st.label}`} onClick={() => setD(x => ({ ...x, preset: 'custom', mult: { ...x.mult, [st.key]: clamp(m + 1, 0, 3) } }))}>+</button></span></td>
                  <td>
                    {m === 0 ? <span className="ti-muted">skipped</span> : <><b>{d.n} × {d.perStudent} × {m} = {want}</b>{av.map(a => <small key={a.cat} className="ti-muted"> · {a.n} unique{av.length > 1 ? ` (${a.cat})` : ''}</small>)}</>}
                    {m > 0 && shortOf.length > 0 && <div className="dr-warn"><TiIcon name="alert" size={13} /> Only {Math.min(...shortOf.map(a => a.n))} unique validated tasks — {Math.min(...shortOf.map(a => a.n))} will be used. Questions are not repeated.
                      <button type="button" className="ti-link" onClick={() => { const fit = Math.floor(Math.min(...av.map(a => a.n)) / (d.n * d.perStudent)); setD(x => ({ ...x, preset: 'custom', mult: { ...x.mult, [st.key]: clamp(fit, 0, 3) } })); }}>Fit to bank</button></div>}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <details className="dr-names" open={d.names.some(Boolean)}>
          <summary>Student names (optional) and turn order</summary>
          <p className="ti-muted">Names stay only in this browser. Empty names are shown as “Student 1, 2…”. Use ↑ ↓ to change the order of turns.</p>
          <ol className="dr-names-list">
            {order.map((k, pos) => (
              <li key={k}>
                <input className="ti-input is-small" value={d.names[k] || ''} placeholder={`Student ${k + 1}`} aria-label={`Name of student ${k + 1}`} onChange={(e) => setD(x => { const nm = [...x.names]; nm[k] = e.target.value; return { ...x, names: nm }; })} />
                <button type="button" className="dr-mini" onClick={() => move(pos, -1)} disabled={pos === 0} aria-label="Move up">↑</button>
                <button type="button" className="dr-mini" onClick={() => move(pos, 1)} disabled={pos === order.length - 1} aria-label="Move down">↓</button>
              </li>
            ))}
          </ol>
          <div className="ti-ex-actions"><TiButton size="sm" icon="users" onClick={loadRoster}>Use the Teacher Studio list</TiButton><TiButton size="sm" icon="trash" onClick={() => setD(x => ({ ...x, names: [] }))}>Clear names</TiButton></div>
        </details>
        <label className="ti-switch"><input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} /> Remember this setup in this browser</label>
        <div className="ti-ex-actions dr-modal-actions">
          <TiButton variant="primary" icon="check" onClick={() => apply(true)}>Apply distribution</TiButton>
          {cur.on && <TiButton icon="shuffle" onClick={() => { reseed(); onClose(); }}>New task selection</TiButton>}
          {cur.on && <TiButton icon="x" onClick={() => apply(false)}>Turn off (core tasks only)</TiButton>}
          <TiButton onClick={onClose}>Cancel</TiButton>
        </div>
      </div>
    </div>
  );
}

/* ═══ DrTaskSet — набір завдань етапу (одне завдання за раз) ═══ */
// ids — явний список (Practice Bank); shuffleSeed — перемішаний порядок (Timeline Repair)
function DrTaskSet({ ctx, cat, core, stageKey, stateKey = 'tasks', world, title, titleUk, mode, ehints, fb, ids: fixedIds, shuffleSeed }) {
  const L = drL(ctx);
  const ui = React.useContext(DrUi);
  const bank = useMemo(() => (L.bank[cat] || []).filter(t => !world || t.world === world), [cat, world]);
  const dist0 = useDrDistribution(ctx, fixedIds ? null : stageKey, cat, fixedIds || core, bank);
  const dist = fixedIds ? { ids: fixedIds, distributed: false } : dist0;
  const ordered = shuffleSeed ? pfSeeded(dist.ids, shuffleSeed) : dist.ids;
  const items = ordered.map(id => drItem(L, id)).filter(Boolean);
  const S = ctx.sstate; const all = S[stateKey] || {};
  const iKey = `${stateKey}I`;
  const firstOpen = items.findIndex(t => !drTaskDone(t, all[t.id]));
  const i = clamp(S[iKey] == null ? Math.max(0, firstOpen) : S[iKey], 0, Math.max(0, items.length - 1));
  const item = items[i];
  const doneN = items.filter(t => drTaskDone(t, all[t.id])).length;
  const setKey = `${ctx.screens[ctx.index] ? ctx.screens[ctx.index].id : 'x'}:${stateKey}`;
  const go = (k) => ctx.setS(p => ({ ...p, [iKey]: k }));
  if (!items.length) return <div className="dr-set is-empty"><p className="ti-muted"><TiIcon name="skip" size={14} /> {dist.distributed ? 'This practice stage is skipped in your class setup (multiplier ×0).' : 'No tasks in this set.'}</p></div>;
  return (
    <div className="dr-set">
      {title && <h3 className="ti-h3 dr-set-t">{title}<Uk show={ctx.showUk} block>{titleUk}</Uk></h3>}
      <div className="ti-qseq-head">
        <span className="ti-counter">Task {i + 1} of {items.length}</span>
        <div className="ti-qseq-dots" role="tablist" aria-label="Tasks">
          {items.map((t, k) => <button key={t.id} type="button" role="tab" aria-selected={k === i} aria-label={`Task ${k + 1}${drTaskDone(t, all[t.id]) ? ' — done' : ''}`} className={cx('ti-qdot dr-qdot', k === i && 'is-on', drTaskDone(t, all[t.id]) && 'is-done')} onClick={() => go(k)} />)}
        </div>
        {dist.distributed && <DrTurn ctx={ctx} setKey={setKey} index={i} total={items.length} />}
      </div>
      {dist.distributed && dist.short && <p className="dr-warn"><TiIcon name="alert" size={13} /> Your setup asks for {dist.wanted} tasks, but this bank has {dist.available} unique validated tasks — using {dist.available}. <button type="button" className="ti-link" onClick={() => ui.open('class')}>Adjust setup</button></p>}
      <DrTask key={item.id} item={item} st={all[item.id]} ctx={ctx} number={i + 1} mode={mode} ehints={ehints} fb={fb}
        onChange={(v) => { if (S[iKey] == null) go(i); setNested(ctx, stateKey, item.id, v); }} />
      <div className="ti-ex-actions">
        {i > 0 && <TiButton size="sm" icon="left" onClick={() => go(i - 1)}>Previous</TiButton>}
        {i < items.length - 1 && <TiButton size="sm" variant={drTaskDone(item, all[item.id]) ? 'primary' : 'ghost'} iconRight="right" onClick={() => go(i + 1)}>Next task</TiButton>}
        <span className="ti-muted">Done: {doneN} / {items.length}</span>
      </div>
    </div>
  );
}
function drSetDone(ctx, cat, core, stageKey, stateKey = 'tasks', world) {
  const L = drL(ctx);
  const bank = (L.bank[cat] || []).filter(t => !world || t.world === world);
  const cls = drClassOf(ctx);
  const on = !!(ctx.teacherMode && cls.on && stageKey);
  let ids;
  if (!on) { const coreIn = (core || []).filter(id => bank.some(t => t.id === id)); ids = coreIn.length ? coreIn : bank.slice(0, 5).map(t => t.id); }
  else {
    const coreIn = (core || []).filter(id => bank.some(t => t.id === id));
    const rest = pfSeeded(bank.filter(t => !coreIn.includes(t.id)).map(t => t.id), `${cls.seed || 's'}-${cat}`);
    ids = [...coreIn, ...rest].slice(0, Math.min(drClassCount(cls, stageKey), bank.length));
  }
  const all = ctx.sstate[stateKey] || {};
  return ids.every(id => drTaskDone(drItem(L, id), all[id]));
}

/* ═══ Довідник граматики (Teacher control «View grammar explanations») ═══ */
function DrGrammarSheet({ ctx, onClose }) {
  const ref = useRef(null);
  useEffect(() => { const b = ref.current && ref.current.querySelector('button'); if (b) b.focus(); }, []);
  const rows = [
    { w: 'present', name: 'Present Perfect Continuous', form: 'have / has + been + V-ing', ex: 'I have been studying for three hours.', ref: 'NOW' },
    { w: 'past', name: 'Past Perfect Continuous', form: 'had + been + V-ing', ex: 'She had been studying for three hours before the exam started.', ref: 'a past moment' },
    { w: 'future', name: 'Future Perfect Continuous', form: 'will have + been + V-ing', ex: 'By 6 p.m., they will have been studying for three hours.', ref: 'a future moment' },
  ];
  return (
    <div className="dr-modal" role="dialog" aria-modal="true" aria-labelledby="dr-gram-t" onKeyDown={(e) => { if (e.key === 'Escape') { e.preventDefault(); onClose(); } }}>
      <div className="dr-modal-card" ref={ref}>
        <div className="dr-modal-head"><h3 id="dr-gram-t" className="ti-h3"><TiIcon name="book" size={18} /> Grammar notes · Perfect Continuous</h3><TiButton size="sm" icon="x" onClick={onClose} aria-label="Close" /></div>
        <p className="dr-core"><b>Perfect Continuous</b> = a process leading up to a reference point — often to show duration or to explain evidence.<Uk show={ctx.showUk} block>Процес, що триває до точки відліку — часто щоб показати тривалість або пояснити доказ.</Uk></p>
        <div className="dr-gram-rows">
          {rows.map(r => <div key={r.w} className={cx('dr-gram-row', `is-${r.w}`)}><span className="dr-gram-n">{r.name}</span><span className="pf-formula-mini">{r.form}</span><span className="dr-gram-ex">{r.ex}</span><small className="ti-muted">Reference point: {r.ref}</small></div>)}
        </div>
        <ul className="dr-gram-notes">
          <li><b>− / ?</b> haven’t / hasn’t / hadn’t / won’t have + been + V-ing · Have/Has/Had … been + V-ing? · Will … have been + V-ing?</li>
          <li><b>FOR</b> + a period (for two hours) · <b>SINCE</b> + a starting point (since 9 a.m.). Both are optional and also work with Perfect.</li>
          <li>Not always unfinished: the activity may still be happening or may have <b>just stopped</b> (She’s been running — she’s out of breath).</li>
          <li><b>State verbs</b> (know, own, believe, understand, belong, need, prefer) usually take Perfect: I have known her for years.</li>
          <li>Perfect = result / completed amount · Perfect Continuous = activity / duration / evidence. Sometimes both are possible.</li>
        </ul>
        <div className="ti-ex-actions"><TiButton variant="primary" onClick={onClose}>Close</TiButton></div>
      </div>
    </div>
  );
}

/* Діалоги рендеряться в .ti-root (поза ізольованим шаром сцени), щоб бути над
 * панеллю вчителя й нижньою навігацією; тема й кольори курсу зберігаються. */
function DrPortal({ children }) {
  const [host, setHost] = useState(null);
  const probe = useRef(null);
  useEffect(() => { const r = probe.current && probe.current.closest('.ti-root'); setHost(r || document.body); }, []);
  return <>
    <span ref={probe} hidden />
    {host && typeof ReactDOM !== 'undefined' && ReactDOM.createPortal ? ReactDOM.createPortal(<div className="ti-l05 dr-portal">{children}</div>, host) : (host ? children : null)}
  </>;
}

/* ═══ DrFrame — рамка сцени L05 (PfFrame + інструменти уроку) ═══ */
function DrFrame({ screen, ctx, children, className, ...rest }) {
  const [dlg, setDlg] = useState(null);
  const cls = drClassOf(ctx);
  const tools = (
    <>
      {ctx.teacherMode && <TiButton size="sm" icon="users" onClick={() => setDlg('class')} aria-haspopup="dialog" title="Teacher-Led setup: students and task distribution">{cls.on ? `Class · ${cls.n}` : 'Class'}</TiButton>}
      <TiButton size="sm" icon="book" onClick={() => setDlg('grammar')} aria-haspopup="dialog" title="Grammar notes">Grammar</TiButton>
      {ctx.teacherMode && screen.id !== 's11' && <TiButton size="sm" icon="grid" onClick={() => ctx.goToScreen('s11')} title="Open the complete Tense Matrix">Matrix</TiButton>}
    </>
  );
  return (
    <DrUi.Provider value={{ open: setDlg }}>
      <PfFrame screen={screen} ctx={ctx} tools={tools} {...rest} className={cx('ti-l05', className)}>
        {children}
        {dlg && <DrPortal>{dlg === 'class' ? <DrClassSetup ctx={ctx} onClose={() => setDlg(null)} /> : <DrGrammarSheet ctx={ctx} onClose={() => setDlg(null)} />}</DrPortal>}
      </PfFrame>
    </DrUi.Provider>
  );
}
// Обгортка екрана: як pfScreen (ctx.lesson, Reset activity) — плюс прокручування вгору на новому кроці
function drScreen(C) { return pfScreen(C); }

/* «Фрагмент відновлено» — статус модуля з прогресу уроку */
function DrFragmentBanner({ text, ctx }) {
  const n = pfRestoredList(ctx, ctx.lesson).filter(m => m.on).length;
  return <DiscoveryBanner title={text} text={`Duration Lens fragments: ${n} / 3`} icon="bolt" tone="gold" showUk={false} />;
}

/* ═══ Спільні блоки екранів ═════════════════════════════════════ */
// Підсвічування структури в прикладах: допоміжні, been, V-ing
const DR_AUX_WORDS = ['have', 'has', 'had', 'haven’t', 'hasn’t', 'hadn’t', 'will', 'won’t', 'Have', 'Has', 'Had', 'Will', 'I’ve', 'You’ve', 'He’s', 'She’s', 'We’ve', 'They’ve', 'I’d', 'She’d', 'They’d', 'I’ll', 'She’ll', 'They’ll'];
function DrMarked({ text }) {
  const toks = String(text).split(/(\s+)/);
  let afterBeen = false;
  return (
    <span className="dr-sent">
      {toks.map((t, i) => {
        const w = t.replace(/[.,?!]+$/, '');
        const punct = t.slice(w.length);
        if (/^\s+$/.test(t)) return t;
        let k = null;
        if (DR_AUX_WORDS.includes(w)) k = 'aux';
        else if (w === 'been') { k = 'been'; afterBeen = true; }
        else if (afterBeen && /ing$/.test(w)) { k = 'ing'; afterBeen = false; }
        else if (w === 'not') k = 'aux';
        return k ? <React.Fragment key={i}><mark className={`dr-m-${k}`}>{w}</mark>{punct}</React.Fragment> : <React.Fragment key={i}>{t}</React.Fragment>;
      })}
    </span>
  );
}

// Перевірка розуміння (CCQ) + розкриття назви часу після обговорення
function DrCCQ({ ctx, items, world, reveal, stateKey = 'ccq', after }) {
  const done = pfAllDone(ctx.sstate, items, stateKey);
  return (
    <div className="dr-ccq">
      <PfQSeq ctx={ctx} items={items} stateKey={stateKey} idPrefix={`l05-${world}-`} label="Question" tags={{ aspect: 'perfectContinuous', world }}
        render={(q) => <span className="dr-qprompt">{q.prompt}</span>} onSolved={() => twPlay('ok')} />
      {done && reveal && (
        <div className="dr-reveal" role="status">
          <div className="dr-reveal-k"><TiIcon name="unlock" size={15} /> Revealed</div>
          <h3 className="dr-reveal-n">{reveal.name}</h3>
          <p className="dr-reveal-m">{reveal.meaning}<Uk show={ctx.showUk} block>{reveal.meaningUk}</Uk></p>
        </div>
      )}
      {done && after}
    </div>
  );
}

// Grammar Architecture: форми (+ − ? How long), конструктор, скорочення, «збери речення»
function DrArchitecture({ a, ctx }) {
  const L = drL(ctx);
  const S = ctx.sstate;
  const forms = a.forms;
  const fk = S.form || forms[0].k;
  const F = forms.find(f => f.k === fk) || forms[0];
  const seen = S.formsSeen || [forms[0].k];
  const [subj, setSubj] = useState(a.subjects[a.world === 'present' ? 2 : 0]);
  const [verb, setVerb] = useState(a.verbs[0]);
  const bForms = forms.map(f => f.k);
  const [bf, setBf] = useState('aff');
  const built = drBuild(L, { world: a.world, subj, verb, form: bf });
  const short = bf === 'aff' ? drContract(L, { world: a.world, subj, verb, form: 'aff' }) : null;
  const ro = S.ro || {};
  const pick = (k) => ctx.setS(p => ({ ...p, form: k, formsSeen: Array.from(new Set([...(p.formsSeen || [forms[0].k]), k])) }));
  return (
    <div className="dr-arch">
      <div className="ti-seg dr-formtabs" role="tablist" aria-label="Sentence type">
        {forms.map(f => <button key={f.k} type="button" role="tab" aria-selected={fk === f.k} className={cx('ti-seg-btn', fk === f.k && 'is-on', seen.includes(f.k) && 'is-seen')} onClick={() => pick(f.k)}><span aria-hidden="true">{f.sym}</span> {f.label}</button>)}
      </div>
      <div className="dr-formcard" role="tabpanel" key={F.k}>
        <div className="dr-formula" aria-label={`Structure: ${F.formula.join(' + ')}`}>
          {F.formula.map((p, i) => <React.Fragment key={i}>{i > 0 && <b aria-hidden="true">+</b>}<span className={cx('dr-fpart', /been/.test(p) ? 'is-been' : /ing/.test(p) ? 'is-ing' : /have|has|had|will|Will|Have|Has|Had/.test(p) ? 'is-aux' : /How long/.test(p) ? 'is-wh' : 'is-subj')} style={{ '--i': i }}>{p}</span></React.Fragment>)}
        </div>
        <ul className="dr-examples">{F.examples.map(x => <li key={x}><DrMarked text={x} /> <SpeakButton text={drSpeakText(x)} /></li>)}</ul>
      </div>
      {a.note && <p className="pf-note"><TiIcon name="sparkles" size={14} /> {a.note}<Uk show={ctx.showUk}>{a.noteUk ? ` · ${a.noteUk}` : ''}</Uk></p>}
      <section className="dr-builder" aria-label="Sentence builder">
        <div className="ti-h4">Try it: build your own sentence</div>
        <div className="pf-builder-row"><div className="pf-builder-label">Subject</div>
          <div className="pf-chips" role="radiogroup" aria-label="Subject">{a.subjects.map(s => <button key={s} type="button" role="radio" aria-checked={subj === s} className={cx('ti-chip', subj === s && 'is-on')} onClick={() => setSubj(s)}>{s}</button>)}</div></div>
        <div className="pf-builder-row"><div className="pf-builder-label">Verb</div>
          <div className="pf-chips" role="radiogroup" aria-label="Verb">{a.verbs.map(v => { const V = drVerb(L, v); return <button key={v} type="button" role="radio" aria-checked={verb === v} className={cx('ti-chip', verb === v && 'is-on')} onClick={() => setVerb(v)}>{V.base} → <b>{V.ing}</b></button>; })}</div></div>
        <div className="ti-seg is-small" role="radiogroup" aria-label="Form">
          {bForms.map(k => { const f = forms.find(x => x.k === k); return <button key={k} type="button" role="radio" aria-checked={bf === k} className={cx('ti-seg-btn', bf === k && 'is-on')} onClick={() => setBf(k)}>{f.sym} {f.label}</button>; })}
        </div>
        <DrStructure parts={built.parts} end={built.end} animKey={`${subj}-${verb}-${bf}`} />
        <p className="dr-builder-out" aria-live="polite">{built.text} <SpeakButton text={drSpeakText(built.text)} />{short && <span className="ti-muted"> · Short form: <b>{short}</b></span>}</p>
      </section>
      {a.contractions && (
        <div className="dr-contr"><span className="ti-h4">Natural contractions</span>{a.contractions.map(x => <span key={x} className="pf-ex">{x}</span>)}
          {a.contractionsNote && <p className="ti-muted">{a.contractionsNote}<Uk show={ctx.showUk}>{` · ${a.contractionsNoteUk}`}</Uk></p>}</div>
      )}
      {(a.rearrange || []).filter((r, i, arr) => i === 0 || (ro[arr[i - 1].id] || {}).done).map((r, i) => (
        <DrOrder key={r.id} item={{ ...r, model: r.accept[0] }} st={ro[r.id]} label={i === 0 ? 'Rearrange the components:' : 'One more:'} reveal={ctx.revealAnswers} showUk={ctx.showUk}
          onChange={(v) => setNested(ctx, 'ro', r.id, v)} />
      ))}
    </div>
  );
}

// Поверх екрана: стандартна послідовність «зроби крок → далі»
const drSeenAllForms = (S, a) => a.forms.every(f => (S.formsSeen || [a.forms[0].k]).includes(f.k));

/* Teacher-Led: картка налаштування класу на першому екрані */
function DrSetupPanel({ ctx }) {
  const ui = React.useContext(DrUi);
  const cls = drClassOf(ctx);
  return (
    <section className="dr-setup-panel" aria-label="Teacher-Led setup">
      <div><div className="ti-eyebrow"><TiIcon name="users" size={14} /> Teacher-Led Mode</div>
        <p className="dr-setup-sum">{cls.on
          ? <>Task distribution is <b>on</b>: {cls.n} students × {cls.perStudent} task{cls.perStudent > 1 ? 's' : ''} per student. Practice stages show whose turn it is.</>
          : <>Optional: give every student their own practice tasks (Smart Task Distribution). Without it, the lesson uses the core tasks.</>}</p></div>
      <TiButton size="sm" variant={cls.on ? 'ghost' : 'primary'} icon="sliders" onClick={() => ui.open('class')}>{cls.on ? 'Edit class setup' : 'Set up the class'}</TiButton>
    </section>
  );
}

/* ═══ 01 · THE STRANGE RESULT ══════════════════════════════════ */
function ScreenDrAnomaly({ screen, ctx }) {
  const c = screen.content || {};
  const S = ctx.sstate;
  const motion = usePfMotion();
  const steps = usePfSteps(ctx, c.steps);
  const [shown, setShown] = useState(() => (S.alertSeen || !motion.anim) ? c.alert.length : 0);
  const [video, setVideo] = useState(false);
  useEffect(() => {
    if (steps.cur !== 0) return;
    if (shown < c.alert.length) { const t = setTimeout(() => setShown(n => n + 1), 700); return () => clearTimeout(t); }
    if (!S.alertSeen) ctx.setS(p => ({ ...p, alertSeen: true }));
  }, [shown, steps.cur]);
  const cards = S.cards || {};
  const ci = clamp(S.ci || 0, 0, c.scenarios.length - 1);
  const card = c.scenarios[ci];
  const allDone = c.scenarios.every(x => qDone(cards[x.id]));
  useEffect(() => { if (allDone && !S.done) ctx.setS(p => ({ ...p, done: true })); }, [allDone]);
  return (
    <DrFrame screen={screen} ctx={ctx} steps={steps.el} light="duration" head={steps.cur !== 0}>
      {steps.cur === 0 && (
        <section className="pf-step">
          {ctx.teacherMode && <DrSetupPanel ctx={ctx} />}
          <div className="dr-hero">
            <PfBackdrop bd={c.backdrop} big className="dr-hero-bd" restored={0}>
              <div className="dr-alert" role="status" aria-label="Chrono Lab system alert">
                <div className="dr-alert-h"><TiIcon name="alert" size={15} /> {c.alertTitle}</div>
                <ul className="dr-alert-rows">{c.status.map(r => <li key={r.id} className={cx('dr-alert-row', `is-${r.state}`)}><span>{r.label}</span><b>{r.state === 'online' ? 'ONLINE' : 'OFFLINE'}</b></li>)}</ul>
                <div className="dr-alert-msgs" aria-live="polite">{c.alert.slice(0, shown).map((l, i) => <p key={i} className={cx('dr-alert-msg', i === c.alert.length - 1 && 'is-err')}>{l}</p>)}</div>
              </div>
            </PfBackdrop>
            {shown < c.alert.length && <button type="button" className="ti-link" onClick={() => setShown(c.alert.length)}>Show all</button>}
          </div>
          <div className="dr-hero-text">
            <div className="ti-eyebrow">{c.kicker}</div>
            <h2 className="ti-cover-title dr-title">{c.heading}</h2>
            <p className="pf-sub">{c.subtitle}</p><Uk show={ctx.showUk} block>{c.subtitleUk}</Uk>
          </div>
          {c.video && !video && <div className="ti-ex-actions"><TiButton icon="video" onClick={() => setVideo(true)}>Watch the intro (8 s)</TiButton></div>}
          {c.video && video && <div className="dr-video-wrap"><PfVideo video={c.video} onSkip={() => setVideo(false)} onFail={() => setVideo(false)} /><div className="dr-video-overlay" aria-hidden="true">{c.video.overlay}</div></div>}
          {shown >= c.alert.length && <DrDialogue lines={c.dialogue} showUk={ctx.showUk} />}
          <div className="ti-ex-actions"><TiButton variant="primary" size="lg" iconRight="next" onClick={steps.next}>{c.cta}</TiButton></div>
        </section>
      )}
      {steps.cur === 1 && (
        <section className="pf-step">
          <p className="ti-instructions">Three strange results. What happened before each one?<Uk show={ctx.showUk} block>Три дивні результати. Що сталося перед кожним із них?</Uk></p>
          <div className="dr-cardtabs" role="tablist" aria-label="Scenarios">
            {c.scenarios.map((x, i) => <button key={x.id} type="button" role="tab" aria-selected={i === ci} className={cx('dr-cardtab', i === ci && 'is-on', qDone(cards[x.id]) && 'is-done')} onClick={() => ctx.setS(p => ({ ...p, ci: i }))}>{qDone(cards[x.id]) ? <TiIcon name="check" size={13} /> : <span>{String.fromCharCode(65 + i)}</span>} {x.title}</button>)}
          </div>
          <article className="dr-scard" key={card.id}>
            <DrPic pic={card.pic} revealed={qDone(cards[card.id])} />
            <div className="dr-scard-q">
              <h3 className="ti-h3">{card.title}<Uk show={ctx.showUk} block>{card.titleUk}</Uk></h3>
              <DiscoveryQuestion q={{ ...card, explanation: ctx.hideExplanation ? null : card.explanation, explanationUk: ctx.hideExplanation ? null : card.explanationUk }} st={cards[card.id]} reveal={ctx.revealAnswers} showUk={ctx.showUk}
                onFirst={(ok) => drFirst(ctx, { id: `s01-${card.id}`, world: 'present', cat: 'discovery' }, ok)}
                onChange={(v) => setNested(ctx, 'cards', card.id, v)} />
              {qDone(cards[card.id]) && ci < c.scenarios.length - 1 && <div className="ti-ex-actions"><TiButton variant="primary" size="sm" iconRight="right" onClick={() => ctx.setS(p => ({ ...p, ci: ci + 1 }))}>Next result</TiButton></div>}
            </div>
          </article>
          {allDone && <DrDialogue lines={c.after} showUk={ctx.showUk} />}
          <PfNext ok={allDone} ctx={ctx} onClick={ctx.next} need={`Explain all three results (${c.scenarios.filter(x => qDone(cards[x.id])).length}/3).`}>The Missing Lens</PfNext>
        </section>
      )}
    </DrFrame>
  );
}

/* ═══ 02 · THE MISSING LENS ════════════════════════════════════ */
function DrLensMerge({ c, ctx }) {
  const S = ctx.sstate;
  const { anim } = usePfMotion();
  const merged = !!S.merged;
  const [phase, setPhase] = useState(merged ? 'done' : 'idle');
  const [sel, setSel] = useState([]);
  const [drag, setDrag] = useState(null);
  const box = useRef(null);
  const merge = () => {
    if (merged) return;
    ctx.setS(p => ({ ...p, merged: true }));
    twPlay('portal');
    if (anim) { setPhase('merging'); setTimeout(() => setPhase('done'), 1100); } else setPhase('done');
  };
  const toggle = (k) => setSel(s => (s.includes(k) ? s.filter(x => x !== k) : [...s, k]));
  const onDown = (e, k) => { if (merged || e.button > 0) return; try { e.currentTarget.setPointerCapture(e.pointerId); } catch (x) {} setDrag({ k, x0: e.clientX, y0: e.clientY, dx: 0, dy: 0, moved: false }); };
  const onMove = (e) => { if (!drag) return; const dx = e.clientX - drag.x0, dy = e.clientY - drag.y0; setDrag(d => d && ({ ...d, dx, dy, moved: d.moved || Math.hypot(dx, dy) > 8 })); };
  const onUp = (e) => {
    if (!drag) return;
    if (drag.moved) {
      const el = document.elementFromPoint(e.clientX, e.clientY);
      const hit = el && el.closest && el.closest('[data-dr-lens]');
      const zone = el && el.closest && el.closest('[data-dr-merge]');
      if ((hit && hit.getAttribute('data-dr-lens') !== drag.k) || zone) merge();
    }
    setDrag(null);
  };
  const lens = (k, L) => (
    <button key={k} type="button" data-dr-lens={k} className={cx('dr-lens', `is-${k}`, sel.includes(k) && 'is-sel', drag && drag.k === k && drag.moved && 'is-drag')}
      aria-pressed={sel.includes(k)} disabled={merged}
      style={drag && drag.k === k && drag.moved ? { transform: `translate(${drag.dx}px, ${drag.dy}px)` } : undefined}
      onPointerDown={(e) => onDown(e, k)} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={() => setDrag(null)}
      onClick={() => { if (!drag || !drag.moved) toggle(k); }}>
      <span className="dr-lens-glass" aria-hidden="true"><TiIcon name="lens" size={30} /></span>
      <b>{L.title}</b><span>{L.desc}</span><Uk show={ctx.showUk} block>{L.descUk}</Uk>
      <small className="ti-muted">from {L.learned}</small>
    </button>
  );
  return (
    <div className={cx('dr-merge', `is-${phase}`)} ref={box}>
      {phase !== 'done' && (
        <>
          <p className="ti-muted"><TiIcon name="merge" size={14} /> {c.help}<Uk show={ctx.showUk} block>{c.helpUk}</Uk></p>
          <div className="dr-lenses">
            {lens('perfect', c.perfect)}
            <div className="dr-merge-zone" data-dr-merge aria-hidden="true"><TiIcon name="plus" size={22} /></div>
            {lens('continuous', c.continuous)}
          </div>
          <div className="ti-ex-actions ti-center"><TiButton variant="primary" icon="merge" disabled={sel.length < 2 || phase === 'merging'} onClick={merge}>Combine the lenses</TiButton>{sel.length < 2 && <span className="ti-muted">Select both lenses ({sel.length}/2)</span>}</div>
        </>
      )}
      {phase === 'merging' && <div className="dr-merge-anim" aria-hidden="true"><span className="is-a" /><span className="is-b" /><span className="is-c" /></div>}
      {phase === 'done' && (
        <div className="dr-merged" role="status">
          <div className="dr-merged-lens" aria-hidden="true"><TiIcon name="lens" size={40} /></div>
          <div className="dr-merged-k">{c.result.title}</div>
          <p className="dr-merged-c">{c.result.concept}<Uk show={ctx.showUk} block>{c.result.conceptUk}</Uk></p>
          <p className="dr-merged-s">{c.result.support}</p>
          <Uk show={ctx.showUk} block>{c.result.supportUk}</Uk>
        </div>
      )}
    </div>
  );
}
function DrPerspectives({ list, ctx }) {
  const S = ctx.sstate;
  const k = S.persp || list[0].key;
  const P = list.find(x => x.key === k) || list[0];
  const seen = S.pseen || [list[0].key];
  const cell = tiCell(P.cell);
  const pick = (key) => ctx.setS(p => ({ ...p, persp: key, pseen: Array.from(new Set([...(p.pseen || [list[0].key]), key])) }));
  return (
    <div className="dr-persp">
      <div className="dr-persp-tabs" role="tablist" aria-label="Four perspectives">
        {list.map(x => <button key={x.key} type="button" role="tab" aria-selected={x.key === k} className={cx('dr-persp-tab', `a-${x.key}`, x.key === k && 'is-on', seen.includes(x.key) && 'is-seen')} onClick={() => pick(x.key)}>{x.label}{x.isNew && <span className="dr-new">NEW</span>}</button>)}
      </div>
      <article className={cx('dr-persp-card', `a-${P.key}`)} role="tabpanel" key={P.key}>
        <p className="dr-say-t is-big">“<DrSent text={P.sentence} hl={P.hl} />” <SpeakButton text={drSpeakText(P.sentence)} /></p>
        <p className="dr-focus"><b>Focus:</b> {P.focus}<Uk show={ctx.showUk}>{` · ${P.focusUk}`}</Uk></p>
        {cell && <Timeline spec={cell.timeline} label={`${cell.name}: ${cell.core}`} compact />}
        {P.note && <p className="pf-note"><TiIcon name="alert" size={14} /> {P.note}<Uk show={ctx.showUk}>{` · ${P.noteUk}`}</Uk></p>}
      </article>
    </div>
  );
}
function ScreenDrLens({ screen, ctx }) {
  const c = screen.content || {};
  const S = ctx.sstate;
  const steps = usePfSteps(ctx, c.steps);
  const qst = (S.q || {})[c.contrast.question.id];
  const qOk = qDone(qst);
  const seenAll = c.perspectives.every(p => (S.pseen || [c.perspectives[0].key]).includes(p.key));
  const ok = qOk && !!S.merged && seenAll;
  useEffect(() => { if (ok && !S.done) ctx.setS(p => ({ ...p, done: true })); }, [ok]);
  const q = c.contrast.question;
  return (
    <DrFrame screen={screen} ctx={ctx} steps={steps.el} light="duration">
      {steps.cur === 0 && (
        <section className="pf-step">
          <div className="dr-contrast">
            {c.contrast.cards.map(cd => (
              <article key={cd.id} className={cx('dr-ccard', `is-${cd.id}`)}>
                <div className="ti-eyebrow">{cd.label}</div>
                <DrPic pic={cd.pic} />
                <DrSay text={cd.sentence} hl={cd.hl} uk={cd.uk} showUk={ctx.showUk} />
                {qOk && <p className="dr-focus"><b>Focus:</b> {cd.focus}<Uk show={ctx.showUk}>{` · ${cd.focusUk}`}</Uk></p>}
              </article>
            ))}
          </div>
          <DiscoveryQuestion q={{ ...q, explanation: ctx.hideExplanation ? null : q.explanation, explanationUk: ctx.hideExplanation ? null : q.explanationUk }} st={qst} reveal={ctx.revealAnswers} showUk={ctx.showUk}
            onFirst={(okk) => drFirst(ctx, { id: 's02-q1', world: 'present', cat: 'discovery' }, okk)} onChange={(v) => setNested(ctx, 'q', q.id, v)} />
          {qOk && <DiscoveryBanner title="Not always unfinished" text={c.contrast.clarification} uk={c.contrast.clarificationUk} showUk={ctx.showUk} icon="alert" tone="gold" />}
          <PfNext ok={qOk} ctx={ctx} onClick={steps.next} need="Answer the question first.">Combine the lenses</PfNext>
        </section>
      )}
      {steps.cur === 1 && (
        <section className="pf-step">
          <DrLensMerge c={c.lenses} ctx={ctx} />
          {S.merged && (
            <div className="dr-formcard-3">{c.formulaCard.map(f => <p key={f.k} className={cx('dr-fc', `is-${f.k}`)}>{f.en}<Uk show={ctx.showUk} block>{f.uk}</Uk></p>)}</div>
          )}
          <PfNext ok={!!S.merged} ctx={ctx} onClick={steps.next} need="Combine the two lenses.">The four perspectives</PfNext>
        </section>
      )}
      {steps.cur === 2 && (
        <section className="pf-step">
          <p className="ti-instructions">One verb — WORK. Four ways to see it. Switch between the lenses.<Uk show={ctx.showUk} block>Одне дієслово — WORK. Чотири способи його побачити. Перемикай лінзи.</Uk></p>
          <DrPerspectives list={c.perspectives} ctx={ctx} />
          <PfNext ok={ok} ctx={ctx} onClick={ctx.next} need={!S.merged ? 'Combine the lenses first.' : `Look through all four lenses (${(S.pseen || [1]).length}/4).`}>Duration Engine</PfNext>
        </section>
      )}
    </DrFrame>
  );
}

/* ═══ 03 · DURATION ENGINE ═════════════════════════════════════ */
const DR_ENGINE_DEFAULT = { world: 'present', act: 'study', subj: 'I', unit: 'hours', amount: 3, ending: 'still', signal: 'for' };
function DrEngine({ ctx, cfg, setCfg, compact, c }) {
  const L = drL(ctx);
  const E = L.engine || {};
  const { anim } = usePfMotion();
  const R = drEngineModel(L, cfg);
  const unit = R.unit;
  const vi = Math.max(0, unit.values.indexOf(cfg.amount));
  const setUnit = (k) => { const u = E.units.find(x => x.key === k); const v = u.values.includes(cfg.amount) ? cfg.amount : u.values[Math.min(2, u.values.length - 1)]; setCfg({ unit: k, amount: v }); };
  const setVi = (i) => setCfg({ amount: unit.values[clamp(i, 0, unit.values.length - 1)] });
  const wcls = cfg.world;
  return (
    <div className={cx('dr-engine', compact && 'is-compact', `is-${wcls}`)}>
      <div className="dr-eng-controls" role="group" aria-label="Duration Engine settings">
        <div className="dr-eng-row"><span className="dr-eng-l">Time world</span>
          <div className="ti-seg dr-worldseg" role="radiogroup" aria-label="Time world">{E.worlds.map(w => <button key={w.key} type="button" role="radio" aria-checked={cfg.world === w.key} className={cx('ti-seg-btn', `is-${w.key}`, cfg.world === w.key && 'is-on')} onClick={() => setCfg({ world: w.key })}>{w.label}<Uk show={ctx.showUk}>{` · ${w.uk}`}</Uk></button>)}</div></div>
        <div className="dr-eng-row"><span className="dr-eng-l">Activity</span>
          <div className="pf-chips" role="radiogroup" aria-label="Activity">{E.activities.map(a => <button key={a.id} type="button" role="radio" aria-checked={cfg.act === a.id} className={cx('ti-chip', cfg.act === a.id && 'is-on')} onClick={() => setCfg({ act: a.id })}><TiIcon name={a.icon} size={14} /> {drCap(a.verb)}</button>)}</div></div>
        <div className="dr-eng-row"><span className="dr-eng-l">Subject</span>
          <div className="pf-chips" role="radiogroup" aria-label="Subject">{E.subjects.map(s => <button key={s.id} type="button" role="radio" aria-checked={cfg.subj === s.id} className={cx('ti-chip', cfg.subj === s.id && 'is-on')} onClick={() => setCfg({ subj: s.id })}>{s.text}</button>)}</div></div>
        <div className="dr-eng-row"><span className="dr-eng-l">Duration</span>
          <div className="dr-eng-dur">
            <span className="dr-stepper"><button type="button" onClick={() => setVi(vi - 1)} disabled={vi <= 0} aria-label="Shorter">−</button>
              <input type="range" min="0" max={unit.values.length - 1} step="1" value={vi} onChange={(e) => setVi(parseInt(e.target.value, 10))} aria-label="Duration" aria-valuetext={R.durWords} />
              <button type="button" onClick={() => setVi(vi + 1)} disabled={vi >= unit.values.length - 1} aria-label="Longer">+</button></span>
            <b className="dr-eng-durv">{R.durWords}</b>
            <div className="ti-seg is-small" role="radiogroup" aria-label="Unit">{E.units.map(u => <button key={u.key} type="button" role="radio" aria-checked={cfg.unit === u.key} className={cx('ti-seg-btn', cfg.unit === u.key && 'is-on')} onClick={() => setUnit(u.key)}>{drCap(u.pl)}</button>)}</div>
          </div></div>
        {cfg.world === 'present' && (
          <div className="dr-eng-row"><span className="dr-eng-l">The activity is…</span>
            <div className="ti-seg is-small" role="radiogroup" aria-label="Ending">{['still', 'stopped'].map(k => <button key={k} type="button" role="radio" aria-checked={(cfg.ending || 'still') === k} className={cx('ti-seg-btn', (cfg.ending || 'still') === k && 'is-on')} onClick={() => setCfg({ ending: k })}>{c.ending[k].label}<Uk show={ctx.showUk}>{` · ${c.ending[k].uk}`}</Uk></button>)}</div></div>
        )}
        <div className="dr-eng-row"><span className="dr-eng-l">{c.signals.label}</span>
          <div className="ti-seg is-small" role="radiogroup" aria-label="Time expression">
            {['for', 'since', 'none'].map(k => { const dis = k === 'since' && !R.sinceOk; return <button key={k} type="button" role="radio" aria-checked={R.signal === k} disabled={dis} title={dis ? 'Here SINCE needs a clear starting point with NOW as the reference point — try Present with hours or years.' : undefined} className={cx('ti-seg-btn', R.signal === k && 'is-on')} onClick={() => setCfg({ signal: k })}>{k === 'none' ? c.signals.none : k.toUpperCase()}</button>; })}
          </div></div>
      </div>
      <div className="dr-eng-out">
        <DrTimeline model={R.model} anim={anim} compact={compact} />
        <div className="dr-eng-sent" aria-live="polite">
          <p className="dr-eng-text">“{R.built.text}” <SpeakButton text={drSpeakText(R.built.text)} /></p>
          {R.short && <p className="ti-muted dr-eng-short">Natural: <b>{R.short}</b></p>}
          <DrStructure parts={R.built.parts} end={R.built.end} animKey={JSON.stringify(cfg)} />
          <p className="dr-eng-ref"><TiIcon name="target" size={14} /> {R.refExplain}</p>
          <Uk show={ctx.showUk} block>{R.uk}</Uk>
          {cfg.world === 'present' && (() => { const E2 = c.ending[(cfg.ending || 'still')]; return <p className="ti-muted dr-eng-note">Example: “{E2.example}” — {E2.context} {c.ending.note}<Uk show={ctx.showUk}>{` · ${E2.contextUk} ${c.ending.noteUk}`}</Uk></p>; })()}
          {R.signal === 'none' && <p className="ti-muted dr-eng-note">{c.signals.note}<Uk show={ctx.showUk}>{` · ${c.signals.noteUk}`}</Uk></p>}
        </div>
      </div>
    </div>
  );
}
function ScreenDrEngine({ screen, ctx }) {
  const c = screen.content || {};
  const S = ctx.sstate;
  const steps = usePfSteps(ctx, c.steps);
  const cfg = { ...DR_ENGINE_DEFAULT, ...(S.engine || {}) };
  const setCfg = (patch) => ctx.setS(p => ({ ...p, engine: { ...DR_ENGINE_DEFAULT, ...(p.engine || {}), ...patch } }));
  const ms = S.missions || {};
  const doneN = c.missions.filter(m => (ms[m.id] || {}).done).length;
  const allDone = doneN === c.missions.length;
  const mi = clamp(S.mi == null ? Math.max(0, c.missions.findIndex(m => !(ms[m.id] || {}).done)) : S.mi, 0, c.missions.length - 1);
  const M = c.missions[mi];
  const mst = ms[M.id] || {};
  useEffect(() => { if (allDone && !S.done) { ctx.setS(p => ({ ...p, done: true })); twPlay('win'); } }, [allDone]);
  const check = () => {
    const need = M.need; const bad = [];
    if (cfg.world !== need.world) bad.push('world');
    if (need.unit && cfg.unit !== need.unit) bad.push('unit');
    if (need.amount != null && cfg.amount !== need.amount) bad.push('amount');
    if (need.ending && (cfg.ending || 'still') !== need.ending && cfg.world === 'present') bad.push('ending');
    const ok = !bad.length;
    if (!mst.tries) drFirst(ctx, { id: `s03-${M.id}`, world: need.world, cat: 'engine' }, ok, { skill: 'understanding' });
    else if (ok) drFixed(ctx, `s03-${M.id}`);
    if (S.mi == null) ctx.setS(p => ({ ...p, mi }));
    setNested(ctx, 'missions', M.id, { ...mst, tries: (mst.tries || 0) + 1, done: ok || mst.done, bad, sentence: ok ? drEngineModel(drL(ctx), cfg).built.text : mst.sentence });
    twPlay(ok ? 'ok' : 'soft');
  };
  return (
    <DrFrame screen={screen} ctx={ctx} steps={steps.el} light={cfg.world === 'present' ? 'now' : cfg.world}>
      {steps.cur === 0 && (
        <section className="pf-step">
          <p className="ti-instructions">{c.intro}<Uk show={ctx.showUk} block>{c.introUk}</Uk></p>
          <DrEngine ctx={ctx} cfg={cfg} setCfg={setCfg} c={c} />
          <PfNext ok ctx={ctx} onClick={steps.next}>Duration missions</PfNext>
        </section>
      )}
      {steps.cur === 1 && (
        <section className="pf-step">
          <div className="dr-missions" role="tablist" aria-label="Missions">
            {c.missions.map((m, i) => <button key={m.id} type="button" role="tab" aria-selected={i === mi} className={cx('dr-mission-tab', i === mi && 'is-on', (ms[m.id] || {}).done && 'is-done')} onClick={() => ctx.setS(p => ({ ...p, mi: i }))}>{(ms[m.id] || {}).done && <TiIcon name="check" size={13} />} Mission {i + 1}</button>)}
          </div>
          <div className={cx('dr-mission', mst.done && 'is-done')}>
            <p className="dr-mission-t"><TiIcon name="target" size={16} /> {M.text}<Uk show={ctx.showUk} block>{M.textUk}</Uk></p>
            <div className="ti-ex-actions">
              {!mst.done && <TiButton variant="primary" icon="check" onClick={check}>Check my timeline</TiButton>}
              {ctx.revealAnswers && !mst.done && <span className="pf-note is-reveal"><TiIcon name="eye" size={14} /> {M.need.world} · {M.need.amount} {M.need.unit}{M.need.ending ? ` · ${M.need.ending}` : ''}</span>}
            </div>
            <div aria-live="polite">
              {mst.done && <div className="ti-feedback is-good"><div className="ti-feedback-title"><TiIcon name="check" size={16} /> Mission complete!</div>{mst.sentence && <p>“{mst.sentence}”</p>}</div>}
              {!mst.done && (mst.bad || []).length > 0 && (
                <div className="ti-feedback is-mid"><div className="ti-feedback-title"><TiIcon name="refresh" size={16} /> Not yet — adjust the engine.</div>
                  <ul className="dr-tips">{mst.bad.map(k => <li key={k}>{M.tips[k]}<Uk show={ctx.showUk}>{` · ${M.tipsUk[k]}`}</Uk></li>)}</ul></div>
              )}
            </div>
            {mst.done && mi < c.missions.length - 1 && <div className="ti-ex-actions"><TiButton size="sm" variant="primary" iconRight="right" onClick={() => ctx.setS(p => ({ ...p, mi: mi + 1 }))}>Next mission</TiButton></div>}
          </div>
          <DrEngine ctx={ctx} cfg={cfg} setCfg={setCfg} c={c} compact />
          {allDone && <DiscoveryBanner title={c.missionsDone} uk={c.missionsDoneUk} showUk={ctx.showUk} icon="bolt" tone="gold" />}
          <PfNext ok={allDone} ctx={ctx} onClick={ctx.next} need={`Complete all three missions (${doneN}/3).`}>Present Experiment</PfNext>
        </section>
      )}
    </DrFrame>
  );
}

/* ═══ Модулі-експерименти: спільне ══════════════════════════════ */
function DrModuleNext({ ok, ctx, need, children }) { return <PfNext ok={ok} ctx={ctx} onClick={ctx.next} need={need}>{children}</PfNext>; }
function DrSpeakingStep({ ctx, sp, stageKey = 'speaking' }) {
  return (
    <>
      <div className="dr-starters"><span className="ti-h4">Sentence starters</span>{sp.starters.map(x => <span key={x} className="pf-ex">{x}</span>)}</div>
      <DrTaskSet ctx={ctx} cat="speaking" world={sp.world} core={sp.core} stageKey={stageKey} stateKey="speak" />
      <p className="ti-muted"><TiIcon name="mic" size={14} /> {ctx.teacherMode ? 'Choose a student (indicator above) or let pairs ask each other.' : 'Answer aloud. Typing is optional. Pronunciation is not assessed.'}</p>
    </>
  );
}
const drAnyDone = (S, key) => Object.values(S[key] || {}).some(x => x && x.done);

/* ═══ 04 · PRESENT EXPERIMENT ══════════════════════════════════ */
function ScreenDrPresent({ screen, ctx }) {
  const c = screen.content || {};
  const S = ctx.sstate;
  const L = drL(ctx);
  const motion = usePfMotion();
  const steps = usePfSteps(ctx, c.steps);
  const ccqDone = pfAllDone(S, c.ccq, 'ccq');
  const tasksDone = drSetDone(ctx, c.tasks.cat, c.tasks.core, 'ppc');
  const speakOk = steps.reached >= 3 && (drAnyDone(S, 'speak') || ctx.teacherMode);
  const mod = usePfModuleDone(ctx, ccqDone && tasksDone && speakOk, 'now');
  const tlR = drEngineModel(L, { world: 'present', act: 'work', subj: 'She', unit: c.timeline.unit, amount: c.timeline.amount, ending: 'still', signal: 'for' });
  const tlModel = { ...tlR.model, bar: { ...tlR.model.bar, label: c.timeline.label } };
  return (
    <DrFrame screen={screen} ctx={ctx} steps={steps.el} light="now" restored={mod.flash && <PfRestored text={c.restored} zone="now" onDone={mod.close} />}>
      {steps.cur === 0 && (
        <section className="pf-step">
          <DrDialogue lines={c.dialogue} showUk={ctx.showUk} />
          <DrSay text={c.sentence.text} hl={c.sentence.hl} dur={c.sentence.dur} big />
          <DrTimeline model={tlModel} anim={motion.anim} />
          <DrCCQ ctx={ctx} items={c.ccq} world="present" reveal={c.reveal} />
          <PfNext ok={ccqDone} ctx={ctx} onClick={steps.next} need="Answer the three questions.">Grammar architecture</PfNext>
        </section>
      )}
      {steps.cur === 1 && (
        <section className="pf-step">
          <DrArchitecture a={c.architecture} ctx={ctx} />
          <PfNext ok={drSeenAllForms(S, c.architecture)} ctx={ctx} onClick={steps.next} need="Open all four sentence types (+ − ? How long).">Complete the experiment</PfNext>
        </section>
      )}
      {steps.cur === 2 && (
        <section className="pf-step">
          <DrTaskSet ctx={ctx} cat={c.tasks.cat} core={c.tasks.core} stageKey="ppc" title="Complete the experiment" titleUk="Заверши експеримент" />
          <PfNext ok={tasksDone} ctx={ctx} onClick={steps.next} need="Complete every task (Show answer also counts).">Real-life connection</PfNext>
        </section>
      )}
      {steps.cur === 3 && (
        <section className="pf-step">
          <DrSpeakingStep ctx={ctx} sp={c.speaking} />
          {S.done && <DrFragmentBanner text={c.restored} ctx={ctx} />}
          <DrModuleNext ok={ccqDone && tasksDone && speakOk} ctx={ctx} need={!tasksDone ? 'Finish “Complete the experiment” first.' : 'Answer at least one speaking card.'}>Past Experiment</DrModuleNext>
        </section>
      )}
    </DrFrame>
  );
}

/* ═══ 05 · PAST EXPERIMENT ═════════════════════════════════════ */
function drCaseModel(L, k) {
  const unit = k.unit === 'minutes' ? 'minutes' : 'hours';
  return drModel({ unit, world: 'past', start: { t: -k.amount, label: '' }, ref: { t: 0, label: k.refLabel, kind: 'past' }, now: { off: 'right' }, bar: { label: k.activity }, durLabel: k.durLabel || drDur(L, k.amount, unit), minPad: unit === 'minutes' ? 4 : 0.6, tick: unit === 'minutes' ? 10 : 1 });
}
function DrDetective({ d, ctx }) {
  const S = ctx.sstate; const st = S.match || {};
  const { anim } = usePfMotion();
  const value = st.value || {};
  const items = d.cases.map(k => ({ id: k.id, text: k.evidence }));
  const slots = d.cases.map(k => ({ id: `s-${k.id}`, label: k.result }));
  const answer = Object.fromEntries(d.cases.map(k => [`s-${k.id}`, k.id]));
  const results = st.results || {};
  const done = !!st.done;
  const set = (patch) => ctx.setS(p => ({ ...p, match: { ...(p.match || {}), ...patch } }));
  const full = slots.every(s => value[s.id]);
  const check = () => {
    const r = {}; slots.forEach(s => { if (value[s.id]) r[s.id] = value[s.id] === answer[s.id] ? 'ok' : 'bad'; });
    const allOk = slots.every(s => r[s.id] === 'ok');
    if (!st.checks) drFirst(ctx, { id: 's05-detective', world: 'past', cat: 'pastpc' }, allOk);
    else if (allOk) drFixed(ctx, 's05-detective');
    set({ results: r, checks: (st.checks || 0) + 1, done: allOk, how: allOk ? 'ok' : undefined });
    twPlay(allOk ? 'ok' : 'soft');
  };
  const bad = Object.values(results).filter(x => x === 'bad').length;
  const refQs = d.cases.map(k => ({ id: `rq-${k.id}`, k, prompt: d.refQuestion, promptUk: d.refQuestionUk,
    options: [{ id: 'now', text: 'NOW' }, { id: 'past', text: `In the past: “${k.refLabel}”` }, { id: 'future', text: 'In the future' }], answer: 'past',
    hint: 'The activity happened before this past situation.', hintUk: 'Дія відбувалася до цієї ситуації в минулому.',
    explanation: `The reference point is a past moment: ${k.refLabel}. “${k.evidence}” describes the activity up to that moment.`, explanationUk: 'Точка відліку — момент у минулому; Past Perfect Continuous описує дію до цього моменту.' }));
  return (
    <div className="dr-detective">
      <p className="ti-instructions">{d.prompt}<Uk show={ctx.showUk} block>{d.promptUk}</Uk></p>
      <div className="dr-case-pics" aria-hidden="true">{d.cases.map(k => <DrPic key={k.id} pic={k.pic} className="is-mini" noFx />)}</div>
      <p className="ti-muted pf-dnd-help"><TiIcon name="grip" size={14} /> Drag an evidence card onto a situation — or tap a card, then tap the situation.</p>
      <PfDropBoard items={items} slots={slots} value={value} results={results} locked={done} showUk={ctx.showUk} reveal={ctx.revealAnswers} answer={answer} label="Evidence"
        onChange={(v) => { const r = { ...results }; Object.keys(r).forEach(x => { if (r[x] === 'bad' && v[x] !== value[x]) delete r[x]; }); set({ value: v, results: r }); }} />
      <div className="ti-ex-actions">
        {!done && <TiButton variant="primary" icon="check" disabled={!full} onClick={check}>Check</TiButton>}
        {!done && (st.checks || 0) >= 1 && <TiButton size="sm" icon="hint" onClick={() => set({ hint: true })}>Hint</TiButton>}
        {!done && (st.checks || 0) >= 2 && <TiButton size="sm" icon="eye" onClick={() => set({ value: { ...answer }, results: Object.fromEntries(slots.map(s => [s.id, 'ok'])), done: true, how: 'shown' })}>Show answer</TiButton>}
        {!full && !done && <span className="ti-muted">Place all four cards, then check.</span>}
      </div>
      <div aria-live="polite">
        {!done && bad > 0 && <div className="ti-feedback is-mid"><div className="ti-feedback-title"><TiIcon name="refresh" size={16} /> {bad === 1 ? 'One match doesn’t explain the situation.' : `${bad} matches don’t explain the situations.`} Move the red cards.</div>{st.hint && <p><TiIcon name="hint" size={14} /> {d.hint}<Uk show={ctx.showUk}>{` · ${d.hintUk}`}</Uk></p>}</div>}
        {done && <div className={cx('ti-feedback', st.how === 'ok' ? 'is-good' : 'is-info')}><div className="ti-feedback-title"><TiIcon name={st.how === 'ok' ? 'check' : 'eye'} size={16} /> {st.how === 'ok' ? 'Case closed: every result has its story.' : 'Answer shown'}</div></div>}
      </div>
      {done && (
        <PfQSeq ctx={ctx} items={refQs} stateKey="refq" idPrefix="l05-past-" label="Case" tags={{ aspect: 'perfectContinuous', world: 'past' }}
          render={(q) => <span className="dr-qprompt"><b>“{q.k.result}”</b> ← “{q.k.evidence}”<br />{q.prompt}</span>}
          after={(q) => <DrTimeline model={drCaseModel(drL(ctx), q.k)} anim={anim} compact />} />
      )}
    </div>
  );
}
function ScreenDrPast({ screen, ctx }) {
  const c = screen.content || {};
  const S = ctx.sstate;
  const motion = usePfMotion();
  const steps = usePfSteps(ctx, c.steps);
  const ccqDone = pfAllDone(S, c.ccq, 'ccq');
  const refQsDone = c.detective.cases.every(k => qDone((S.refq || {})[`rq-${k.id}`]));
  const detDone = !!(S.match || {}).done && refQsDone;
  const tasksDone = drSetDone(ctx, c.tasks.cat, c.tasks.core, 'pastpc');
  const mod = usePfModuleDone(ctx, ccqDone && detDone && tasksDone, 'past');
  const T = c.timeline;
  const model = drModel({ unit: 'hours', world: 'past', start: { t: T.marks[0].h, label: T.marks[0].label }, ref: { t: T.marks[1].h, label: T.marks[1].label, kind: 'past' }, now: { off: 'right', sub: T.now }, bar: { label: T.bar }, durLabel: 'four hours' });
  return (
    <DrFrame screen={screen} ctx={ctx} steps={steps.el} light="past" restored={mod.flash && <PfRestored text={c.restored} zone="past" onDone={mod.close} />}>
      {steps.cur === 0 && (
        <section className="pf-step">
          <div className="dr-story">{c.story.map((l, i) => <p key={i} style={{ '--d': `${i * 0.2}s` }}>{l.en}<Uk show={ctx.showUk} block>{l.uk}</Uk></p>)}</div>
          <DrSay text={c.sentence.text} hl={c.sentence.hl} dur={c.sentence.dur} refHl={c.sentence.ref} big />
          <DrTimeline model={model} anim={motion.anim} />
          <ul className="dr-tl-legend">{T.marks.map(m => <li key={m.h}>{m.label}<Uk show={ctx.showUk}>{` · ${m.uk}`}</Uk></li>)}<li>{T.now}<Uk show={ctx.showUk}>{` · ${T.nowUk}`}</Uk></li></ul>
          <DrCCQ ctx={ctx} items={c.ccq} world="past" reveal={c.reveal} />
          <PfNext ok={ccqDone} ctx={ctx} onClick={steps.next} need="Answer the three questions.">Grammar architecture</PfNext>
        </section>
      )}
      {steps.cur === 1 && (
        <section className="pf-step">
          <DrArchitecture a={c.architecture} ctx={ctx} />
          <PfNext ok={drSeenAllForms(S, c.architecture)} ctx={ctx} onClick={steps.next} need="Open all three sentence types (+ − ?).">Reconstruct the past</PfNext>
        </section>
      )}
      {steps.cur === 2 && (
        <section className="pf-step">
          <DrDetective d={c.detective} ctx={ctx} />
          <PfNext ok={detDone} ctx={ctx} onClick={steps.next} need={!(S.match || {}).done ? 'Match all four cases.' : 'Find the reference point in every case.'}>Past grammar challenge</PfNext>
        </section>
      )}
      {steps.cur === 3 && (
        <section className="pf-step">
          <DrTaskSet ctx={ctx} cat={c.tasks.cat} core={c.tasks.core} stageKey="pastpc" title="Past grammar challenge" titleUk="Граматичний виклик: минуле" />
          {S.done && <DrFragmentBanner text={c.restored} ctx={ctx} />}
          <DrModuleNext ok={ccqDone && detDone && tasksDone} ctx={ctx} need="Complete every task.">Future Experiment</DrModuleNext>
        </section>
      )}
    </DrFrame>
  );
}

/* ═══ 06 · FUTURE EXPERIMENT ═══════════════════════════════════ */
function drPredictModel(L, m, amount, ok) {
  const years = m.unit === 'years';
  const s = years ? m.startY : m.startH, r = years ? m.refY : m.refH;
  const fmt = years ? (t) => String(t) : (t) => drClockMin(t * 60);
  return drModel({ unit: m.unit, world: 'future', start: { t: s, label: `start · ${fmt(s)}` }, ref: { t: r, label: fmt(r), kind: 'future' }, now: { t: years ? 2026 : Math.min(s, r) - 1 }, bar: { label: ok ? m.activity : '?' }, durLabel: ok ? drDur(L, amount, m.unit) : `? ${m.unit}` });
}
function DrPredict({ m, st = {}, onChange, ctx }) {
  const { anim } = usePfMotion();
  const amount = st.amount == null ? 1 : st.amount;
  const set = (patch) => onChange({ ...st, ...patch });
  const check = () => {
    const ok = amount === m.answer;
    if (!st.tries) drFirst(ctx, { id: `s06-${m.id}`, world: 'future', cat: 'fpc' }, ok, { skill: 'production' });
    else if (ok) drFixed(ctx, `s06-${m.id}`);
    set({ tries: (st.tries || 0) + 1, ok: ok || st.ok, bad: !ok });
    twPlay(ok ? 'ok' : 'soft');
  };
  const order = st.order || {};
  const done = !!st.ok && !!order.done;
  return (
    <article className={cx('dr-predict', done && 'is-done')}>
      <div className="dr-predict-facts">
        <span><small>Activity start</small><b>{m.start}</b></span>
        <span><small>Future reference point</small><b>{m.ref}</b></span>
        <span><small>Activity</small><b>{m.activity}</b></span>
      </div>
      <DrTimeline model={drPredictModel(drL(ctx), m, amount, !!st.ok)} anim={anim} compact className={st.ok ? 'is-accumulated' : ''} />
      {!st.ok && (
        <div className="dr-predict-row">
          <span className="ti-muted">How long will the activity have continued by {m.ref}?</span>
          <span className="dr-stepper"><button type="button" onClick={() => set({ amount: clamp(amount - 1, 1, 12), bad: false })} aria-label="Less">−</button><b aria-live="polite">{amount} {m.unit}</b><button type="button" onClick={() => set({ amount: clamp(amount + 1, 1, 12), bad: false })} aria-label="More">+</button></span>
          <TiButton variant="primary" size="sm" icon="check" onClick={check}>Check</TiButton>
          {ctx.revealAnswers && <span className="pf-note is-reveal"><TiIcon name="eye" size={14} /> {m.answer} {m.unit}</span>}
        </div>
      )}
      <div aria-live="polite">
        {st.bad && !st.ok && <div className="ti-feedback is-mid"><div className="ti-feedback-title"><TiIcon name="refresh" size={16} /> Count again: from {m.start} to {m.ref}.</div><Uk show={ctx.showUk} block>{`Порахуй ще раз: від ${m.start} до ${m.ref}.`}</Uk></div>}
        {st.ok && <div className="ti-feedback is-good"><div className="ti-feedback-title"><TiIcon name="check" size={16} /> {drCap(drDur(drL(ctx), m.answer, m.unit))} of accumulated time!</div></div>}
      </div>
      {st.ok && <DrOrder item={{ id: `${m.id}-o`, chips: m.chips, accept: m.accept, model: m.sentence }} st={order} label="Now build the sentence:" reveal={ctx.revealAnswers} showUk={ctx.showUk}
        onChange={(v) => set({ order: v })} />}
    </article>
  );
}
function ScreenDrFuture({ screen, ctx }) {
  const c = screen.content || {};
  const S = ctx.sstate;
  const motion = usePfMotion();
  const steps = usePfSteps(ctx, c.steps);
  const ccqDone = pfAllDone(S, c.ccq, 'ccq');
  const pm = S.pm || {};
  const missionsDone = c.missions.every(m => (pm[m.id] || {}).ok && ((pm[m.id] || {}).order || {}).done);
  const tasksDone = drSetDone(ctx, c.tasks.cat, c.tasks.core, 'fpc');
  const speakOk = steps.reached >= 3 && (drAnyDone(S, 'speak') || ctx.teacherMode);
  const mod = usePfModuleDone(ctx, ccqDone && missionsDone && tasksDone && speakOk, 'future');
  const T = c.timeline;
  const model = drModel({ unit: 'hours', world: 'future', start: { t: T.start, label: `${drClockMin(T.start * 60)} · testing starts` }, ref: { t: T.ref, label: `${drClockMin(T.ref * 60)} · completion`, kind: 'future' }, now: { t: T.now }, bar: { label: T.bar }, durLabel: 'six hours' });
  const pi = clamp(S.pi == null ? Math.max(0, c.missions.findIndex(m => !((pm[m.id] || {}).order || {}).done)) : S.pi, 0, c.missions.length - 1);
  const M = c.missions[pi];
  return (
    <DrFrame screen={screen} ctx={ctx} steps={steps.el} light="future" restored={mod.flash && <PfRestored text={c.restored} zone="future" onDone={mod.close} />}>
      {steps.cur === 0 && (
        <section className="pf-step">
          <div className="dr-console" role="status">{c.system.map(l => <p key={l}><TiIcon name="clock" size={14} /> {l}</p>)}</div>
          <DrDialogue lines={c.dialogue} showUk={ctx.showUk} />
          <DrTimeline model={model} anim={motion.anim} />
          <DrCCQ ctx={ctx} items={c.ccq} world="future" reveal={c.reveal} after={<>
            <p className="pf-note"><TiIcon name="sparkles" size={14} /> {c.frequency}<Uk show={ctx.showUk}>{` · ${c.frequencyUk}`}</Uk></p>
            <p className="pf-note"><TiIcon name="alert" size={14} /> {c.startNote}<Uk show={ctx.showUk}>{` · ${c.startNoteUk}`}</Uk> <button type="button" className="ti-link" onClick={() => { ctx.setLState('s03', p => ({ ...(p || {}), step: 0, engine: { ...DR_ENGINE_DEFAULT, ...((p || {}).engine || {}), world: 'future', unit: 'hours', amount: 5 } })); ctx.goToScreen('s03'); }}>See it in the Duration Engine</button></p>
          </>} />
          <PfNext ok={ccqDone} ctx={ctx} onClick={steps.next} need="Answer the three questions.">Grammar architecture</PfNext>
        </section>
      )}
      {steps.cur === 1 && (
        <section className="pf-step">
          <DrArchitecture a={c.architecture} ctx={ctx} />
          <PfNext ok={drSeenAllForms(S, c.architecture)} ctx={ctx} onClick={steps.next} need="Open all three sentence types (+ − ?).">Predict the duration</PfNext>
        </section>
      )}
      {steps.cur === 2 && (
        <section className="pf-step">
          <div className="dr-missions" role="tablist" aria-label="Predictions">
            {c.missions.map((m, i) => { const ok = (pm[m.id] || {}).ok && ((pm[m.id] || {}).order || {}).done; return <button key={m.id} type="button" role="tab" aria-selected={i === pi} className={cx('dr-mission-tab', i === pi && 'is-on', ok && 'is-done')} onClick={() => ctx.setS(p => ({ ...p, pi: i }))}>{ok && <TiIcon name="check" size={13} />} Mission {i + 1}</button>; })}
          </div>
          <DrPredict key={M.id} m={M} st={pm[M.id]} ctx={ctx} onChange={(v) => { if (S.pi == null) ctx.setS(p => ({ ...p, pi })); setNested(ctx, 'pm', M.id, v); }} />
          {((pm[M.id] || {}).order || {}).done && pi < c.missions.length - 1 && <div className="ti-ex-actions"><TiButton size="sm" variant="primary" iconRight="right" onClick={() => ctx.setS(p => ({ ...p, pi: pi + 1 }))}>Next mission</TiButton></div>}
          {missionsDone && <DrTaskSet ctx={ctx} cat={c.tasks.cat} core={c.tasks.core} stageKey="fpc" title="Negative and question practice" titleUk="Заперечення й питання" />}
          <PfNext ok={missionsDone && tasksDone} ctx={ctx} onClick={steps.next} need={!missionsDone ? 'Complete the three missions.' : 'Complete the practice tasks.'}>My future</PfNext>
        </section>
      )}
      {steps.cur === 3 && (
        <section className="pf-step">
          <DrSpeakingStep ctx={ctx} sp={c.speaking} />
          {S.done && <DrFragmentBanner text={c.restored} ctx={ctx} />}
          <DrModuleNext ok={ccqDone && missionsDone && tasksDone && speakOk} ctx={ctx} need="Answer at least one speaking card.">For or Since?</DrModuleNext>
        </section>
      )}
    </DrFrame>
  );
}

/* ═══ 07 · FOR OR SINCE? ═══════════════════════════════════════ */
function DrSignalLab({ d, ctx }) {
  const S = ctx.sstate;
  const { anim } = usePfMotion();
  const sel = S.fsSel || { kind: 'for', i: 0 };
  const tried = S.fsTried || [];
  const pick = (kind, i) => ctx.setS(p => ({ ...p, fsSel: { kind, i }, fsTried: Array.from(new Set([...(p.fsTried || []), kind])) }));
  const isFor = sel.kind === 'for';
  const ex = d[sel.kind].examples[sel.i];
  const amt = isFor ? (d.for.amounts || [])[sel.i] || 3 : 4;
  const model = drModel({ unit: 'abstract', world: 'present', start: { t: -amt, label: isFor ? '' : `since ${ex}` }, ref: { t: 0, label: 'NOW', kind: 'present' }, now: { t: 0 }, bar: { label: isFor ? `for ${ex}` : 'activity', ending: 'still' }, durLabel: isFor ? ex : '' });
  return (
    <div className="dr-signal">
      <div className="dr-signal-cols">
        {['for', 'since'].map(k => (
          <div key={k} className={cx('dr-signal-col', `is-${k}`, sel.kind === k && 'is-on')}>
            <h3 className="dr-signal-t">{d[k].title}<Uk show={ctx.showUk} block>{d[k].titleUk}</Uk></h3>
            <div className="pf-chips" role="group" aria-label={d[k].title}>
              {d[k].examples.map((x, i) => <button key={x} type="button" aria-pressed={sel.kind === k && sel.i === i} className={cx('ti-chip', sel.kind === k && sel.i === i && 'is-on')} onClick={() => pick(k, i)}>{k} {x}</button>)}
            </div>
            <p className="ti-muted">{d[k].show}</p>
          </div>
        ))}
      </div>
      <DrTimeline model={model} anim={anim} compact highlight={isFor ? 'interval' : 'start'} showLookBack={false} caption={isFor ? `FOR ${ex}: the highlighted interval is the length of the activity.` : `SINCE ${ex}: the highlighted point is where the activity started.`} />
      <ul className="dr-main">{d.main.map((m, i) => <li key={i}>{m.en}<Uk show={ctx.showUk} block>{m.uk}</Uk></li>)}</ul>
      <div className="dr-examples is-cols">{Object.entries(d.example).map(([k, x]) => <p key={k}><DrMarked text={x} /> <SpeakButton text={drSpeakText(x)} /></p>)}</div>
      {tried.length < 2 && <p className="ti-muted"><TiIcon name="target" size={14} /> Try at least one FOR example and one SINCE example.</p>}
    </div>
  );
}
function DrSorter({ s, ctx }) {
  const S = ctx.sstate; const st = S.sort || {};
  const mode = st.mode || 'instant';
  const place = st.place || {};
  const res = st.res || {};
  const [sel, setSel] = useState(null);
  const [drag, setDrag] = useState(null);
  const [msg, setMsg] = useState(null);
  const set = (patch) => ctx.setS(p => ({ ...p, sort: { ...(p.sort || {}), ...patch } }));
  const item = (id) => s.items.find(x => x.id === id);
  const allOk = s.items.every(x => res[x.id] === 'ok');
  const logId = (id) => `s07-sort-${id}`;
  const put = (id, bin) => {
    if (res[id] === 'ok') return;
    setSel(null);
    if (mode === 'instant') {
      const ok = item(id).bin === bin;
      drFirst(ctx, { id: logId(id), world: 'present', cat: 'forsince' }, ok, { logId: logId(id) });
      if (ok) { if (((ctx.lstate._log || {})[logId(id)] || {}).first === false) drFixed(ctx, logId(id)); set({ place: { ...place, [id]: bin }, res: { ...res, [id]: 'ok' } }); setMsg({ ok: true, t: `“${item(id).text}” → ${bin.toUpperCase()}` }); twPlay('ok'); }
      else { setMsg({ ok: false, t: item(id).bin === 'for' ? `“${item(id).text}” is a period of time (How long?) → FOR.` : `“${item(id).text}” is a starting point (From when?) → SINCE.` }); twPlay('soft'); }
    } else {
      const r = { ...res }; delete r[id];
      set({ place: { ...place, [id]: bin }, res: r }); setMsg(null);
    }
  };
  const unplace = (id) => { if (res[id] === 'ok') return; const p2 = { ...place }; delete p2[id]; const r = { ...res }; delete r[id]; set({ place: p2, res: r }); };
  const checkAll = () => {
    const r = { ...res };
    s.items.forEach(x => { if (!place[x.id]) return; const ok = place[x.id] === x.bin; drFirst(ctx, { id: logId(x.id), world: 'present', cat: 'forsince' }, ok, { logId: logId(x.id) }); if (ok && ((ctx.lstate._log || {})[logId(x.id)] || {}).first === false) drFixed(ctx, logId(x.id)); r[x.id] = ok ? 'ok' : 'bad'; });
    set({ res: r, checks: (st.checks || 0) + 1 });
    twPlay(s.items.every(x => r[x.id] === 'ok') ? 'win' : 'soft');
  };
  useEffect(() => { if (allOk && !st.done) set({ done: true }); }, [allOk]);
  const pool = s.items.filter(x => !place[x.id] || (mode === 'instant' && res[x.id] !== 'ok' && !place[x.id]));
  const onDown = (e, id) => { if (e.button > 0 || res[id] === 'ok') return; try { e.currentTarget.setPointerCapture(e.pointerId); } catch (x) {} setDrag({ id, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, moved: false }); };
  const onMove = (e) => { if (!drag) return; setDrag(d => d && ({ ...d, x: e.clientX, y: e.clientY, moved: d.moved || Math.hypot(e.clientX - d.x0, e.clientY - d.y0) > 6 })); };
  const onUp = (e) => {
    if (!drag) return;
    if (drag.moved) { const el = document.elementFromPoint(e.clientX, e.clientY); const b = el && el.closest && el.closest('[data-dr-bin]'); if (b) put(drag.id, b.getAttribute('data-dr-bin')); else if (el && el.closest && el.closest('[data-dr-pool]')) unplace(drag.id); }
    setDrag(null);
  };
  const chip = (x) => res[x.id] === 'ok' ? (
    <span key={x.id} className="dr-chip is-sig is-ok is-static">{x.text}<TiIcon name="check" size={13} /><span className="ti-sr-only"> — correct</span></span>
  ) : (
    <button key={x.id} type="button" className={cx('dr-chip is-sig', sel === x.id && 'is-sel', res[x.id] === 'ok' && 'is-ok', res[x.id] === 'bad' && 'is-bad', drag && drag.id === x.id && drag.moved && 'is-ghosted', ctx.revealAnswers && !res[x.id] && `is-rev-${x.bin}`)}
      aria-pressed={sel === x.id} disabled={res[x.id] === 'ok'}
      onPointerDown={(e) => onDown(e, x.id)} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={() => setDrag(null)}
      onClick={() => { if (drag && drag.moved) return; setSel(sel === x.id ? null : x.id); }}>
      {x.text}{res[x.id] === 'ok' && <TiIcon name="check" size={13} />}{res[x.id] === 'bad' && <TiIcon name="x" size={13} />}
    </button>
  );
  return (
    <div className="dr-sorter" data-ti-keys>
      <p className="ti-instructions">{s.prompt}<Uk show={ctx.showUk} block>{s.promptUk}</Uk></p>
      <div className="ti-seg is-small" role="radiogroup" aria-label="Feedback mode">
        {Object.entries(s.modes).map(([k, l]) => <button key={k} type="button" role="radio" aria-checked={mode === k} className={cx('ti-seg-btn', mode === k && 'is-on')} onClick={() => set({ mode: k })}>{l}</button>)}
      </div>
      <p className="ti-muted pf-dnd-help"><TiIcon name="grip" size={14} /> Drag a signal into FOR or SINCE — or tap a signal, then tap a box.</p>
      <div className={cx('dr-sort-pool', !pool.length && 'is-empty')} data-dr-pool onClick={() => { if (sel && place[sel] && res[sel] !== 'ok') unplace(sel); }}>
        {pool.length ? pool.map(chip) : <span className="ti-muted">All signals sorted.</span>}
      </div>
      <div className="dr-bins">
        {s.bins.map(b => (
          <div key={b.id} role="button" tabIndex={0} data-dr-bin={b.id} className={cx('dr-bin', `is-${b.id}`, sel && 'is-armed')} aria-label={`${b.label}: ${b.sub}`}
            onClick={() => { if (sel) put(sel, b.id); }} onKeyDown={(e) => { if ((e.key === 'Enter' || e.key === ' ') && sel) { e.preventDefault(); put(sel, b.id); } }}>
            <div className="dr-bin-h"><b>{b.label}</b><span>{b.sub}<Uk show={ctx.showUk}>{` · ${b.uk}`}</Uk></span></div>
            <div className="dr-bin-items">{s.items.filter(x => place[x.id] === b.id).map(chip)}</div>
          </div>
        ))}
      </div>
      <div aria-live="polite">
        {msg && mode === 'instant' && <p className={cx('pf-note', msg.ok && 'is-ok')}><TiIcon name={msg.ok ? 'check' : 'refresh'} size={14} /> {msg.t}</p>}
        {allOk && <div className="ti-feedback is-good"><div className="ti-feedback-title"><TiIcon name="check" size={16} /> All twelve signals sorted!</div></div>}
      </div>
      {mode === 'all' && !allOk && <div className="ti-ex-actions"><TiButton variant="primary" icon="check" disabled={!s.items.every(x => place[x.id])} onClick={checkAll}>Check all</TiButton>{Object.values(res).some(v => v === 'bad') && <span className="ti-muted">Move the red signals and check again.</span>}</div>}
    </div>
  );
}
function ScreenDrForSince({ screen, ctx }) {
  const c = screen.content || {};
  const S = ctx.sstate;
  const steps = usePfSteps(ctx, c.steps);
  const tried = (S.fsTried || []).length >= 2;
  const sortDone = !!(S.sort || {}).done;
  const tasksDone = drSetDone(ctx, c.tasks.cat, c.tasks.core, 'forsince');
  const ok = tried && sortDone && tasksDone;
  useEffect(() => { if (ok && !S.done) ctx.setS(p => ({ ...p, done: true })); }, [ok]);
  return (
    <DrFrame screen={screen} ctx={ctx} steps={steps.el} light="duration">
      {steps.cur === 0 && <section className="pf-step"><DrSignalLab d={c.discovery} ctx={ctx} /><PfNext ok={tried} ctx={ctx} onClick={steps.next} need="Try a FOR and a SINCE example.">Time signal sorter</PfNext></section>}
      {steps.cur === 1 && <section className="pf-step"><DrSorter s={c.sorter} ctx={ctx} /><PfNext ok={sortDone} ctx={ctx} onClick={steps.next} need="Sort all twelve signals.">Repair the time signals</PfNext></section>}
      {steps.cur === 2 && <section className="pf-step"><DrTaskSet ctx={ctx} cat={c.tasks.cat} core={c.tasks.core} stageKey="forsince" title="Repair the time signals" titleUk="Виправ сигнали часу" /><PfNext ok={ok} ctx={ctx} onClick={ctx.next} need="Complete every sentence.">Result vs Process</PfNext></section>}
    </DrFrame>
  );
}

/* ═══ 08 · RESULT VS PROCESS ═══════════════════════════════════ */
function DrBattleSide({ side, which, pic, ctx, anim }) {
  return (
    <article className={cx('dr-bside', `is-${which}`)}>
      <div className="dr-bside-k">{which === 'a' ? 'Perfect · result' : 'Perfect Continuous · process'}</div>
      <DrPic pic={pic} />
      <DrSay text={side.text} hl={side.hl} />
      {which === 'a' && side.count && !(pic && pic.fx && pic.fx.count) ? <div className={cx('dr-count', anim && 'is-anim')} aria-label={`Completed quantity: ${side.count}`}>{Array.from({ length: Math.min(side.count, 10) }, (_, i) => <span key={i} style={{ '--i': i }}><TiIcon name="check" size={12} /></span>)}<b>{side.count}</b></div> : null}
      {which === 'b' && <div className={cx('dr-flow', anim && 'is-anim')} aria-hidden="true"><span /></div>}
      <p className="dr-focus"><b>Focus:</b> {side.focus}<Uk show={ctx.showUk}>{` · ${side.focusUk}`}</Uk></p>
    </article>
  );
}
function DrBattle({ pairs, ctx }) {
  const S = ctx.sstate;
  const { anim } = usePfMotion();
  const pi = clamp(S.bp || 0, 0, pairs.length - 1);
  const P = pairs[pi];
  const side = S.bside || 'a';
  const seen = S.bseen || [pairs[0].id];
  const open = (i) => ctx.setS(p => ({ ...p, bp: i, bside: 'a', bseen: Array.from(new Set([...(p.bseen || [pairs[0].id]), pairs[i].id])) }));
  return (
    <div className={cx('dr-battle', ctx.focus && 'is-seq')}>
      <div className="dr-cardtabs" role="tablist" aria-label="Pairs">
        {pairs.map((x, i) => <button key={x.id} type="button" role="tab" aria-selected={i === pi} className={cx('dr-cardtab', i === pi && 'is-on', seen.includes(x.id) && 'is-done')} onClick={() => open(i)}><TiIcon name={x.icon} size={14} /> {x.theme}</button>)}
      </div>
      {ctx.focus ? (
        <>
          <div className="ti-seg is-small" role="radiogroup" aria-label="Sentence">
            {['a', 'b'].map(k => <button key={k} type="button" role="radio" aria-checked={side === k} className={cx('ti-seg-btn', side === k && 'is-on')} onClick={() => ctx.setS(p => ({ ...p, bside: k }))}>{k === 'a' ? 'A · Perfect' : 'B · Perfect Continuous'}</button>)}
          </div>
          <DrBattleSide key={`${P.id}-${side}`} side={P[side]} which={side} pic={side === 'a' ? P.pic : P.picB} ctx={ctx} anim={anim} />
          {side === 'a' && <div className="ti-ex-actions"><TiButton size="sm" variant="primary" iconRight="right" onClick={() => ctx.setS(p => ({ ...p, bside: 'b' }))}>Compare with B</TiButton></div>}
          {side === 'b' && pi < pairs.length - 1 && <div className="ti-ex-actions"><TiButton size="sm" variant="primary" iconRight="right" onClick={() => open(pi + 1)}>Next pair</TiButton></div>}
        </>
      ) : (
        <>
          <div className="dr-bpair" key={P.id}>
            <DrBattleSide side={P.a} which="a" pic={P.pic} ctx={ctx} anim={anim} />
            <span className="dr-vs" aria-hidden="true">vs</span>
            <DrBattleSide side={P.b} which="b" pic={P.picB} ctx={ctx} anim={anim} />
          </div>
          {pi < pairs.length - 1 && <div className="ti-ex-actions"><TiButton size="sm" variant="primary" iconRight="right" onClick={() => open(pi + 1)}>Next pair</TiButton></div>}
        </>
      )}
    </div>
  );
}
function ScreenDrFocus({ screen, ctx }) {
  const c = screen.content || {};
  const S = ctx.sstate;
  const steps = usePfSteps(ctx, c.steps);
  const pairsSeen = c.pairs.every(p => (S.bseen || [c.pairs[0].id]).includes(p.id));
  const tasksDone = drSetDone(ctx, c.tasks.cat, c.tasks.core, 'focus');
  const bothOk = qDone((S.q || {})[c.both.question.id]);
  const statOk = qDone((S.q || {})[c.stative.check.id]);
  const ok = tasksDone && bothOk && statOk;
  useEffect(() => { if (ok && !S.done) ctx.setS(p => ({ ...p, done: true })); }, [ok]);
  const sv = S.sv || {};
  const q1 = c.both.question, q2 = c.stative.check;
  const shape = (q) => ({ ...q, explanation: ctx.hideExplanation ? null : q.explanation, explanationUk: ctx.hideExplanation ? null : q.explanationUk });
  return (
    <DrFrame screen={screen} ctx={ctx} steps={steps.el} light="duration">
      {steps.cur === 0 && <section className="pf-step"><DrBattle pairs={c.pairs} ctx={ctx} /><PfNext ok={pairsSeen} ctx={ctx} onClick={steps.next} need={`Open all five pairs (${(S.bseen || [1]).length}/5).`}>Choose your focus</PfNext></section>}
      {steps.cur === 1 && <section className="pf-step"><DrTaskSet ctx={ctx} cat={c.tasks.cat} core={c.tasks.core} stageKey="focus" title="Choose your focus" titleUk="Обери свій фокус" /><PfNext ok={tasksDone} ctx={ctx} onClick={steps.next} need="Complete every task.">Both can be correct</PfNext></section>}
      {steps.cur === 2 && (
        <section className="pf-step">
          <div className="dr-both">{c.both.sentences.map(x => <DrSay key={x.text} text={x.text} hl={x.hl} big />)}</div>
          <DiscoveryQuestion q={shape(q1)} st={(S.q || {})[q1.id]} reveal={ctx.revealAnswers} showUk={ctx.showUk}
            onFirst={(okk) => drFirst(ctx, { id: 's08-both', world: 'present', cat: 'focus' }, okk)} onChange={(v) => setNested(ctx, 'q', q1.id, v)} />
          {bothOk && <>
            <div className="dr-both is-small">{c.both.more.map(m => <React.Fragment key={m.a}><p><DrMarked text={m.a} /></p><p><DrMarked text={m.b} /></p></React.Fragment>)}</div>
            <DiscoveryBanner title={c.both.lesson} uk={c.both.lessonUk} showUk={ctx.showUk} icon="eye" tone="gold" />
          </>}
          <PfNext ok={bothOk} ctx={ctx} onClick={steps.next} need="Answer the question.">Not every verb…</PfNext>
        </section>
      )}
      {steps.cur === 3 && (
        <section className="pf-step">
          <div className="dr-stative-alert" role="note"><TiIcon name="alert" size={20} /><b>{c.stative.title}</b><Uk show={ctx.showUk} block>{c.stative.titleUk}</Uk></div>
          <div className="pf-chips">{c.stative.verbs.map(v => <span key={v} className="ti-chip is-static">{v}</span>)}</div>
          {c.stative.pairs.map(p => (
            <div key={p.id} className="dr-svpair">
              <p className="dr-wrong"><span className="dr-mark is-bad" aria-label="Incorrect">✗</span> <s>{p.wrong}</s> <small className="ti-muted">{c.stative.wrongLabel}</small></p>
              {sv[p.id] ? <p className="dr-right"><span className="dr-mark is-ok" aria-label="Correct">✓</span> <DrMarked text={p.right} /> <SpeakButton text={drSpeakText(p.right)} /></p>
                : <TiButton size="sm" icon="eye" onClick={() => setNested(ctx, 'sv', p.id, true)}>Show the correct sentence</TiButton>}
            </div>
          ))}
          <p className="dr-core">{c.stative.explain}<Uk show={ctx.showUk} block>{c.stative.explainUk}</Uk></p>
          <DiscoveryQuestion q={shape(q2)} st={(S.q || {})[q2.id]} reveal={ctx.revealAnswers} showUk={ctx.showUk}
            onFirst={(okk) => drFirst(ctx, { id: 's08-stative', world: 'present', cat: 'focus' }, okk)} onChange={(v) => setNested(ctx, 'q', q2.id, v)} />
          <details className="dr-adv">
            <summary><TiIcon name="sparkles" size={14} /> {c.stative.advanced.title} <small className="ti-muted">· optional (B2)</small></summary>
            <p>{c.stative.advanced.text}<Uk show={ctx.showUk} block>{c.stative.advanced.textUk}</Uk></p>
            <ul>{c.stative.advanced.examples.map(x => <li key={x.text}><DrMarked text={x.text} /> — <span className="ti-muted">{x.note}</span><Uk show={ctx.showUk}>{` · ${x.noteUk}`}</Uk></li>)}</ul>
            <p className="ti-muted">{c.stative.advanced.more}<Uk show={ctx.showUk} block>{c.stative.advanced.moreUk}</Uk></p>
          </details>
          <PfNext ok={ok} ctx={ctx} onClick={ctx.next} need={!tasksDone ? 'Finish “Choose your focus”.' : 'Answer the check question.'}>Timeline Repair</PfNext>
        </section>
      )}
    </DrFrame>
  );
}

/* ═══ 09 · TIMELINE REPAIR ═════════════════════════════════════ */
function ScreenDrRepair({ screen, ctx }) {
  const c = screen.content || {};
  const S = ctx.sstate;
  const L = drL(ctx);
  const steps = usePfSteps(ctx, c.steps);
  const mode = S.mode || 'guided';
  useEffect(() => { if (!S.seed) ctx.setS(p => ({ ...p, seed: p.seed || Math.random().toString(36).slice(2, 8) })); }, []);
  const errDone = drSetDone(ctx, c.errors.cat, c.errors.core, 'repair', 'errs');
  const refDone = drSetDone(ctx, c.refs.cat, c.refs.core, 'repair', 'refs');
  useEffect(() => { if (errDone && refDone && !S.done) { ctx.setS(p => ({ ...p, done: true })); twPlay('win'); } }, [errDone && refDone]);
  // Звіт: точність першої спроби й найчастіший тип помилки (з логу уроку)
  const log = ctx.lstate._log || {};
  const errIds = Object.keys(S.errs || {});
  const tried = errIds.filter(id => log[id] && log[id].first != null);
  const firstOk = tried.filter(id => log[id].first).length;
  const miss = {}; tried.forEach(id => { if (!log[id].first) { const it = drItem(L, id); if (it) miss[it.ecat] = (miss[it.ecat] || 0) + 1; } });
  const common = Object.keys(miss).sort((a, b) => miss[b] - miss[a])[0];
  return (
    <DrFrame screen={screen} ctx={ctx} steps={steps.el} light="duration">
      {steps.cur === 0 && (
        <section className="pf-step">
          <div className="pf-repair-modes ti-seg" role="radiogroup" aria-label="Repair mode">
            {c.modes.map(m => <button key={m.id} type="button" role="radio" aria-checked={mode === m.id} className={cx('ti-seg-btn', mode === m.id && 'is-on')} onClick={() => ctx.setS(p => ({ ...p, mode: m.id }))}>{m.label} <small>· {m.desc}</small><Uk show={ctx.showUk}>{` · ${m.descUk}`}</Uk></button>)}
          </div>
          <DrTaskSet ctx={ctx} cat={c.errors.cat} core={c.errors.core} stageKey="repair" stateKey="errs" mode={mode} ehints={c.ehints} fb={c.feedback} shuffleSeed={S.seed || 'base'} />
          <div className="ti-ex-actions"><TiButton size="sm" icon="shuffle" onClick={() => ctx.setS(p => ({ ...p, seed: Math.random().toString(36).slice(2, 8), errsI: 0 }))}>New order</TiButton></div>
          {errDone && (
            <section className="pf-stats" aria-label="Repair report">
              <h3 className="ti-h3"><TiIcon name="award" size={17} /> Repair report</h3>
              <div className="pf-stats-grid">
                <div><b>{tried.length ? Math.round((firstOk / tried.length) * 100) : 0}%</b><span>First-attempt accuracy ({firstOk} / {tried.length})</span></div>
                <div><b>{common ? c.ecats[common].en : 'None'}</b><span>Most common error type{common ? <Uk show={ctx.showUk}>{` · ${c.ecats[common].uk}`}</Uk> : ''}</span></div>
              </div>
            </section>
          )}
          <PfNext ok={errDone} ctx={ctx} onClick={steps.next} need="Repair every sentence (Show answer also counts).">Find the reference point</PfNext>
        </section>
      )}
      {steps.cur === 1 && (
        <section className="pf-step">
          <p className="ti-instructions">{c.refIntro}<Uk show={ctx.showUk} block>{c.refIntroUk}</Uk></p>
          <DrTaskSet ctx={ctx} cat={c.refs.cat} core={c.refs.core} stageKey="repair" stateKey="refs" />
          <PfNext ok={errDone && refDone} ctx={ctx} onClick={ctx.next} need={!errDone ? 'Finish the error detection first.' : 'Find every reference point.'}>The Final Experiment</PfNext>
        </section>
      )}
    </DrFrame>
  );
}

/* ═══ 10 · THE FINAL EXPERIMENT ════════════════════════════════ */
function drFinalSet(L, prev, first) {
  const types = L.finalTypes || [];
  const pool = L.bank.final || [];
  const pickFor = (ft, canon) => { const vs = pool.filter(x => x.ft === ft); if (canon) return (vs.find(x => /a$/.test(x.id)) || vs[0]).id; return vs[Math.floor(Math.random() * vs.length)].id; };
  let set = types.map(t => pickFor(t.id, first));
  if (!first && prev && prev.join() === set.join()) { const k = Math.floor(Math.random() * types.length); const vs = pool.filter(x => x.ft === types[k].id); const alt = vs.find(x => x.id !== set[k]); if (alt) set[k] = alt.id; }
  return set;
}
function drFinalScore(set, a) { return set.filter(id => (a[id] || {}).first === true).length; }
function DrFinalQ({ item, st = {}, setA, fbEach, ctx, record }) {
  const answered = st.first != null;
  if (item.type === 'choice') {
    const tries = st.tries || [];
    const solved = tries.includes(item.answer);
    const choose = (id) => {
      if (fbEach) {
        if (solved) return;
        const ok = id === item.answer;
        if (!answered) record(ok, { pick: id });
        else if (ok && st.first === false) drFixed(ctx, item.id);
        setA(p => ({ ...p, tries: [...(p.tries || []), id], first: p.first != null ? p.first : ok, pick: p.pick || id, corrected: p.corrected || (ok && p.first === false) }));
        twPlay(ok ? 'ok' : 'soft');
      } else setA(p => ({ ...p, pick: id }));
    };
    return (
      <div className="pf-cq">
        {item.ctx && <p className="dr-ctx-line"><TiIcon name="target" size={14} /> {item.ctx}<Uk show={ctx.showUk} block>{item.ctxUk}</Uk></p>}
        {item.sentence && <p className="pf-qsent is-big">“{item.sentence}” <SpeakButton text={drSpeakText(item.sentence)} /></p>}
        <p className="pf-qprompt">{item.signal ? item.prompt.replace('___', '_____') : item.prompt}</p>
        <div className="ti-dq-options" role="group" aria-label={item.prompt} data-ti-keys>
          {item.options.map(o => {
            const mine = fbEach ? tries.includes(o.id) : st.pick === o.id; const isAns = o.id === item.answer;
            return (
              <button key={o.id} type="button" disabled={fbEach ? (solved || (tries.includes(o.id))) : !!st.locked} className={cx('ti-option', fbEach && mine && (isAns ? 'is-right' : 'is-wrong'), !fbEach && mine && 'is-picked', fbEach && solved && isAns && 'is-answer', ctx.revealAnswers && isAns && 'is-answer')} onClick={() => choose(o.id)} aria-pressed={!fbEach ? mine : undefined}>
                {o.key && <span className="ti-option-key" aria-hidden="true">{o.key}</span>}<span className="ti-option-text">{o.text}</span>
              </button>
            );
          })}
        </div>
        {fbEach && answered && (
          <div className={cx('ti-feedback', solved ? (st.first ? 'is-good' : 'is-info') : 'is-mid')} aria-live="polite">
            <div className="ti-feedback-title"><TiIcon name={solved ? 'check' : 'refresh'} size={16} /> {solved ? (st.first ? 'Correct!' : 'Corrected — well done.') : 'Not quite. Think again — or move on; you can review it later.'}</div>
            {solved && !ctx.hideExplanation && <p>{item.why}</p>}{solved && <Uk show={ctx.showUk} block>{item.whyUk}</Uk>}
          </div>
        )}
      </div>
    );
  }
  if (item.type === 'gap') {
    const g = st.gap || {};
    const onChange = (v) => {
      setA(p => ({ ...p, gap: v, vals: v.vals }));
      if (fbEach && v.done && v.how === 'ok' && st.first === false) { setA(p => ({ ...p, corrected: true })); drFixed(ctx, item.id); }
    };
    if (fbEach) {
      return <PfGapItem item={item} st={g} reveal={ctx.revealAnswers} showUk={ctx.showUk} hideExpl={ctx.hideExplanation} ladder={drLadder(ctx, item)} msgs={DR_MSGS}
        onFirst={(ok) => record(ok, {})} onChange={onChange} />;
    }
    const parts = String(item.template).split(/\{(\d)\}/);
    const vals = st.vals || [];
    return (
      <p className="pf-gap-s"><span className="pf-gap-line">
        {parts.map((p, i) => i % 2 === 0 ? <React.Fragment key={i}>{p}</React.Fragment>
          : <input key={i} className="pf-gap-in" style={{ width: `${Math.max(9, ...item.gaps[Number(p)].map(x => x.length)) + 2}ch` }} value={vals[Number(p)] || ''} disabled={!!st.locked} aria-label={`Gap (${item.verb})`} autoComplete="off" spellCheck="false"
              onChange={(e) => { const n = [...vals]; n[Number(p)] = e.target.value; setA(q => ({ ...q, vals: n })); }} />)}
        {item.verb && <span className="pf-gap-verb"> ({item.verb})</span>}
      </span></p>
    );
  }
  if (item.type === 'order') {
    const o = st.order || {};
    return <DrOrder item={item} st={o} saveOnly={!fbEach} locked={!!st.locked} reveal={ctx.revealAnswers} showUk={ctx.showUk} hideExpl={ctx.hideExplanation}
      onFirst={(ok) => { if (fbEach) record(ok, {}); }}
      onChange={(v) => { if (fbEach && v.done && v.how === 'ok' && st.first === false) drFixed(ctx, item.id); setA(p => ({ ...p, order: v, corrected: p.corrected || (fbEach && v.done && v.how === 'ok' && p.first === false) })); }} />;
  }
  return null;
}
function drFinalAnswered(item, st, fbEach) {
  if (!st) return false;
  if (fbEach) return st.first != null || (item.type === 'order' && st.order && st.order.how === 'shown');
  if (item.type === 'choice') return !!st.pick;
  if (item.type === 'gap') return item.gaps.every((_, i) => String((st.vals || [])[i] || '').trim());
  if (item.type === 'order') return !!(st.order && st.order.done);
  return false;
}
function drFinalCorrect(item, st) {
  if (item.type === 'choice') return st.pick === item.answer;
  if (item.type === 'gap') return item.gaps.every((acc, i) => pfMatch((st.vals || [])[i], acc));
  if (item.type === 'order') { const pl = (st.order || {}).placed || []; const j = pl.map(i => item.chips[i]).join(' '); return (item.accept || []).some(a => drNormOrder(a) === drNormOrder(j)); }
  return false;
}
function drFinalYour(item, st = {}) {
  if (item.type === 'choice') { const o = item.options.find(x => x.id === (st.pick || (st.tries || [])[0])); return o ? o.text : '—'; }
  if (item.type === 'gap') return (st.vals || (st.gap || {}).vals || []).join(' / ') || '—';
  if (item.type === 'order') { const pl = ((st.order || {}).placed) || []; return pl.map(i => item.chips[i]).join(' ') || '—'; }
  return '—';
}
const drFinalRight = (item) => item.type === 'choice' ? (item.options.find(o => o.id === item.answer) || {}).text : item.type === 'gap' ? item.gaps.map(g => g[0]).join(' / ') : item.model;

function DrRestoration({ c, ctx, onDone }) {
  const { anim } = usePfMotion();
  const S = ctx.sstate;
  const lines = c.restoration;
  const [shown, setShown] = useState(() => (S.restored || !anim) ? lines.length + 1 : 0);
  useEffect(() => {
    if (shown <= lines.length) { const t = setTimeout(() => setShown(n => n + 1), shown === 0 ? 900 : 800); return () => clearTimeout(t); }
    if (!S.restored) { ctx.setS(p => ({ ...p, restored: true })); twPlay('win'); }
  }, [shown]);
  const merged = shown >= 1;
  return (
    <section className={cx('dr-restore', merged && 'is-merged', !anim && 'is-still')} aria-label="System restoration">
      <PfBackdrop bd={c.backdrop} big restored={3} className="dr-restore-bd">
        <div className="dr-frags" aria-hidden="true">{['past', 'now', 'future'].map((k, i) => <span key={k} className={cx('dr-frag', `is-${k}`)} style={{ '--i': i }} />)}<span className="dr-core-glow" /></div>
        <div className="pf-console is-sync" role="status" aria-label="Chrono Compass">
          <div className="pf-console-h"><TiIcon name="compass" size={15} /> Chrono Compass</div>
          <ul>{lines.slice(0, Math.max(0, shown - 1 + (shown > lines.length ? 1 : 0))).map((l, i) => <li key={i} className="pf-console-row is-online"><span>{l}</span></li>)}</ul>
        </div>
      </PfBackdrop>
      {shown <= lines.length && <button type="button" className="ti-link" onClick={() => setShown(lines.length + 1)}>Skip animation</button>}
      {shown > lines.length && <><DrDialogue lines={c.finalAlex} showUk={ctx.showUk} />
        <div className="ti-ex-actions ti-center"><TiButton variant="primary" size="lg" iconRight="next" onClick={onDone}>See the complete Tense Matrix</TiButton></div></>}
    </section>
  );
}
function ScreenDrFinal({ screen, ctx }) {
  const c = screen.content || {};
  const S = ctx.sstate;
  const L = drL(ctx);
  const [review, setReview] = useState(false);
  const [view, setView] = useState(S.finished && !S.restored ? 'results' : null);
  const fbEach = (S.fb || 'each') === 'each';
  const run = S.run || 1;
  const set = S.set || drFinalSet(L, null, true);
  const a = S.a || {};
  const i = clamp(S.i || 0, 0, set.length - 1);
  const item = drItem(L, set[i]);
  const st = a[item.id] || {};
  const typeOf = (it) => (L.finalTypes || []).find(t => t.id === it.ft) || {};
  const setA = (fn) => setNested(ctx, 'a', item.id, fn);
  const record = (ok, extra) => { drFirst(ctx, { ...item }, ok, { skill: item.type === 'choice' ? 'recognition' : 'production' }); setA(p => ({ ...p, ...extra, first: p.first != null ? p.first : ok })); };
  const start = () => ctx.setS(p => ({ ...p, started: true, run: p.run || 1, set: p.set || drFinalSet(L, null, true), i: 0, a: p.a || {} }));
  const nextQ = () => {
    if (!fbEach) {
      const ok = drFinalCorrect(item, st);
      drFirst(ctx, item, ok, { skill: item.type === 'choice' ? 'recognition' : 'production' });
      setA(p => ({ ...p, first: p.first != null ? p.first : ok, locked: true }));
    }
    if (i + 1 < set.length) ctx.setS(p => ({ ...p, i: i + 1 }));
    else finish();
  };
  const finish = () => {
    ctx.setS(p => {
      const sc = drFinalScore(p.set || set, p.a || {});
      return { ...p, finished: true, done: true, best: Math.max(p.best || 0, sc), firstRun: p.firstRun || { score: sc, at: new Date().toISOString() }, history: [...(p.history || []), { run: p.run || 1, score: sc, at: new Date().toISOString() }] };
    });
    setView('results'); twPlay('win');
  };
  const retry = () => { setReview(false); setView(null); ctx.setS(p => ({ ...p, run: (p.run || 1) + 1, set: drFinalSet(L, p.set, false), i: 0, a: {}, finished: false, started: true })); };
  // Повтор із фінального екрана уроку
  useEffect(() => { if (S.retryReq) { ctx.setS(p => ({ ...p, retryReq: false, run: (p.run || 1) + 1, set: drFinalSet(L, p.set, false), i: 0, a: {}, finished: false, started: true })); setView(null); } }, [S.retryReq]);

  if (!S.started) {
    return (
      <DrFrame screen={screen} ctx={ctx} light="duration">
        <div className="dr-final-intro">
          <PfBackdrop bd={c.backdrop} big restored={3} className="dr-hero-bd">
            <div className="dr-frags is-orbit" aria-hidden="true">{['past', 'now', 'future'].map((k, n) => <span key={k} className={cx('dr-frag', `is-${k}`)} style={{ '--i': n }} />)}</div>
            <div className="dr-alert is-ok" role="status"><ul className="dr-alert-msgs">{c.status.map(l => <li key={l} className="dr-alert-msg">{l}</li>)}</ul></div>
          </PfBackdrop>
          <DrDialogue lines={c.dialogue} showUk={ctx.showUk} />
          <p className="ti-muted">{c.rule}<Uk show={ctx.showUk} block>{c.ruleUk}</Uk></p>
          <div className="ti-seg is-small" role="radiogroup" aria-label="Feedback">
            {Object.entries(c.feedbackModes).map(([k, l]) => <button key={k} type="button" role="radio" aria-checked={(S.fb || 'each') === k} className={cx('ti-seg-btn', (S.fb || 'each') === k && 'is-on')} onClick={() => ctx.setS(p => ({ ...p, fb: k }))}>{l}</button>)}
          </div>
          <div className="ti-ex-actions"><TiButton variant="primary" size="lg" iconRight="next" onClick={start}>{c.cta}</TiButton></div>
        </div>
      </DrFrame>
    );
  }
  if (S.finished && view === 'restore') {
    return <DrFrame screen={screen} ctx={ctx} head={false} light="duration"><DrRestoration c={c} ctx={ctx} onDone={ctx.next} /></DrFrame>;
  }
  if (S.finished) {
    const score = drFinalScore(set, a);
    const corrected = set.filter(id => (a[id] || {}).first === false && (a[id] || {}).corrected).length;
    const tier = c.results.find(r => score >= r.min) || c.results[c.results.length - 1];
    const missed = set.map(id => drItem(L, id)).filter(x => (a[x.id] || {}).first !== true);
    return (
      <DrFrame screen={screen} ctx={ctx} light="duration">
        <section className="pf-results">
          <div className="ti-eyebrow"><TiIcon name="award" size={15} /> Calibration result{run > 1 ? ` · attempt ${run}` : ''}</div>
          <div className="ti-results-big"><span>{score}/{set.length}</span><small>{Math.round((score / set.length) * 100)}% correct on the first try{corrected ? ` · ${corrected} corrected afterwards` : ''}</small></div>
          <h3 className="pf-tier">{tier.title}<Uk show={ctx.showUk} block>{tier.uk}</Uk></h3>
          <p className="tw-results-msg">{tier.msg}<Uk show={ctx.showUk} block>{tier.msgUk}</Uk></p>
          {run > 1 && S.firstRun && <p className="ti-muted">First attempt: {S.firstRun.score}/{set.length} · Best: {Math.max(S.best || 0, score)}/{set.length}</p>}
          <ol className="dr-final-grid">{set.map((id, k) => { const it = drItem(L, id); const ok = (a[id] || {}).first === true; return <li key={id} className={ok ? 'is-ok' : 'is-miss'}><span className="ti-sr-only">{ok ? 'correct' : 'not correct'}</span><TiIcon name={ok ? 'check' : 'x'} size={13} /> {k + 1}. {typeOf(it).title}</li>; })}</ol>
          <div className="ti-ex-actions ti-center">
            <TiButton icon="book" onClick={() => setReview(r => !r)} aria-expanded={review} disabled={!missed.length}>{missed.length ? (review ? 'Hide mistakes' : `Review Mistakes (${missed.length})`) : 'No mistakes to review'}</TiButton>
            <TiButton icon="replay" onClick={retry}>Retry Challenge</TiButton>
            <TiButton variant="primary" icon="bolt" onClick={() => setView('restore')}>{S.restored ? 'Replay the restoration' : 'Restore the Duration Module'}</TiButton>
            {S.restored && <TiButton iconRight="next" onClick={ctx.next}>Tense Matrix</TiButton>}
          </div>
          {review && (
            <ol className="ti-review pf-review">
              {missed.map(x => { const s2 = a[x.id] || {}; return (
                <li key={x.id} className="is-miss">
                  <div className="ti-review-t">{typeOf(x).title} · {x.sentence ? `“${x.sentence}” · ` : ''}{x.type === 'gap' ? x.template.replace(/\{\d\}/g, '_____') : x.type === 'order' ? 'Build the sentence' : x.prompt}</div>
                  <p>Your first answer: <span className="ti-muted">{drFinalYour(x, s2)}</span> · Correct: <strong>{drFinalRight(x)}</strong>{s2.corrected ? ' · corrected ✓' : ''}</p>
                  <p className="ti-feedback-expl">{x.why}</p><Uk show={ctx.showUk} block>{x.whyUk}</Uk>
                </li>
              ); })}
            </ol>
          )}
        </section>
      </DrFrame>
    );
  }
  const answered = drFinalAnswered(item, st, fbEach);
  return (
    <DrFrame screen={screen} ctx={ctx} light="duration" head={false}>
      <div className="pf-chal-head">
        <div><div className="ti-eyebrow">{c.kicker}</div><h2 className="ti-screen-title pf-title">Instinct Challenge</h2></div>
        <span className="pf-round-tag">{typeOf(item).title}<Uk show={ctx.showUk} block>{typeOf(item).uk}</Uk></span>
      </div>
      <div className="tw-qcard pf-qcard" key={`${run}-${item.id}`}>
        <div className="ti-qseq-head">
          <span className="ti-counter">{i + 1}/{set.length}</span>
          <div className="ti-challenge-bar" role="progressbar" aria-label="Challenge progress" aria-valuemin={0} aria-valuemax={set.length} aria-valuenow={i + (answered ? 1 : 0)}><span style={{ width: `${((i + (answered ? 1 : 0)) / set.length) * 100}%` }} /></div>
          {!fbEach && <span className="ti-muted">Feedback at the end</span>}
        </div>
        <DrFinalQ key={`${run}-${item.id}-q`} item={item} st={st} setA={setA} fbEach={fbEach} ctx={ctx} record={record} />
        <div className="ti-ex-actions">
          <TiButton variant="accent" iconRight="next" className="ti-ex-next" disabled={!answered} onClick={nextQ}>{i + 1 < set.length ? 'Next task' : 'See my result'}</TiButton>
          {!answered && <span className="ti-muted">{fbEach ? 'Answer to continue.' : 'Answer to continue — you can change it until you press Next.'}</span>}
        </div>
      </div>
    </DrFrame>
  );
}

/* ═══ 11 · THE COMPLETE TENSE MATRIX ═══════════════════════════ */
function drMatrixTenses(L) {
  const W = { past: 'Past', present: 'Present', future: 'Future' };
  return (L.matrix || []).map(m => {
    const cell = tiCell(m.id) || {};
    const asp = (TI_ASPECTS.find(a => a.key === cell.aspect) || {}).label || '';
    return {
      id: m.id, time: cell.world, aspect: cell.aspect, name: cell.name, iForm: m.iForm, iHl: m.hl,
      combo: `${W[cell.world]} world · ${asp} perspective`,
      meaning: cell.core, meaningUk: cell.coreUk, timeline: cell.timeline, timelineLabel: `${cell.name}: ${cell.core}`,
      structure: `+ ${cell.form}   · − ${cell.formNeg}   · ? ${cell.formQ}`,
      example: m.example, hl: m.hl, uk: m.uk, isNew: !!m.isNew, newLabel: 'NEW',
    };
  });
}
function DrCompare({ c, ctx, tenses }) {
  const S = ctx.sstate;
  const mode = S.cmode || 'world';
  const pw = S.cw || c.presets.world.world;
  const pa = S.ca || c.presets.world.a, pb = S.cb || c.presets.world.b;
  const asp = S.casp || c.presets.aspect.aspect;
  const cells = mode === 'world' ? [tenses.find(t => t.time === pw && t.aspect === pa), tenses.find(t => t.time === pw && t.aspect === pb)] : DR_WORLDS.map(w => tenses.find(t => t.time === w && t.aspect === asp));
  const set = (patch) => ctx.setS(p => ({ ...p, ...patch, cmp: true }));
  return (
    <section className="dr-compare" aria-label={c.title}>
      <h3 className="ti-h3"><TiIcon name="layers" size={17} /> {c.title}</h3>
      <div className="ti-seg is-small" role="radiogroup" aria-label="Compare mode">
        <button type="button" role="radio" aria-checked={mode === 'world'} className={cx('ti-seg-btn', mode === 'world' && 'is-on')} onClick={() => set({ cmode: 'world' })}>{c.world}</button>
        <button type="button" role="radio" aria-checked={mode === 'aspect'} className={cx('ti-seg-btn', mode === 'aspect' && 'is-on')} onClick={() => set({ cmode: 'aspect' })}>{c.aspect}</button>
      </div>
      {mode === 'world' ? (
        <div className="dr-cmp-sel">
          <label>World <select className="ti-input is-small" value={pw} onChange={(e) => set({ cw: e.target.value })}>{TI_WORLDS.map(w => <option key={w.key} value={w.key}>{w.label}</option>)}</select></label>
          <label>A <select className="ti-input is-small" value={pa} onChange={(e) => set({ ca: e.target.value })}>{TI_ASPECTS.map(a => <option key={a.key} value={a.key}>{a.label}</option>)}</select></label>
          <label>B <select className="ti-input is-small" value={pb} onChange={(e) => set({ cb: e.target.value })}>{TI_ASPECTS.map(a => <option key={a.key} value={a.key}>{a.label}</option>)}</select></label>
        </div>
      ) : (
        <div className="dr-cmp-sel"><label>Perspective <select className="ti-input is-small" value={asp} onChange={(e) => set({ casp: e.target.value })}>{TI_ASPECTS.map(a => <option key={a.key} value={a.key}>{a.label}</option>)}</select></label></div>
      )}
      <div className={cx('dr-cmp-cards', `is-${cells.length}`)}>
        {cells.filter(Boolean).map((t, k) => (
          <article key={`${t.id}-${k}`} className={cx('dr-cmp-card', `w-${t.time}`, t.isNew && 'is-new')}>
            <div className="ti-eyebrow">{t.combo}</div>
            <h4 className="ti-h3">{t.name}{t.isNew && <span className="dr-new">NEW</span>}</h4>
            <p className="dr-cmp-form"><DrMarked text={t.example} /> <SpeakButton text={drSpeakText(t.example)} /></p>
            <p className="ti-muted">{t.meaning}</p><Uk show={ctx.showUk} block>{t.meaningUk}</Uk>
            <Timeline spec={t.timeline} label={t.timelineLabel} compact />
            <p className="pf-formula-mini">{(tiCell(t.id) || {}).form}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
function ScreenDrMatrix({ screen, ctx }) {
  const c = screen.content || {};
  const S = ctx.sstate;
  const L = drL(ctx);
  const tenses = useMemo(() => drMatrixTenses(L), [L]);
  const ok = !!S.unlocked && (S.seen || []).length > 0;
  useEffect(() => { if (ok && !S.done) ctx.setS(p => ({ ...p, done: true })); }, [ok]);
  return (
    <DrFrame screen={screen} ctx={ctx} light="duration" banner={false}>
      <div className="dr-matrix">
        <TenseMatrixBoard ctx={ctx} tenses={tenses} worlds={TI_WORLDS} aspects={TI_ASPECTS} intro={c.intro} />
      </div>
      {S.unlocked && <DrCompare c={c.compare} ctx={ctx} tenses={tenses} />}
      {S.unlocked && <p className="ti-model-note"><TiIcon name="layers" size={15} /> {c.modelNote}<Uk show={ctx.showUk} block>{c.modelNoteUk}</Uk></p>}
      <PfNext ok={ok} ctx={ctx} onClick={ctx.next} need={!S.unlocked ? 'Assemble the matrix.' : 'Open at least one cell.'}>What can you see now?</PfNext>
    </DrFrame>
  );
}

/* ═══ Рекомендації — лише з фактичних відповідей (lstate._log) ═══ */
const DR_REC_CATS = {
  ppc: { screen: 's04', en: 'Present Perfect Continuous', uk: 'Present Perfect Continuous' },
  pastpc: { screen: 's05', en: 'Past Perfect Continuous', uk: 'Past Perfect Continuous' },
  fpc: { screen: 's06', en: 'Future Perfect Continuous', uk: 'Future Perfect Continuous' },
  forsince: { screen: 's07', en: 'FOR and SINCE', uk: 'FOR і SINCE' },
  focus: { screen: 's08', en: 'Result vs process', uk: 'Результат чи процес' },
  errors: { screen: 's09', en: 'Form accuracy (error repair)', uk: 'Точність форми' },
  refpoint: { screen: 's09', en: 'Finding the reference point', uk: 'Пошук точки відліку' },
  engine: { screen: 's03', en: 'Duration and reference points (Duration Engine)', uk: 'Тривалість і точка відліку' },
  final: { screen: 's10', en: 'Mixed final tasks', uk: 'Змішані фінальні завдання' },
};
function drStats(ctx) {
  const log = ctx.lstate._log || {};
  const byCat = {};
  let n = 0, ok = 0, fixed = 0;
  Object.values(log).forEach(e => {
    if (!e || e.first == null) return;
    n++; if (e.first) ok++; if (e.corrected) fixed++;
    const k = e.cat || 'other'; byCat[k] = byCat[k] || { n: 0, ok: 0 }; byCat[k].n++; if (e.first) byCat[k].ok++;
  });
  return { n, ok, fixed, byCat, acc: n ? Math.round((ok / n) * 100) : null };
}
function drRecommend(ctx) {
  const st = drStats(ctx);
  return Object.keys(DR_REC_CATS)
    .filter(k => st.byCat[k] && st.byCat[k].n >= 2 && st.byCat[k].ok / st.byCat[k].n < 0.7)
    .map(k => ({ k, ...DR_REC_CATS[k], acc: Math.round((st.byCat[k].ok / st.byCat[k].n) * 100), n: st.byCat[k].n }))
    .sort((a, b) => a.acc - b.acc);
}
function DrRecList({ ctx, recs }) {
  const title = (id) => { const s = ctx.screens.find(x => x.id === id); return s ? s.title : id; };
  return (
    <ul className="dr-recs">
      {recs.map(r => <li key={r.k}><TiIcon name="target" size={14} /> <span><b>{r.en}</b> — {r.acc}% on the first try ({r.n} tasks)<Uk show={ctx.showUk} block>{r.uk}</Uk></span><button type="button" className="ti-link" onClick={() => ctx.goToScreen(r.screen)}>Review “{title(r.screen)}”</button></li>)}
    </ul>
  );
}

/* ═══ 12 · WHAT CAN YOU SEE NOW? ═══════════════════════════════ */
function ScreenDrReflect({ screen, ctx }) {
  const c = screen.content || {};
  const S = ctx.sstate;
  const chosen = S.stmts || [];
  const conf = S.conf || 0;
  const st = drStats(ctx);
  const recs = drRecommend(ctx);
  const toggle = (id) => ctx.setS(p => { const cur = p.stmts || []; return { ...p, stmts: cur.includes(id) ? cur.filter(x => x !== id) : [...cur, id], at: new Date().toISOString() }; });
  useEffect(() => { if (conf && !S.done) ctx.setS(p => ({ ...p, done: true })); }, [conf]);
  const wantsPractice = chosen.includes('r6');
  return (
    <DrFrame screen={screen} ctx={ctx} light="duration" banner={false}>
      <fieldset className="dr-reflect">
        <legend className="ti-h4">What can you see now?</legend>
        {c.statements.map(x => <label key={x.id} className={cx('dr-check', chosen.includes(x.id) && 'is-on')}><input type="checkbox" checked={chosen.includes(x.id)} onChange={() => toggle(x.id)} /> <span>{x.en}<Uk show={ctx.showUk} block>{x.uk}</Uk></span></label>)}
      </fieldset>
      <fieldset className="dr-conf">
        <legend className="ti-h4">How confident do you feel with Perfect Continuous?</legend>
        <div className="dr-conf-row" role="radiogroup" aria-label="Confidence">
          {c.confidence.map(x => <label key={x.v} className={cx('dr-conf-opt', conf === x.v && 'is-on')}><input type="radio" name="dr-conf" value={x.v} checked={conf === x.v} onChange={() => ctx.setS(p => ({ ...p, conf: x.v, at: new Date().toISOString() }))} /><b>{x.v}</b><span>{x.en}<Uk show={ctx.showUk} block>{x.uk}</Uk></span></label>)}
        </div>
      </fieldset>
      <section className="dr-recbox" aria-live="polite">
        <h3 className="ti-h3"><TiIcon name="compass" size={17} /> Your review recommendation</h3>
        {st.n < 3 ? <p className="ti-muted">{c.noData}<Uk show={ctx.showUk} block>{c.noDataUk}</Uk></p> : (
          <>
            <p>First-attempt accuracy in this lesson: <b>{st.acc}%</b> ({st.ok}/{st.n}){st.fixed ? ` · corrected afterwards: ${st.fixed}` : ''}.</p>
            {recs.length ? <DrRecList ctx={ctx} recs={recs} /> : <p className="ti-muted"><TiIcon name="check" size={14} /> No weak areas in your answers so far.</p>}
          </>
        )}
        {(wantsPractice || (conf && conf <= 2)) && (
          <div className="ti-ex-actions">
            {wantsPractice && ctx.screens.some(s => s.id === 's14') && <TiButton size="sm" icon="dumbbell" onClick={() => ctx.goToScreen('s14')}>Open the Practice Bank</TiButton>}
            {conf && conf <= 2 && <TiButton size="sm" icon="sliders" onClick={() => ctx.goToScreen('s03')}>Play with the Duration Engine again</TiButton>}
          </div>
        )}
      </section>
      <PfNext ok={!!conf} ctx={ctx} onClick={ctx.next} need="Choose your confidence level.">Finish the lesson</PfNext>
    </DrFrame>
  );
}

/* ═══ FINAL · LESSON 05 COMPLETE ═══════════════════════════════ */
function drLogItemText(L, id) {
  const it = drItem(L, id);
  if (!it) return { q: id.replace(/^s(\d\d)-/, 'Scene $1 · '), a: '' };
  if (it.type === 'gap') return { q: it.template.replace(/\{\d\}/g, '_____') + (it.verb ? ` (${it.verb})` : ''), a: it.model };
  if (it.type === 'choice') return { q: `${it.ctx ? it.ctx + ' · ' : ''}${it.sentence ? `“${it.sentence}” · ` : ''}${it.prompt}`, a: (it.options.find(o => o.id === it.answer) || {}).text };
  if (it.type === 'error') return { q: it.broken, a: it.correct };
  if (it.type === 'ref') return { q: it.sentence, a: DR_TENSE[it.answer] };
  if (it.type === 'order') return { q: 'Build the sentence', a: it.model };
  return { q: it.prompt || id, a: '' };
}
function ScreenDrComplete({ screen, ctx }) {
  const c = screen.content || {};
  const S = ctx.sstate;
  const L = drL(ctx);
  const [review, setReview] = useState(false);
  const [restart, setRestart] = useState(false);
  const Lst = (id) => ctx.lstate[id] || {};
  const core = ctx.screens.filter(s => !s.optional && s.id !== screen.id);
  const doneN = core.filter(s => Lst(s.id).done).length;
  const st = drStats(ctx);
  const recs = drRecommend(ctx);
  const frags = pfRestoredList(ctx, ctx.lesson).filter(m => m.on).length;
  const fin = Lst('s10');
  const reqs = [
    { key: 'visited', label: 'Visit every scene of the lesson', ok: core.every(s => ctx.visited.includes(s.id)), go: (core.find(s => !ctx.visited.includes(s.id)) || {}).id },
    ...c.requirements.map(r => ({ key: r.screen, label: r.label, ok: r.screen === 's10' ? !!(fin.finished || fin.firstRun) : !!Lst(r.screen).done, go: r.screen })),
  ];
  const allOk = reqs.every(r => r.ok);
  useEffect(() => {
    if (allOk && !ctx.lessonCompleted) ctx.completeLesson();
    if (allOk && !S.done) { ctx.setS(p => ({ ...p, done: true, at: p.at || new Date().toISOString() })); twPlay('win'); }
  }, [allOk]);
  const title = (id) => { const s = ctx.screens.find(x => x.id === id); return s ? (s.navTitle || s.title) : id; };
  const mistakes = Object.entries(ctx.lstate._log || {}).filter(([, e]) => e && e.first === false);
  const retryChallenge = () => { ctx.setLState('s10', p => ({ ...(p || {}), started: true, retryReq: true })); ctx.goToScreen('s10'); };
  const doRestart = () => { ctx.screens.forEach(s => ctx.setLState(s.id, () => ({}))); ['_nav', '_log'].forEach(k => ctx.setLState(k, () => ({}))); setRestart(false); ctx.goTo(0); };
  return (
    <DrFrame screen={screen} ctx={ctx} head={false} light="duration" className="pf-complete">
      <div className="pf-complete-hero">
        <PfBackdrop bd={c.backdrop} big restored={3} className="pf-complete-bd is-synced">
          <div className="dr-frags is-done" aria-hidden="true">{['past', 'now', 'future'].map((k, n) => <span key={k} className={cx('dr-frag', `is-${k}`)} style={{ '--i': n }} />)}<span className="dr-core-glow" /></div>
          <div className="pf-console is-sync" role="status"><div className="pf-console-h"><TiIcon name="compass" size={15} /> Chrono Compass</div>
            <ul><li className="pf-console-row is-online"><span>DURATION MODULE RESTORED</span></li><li className="pf-console-row is-online"><span>PERFECT CONTINUOUS LENS UNLOCKED</span></li></ul></div>
        </PfBackdrop>
      </div>
      <div className="dr-complete-head">
        <div className="ti-eyebrow">{c.kicker}</div>
        <h2 className="ti-cover-title pf-title">{c.kicker.toUpperCase()}</h2>
        <p className="pf-sub">{c.heading}</p>
      </div>
      <section className="dr-stats" aria-label="Lesson progress">
        <div><b>{doneN}/{core.length}</b><span>Completed activities</span></div>
        <div><b>{st.acc == null ? '—' : `${st.acc}%`}</b><span>First-attempt accuracy{st.n ? ` (${st.ok}/${st.n})` : ''}</span></div>
        <div><b>{st.fixed}</b><span>Mistakes corrected later</span></div>
        <div><b>{fin.firstRun ? `${fin.firstRun.score}/10` : '—'}</b><span>Final challenge score{fin.best != null && fin.firstRun && fin.best !== fin.firstRun.score ? ` · best ${fin.best}/10` : ''}</span></div>
        <div><b>{frags}/3</b><span>Restored duration fragments</span></div>
        <div><b>{c.perspective.name}</b><span>Newly explored perspective: {c.perspective.desc}<Uk show={ctx.showUk} block>{c.perspective.descUk}</Uk></span></div>
      </section>
      <section className={cx('pf-ach dr-title-card', allOk && 'is-on')} aria-label="Lesson title">
        <span className="pf-ach-ico" aria-hidden="true"><TiIcon name={allOk ? 'award' : 'lock'} size={22} /></span>
        <div><b>{c.title.name}</b><p>{c.title.desc}<Uk show={ctx.showUk} block>{c.title.descUk}</Uk></p>{!allOk && <p className="ti-muted">Complete the requirements below to earn this lesson title.</p>}</div>
      </section>
      <p className="dr-understanding">{c.understanding}<Uk show={ctx.showUk} block>{c.understandingUk}</Uk></p>
      <section className="dr-recbox">
        <h3 className="ti-h3"><TiIcon name="compass" size={17} /> Review recommendations</h3>
        {st.n < 3 ? <p className="ti-muted">Not enough answers yet for a recommendation.</p> : recs.length ? <DrRecList ctx={ctx} recs={recs} /> : <p className="ti-muted"><TiIcon name="check" size={14} /> Your answers show no weak areas. Try the Practice Bank for extra challenge.</p>}
      </section>
      <section className={cx('ti-final-status tw-status', allOk && 'is-complete')} aria-live="polite">
        {allOk ? (
          <div className="pf-done-msg">
            <h3 className="ti-h3"><TiIcon name="check" size={17} /> Lesson complete</h3>
            {!ctx.persist && <p className="ti-demo-note">Teacher mode / demo: completion is not saved to anyone’s progress.</p>}
            {ctx.persist && <p className="ti-muted"><TiIcon name="check" size={14} /> Lesson marked as completed in your Tense Instinct progress.</p>}
          </div>
        ) : (
          <>
            <h3 className="ti-h3"><TiIcon name="flag" size={17} /> To complete the lesson</h3>
            <ul className="ti-reqs">{reqs.map(r => <li key={r.key} className={r.ok ? 'is-ok' : ''}><TiIcon name={r.ok ? 'check' : 'target'} size={15} /> <span>{r.label}</span>{!r.ok && r.go && <button type="button" className="ti-link" onClick={() => ctx.goToScreen(r.go)}>Go to “{title(r.go)}”</button>}</li>)}</ul>
            <p className="ti-muted">A perfect score is not required.</p>
          </>
        )}
        <div className="ti-ex-actions ti-center">
          <TiButton icon="book" onClick={() => setReview(r => !r)} aria-expanded={review} disabled={!mistakes.length}>{mistakes.length ? `Review Mistakes (${mistakes.length})` : 'No mistakes to review'}</TiButton>
          <TiButton icon="grid" onClick={() => ctx.goToScreen('s11')}>Explore the Tense Matrix</TiButton>
          <TiButton icon="replay" onClick={retryChallenge}>Retry Instinct Challenge</TiButton>
          <TiButton icon="map" onClick={ctx.goCourse}>Return to Course</TiButton>
          {ctx.nextLesson && <TiButton variant="primary" iconRight="next" onClick={ctx.goNextLesson}>Next Lesson: {ctx.nextLesson.title}</TiButton>}
        </div>
        {!ctx.nextLesson && ctx.upcomingLesson && <p className="ti-muted ti-center">Next: Lesson {String(ctx.upcomingLesson.number).padStart(2, '0')} · {ctx.upcomingLesson.title} — {lessonHasContent(ctx.upcomingLesson) ? 'your teacher will open it for you.' : 'coming soon.'}</p>}
        {review && (
          <ol className="ti-review pf-review">
            {mistakes.map(([id, e]) => { const t = drLogItemText(L, id); return <li key={id} className="is-miss"><div className="ti-review-t">{t.q}</div>{t.a && <p>Correct: <strong>{t.a}</strong>{e.corrected ? ' · you corrected it ✓' : ''}</p>}</li>; })}
          </ol>
        )}
      </section>
      <blockquote className="dr-quote">“{c.quote}”<Uk show={ctx.showUk} block>{c.quoteUk}</Uk></blockquote>
      <p className="dr-motto">{c.motto}</p>
      <div className="ti-ex-actions ti-center pf-restart">
        {restart
          ? <><span className="ti-muted">This clears your answers in Lesson 05 only. Other lessons stay as they are.</span><TiButton size="sm" icon="trash" onClick={doRestart}>Yes, restart Lesson 05</TiButton><TiButton size="sm" onClick={() => setRestart(false)}>Cancel</TiButton></>
          : <TiButton size="sm" icon="refresh" onClick={() => setRestart(true)}>Restart this lesson</TiButton>}
      </div>
    </DrFrame>
  );
}

/* ═══ EXTRA · PRACTICE BANK ════════════════════════════════════ */
function ScreenDrPractice({ screen, ctx }) {
  const c = screen.content || {};
  const S = ctx.sstate;
  const L = drL(ctx);
  const meta = L.bankMeta || {};
  const cat = S.cat || c.cats[0];
  const rounds = S.rounds || {};
  const seen = (S.seenIds || {})[cat] || [];
  const bank = L.bank[cat] || [];
  const newRound = () => {
    const unseen = bank.filter(t => !seen.includes(t.id)).map(t => t.id);
    const base = unseen.length >= Math.min(c.perRound, bank.length) ? unseen : bank.map(t => t.id);
    const ids = pfSeeded(base, Math.random().toString(36).slice(2, 8)).slice(0, c.perRound);
    ctx.setS(p => ({ ...p, rounds: { ...(p.rounds || {}), [cat]: ids }, seenIds: { ...(p.seenIds || {}), [cat]: base === unseen ? [...seen, ...ids] : ids }, [`p-${cat}`]: {}, [`p-${cat}I`]: 0 }));
  };
  const ids = rounds[cat];
  return (
    <DrFrame screen={screen} ctx={ctx} light="duration" banner={false}>
      <div className="dr-cardtabs" role="tablist" aria-label="Category">
        {c.cats.map(k => <button key={k} type="button" role="tab" aria-selected={cat === k} className={cx('dr-cardtab', cat === k && 'is-on')} onClick={() => ctx.setS(p => ({ ...p, cat: k }))}>{(meta[k] || {}).label || k} <small>· {(L.bank[k] || []).length}</small></button>)}
      </div>
      {!ids ? (
        <div className="ti-ex-actions"><TiButton variant="primary" icon="play" onClick={newRound}>Start a round ({Math.min(c.perRound, bank.length)} tasks)</TiButton><span className="ti-muted">{bank.length} validated tasks in this category · {seen.length} seen</span></div>
      ) : (
        <>
          <DrTaskSet key={`${cat}-${ids.join()}`} ctx={ctx} cat={cat} ids={ids} stateKey={`p-${cat}`} mode="guided" ehints={((ctx.screens.find(s => s.id === 's09') || {}).content || {}).ehints} fb={((ctx.screens.find(s => s.id === 's09') || {}).content || {}).feedback} />
          <div className="ti-ex-actions"><TiButton icon="shuffle" onClick={newRound}>New round</TiButton><span className="ti-muted">Seen {seen.length} / {bank.length} in this category</span></div>
        </>
      )}
      <div className="ti-ex-actions"><TiButton icon="map" onClick={() => ctx.goToScreen('s13')}>Back to the lesson summary</TiButton></div>
    </DrFrame>
  );
}

/* ═══ Реєстрація екранів ═══════════════════════════════════════ */
Object.assign(TI_SCREEN_TEMPLATES, {
  'dr-anomaly': { label: 'The Strange Result (Perfect Continuous)', C: drScreen(ScreenDrAnomaly) },
  'dr-lens': { label: 'The Missing Lens', C: drScreen(ScreenDrLens) },
  'dr-engine': { label: 'Duration Engine', C: drScreen(ScreenDrEngine) },
  'dr-present': { label: 'Present Experiment', C: drScreen(ScreenDrPresent) },
  'dr-past': { label: 'Past Experiment', C: drScreen(ScreenDrPast) },
  'dr-future': { label: 'Future Experiment', C: drScreen(ScreenDrFuture) },
  'dr-forsince': { label: 'For or Since?', C: drScreen(ScreenDrForSince) },
  'dr-focus': { label: 'Result vs Process', C: drScreen(ScreenDrFocus) },
  'dr-repair': { label: 'Timeline Repair (Perfect Continuous)', C: drScreen(ScreenDrRepair) },
  'dr-final': { label: 'The Final Experiment', C: drScreen(ScreenDrFinal) },
  'dr-matrix': { label: 'The Complete Tense Matrix', C: drScreen(ScreenDrMatrix) },
  'dr-reflect': { label: 'What Can You See Now?', C: drScreen(ScreenDrReflect) },
  'dr-complete': { label: 'Lesson 05 Complete', C: drScreen(ScreenDrComplete) },
  'dr-practice': { label: 'Practice Bank (Perfect Continuous)', C: drScreen(ScreenDrPractice) },
});
