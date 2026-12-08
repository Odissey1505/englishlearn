/* ═══════════════════════════════════════════════════════════════
 * TENSE INSTINCT · Lesson 04 · The Perfect Connection — компоненти
 * Історія «The Broken Connection»: Alex + Chrono Compass.
 * Контент — у lessons/ti-04.js, стилі — у ti-perfect.css (.ti-l04),
 * стан — через ctx.sstate / ctx.setS (див. LessonPlayer).
 *
 *  PfTimeline     — Reference Point Engine: PAST · NOW · FUTURE, точка
 *                   відліку, подія, Situation Bar, золотий зв’язок,
 *                   стрілка «looking back», перетягування + клавіатура
 *  PfDropBoard    — drag & drop карток у слоти (миша, дотик, клавіатура,
 *                   «натисни картку → натисни місце»)
 *  PfGapItem      — пропуски з чесною перевіркою (регістр, пробіли,
 *                   апострофи, скорочення; has ≠ have, saw ≠ seen)
 *  PfAuxBuilder   — конструктор Subject + have / has / had / will have + V3
 *  PfFrame        — рамка сцени: номер, тривалість, модулі, Reset, анімації
 *  + 11 екранів (тип 'pf-…'), зареєстровані в TI_SCREEN_TEMPLATES.
 *
 * Спирається на спільні частини курсу: TiButton, TiIcon, Uk, SpeakButton,
 * DSteps, DiscoveryBanner (ti-discovery.jsx), TwAlex, TwSoundToggle,
 * twPlay, twSegments (ti-worlds.jsx). Назви з префіксом Pf/pf — без
 * конфліктів з іншими уроками (L02 — tw-, L03 — ln-).
 * ═══════════════════════════════════════════════════════════════ */

/* ── Стилі уроку: окремий файл, щоб не чіпати спільний ti.css ── */
const PF_CSS = 'courses/tense-instinct/ti-perfect.css?v=20261126';
(function pfLoadStyles() {
  try {
    if (typeof document === 'undefined' || document.querySelector('link[data-pf-css]')) return;
    const l = document.createElement('link');
    l.rel = 'stylesheet'; l.href = PF_CSS; l.setAttribute('data-pf-css', '1');
    document.head.appendChild(l);
  } catch (e) {}
})();

/* ── Додаткові групи нотаток вчителя (спільна панель Teacher Studio) ──
 * Нові ключі: objective, mistakes, tips, transition, timing. Інші уроки їх
 * не мають, тож для них нічого не змінюється. */
(function pfTeacherGroups() {
  if (typeof TI_TEACHER_GROUPS === 'undefined') return;
  [['objective', 'Мета етапу'], ['mistakes', 'Типові помилки'], ['tips', 'Як пояснювати'], ['transition', 'Перехід до наступного етапу'], ['timing', 'Час']]
    .forEach(g => { if (!TI_TEACHER_GROUPS.some(x => x[0] === g[0])) TI_TEACHER_GROUPS.push(g); });
  const order = ['objective', 'script', 'prompts', 'expected', 'ccq', 'mistakes', 'tips', 'followUps', 'transition', 'notes', 'timing'];
  const rank = (k) => { const i = order.indexOf(k); return i < 0 ? 99 : i; };
  TI_TEACHER_GROUPS.sort((a, b) => rank(a[0]) - rank(b[0]));
})();

Object.assign(TI_ICON_PATHS, {
  key: <><circle cx="7.5" cy="15.5" r="4.5" /><path d="M10.7 12.3 21 2M16 7l3 3M18.5 4.5 21 7" /></>,
  door: <><path d="M5 21V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17" /><path d="M3 21h18" /><circle cx="15" cy="12" r="1.2" /></>,
  wrench: <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z" />,
  phone: <><rect x="6" y="2" width="12" height="20" rx="2.5" /><path d="M11 18h2" /></>,
  home: <><path d="M3 11 12 3l9 8" /><path d="M5 10v11h14V10" /><path d="M10 21v-6h4v6" /></>,
  bolt: <path d="M13 2 4 14h7l-1 8 9-12h-7z" />,
  trash: <><path d="M3 6h18" /><path d="M8 6V4h8v2" /><path d="M6 6l1 15h10l1-15" /></>,
  plus: <><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></>,
  alert: <><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></>,
  robot: <><rect x="4" y="8" width="16" height="12" rx="3" /><path d="M12 8V4M9 4h6" /><circle cx="9" cy="14" r="1.4" /><circle cx="15" cy="14" r="1.4" /></>,
  star: <path d="m12 2 3 6.5 7 .9-5.1 4.8 1.3 7L12 17.8 5.8 21.2l1.3-7L2 9.4l7-.9z" />,
  film: <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M7 4v16M17 4v16M2 9h5M2 15h5M17 9h5M17 15h5" /></>,
  motion: <><path d="M3 12h4l3-8 4 16 3-8h4" /></>,
});

/* ═══ Утиліти ══════════════════════════════════════════════════ */
const PF_ZONES = ['past', 'now', 'future'];
const PF_ZONE = {
  past: { label: 'PAST', tense: 'Past Perfect', ref: 'A past moment', conn: 'Past Connection', aux: 'had' },
  now: { label: 'NOW', tense: 'Present Perfect', ref: 'NOW', conn: 'Present Connection', aux: 'have / has' },
  future: { label: 'FUTURE', tense: 'Future Perfect', ref: 'A future moment', conn: 'Future Connection', aux: 'will have' },
};
const pfZone = (t) => (t < 46 ? 'past' : t > 54 ? 'future' : 'now');
const pfZoneOfModule = (k) => (k === 'present' ? 'now' : k);

/* Анімації: глобальний перемикач уроку (Teacher control «Toggle Animations»)
 * + системне prefers-reduced-motion. */
const PF_MOTION_KEY = 'inkwell-ti-l04-motion';
const pfMotionSubs = new Set();
function pfMotionPref() { try { return localStorage.getItem(PF_MOTION_KEY) !== 'off'; } catch (e) { return true; } }
function usePfMotion() {
  const reduced = useReducedMotion();
  const [on, setOn] = useState(pfMotionPref);
  useEffect(() => { const f = (v) => setOn(v); pfMotionSubs.add(f); return () => { pfMotionSubs.delete(f); }; }, []);
  const set = (v) => { try { localStorage.setItem(PF_MOTION_KEY, v ? 'on' : 'off'); } catch (e) {} pfMotionSubs.forEach(f => f(v)); };
  return { anim: on && !reduced, on, reduced, set };
}

// Плавна зміна числа (позиції на шкалі). Без анімації — миттєво.
function usePfTween(target, enabled, ms = 650) {
  const [v, setV] = useState(target);
  const cur = useRef(target); const raf = useRef(0);
  useEffect(() => {
    cancelAnimationFrame(raf.current);
    if (target == null) { cur.current = target; setV(target); return; }
    const a = cur.current;
    if (!enabled || a == null || typeof requestAnimationFrame === 'undefined') { cur.current = target; setV(target); return; }
    if (a === target) return;
    const t0 = performance.now();
    const step = (now) => {
      const k = Math.min(1, (now - t0) / ms); const e = 1 - Math.pow(1 - k, 3);
      const x = a + (target - a) * e; cur.current = x; setV(x);
      if (k < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf.current);
  }, [target, enabled]);
  return v;
}

// Ширина контейнера → SVG у реальних пікселях (текст читабельний на будь-якому екрані)
function usePfWidth(min = 280, initial = 760) {
  const ref = useRef(null); const [w, setW] = useState(initial);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const upd = () => { const r = el.getBoundingClientRect().width; if (r) setW(Math.max(min, Math.round(r))); };
    upd();
    let ro = null;
    if (typeof ResizeObserver !== 'undefined') { ro = new ResizeObserver(upd); ro.observe(el); } else window.addEventListener('resize', upd);
    return () => { if (ro) ro.disconnect(); else window.removeEventListener('resize', upd); };
  }, []);
  return [ref, w];
}

/* ── Нормалізація відповідей ──────────────────────────────────
 * Регістр, зайві пробіли, прямі й «криві» апострофи, кінцева пунктуація,
 * скорочення ↔ повні форми. НЕ зливаємо has/have чи saw/seen. */
function pfNorm(s) {
  let t = String(s == null ? '' : s).toLowerCase().replace(/[’‘`´ʼ]/g, "'").replace(/[“”"«»]/g, '');
  t = t.replace(/\bwon't\b/g, 'will not').replace(/\bcan't\b/g, 'cannot').replace(/\bshan't\b/g, 'shall not')
    .replace(/\b([a-z]+)n't\b/g, '$1 not')
    .replace(/'ve\b/g, ' have').replace(/'ll\b/g, ' will').replace(/'re\b/g, ' are').replace(/\bi'm\b/g, 'i am').replace(/'d\b/g, ' had');
  return t.replace(/[.,!?;:()]+/g, ' ').replace(/\s+/g, ' ').trim();
}
// 's може бути has або is (або присвійним) — перевіряємо всі прочитання
function pfVariants(s) {
  const base = pfNorm(s);
  if (!/'s\b/.test(base)) return [base];
  return [base.replace(/'s\b/g, ' has'), base.replace(/'s\b/g, ' is'), base].map(x => x.replace(/\s+/g, ' ').trim());
}
function pfMatch(raw, accepted) {
  const vs = pfVariants(raw); if (!vs[0]) return false;
  const acc = [].concat(accepted || []).map(a => pfVariants(a)[0]);
  return vs.some(v => acc.includes(v));
}
function pfHas(raw, phrase) {
  const p = pfVariants(phrase)[0]; if (!p) return false;
  return pfVariants(raw).some(v => (' ' + v + ' ').includes(' ' + p + ' '));
}

function pfHour(h) { const x = ((h % 24) + 24) % 24; if (x === 0) return '12 a.m.'; if (x === 12) return '12 p.m.'; return x > 12 ? `${x - 12} p.m.` : `${x} a.m.`; }
const pfCap = (s) => s ? s.charAt(0).toUpperCase() + s.slice(1) : s;

/* ── Речення з позначками: Perfect-конструкція (золото) і точка відліку ── */
function PfSent({ text, hl, refHl, className, showMarks = true }) {
  const marks = [];
  if (showMarks && refHl) marks.push({ s: refHl, k: 'ref' });
  if (showMarks) [].concat(hl || []).forEach(h => marks.push({ s: h, k: 'perf' }));
  return (
    <span className={cx('pf-sent', className)}>
      {twSegments(text, marks).map((g, i) => g.key
        ? <mark key={i} className={g.key.split(' ').map(k => `pf-m-${k}`).join(' ')}>{g.t}</mark>
        : <React.Fragment key={i}>{g.t}</React.Fragment>)}
    </span>
  );
}
function PfSay({ text, hl, refHl, uk, showUk, className, big }) {
  return (
    <div className={cx('pf-say', big && 'is-big', className)}>
      <p className="pf-say-t">“<PfSent text={text} hl={hl} refHl={refHl} />” <SpeakButton text={String(text).replace(/[’]/g, "'")} /></p>
      <Uk show={showUk} block>{uk}</Uk>
    </div>
  );
}

/* ═══ PfTimeline — Reference Point Engine ═══════════════════════
 * spec: { ref: {t,label}, events: [{t,label}], bar: {from,to,label,fromLabel,continues,ghost},
 *         refEvent, speaker, shift, nowLabel, resultLabel, lifeSpan, noConnection, ruler }
 * t: 0…100, NOW = 50. Хронологія — зліва направо; стрілка перспективи
 * «looking back» — справа наліво, від точки відліку.
 * interactive: onRef(t) / onEvent(t) — перетягування, ←/→, Home/End.
 * ═══════════════════════════════════════════════════════════════ */
function PfTimeline({ spec, anim = true, compact, onRef, onEvent, label, highlight, viewT, className, connKey, refRange = [6, 94], eventRange = [3, 97], hideLookBack, legend, refValue, eventValue }) {
  const [box, W] = usePfWidth(280);
  const svgRef = useRef(null);
  const uid = useMemo(() => 'pft' + Math.random().toString(36).slice(2, 8), []);
  const s = spec || {};
  const [drag, setDrag] = useState(null);
  const tweenOn = anim && !drag;
  const refT = usePfTween(s.ref ? s.ref.t : null, tweenOn);
  const ev0 = (s.events || [])[0];
  const evT = usePfTween(ev0 ? ev0.t : null, tweenOn);
  const barFrom = usePfTween(s.bar ? s.bar.from : null, tweenOn);
  const viewTw = usePfTween(viewT == null ? null : viewT, anim, 1100);
  const narrow = W < 560;
  const H = compact ? 196 : 236;
  const Y = compact ? 118 : 136;
  const pad = narrow ? 22 : 40;
  const X = (t) => pad + (t / 100) * (W - pad * 2);
  const fs = narrow ? 12 : 13.5;
  const tw = (txt, f = fs) => String(txt || '').length * f * 0.56;
  const fit = (x, txt, f = fs) => { const w = tw(txt, f) / 2 + 4; return clamp(x, w, W - w); };
  const events = (s.events || []).map((e, i) => (i === 0 && evT != null ? { ...e, t: evT } : e));
  const hasRef = !!s.ref && !s.noConnection;
  const rT = refT == null ? 50 : refT;
  const zone = pfZone(rT);
  const bar = s.bar ? { ...s.bar, from: barFrom == null ? s.bar.from : barFrom } : null;
  const barTo = bar ? (bar.to != null ? bar.to : rT) : null;
  const earliest = bar ? bar.from : (events.length ? Math.min(...events.map(e => e.t)) : null);
  const latest = bar ? bar.from : (events.length ? Math.max(...events.map(e => e.t)) : null);
  const invalid = hasRef && latest != null && latest > rT - 0.8;
  const xr = X(rT), x0 = earliest != null ? X(earliest) : null;
  const showLook = hasRef && !invalid && x0 != null && !hideLookBack && xr - x0 > 24;
  const wrapAt = narrow ? 12 : 99;
  const split2 = (txt) => { const t = String(txt || ''); if (t.length <= wrapAt) return [t]; const mid = t.length / 2; let best = -1; for (let i = 0; i < t.length; i++) if (t[i] === ' ' && (best < 0 || Math.abs(i - mid) < Math.abs(best - mid))) best = i; return best < 0 ? [t] : [t.slice(0, best), t.slice(best + 1)]; };
  const evLines = ev0 ? split2(ev0.label) : [''];
  const lookY0 = Y - 58, lookTop = Y - (compact ? 82 : 96), lookY1 = Y - (evLines.length > 1 ? 58 : 42);
  const nowX = X(50);
  const refAtNow = hasRef && zone === 'now';
  const tFromClient = (clientX) => {
    const svg = svgRef.current; if (!svg) return 50;
    const r = svg.getBoundingClientRect(); const px = (clientX - r.left) * (W / (r.width || W));
    return clamp(((px - pad) / (W - pad * 2)) * 100, 0, 100);
  };
  const handleProps = (kind, value, onSet, range, name, valueText) => onSet ? {
    tabIndex: 0, role: 'slider', 'aria-label': name, 'aria-valuemin': range[0], 'aria-valuemax': range[1], 'aria-valuenow': Math.round(value), 'aria-valuetext': valueText, 'aria-orientation': 'horizontal',
    className: cx('pf-tl-handle', `is-${kind}`, drag === kind && 'is-drag'),
    onPointerDown: (e) => { if (e.button > 0) return; e.preventDefault(); try { e.currentTarget.setPointerCapture(e.pointerId); } catch (x) {} setDrag(kind); onSet(tFromClient(e.clientX)); },
    onPointerMove: (e) => { if (drag === kind) onSet(tFromClient(e.clientX)); },
    onPointerUp: () => setDrag(null), onPointerCancel: () => setDrag(null),
    onKeyDown: (e) => {
      const step = e.shiftKey ? 10 : 2; let n = null;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') n = value - step; else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') n = value + step;
      else if (e.key === 'Home') n = range[0]; else if (e.key === 'End') n = range[1]; else if (e.key === 'PageDown') n = value - 10; else if (e.key === 'PageUp') n = value + 10;
      if (n != null) { e.preventDefault(); onSet(clamp(n, range[0], range[1])); }
    },
  } : { className: cx('pf-tl-handle', `is-${kind}`, 'is-static') };
  const zName = { past: 'in the past', now: 'at NOW', future: 'in the future' };
  const aria = label || `Timeline. ${hasRef ? `Reference point: ${s.ref.label} (${zName[zone]}).` : ''} ${bar ? `Situation: ${bar.label}, from earlier up to the reference point.` : events.length ? `Earlier: ${events.map(e => e.label).join(', ')}.` : ''} ${invalid ? 'The situation is after the reference point.' : ''}`;
  const interactive = !!(onRef || onEvent);
  return (
    <figure ref={box} className={cx('pf-tl', compact && 'is-compact', narrow && 'is-narrow', anim && 'is-anim', hasRef && `pf-z-${zone}`, invalid && 'is-invalid', interactive && 'is-interactive', highlight && `pf-hl-${highlight}`, className)} data-ti-keys={interactive ? '' : undefined}>
      <svg ref={svgRef} width={W} height={H} viewBox={`0 0 ${W} ${H}`} role={interactive ? 'group' : 'img'} aria-label={aria}>
        <defs>
          <linearGradient id={`${uid}-ax`} x1="0" x2="1"><stop offset="0" className="pf-stop-past" /><stop offset="0.5" className="pf-stop-now" /><stop offset="1" className="pf-stop-future" /></linearGradient>
          <linearGradient id={`${uid}-bar`} x1="0" x2="1"><stop offset="0" className="pf-stop-gold" stopOpacity="0.35" /><stop offset="1" className="pf-stop-gold" stopOpacity="1" /></linearGradient>
          <linearGradient id={`${uid}-fade`} x1="0" x2="1"><stop offset="0" className="pf-stop-gold" stopOpacity="0.8" /><stop offset="1" className="pf-stop-gold" stopOpacity="0" /></linearGradient>
          <filter id={`${uid}-glow`} x="-20%" y="-200%" width="140%" height="500%"><feGaussianBlur stdDeviation="3.2" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
          <marker id={`${uid}-ah`} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" className="pf-ah" /></marker>
          <marker id={`${uid}-ahs`} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" className="pf-ah-shift" /></marker>
        </defs>
        {/* Зони */}
        <rect x={pad - 14} y={8} width={nowX - pad + 14} height={H - 16} rx="14" className={cx('pf-tl-zone is-past', highlight === 'past' && 'is-hl')} />
        <rect x={nowX} y={8} width={W - pad + 14 - nowX} height={H - 16} rx="14" className={cx('pf-tl-zone is-future', highlight === 'future' && 'is-hl')} />
        <text x={X(24)} y={27} textAnchor="middle" className="pf-tl-zl is-past">PAST</text>
        <text x={X(76)} y={27} textAnchor="middle" className="pf-tl-zl is-future">FUTURE</text>
        {/* Вісь і NOW */}
        <line x1={pad - 10} y1={Y} x2={W - pad + 8} y2={Y} className="pf-tl-axis" stroke={`url(#${uid}-ax)`} markerEnd={`url(#${uid}-ah)`} />
        {Array.from({ length: 11 }, (_, i) => <line key={i} x1={X(i * 10)} y1={Y - 4} x2={X(i * 10)} y2={Y + 4} className="pf-tl-tick" />)}
        <line x1={nowX} y1={36} x2={nowX} y2={Y + 12} className={cx('pf-tl-now', highlight === 'now' && 'is-hl')} />
        <rect x={nowX - (narrow ? 20 : 24)} y={13} width={narrow ? 40 : 48} height={20} rx="10" className={cx('pf-tl-nowpill', highlight === 'now' && 'is-hl')} />
        <text x={nowX} y={27.5} textAnchor="middle" className="pf-tl-zl is-now">NOW</text>
        {s.nowLabel && !refAtNow && <text x={fit(nowX, s.nowLabel, fs - 1)} y={Y + 30} textAnchor="middle" className="pf-tl-sub">{s.nowLabel}</text>}
        {s.speaker && !refAtNow && <text x={Math.min(nowX + 8, W - tw('NOW: ' + s.speaker, fs - 1) - 6)} y={Y + (s.nowLabel ? 48 : 30)} textAnchor="start" className="pf-tl-sub is-speaker">◂ NOW: {s.speaker}</text>}
        {/* Життя до точки відліку (досвід) */}
        {s.lifeSpan && hasRef && (
          <g className="pf-tl-life">
            <path d={`M ${X(s.lifeSpan.from)} ${Y + 18} L ${X(s.lifeSpan.from)} ${Y + 24} L ${xr} ${Y + 24} L ${xr} ${Y + 18}`} />
            <text x={fit((X(s.lifeSpan.from) + xr) / 2, s.lifeSpan.label, fs - 1)} y={Y + 42} textAnchor="middle" className="pf-tl-sub">{s.lifeSpan.label}</text>
          </g>
        )}
        {/* Situation Bar */}
        {bar && (
          <g className={cx('pf-tl-bar', bar.ghost && 'is-ghost', invalid && 'is-bad')} key={`bar-${connKey || ''}`}>
            {!invalid && <rect x={X(bar.from)} y={Y - 9} width={Math.max(4, X(barTo) - X(bar.from))} height={18} rx="9" fill={bar.ghost ? 'none' : `url(#${uid}-bar)`} className="pf-tl-barfill" filter={bar.ghost ? undefined : `url(#${uid}-glow)`} />}
            {invalid && <rect x={X(rT)} y={Y - 9} width={Math.max(4, X(bar.from) - X(rT))} height={18} rx="9" className="pf-tl-barbad" />}
            {bar.continues && !invalid && <rect x={X(barTo)} y={Y - 7} width={Math.min(70, W - pad - X(barTo))} height={14} rx="7" fill={`url(#${uid}-fade)`} className="pf-tl-barcont" />}
            {bar.continues && !invalid && !narrow && <text x={Math.min(W - pad, X(barTo) + 74)} y={Y + 5} textAnchor="end" className="pf-tl-sub is-cont">still…</text>}
            <text x={fit((X(bar.from) + X(invalid ? bar.from : barTo)) / 2, bar.label)} y={Y - 20} textAnchor="middle" className="pf-tl-label">{bar.label}</text>
            {bar.fromLabel && <text x={X(bar.from)} y={Y + 30} textAnchor={X(bar.from) < W / 2 ? 'start' : 'end'} className="pf-tl-sub">{bar.fromLabel}</text>}
            <circle cx={X(bar.from)} cy={Y} r="6" className="pf-tl-barstart" />
          </g>
        )}
        {/* Золотий зв’язок: від попередньої ситуації до точки відліку */}
        {hasRef && !bar && x0 != null && !invalid && <line key={`c-${connKey || ''}`} x1={x0} y1={Y} x2={xr} y2={Y} className="pf-tl-conn" filter={`url(#${uid}-glow)`} />}
        {hasRef && invalid && latest != null && (
          <g className="pf-tl-broken">
            <line x1={xr} y1={Y} x2={X(latest)} y2={Y} />
            <g transform={`translate(${(xr + X(latest)) / 2} ${Y - 18})`}><circle r="10" /><path d="M -4 -4 L 4 4 M 4 -4 L -4 4" /></g>
          </g>
        )}
        {/* Позначка часу для Past Simple (без зв’язку) */}
        {s.ruler && events[0] && (
          <g className="pf-tl-ruler">
            <rect x={X(events[0].t) - tw(s.ruler, fs) / 2 - 10} y={Y - 64} width={tw(s.ruler, fs) + 20} height={24} rx="12" />
            <text x={X(events[0].t)} y={Y - 47.5} textAnchor="middle">{s.ruler}</text>
          </g>
        )}
        {/* Події */}
        {events.map((e, i) => {
          const isMain = i === 0;
          const x = X(e.t);
          const short = String(e.label).length <= 2;
          const body = (
            <>
              <circle cx={x} cy={Y} r={narrow ? 9 : 11} className="pf-tl-event" />
              {short ? <text x={x} y={Y + 4.5} textAnchor="middle" className="pf-tl-evnum">{e.label}</text>
                : (() => { const ls = isMain ? evLines : split2(e.label); const lw = Math.max(...ls.map(l => l.length)); const fx = fit(x, 'x'.repeat(lw)); return <text x={fx} y={Y - 22 - (ls.length - 1) * 16} textAnchor="middle" className="pf-tl-label">{ls.map((l, k) => <tspan key={k} x={fx} dy={k ? 16 : 0}>{l}</tspan>)}</text>; })()}
            </>
          );
          if (isMain && onEvent) {
            return (
              <g key={i} {...handleProps('event', eventValue != null ? eventValue : ev0.t, onEvent, eventRange, 'Earlier situation', `${e.label}: ${e.t < rT ? 'before' : 'after'} the reference point`)}>
                <circle cx={x} cy={Y} r="24" className="pf-tl-hit" />{body}
              </g>
            );
          }
          return <g key={i} className="pf-tl-ev">{body}</g>;
        })}
        {s.resultLabel && hasRef && !invalid && <text x={fit(xr + 12 + tw(s.resultLabel, fs - 1) / 2, s.resultLabel, fs - 1)} y={Y - 22} textAnchor="middle" className="pf-tl-sub is-result">→ {s.resultLabel}</text>}
        {/* Стрілка перспективи: «looking back» */}
        {showLook && (
          <g className="pf-tl-look" key={`l-${connKey || ''}-${zone}`}>
            <path d={`M ${xr - 4} ${lookY0} Q ${(xr + x0) / 2} ${lookTop - 14} ${x0 + 2} ${lookY1}`} markerEnd={`url(#${uid}-ah)`} />
            {(xr - x0) > 130 && <text x={fit((xr + x0) / 2, 'looking back', fs - 1.5)} y={(lookY0 + 2 * (lookTop - 14) + lookY1) / 4 + 27} textAnchor="middle" className="pf-tl-looklabel">looking back</text>}
          </g>
        )}
        {/* Зсув точки зору: NOW → точка відліку */}
        {(s.shift || viewT != null) && hasRef && zone !== 'now' && (() => {
          const vx = viewT != null && viewTw != null ? X(viewTw) : xr;
          return (
            <g className="pf-tl-shift">
              {Math.abs(vx - nowX) > 14 && <line x1={nowX} y1={44} x2={vx + (vx < nowX ? 8 : -8)} y2={44} markerEnd={`url(#${uid}-ahs)`} />}
              <g transform={`translate(${vx} ${44})`} className="pf-tl-eye"><path d="M -9 0 Q 0 -8 9 0 Q 0 8 -9 0 Z" /><circle r="2.6" /></g>
            </g>
          );
        })()}
        {/* Точка відліку */}
        {hasRef && (
          <g {...handleProps('ref', refValue != null ? refValue : s.ref.t, onRef, refRange, 'Reference point', `Reference point ${zName[pfZone(refValue != null ? refValue : s.ref.t)]}: ${s.ref.label}`)}>
            <circle cx={xr} cy={Y} r="26" className="pf-tl-hit" />
            <line x1={xr} y1={Y - 62} x2={xr} y2={Y + 14} className="pf-tl-beam" />
            <rect x={xr - 10} y={Y - 10} width="20" height="20" rx="3" transform={`rotate(45 ${xr} ${Y})`} className="pf-tl-ref" />
            <text x={fit(xr, 'REFERENCE POINT', fs - 3)} y={Y + 32} textAnchor="middle" className="pf-tl-cap">REFERENCE POINT</text>
            <text x={fit(xr, s.ref.label)} y={Y + 50} textAnchor="middle" className="pf-tl-reflabel">{s.ref.label}</text>
          </g>
        )}
      </svg>
      {legend}
    </figure>
  );
}

/* ═══ PfDropBoard — drag & drop з альтернативами ══════════════════
 * value: { slotId: itemId }. Миша/дотик — перетягування; клавіатура й
 * дотик — «натисни картку → натисни місце»; × повертає картку назад.
 * ═══════════════════════════════════════════════════════════════ */
function PfDropBoard({ items, slots, value, onChange, locked, results = {}, mode = 'match', showUk, reveal, answer, label }) {
  const [sel, setSel] = useState(null);
  const [drag, setDrag] = useState(null);
  const [msg, setMsg] = useState('');
  const suppress = useRef(false);
  const text = (id) => (items.find(i => i.id === id) || {}).text || '';
  const slotLabel = (id) => (slots.find(s => s.id === id) || {}).label || (slots.find(s => s.id === id) || {}).text || '';
  const placedIn = (itemId) => Object.keys(value || {}).find(k => value[k] === itemId);
  const isLockedSlot = (sid) => locked || results[sid] === 'ok';
  const pool = items.filter(it => !placedIn(it.id));
  const place = (itemId, slotId) => {
    const from = placedIn(itemId);
    if (from && isLockedSlot(from)) return;
    if (slotId && isLockedSlot(slotId)) return;
    const next = { ...(value || {}) };
    if (from) delete next[from];
    if (slotId) { const prev = next[slotId]; if (prev && from) next[from] = prev; next[slotId] = itemId; }
    onChange(next); setSel(null);
    setMsg(slotId ? `Placed “${text(itemId)}” → “${slotLabel(slotId)}”.` : `“${text(itemId)}” returned to the cards.`);
    twPlay('soft');
  };
  const onDown = (e, id) => {
    if (locked || e.button > 0) return;
    const from = placedIn(id); if (from && isLockedSlot(from)) return;
    const r = e.currentTarget.getBoundingClientRect();
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch (x) {}
    setDrag({ id, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, ox: e.clientX - r.left, oy: e.clientY - r.top, w: r.width, moved: false });
  };
  const onMove = (e) => { if (!drag) return; const moved = drag.moved || Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) > 6; setDrag(d => d && ({ ...d, x: e.clientX, y: e.clientY, moved })); };
  const onUp = (e) => {
    if (!drag) return;
    if (drag.moved) {
      suppress.current = true; setTimeout(() => { suppress.current = false; }, 0);
      const el = document.elementFromPoint(e.clientX, e.clientY);
      const slot = el && el.closest && el.closest('[data-pf-slot]');
      if (slot) place(drag.id, slot.getAttribute('data-pf-slot'));
      else if (el && el.closest && el.closest('[data-pf-pool]')) { if (placedIn(drag.id)) place(drag.id, null); }
    }
    setDrag(null);
  };
  const pick = (id) => {
    if (suppress.current || locked) return;
    const from = placedIn(id); if (from && isLockedSlot(from)) return;
    setSel(s => (s === id ? null : id));
    setMsg(sel === id ? 'Card released.' : `Selected “${text(id)}”. Now choose a place.`);
  };
  const chip = (id, inSlot) => (
    <button key={id} type="button" className={cx('pf-chip', sel === id && 'is-sel', drag && drag.id === id && drag.moved && 'is-ghosted', inSlot && 'is-in')}
      aria-pressed={sel === id} disabled={locked || (inSlot && isLockedSlot(placedIn(id)))}
      onPointerDown={(e) => onDown(e, id)} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={() => setDrag(null)}
      onClick={(e) => { e.stopPropagation(); if (inSlot && sel && sel !== id && !suppress.current) { const sl = placedIn(id); if (sl && !isLockedSlot(sl)) { place(sel, sl); return; } } pick(id); }}>
      {!locked && <span className="pf-chip-grip" aria-hidden="true"><TiIcon name="grip" size={15} /></span>}
      <span className="pf-chip-t">{text(id)}</span>
    </button>
  );
  return (
    <div className={cx('pf-board', `is-${mode}`, locked && 'is-locked')} data-ti-keys>
      <p className="ti-sr-only" aria-live="polite">{msg}</p>
      <div className={cx('pf-pool', !pool.length && 'is-empty')} data-pf-pool onClick={() => { if (sel && placedIn(sel)) place(sel, null); }}>
        <span className="pf-pool-l">{label || 'Cards'}</span>
        {pool.length ? pool.map(it => chip(it.id, false)) : <span className="ti-muted">All cards placed.</span>}
      </div>
      <div className={cx('pf-slots', `is-${mode}`)}>
        {slots.map((sl, i) => {
          const it = value && value[sl.id];
          const res = results[sl.id];
          const correctItem = answer ? answer[sl.id] : null;
          return (
            <div key={sl.id} className={cx('pf-slotrow', res && `is-${res}`)}>
              <div role="button" tabIndex={isLockedSlot(sl.id) ? -1 : 0} data-pf-slot={sl.id}
                className={cx('pf-slot', it && 'is-filled', sel && !isLockedSlot(sl.id) && 'is-armed', drag && drag.moved && 'is-dropzone')}
                aria-label={`${mode === 'order' ? 'Place' : 'Explanation'} ${i + 1}: ${sl.label || sl.text}${it ? `. Card: ${text(it)}` : '. Empty'}`}
                onClick={() => { if (sel) place(sel, sl.id); else if (it) pick(it); }}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (sel) place(sel, sl.id); else if (it) pick(it); } }}>
                {it ? chip(it, true) : <span className="pf-slot-empty">{sel ? 'Place here' : 'Drop a card here'}</span>}
                {it && !isLockedSlot(sl.id) && <button type="button" className="pf-slot-x" aria-label={`Return “${text(it)}”`} onClick={(e) => { e.stopPropagation(); place(it, null); }}><TiIcon name="x" size={13} /></button>}
                {res === 'ok' && <span className="pf-slot-mark" aria-hidden="true"><TiIcon name="check" size={15} /></span>}
                {res === 'bad' && <span className="pf-slot-mark is-bad" aria-hidden="true"><TiIcon name="x" size={15} /></span>}
              </div>
              <div className="pf-slot-label">
                <span>{sl.label || sl.text}</span>
                <Uk show={showUk} block>{sl.uk}</Uk>
                {reveal && correctItem && res !== 'ok' && <span className="pf-reveal"><TiIcon name="eye" size={13} /> {text(correctItem)}</span>}
              </div>
            </div>
          );
        })}
      </div>
      {drag && drag.moved && (
        <div className="pf-ghost" style={{ left: drag.x - drag.ox, top: drag.y - drag.oy, width: drag.w }} aria-hidden="true">
          <span className="pf-chip is-ghost"><span className="pf-chip-t">{text(drag.id)}</span></span>
        </div>
      )}
    </div>
  );
}

/* ═══ Підказки (3 рівні) ═══════════════════════════════════════ */
const PF_LADDER = [
  { en: 'Find the reference point.', uk: 'Знайди точку відліку.' },
  { en: 'Are we looking back from now, the past, or the future?', uk: 'Ми дивимося назад від «зараз», від минулого чи від майбутнього?' },
  { en: 'Choose the correct auxiliary and add V3.', uk: 'Обери правильне допоміжне дієслово й додай V3.' },
];
function PfHints({ level, showUk, extra }) {
  if (!level) return null;
  return (
    <ol className="pf-hints" aria-live="polite">
      {PF_LADDER.slice(0, level).map((h, i) => <li key={i}><TiIcon name="hint" size={14} /> <span>{h.en}<Uk show={showUk}>{` · ${h.uk}`}</Uk></span></li>)}
      {extra && level >= 3 && <li className="is-extra"><TiIcon name="search" size={14} /> <span>{extra.en}<Uk show={showUk}>{extra.uk ? ` · ${extra.uk}` : ''}</Uk></span></li>}
    </ol>
  );
}

/* ═══ PfGapItem — пропуски з чесною перевіркою ═══════════════════
 * item: { id, template: '… {0} …', verb, gaps: [[accepted…]], model, uk, diagnose }
 * st:   { vals, tries, oks, done, how: 'ok'|'shown'|'wrong', fb, level }
 * lockOnFirst — для тесту: перша перевірка остаточна.
 * ═══════════════════════════════════════════════════════════════ */
function PfGapItem({ item, st = {}, onChange, onFirst, reveal, showUk, hideExpl, lockOnFirst, number, noHints }) {
  const parts = String(item.template).split(/\{(\d)\}/);
  const vals = st.vals || [];
  const done = !!st.done;
  const ids = useMemo(() => item.gaps.map((_, i) => `pfg-${item.id}-${i}-${Math.random().toString(36).slice(2, 6)}`), [item.id]);
  const firstAccepted = (i) => String(item.gaps[i][0]);
  const check = () => {
    if (done) return;
    if (item.gaps.some((_, i) => !String(vals[i] || '').trim())) { onChange({ ...st, empty: true }); return; }
    const oks = item.gaps.map((acc, i) => pfMatch(vals[i], acc));
    const ok = oks.every(Boolean);
    const tries = (st.tries || 0) + 1;
    if (!st.tries && onFirst) onFirst(ok);
    let fb = null;
    if (!ok) { const joined = vals.join(' '); const d = (item.diagnose || []).find(x => x.any.some(a => pfHas(joined, a))); if (d) fb = { en: d.hint, uk: d.hintUk }; }
    const fin = ok || !!lockOnFirst;
    onChange({ ...st, tries, oks, empty: false, fb, done: fin, how: ok ? 'ok' : (lockOnFirst ? 'wrong' : undefined), level: ok ? (st.level || 0) : Math.min(3, (st.level || 0) + 1) });
    twPlay(ok ? 'ok' : 'soft');
  };
  const setVal = (i, v) => { const n = [...vals]; n[i] = v; onChange({ ...st, vals: n, oks: null, empty: false }); };
  const showModel = done && st.how !== 'ok';
  let gi = 0;
  return (
    <div className={cx('pf-gap', done && 'is-done', st.how === 'ok' && 'is-ok', st.how === 'wrong' && 'is-wrong')}>
      <p className="pf-gap-s">
        {number && <span className="ti-dq-n">{number}</span>}
        <span className="pf-gap-line">
          {parts.map((p, i) => {
            if (i % 2 === 0) return <React.Fragment key={i}>{p}</React.Fragment>;
            const k = Number(p); gi++;
            const okCls = st.oks ? (st.oks[k] ? 'is-ok' : 'is-bad') : null;
            const width = Math.max(7, ...item.gaps[k].map(a => String(a).length)) + 2;
            return (
              <input key={i} id={ids[k]} className={cx('pf-gap-in', okCls, showModel && 'is-model')} style={{ width: `${width}ch` }}
                value={showModel ? firstAccepted(k) : (vals[k] || '')} disabled={done} autoComplete="off" autoCapitalize="off" spellCheck="false"
                aria-label={`Gap ${gi}${item.verb ? ` (${item.verb})` : ''}`}
                onChange={(e) => setVal(k, e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); check(); } }} />
            );
          })}
          {item.verb && <span className="pf-gap-verb"> ({item.verb})</span>}
        </span>
      </p>
      <Uk show={showUk} block>{item.uk}</Uk>
      {!done && (
        <div className="ti-ex-actions">
          <TiButton variant="primary" size="sm" icon="check" onClick={check}>Check</TiButton>
          {!noHints && (st.level || 0) < 3 && <TiButton size="sm" icon="hint" onClick={() => onChange({ ...st, level: (st.level || 0) + 1 })}>{st.level ? 'Next hint' : 'Hint'}</TiButton>}
          {!lockOnFirst && (st.tries || 0) >= 2 && <TiButton size="sm" icon="eye" onClick={() => onChange({ ...st, done: true, how: 'shown' })}>Show answer</TiButton>}
          {(st.tries || 0) > 0 && !lockOnFirst && <TiButton size="sm" icon="refresh" onClick={() => onChange({ ...st, vals: [], oks: null, fb: null })}>Try again</TiButton>}
        </div>
      )}
      <div aria-live="polite">
        {st.empty && !done && <p className="pf-note"><TiIcon name="pen" size={14} /> Fill in every gap first.</p>}
        {!done && st.oks && !st.oks.every(Boolean) && (
          <div className="ti-feedback is-mid"><div className="ti-feedback-title"><TiIcon name="refresh" size={16} /> Connection unstable — try again.</div>
            {st.fb && <p><TiIcon name="hint" size={14} /> {st.fb.en}<Uk show={showUk}>{st.fb.uk ? ` · ${st.fb.uk}` : ''}</Uk></p>}</div>
        )}
        {!noHints && !done && <PfHints level={st.level || 0} showUk={showUk} />}
        {done && st.how === 'ok' && <div className="ti-feedback is-good"><div className="ti-feedback-title"><TiIcon name="check" size={16} /> {(st.tries || 1) <= 1 ? 'Connection repaired!' : 'Yes — repaired!'}</div>{!hideExpl && <p>“{item.model}”</p>}</div>}
        {done && st.how === 'wrong' && <div className="ti-feedback is-info"><div className="ti-feedback-title"><TiIcon name="eye" size={16} /> Correct answer</div><p>“{item.model}”</p>{st.fb && !hideExpl && <p className="ti-feedback-expl">{st.fb.en}<Uk show={showUk} block>{st.fb.uk}</Uk></p>}</div>}
        {done && st.how === 'shown' && <div className="ti-feedback is-info"><div className="ti-feedback-title"><TiIcon name="eye" size={16} /> Answer</div><p>“{item.model}”</p></div>}
        {!done && reveal && <p className="pf-note is-reveal"><TiIcon name="eye" size={14} /> Answer: {item.model}</p>}
      </div>
    </div>
  );
}

/* ═══ Послідовність питань (одне за раз) ═════════════════════════
 * Обгортка над DiscoveryQuestion (ti-discovery.jsx): prompt може бути
 * React-вузлом (речення з позначками), after(q) — що показати після
 * відповіді (наприклад, таймлайн). У Teacher Mode можна йти далі одразу.
 * ═══════════════════════════════════════════════════════════════ */
function PfQSeq({ ctx, items, stateKey = 'q', idPrefix = '', render, after, onSolved, label = 'Question', tags }) {
  const S = ctx.sstate; const qs = S[stateKey] || {};
  const firstOpen = items.findIndex(q => !qDone(qs[q.id]));
  const [view, setView] = useState(firstOpen < 0 ? items.length - 1 : firstOpen);
  const q = items[view];
  const st = qs[q.id];
  const prevDone = useRef(qDone(st));
  useEffect(() => { const d = qDone(st); if (d && !prevDone.current && onSolved) onSolved(q, st); prevDone.current = d; }, [qDone(st), q.id]);
  const shaped = { ...q, prompt: render ? render(q) : q.prompt, explanation: ctx.hideExplanation ? null : q.explanation, explanationUk: ctx.hideExplanation ? null : q.explanationUk };
  return (
    <div className="pf-qseq">
      <div className="ti-qseq-head">
        <span className="ti-counter">{label} {view + 1} of {items.length}</span>
        <div className="ti-qseq-dots" aria-hidden="true">{items.map((x, i) => <span key={x.id} className={cx('ti-qdot', i === view && 'is-on', qDone(qs[x.id]) && 'is-done')} />)}</div>
      </div>
      <DiscoveryQuestion key={q.id} q={shaped} st={st} reveal={ctx.revealAnswers} showUk={ctx.showUk}
        onChange={(v) => setNested(ctx, stateKey, q.id, v)}
        onFirst={(ok, self) => !self && ctx.onResult({ correct: ok, score: ok ? 1 : 0, exercise: { id: `${idPrefix}${q.id}`, tags: { skill: 'understanding', aspect: 'perfect', world: q.ref === 'now' ? 'present' : q.ref, ...(tags || {}) } } })} />
      {after && qDone(st) && <div className="pf-after">{after(q, st)}</div>}
      <div className="ti-ex-actions">
        {view > 0 && <TiButton size="sm" icon="left" onClick={() => setView(view - 1)}>Previous</TiButton>}
        {view < items.length - 1 && <TiButton size="sm" variant={qDone(st) ? 'primary' : 'ghost'} iconRight="right" disabled={!qDone(st) && !ctx.teacherMode} onClick={() => setView(view + 1)}>Next {label.toLowerCase()}</TiButton>}
      </div>
    </div>
  );
}
const pfAllDone = (S, items, key = 'q') => items.every(q => qDone((S[key] || {})[q.id]));

/* ═══ PfAuxBuilder — Subject + aux + V3 ══════════════════════════
 * subjects: [{ id, text, aux, short }] або рядки (тоді aux = fixedAux)
 * Форми: Affirmative / Negative / Question. V3 стоїть на місці.
 * ═══════════════════════════════════════════════════════════════ */
const PF_DEFAULT_VERBS = [{ base: 'finish', v3: 'finished' }, { base: 'leave', v3: 'left' }, { base: 'see', v3: 'seen' }, { base: 'forget', v3: 'forgotten' }, { base: 'repair', v3: 'repaired' }];
const PF_NEG = { have: 'haven’t', has: 'hasn’t', had: 'hadn’t', 'will have': 'won’t have' };
const PF_SHORT = { I: 'I’', You: 'You’', We: 'We’', They: 'They’', He: 'He’', She: 'She’', It: 'It’' };
function pfForms(subj, aux, v3) {
  const low = subj === 'I' || /^[A-Z][a-z]+$/.test(subj) && !['You', 'We', 'They', 'He', 'She', 'It'].includes(subj) ? subj : subj.toLowerCase();
  const q = aux === 'will have' ? `Will ${low} have ${v3}?` : `${pfCap(aux)} ${low} ${v3}?`;
  const sh = PF_SHORT[subj] ? (aux === 'will have' ? `${PF_SHORT[subj]}ll have ${v3}.` : aux === 'had' ? `${PF_SHORT[subj]}d ${v3}.` : aux === 'has' ? `${PF_SHORT[subj]}s ${v3}.` : `${PF_SHORT[subj]}ve ${v3}.`) : null;
  return { aff: `${subj} ${aux} ${v3}.`, neg: `${subj} ${PF_NEG[aux]} ${v3}.`, q, short: sh };
}
function PfFormula({ parts, auxKey, className }) {
  return (
    <div className={cx('pf-formula', className)} aria-label={`Structure: ${parts.join(' + ')}`}>
      <span className="pf-fx is-subj">{parts[0]}</span><b aria-hidden="true">+</b>
      <span className="pf-fx is-aux" key={auxKey || parts[1]}>{parts[1]}</span><b aria-hidden="true">+</b>
      <span className="pf-fx is-v3">{parts[2]}</span>
    </div>
  );
}
function PfAuxBuilder({ cfg, fixedAux, ctx, onSeen, tone }) {
  const subjects = (cfg.subjects || []).map(s => (typeof s === 'string' ? { id: s, text: s, aux: fixedAux } : s));
  const verbs = cfg.verbs || PF_DEFAULT_VERBS;
  const [subj, setSubj] = useState(subjects[0].id);
  const [verb, setVerb] = useState(verbs[0].base);
  const [form, setForm] = useState('aff');
  const S = subjects.find(s => s.id === subj) || subjects[0];
  const V = verbs.find(v => v.base === verb) || verbs[0];
  const aux = S.aux || fixedAux;
  const f = pfForms(S.text, aux, V.v3);
  useEffect(() => { onSeen && onSeen(aux, subj); }, [aux, subj]);
  const sentence = f[form];
  const auxShown = form === 'neg' ? PF_NEG[aux] : aux;
  const seg = (() => {
    if (form === 'q') return null;
    const i = sentence.indexOf(` ${auxShown} `);
    return i < 0 ? null : { a: sentence.slice(0, i + 1), aux: auxShown, b: ' ', v3: V.v3, c: sentence.slice(i + 2 + auxShown.length + V.v3.length) };
  })();
  return (
    <div className={cx('pf-builder', tone && `is-${tone}`)}>
      <PfFormula parts={[cfg.formula ? cfg.formula[0] : 'Subject', aux, 'V3']} auxKey={aux} />
      <div className="pf-builder-row">
        <div className="pf-builder-label">Subject</div>
        <div className="pf-chips" role="radiogroup" aria-label="Subject">
          {subjects.map(s => <button key={s.id} type="button" role="radio" aria-checked={subj === s.id} className={cx('ti-chip', subj === s.id && 'is-on')} onClick={() => setSubj(s.id)}>{s.text}</button>)}
        </div>
      </div>
      <div className="pf-builder-row">
        <div className="pf-builder-label">Verb</div>
        <div className="pf-chips" role="radiogroup" aria-label="Verb">
          {verbs.map(v => <button key={v.base} type="button" role="radio" aria-checked={verb === v.base} className={cx('ti-chip', verb === v.base && 'is-on')} onClick={() => setVerb(v.base)}>{v.base} → <b>{v.v3}</b></button>)}
        </div>
      </div>
      <div className="ti-seg pf-forms" role="tablist" aria-label="Sentence type">
        {[['aff', 'Affirmative', '+'], ['neg', 'Negative', '−'], ['q', 'Question', '?']].map(([k, l, sym]) => (
          <button key={k} type="button" role="tab" aria-selected={form === k} className={cx('ti-seg-btn', form === k && 'is-on')} onClick={() => setForm(k)}><span aria-hidden="true">{sym}</span> {l}</button>
        ))}
      </div>
      <div className="pf-builder-out" aria-live="polite">
        <p className="pf-builder-s">
          {seg ? <>{seg.a}<mark className="pf-m-aux" key={`${aux}-${form}`}>{seg.aux}</mark>{seg.b}<mark className="pf-m-v3">{seg.v3}</mark>{seg.c}</> : sentence}
          {' '}<SpeakButton text={sentence.replace(/[’]/g, "'")} />
        </p>
        {form === 'aff' && f.short && <p className="pf-builder-short">Short form: <b>{f.short}</b></p>}
      </div>
      {cfg.note && <p className="pf-note"><TiIcon name="sparkles" size={14} /> {cfg.note}<Uk show={ctx.showUk}>{cfg.noteUk ? ` · ${cfg.noteUk}` : ''}</Uk></p>}
    </div>
  );
}
function PfFormsList({ forms }) {
  return (
    <div className="pf-formlist">
      <p><span className="pf-sign is-pos" aria-label="Affirmative">+</span> {forms.aff}</p>
      <p><span className="pf-sign is-neg" aria-label="Negative">−</span> {forms.neg}</p>
      <p><span className="pf-sign is-q" aria-label="Question">?</span> {forms.q}</p>
    </div>
  );
}

/* ═══ Сцени: фото або SVG-ілюстрація (без тексту на зображенні) ═══ */
const PF_TINT = { past: '#A78BFA', present: '#38BDF8', now: '#38BDF8', future: '#FB923C', gold: '#F5C451' };
function PfArt({ art = 'portals', tint = 'gold', restored = 0 }) {
  const u = useTwUid('pfa');
  const c = PF_TINT[tint] || PF_TINT.gold;
  const P = [{ k: 'past', x: 330, c: PF_TINT.past }, { k: 'now', x: 800, c: PF_TINT.now }, { k: 'future', x: 1270, c: PF_TINT.future }];
  const arch = (x, y = 640, w = 118, h = 310) => `M ${x - w} ${y} L ${x - w} ${y - h} A ${w} ${w} 0 0 1 ${x + w} ${y - h} L ${x + w} ${y} Z`;
  const spark = (x, y, i) => <circle key={`s${i}`} cx={x} cy={y} r={2 + (i % 3)} className="pf-art-spark" style={{ '--i': i }} />;
  const particles = Array.from({ length: 22 }, (_, i) => <circle key={i} cx={(i * 211) % 1600} cy={90 + ((i * 137) % 620)} r={1.5 + (i % 3)} className="pf-art-dust" style={{ '--i': i }} />);
  const gold = (d, ok, k) => (
    <g key={k} className={cx('pf-art-link', ok ? 'is-ok' : 'is-broken')}>
      <path d={d} />
    </g>
  );
  let scene = null;
  if (art === 'portals' || art === 'circle') {
    const circle = art === 'circle';
    const pts = circle ? [{ ...P[0], x: 470, y: 560 }, { ...P[1], x: 800, y: 430 }, { ...P[2], x: 1130, y: 560 }] : P.map(p => ({ ...p, y: 640 }));
    scene = (
      <>
        {circle && <ellipse cx="800" cy="610" rx="640" ry="170" className="pf-art-ring" />}
        {pts.map((p, i) => (
          <g key={p.k} className="pf-art-portal" style={{ '--c': p.c, '--i': i }}>
            <ellipse cx={p.x} cy={p.y + 8} rx={circle ? 110 : 150} ry="18" className="pf-art-base" />
            <path d={arch(p.x, p.y, circle ? 84 : 118, circle ? 220 : 310)} fill={`url(#${u}-p${i})`} />
            <path d={arch(p.x, p.y, circle ? 84 : 118, circle ? 220 : 310)} className="pf-art-arch" />
          </g>
        ))}
        {gold(`M ${pts[0].x + 60} ${pts[0].y - 200} Q ${(pts[0].x + pts[1].x) / 2} ${pts[0].y - 330} ${pts[1].x - 60} ${pts[1].y - 200}`, restored >= 1, 'a')}
        {gold(`M ${pts[1].x + 60} ${pts[1].y - 200} Q ${(pts[1].x + pts[2].x) / 2} ${pts[2].y - 330} ${pts[2].x - 60} ${pts[2].y - 200}`, restored >= 2, 'b')}
        {gold(`M ${pts[0].x} ${pts[0].y - 330} Q 800 ${circle ? 80 : 60} ${pts[2].x} ${pts[2].y - 330}`, restored >= 3, 'c')}
        {restored < 3 && [[560, 300], [575, 318], [1040, 300], [1028, 320], [800, 92], [815, 110]].map(([x, y], i) => spark(x, y, i))}
        <g transform={`translate(800 ${circle ? 640 : 700})`} className="pf-art-compass">
          <circle r="92" className="pf-art-brass" fill={`url(#${u}-brass)`} />
          <circle r="74" className="pf-art-dial" />
          <path d="M 0 -62 L 7 0 L 0 14 L -7 0 Z" className="pf-art-needle" />
          <circle r="9" fill={`url(#${u}-brass)`} />
        </g>
      </>
    );
  } else if (art === 'timeline' || art === 'console' || art === 'memories') {
    const nodes = [180, 420, 640, 800, 960, 1180, 1420];
    scene = (
      <>
        {art === 'console' && <path d="M 240 820 L 420 600 L 1180 600 L 1360 820 Z" className="pf-art-desk" />}
        <rect x="120" y="398" width="680" height="8" rx="4" fill={PF_TINT.past} opacity="0.55" />
        <rect x="800" y="398" width="680" height="8" rx="4" fill={PF_TINT.future} opacity="0.55" />
        <line x1="800" y1="250" x2="800" y2="560" stroke={PF_TINT.now} strokeWidth="5" className="pf-art-nowline" />
        {nodes.map((x, i) => <circle key={i} cx={x} cy="402" r={i === 3 ? 18 : 11} fill={i < 3 ? PF_TINT.past : i > 3 ? PF_TINT.future : PF_TINT.now} className="pf-art-node" style={{ '--i': i }} />)}
        {art !== 'console' && gold('M 420 380 Q 610 230 800 380', true, 'a')}
        {art !== 'console' && gold('M 960 380 Q 1070 260 1180 380', true, 'b')}
        {art === 'console' && <>{gold('M 420 380 Q 520 290 610 330', false, 'a')}{gold('M 660 320 Q 740 300 800 380', true, 'b')}{gold('M 960 380 Q 1070 260 1180 380', false, 'c')}</>}
        {art === 'memories' && [[300, 200, 0], [560, 160, 1], [1040, 170, 2], [1300, 220, 3], [430, 560, 4], [1180, 560, 5]].map(([x, y, i]) => (
          <g key={i} className="pf-art-frame" style={{ '--i': i }}><rect x={x - 80} y={y - 52} width="160" height="104" rx="12" /><circle cx={x - 30} cy={y - 10} r="14" /><path d={`M ${x - 70} ${y + 40} L ${x - 20} ${y} L ${x + 20} ${y + 28} L ${x + 45} ${y + 10} L ${x + 70} ${y + 40} Z`} /></g>
        ))}
        {art === 'timeline' && [[300, 250], [1300, 250], [560, 560], [1040, 560]].map(([x, y], i) => <rect key={i} x={x - 90} y={y - 40} width="180" height="80" rx="12" className="pf-art-holo" style={{ '--i': i }} />)}
      </>
    );
  } else if (art === 'door') {
    scene = (
      <>
        <path d="M 0 900 L 520 560 L 1080 560 L 1600 900 Z" className="pf-art-floor2" />
        <path d="M 0 0 L 520 200 L 520 560 L 0 900 Z" className="pf-art-wall" />
        <path d="M 1600 0 L 1080 200 L 1080 560 L 1600 900 Z" className="pf-art-wall" />
        <rect x="560" y="200" width="480" height="360" rx="18" className="pf-art-door" />
        <line x1="800" y1="214" x2="800" y2="548" className="pf-art-doorsplit" />
        <rect x="1060" y="350" width="34" height="62" rx="6" className="pf-art-lock" />
        <circle cx="1077" cy="368" r="7" className="pf-art-lockled" />
        <g transform="translate(470 700) rotate(-20)" className="pf-art-keyghost"><circle r="26" /><path d="M 22 0 L 120 0 M 90 0 L 90 22 M 110 0 L 110 18" /></g>
      </>
    );
  } else if (art === 'robot') {
    scene = (
      <>
        <rect x="420" y="610" width="760" height="40" rx="12" className="pf-art-desk" />
        <g className="pf-art-robot" transform="translate(800 470)">
          <rect x="-120" y="-90" width="240" height="180" rx="38" />
          <rect x="-80" y="-50" width="160" height="70" rx="20" className="pf-art-visor" />
          <circle cx="-38" cy="-15" r="12" className="pf-art-eyes" /><circle cx="38" cy="-15" r="12" className="pf-art-eyes" />
          <line x1="0" y1="-90" x2="0" y2="-140" /><circle cx="0" cy="-150" r="12" className="pf-art-eyes" />
          <rect x="-90" y="90" width="180" height="50" rx="14" />
        </g>
        {[[260, 300], [1340, 300], [300, 520], [1300, 520]].map(([x, y], i) => <rect key={i} x={x - 100} y={y - 60} width="200" height="120" rx="14" className="pf-art-holo" style={{ '--i': i }} />)}
        {gold('M 360 300 Q 560 180 690 420', true, 'a')}
      </>
    );
  } else if (art === 'archive') {
    scene = (
      <>
        {[[420, 330, 0], [800, 260, 1], [1180, 330, 2], [600, 560, 3], [1000, 560, 4]].map(([x, y, i]) => <rect key={i} x={x - 150} y={y - 90} width="300" height="180" rx="16" className="pf-art-holo is-strong" style={{ '--i': i }} />)}
        {gold('M 420 420 Q 600 520 760 470', true, 'a')}
        <circle cx="420" cy="330" r="16" fill={PF_TINT.past} className="pf-art-node" />
        <circle cx="800" cy="260" r="16" fill={PF_TINT.past} className="pf-art-node" />
      </>
    );
  } else if (art === 'clock') {
    scene = (
      <>
        <g transform="translate(800 420)" className="pf-art-clock">
          <circle r="250" className="pf-art-clockface" />
          {Array.from({ length: 12 }, (_, i) => <line key={i} x1="0" y1="-230" x2="0" y2="-200" transform={`rotate(${i * 30})`} className="pf-art-clocktick" />)}
          <line x1="0" y1="0" x2="0" y2="-150" transform="rotate(240)" className="pf-art-hand is-h" />
          <line x1="0" y1="0" x2="0" y2="-205" className="pf-art-hand is-m" />
          <circle r="16" fill={`url(#${u}-brass)`} />
        </g>
        {[[330, 640, 70], [1270, 620, 90], [1180, 180, 50]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} className="pf-art-gear" style={{ '--i': i }} />)}
        {gold('M 800 420 Q 1000 280 1100 160', true, 'a')}
      </>
    );
  }
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className={cx('pf-art', `is-${art}`)} style={{ '--tint': c }} aria-hidden="true">
      <defs>
        <radialGradient id={`${u}-bg`} cx="0.5" cy="0.42" r="0.85"><stop offset="0" stopColor={c} stopOpacity="0.38" /><stop offset="0.45" stopColor="#12183A" /><stop offset="1" stopColor="#04060E" /></radialGradient>
        <linearGradient id={`${u}-floor`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#141B3A" /><stop offset="1" stopColor="#03050B" /></linearGradient>
        <linearGradient id={`${u}-brass`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F6DC9A" /><stop offset="0.45" stopColor="#C0903F" /><stop offset="1" stopColor="#5E421A" /></linearGradient>
        {P.map((p, i) => <radialGradient key={i} id={`${u}-p${i}`} cx="0.5" cy="0.45" r="0.7"><stop offset="0" stopColor="#fff" stopOpacity="0.9" /><stop offset="0.35" stopColor={p.c} stopOpacity="0.8" /><stop offset="1" stopColor={p.c} stopOpacity="0.05" /></radialGradient>)}
      </defs>
      <rect width="1600" height="900" fill={`url(#${u}-bg)`} />
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={i * 180 - 20} y="40" width="164" height="540" rx="8" className="pf-art-panel" />)}
      <rect y="640" width="1600" height="260" fill={`url(#${u}-floor)`} />
      <ellipse cx="800" cy="780" rx="560" ry="70" className="pf-art-floorglow" />
      {particles}
      {scene}
    </svg>
  );
}

/* ═══ Фото сцен + шар анімацій (FX) ══════════════════════════════
 * Фото й SVG-шар лежать на одній «сцені» 16:9 (.pf-stage), яка обрізається
 * як object-fit: cover з власною точкою фокусу (--fy). Тому координати FX
 * (0…1600 × 0…900, як у кадрі) завжди точно лягають на деталі фото.
 * Анімації показують ідею Perfect: імпульс біжить від ранішої події до
 * точки відліку, і точка відліку спалахує. Motion off / reduced motion —
 * лишаються тільки фото й підписи. */
const pfFxS = (delay, extra) => ({ '--d': `${delay || 0}s`, ...(extra || {}) });
function PfFxFlow({ d, delay = 0, c = 'gold' }) {
  return (
    <g className={cx('pf-fx-a pf-fx-flow', `is-${c}`)} style={pfFxS(delay)}>
      <path d={d} pathLength="1000" className="pf-fx-flow-glow" />
      <path d={d} pathLength="1000" className="pf-fx-flow-core" />
    </g>
  );
}
const PfFxPing = ({ x, y, r = 30, delay = 0, c = 'gold' }) => <circle cx={x} cy={y} r={r} className={cx('pf-fx-a pf-fx-ping', `is-${c}`)} style={pfFxS(delay)} />;
const PfFxGlow = ({ u, x, y, r = 90, delay = 0, c = 'gold' }) => <circle cx={x} cy={y} r={r} fill={`url(#${u}-${c})`} className="pf-fx-a pf-fx-glow" style={pfFxS(delay)} />;
const PfFxFrame = ({ x, y, w, h, rx = 18, delay = 0, c = 'gold', breathe }) => <rect x={x} y={y} width={w} height={h} rx={rx} className={cx('pf-fx-a pf-fx-frame', `is-${c}`, breathe && 'is-breathe')} style={pfFxS(delay)} />;
const PfFxBlink = ({ x, y, r = 10, c = 'red' }) => <circle cx={x} cy={y} r={r} className={cx('pf-fx-a pf-fx-blink', `is-${c}`)} />;
const PfFxSpark = ({ x, y, delay = 0 }) => <circle cx={x} cy={y} r="7" className="pf-fx-a pf-fx-spark" style={pfFxS(delay)} />;
const PfFxGhost = ({ d, delay = 0 }) => <path d={d} className="pf-fx-a pf-fx-ghost" style={pfFxS(delay)} />;
const PfFxDraw = ({ d, delay = 0 }) => <path d={d} pathLength="1000" className="pf-fx-a pf-fx-draw" style={pfFxS(delay)} />;
function PfFxLabel({ x, y, text, c = 'gold', k = 1 }) {
  const w = text.length * 19 + 40;
  return (
    <g className={cx('pf-fx-label', `is-${c}`)} transform={`translate(${x} ${y}) scale(${k})`}>
      <rect x={-w / 2} y="-24" width={w} height="48" rx="24" />
      <text x="0" y="9" textAnchor="middle">{text}</text>
    </g>
  );
}
// Хвилі сигналу (робот працює): дуги з центром (cx, cy)
function PfFxWaves({ cx: x, cy: y, radii = [70, 120, 170], from = -50, to = 50 }) {
  const pt = (r, a) => [x + r * Math.cos(a * Math.PI / 180), y + r * Math.sin(a * Math.PI / 180)];
  return <>{radii.map((r, i) => { const [x1, y1] = pt(r, from); const [x2, y2] = pt(r, to); return <path key={r} d={`M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`} className="pf-fx-a pf-fx-wave" style={pfFxS(i * 0.3)} />; })}</>;
}
// Відблиск, що пробігає смугою прогресу (x, y, w, h — заповнена частина)
function PfFxSweep({ u, x, y, w, h }) {
  return (
    <g clipPath={`url(#${u}-clip)`}>
      <clipPath id={`${u}-clip`}><rect x={x} y={y} width={w} height={h} rx={h / 2} /></clipPath>
      <rect x={x - 160} y={y} width="160" height={h} fill={`url(#${u}-sweep)`} className="pf-fx-a pf-fx-sweep" style={{ '--run': `${w + 160}px` }} />
    </g>
  );
}
/* Кожен кадр: t — тривалість циклу (с), fy — фокус по вертикалі в банері,
 * fyBig — у великому фоні, draw(u) — SVG-елементи у координатах 1600×900. */
const PF_FX = {
  // 01 · Mission Briefing — зв’язки розірвані: дуги мерехтять, іскри в розривах, компас у тривозі
  'lesson-04-mission': { t: 2.8, fy: 0.3, fyBig: 0.42, draw: u => <>
    <PfFxGhost d="M 330 292 Q 800 26 1275 295" /><PfFxGhost d="M 385 430 Q 565 285 735 420" delay={0.7} /><PfFxGhost d="M 860 430 Q 1035 285 1215 415" delay={1.3} />
    {[[505, 212, 0], [1108, 212, 0.5], [430, 400, 1.1], [738, 420, 1.6], [858, 430, 0.3], [1205, 405, 2.0]].map(([x, y, dl], i) => <PfFxSpark key={i} x={x} y={y} delay={dl} />)}
    <PfFxGlow u={u} x={800} y={700} r={160} c="red" /><PfFxPing x={800} y={700} r={110} c="red" delay={0.2} />
  </> },
  // 02 · The Perfect Mystery — ключ загублено раніше → двері зачинені зараз
  'lesson-04-mystery': { t: 3.6, fy: 0.6, draw: u => <>
    <PfFxGlow u={u} x={470} y={690} r={110} />
    <PfFxFlow d="M 500 672 Q 760 520 1066 384" delay={0.4} />
    <PfFxBlink x={1085} y={368} r={10} /><PfFxPing x={1085} y={368} r={34} c="red" delay={2.1} />
    <PfFxFrame x={545} y={178} w={512} h={402} rx={30} c="cyan" breathe />
    <PfFxLabel x={1205} y={372} text="NOW" c="cyan" />
  </> },
  // 03 · Reference Point Lab — раніше → NOW (Present Perfect); раніше → точка в майбутньому (Future Perfect)
  'lesson-04-reference-lab': { t: 4, fy: 0.36, draw: u => <>
    <PfFxPing x={395} y={398} r={22} c="violet" /><PfFxFlow d="M 395 398 Q 598 195 802 398" delay={0.15} />
    <PfFxGlow u={u} x={802} y={398} r={120} c="cyan" delay={1.9} /><PfFxPing x={802} y={398} r={34} c="cyan" delay={1.9} />
    <PfFxPing x={952} y={398} r={22} c="amber" delay={1.1} /><PfFxFlow d="M 952 398 Q 1068 232 1185 398" delay={1.25} />
    <PfFxPing x={1185} y={398} r={34} delay={2.6} />
  </> },
  // 04 · Present Connection — завдання раніше → робот працює ЗАРАЗ
  'lesson-04-present': { t: 3.6, fy: 0.32, draw: u => <>
    <PfFxPing x={372} y={238} r={24} /><PfFxFlow d="M 372 238 C 450 190 610 200 683 362" delay={0.2} />
    <PfFxGlow u={u} x={760} y={420} r={60} c="cyan" delay={1.9} /><PfFxGlow u={u} x={855} y={420} r={60} c="cyan" delay={1.9} />
    <PfFxPing x={806} y={240} r={26} c="cyan" delay={2.0} />
    <PfFxLabel x={1100} y={300} text="NOW" c="cyan" />
  </> },
  // 05 · Past Connection — раніша подія → момент у минулому
  'lesson-04-past': { t: 4, fy: 0.38, draw: u => <>
    <PfFxGlow u={u} x={398} y={326} r={70} c="violet" /><PfFxPing x={398} y={326} r={26} c="violet" />
    <PfFxFlow d="M 402 362 C 430 470 620 520 762 466" delay={0.35} />
    <PfFxPing x={762} y={466} r={30} delay={2.3} /><PfFxGlow u={u} x={762} y={466} r={80} delay={2.3} />
    <PfFxGlow u={u} x={803} y={252} r={60} c="violet" delay={2.6} />
  </> },
  // 06 · Future Connection — завершення → дедлайн 8 p.m.
  'lesson-04-future': { t: 4, fy: 0.2, draw: u => <>
    <circle cx="800" cy="380" r="286" className="pf-fx-a pf-fx-rim" />
    <PfFxPing x={800} y={378} r={22} /><PfFxFlow d="M 812 370 Q 990 290 1110 128" delay={0.2} c="amber" />
    <PfFxGlow u={u} x={1193} y={138} r={95} c="amber" delay={2.0} /><PfFxPing x={1193} y={138} r={56} c="amber" delay={2.0} />
    <PfFxLabel x={1300} y={238} text="BY 8 P.M." c="amber" />
  </> },
  // 07 · Three Connections Lab — PAST · NOW · FUTURE по черзі
  'lesson-04-three-connections': { t: 4.5, fy: 0.16, draw: u => <>
    <PfFxGlow u={u} x={443} y={380} r={140} c="violet" /><PfFxGlow u={u} x={800} y={290} r={150} c="cyan" delay={1.4} /><PfFxGlow u={u} x={1153} y={380} r={140} c="amber" delay={2.8} />
    <PfFxFlow d="M 500 350 Q 590 215 742 213" delay={0.4} /><PfFxFlow d="M 857 213 Q 1010 215 1095 348" delay={1.8} /><PfFxFlow d="M 438 203 Q 790 57 1137 203" delay={3.0} />
  </> },
  // 08 · Timeline Repair — розірвані дуги «домальовуються» до точок відліку
  'lesson-04-repair': { t: 5, fy: 0.34, draw: u => <>
    <PfFxDraw d="M 408 386 Q 604 204 800 386" /><PfFxPing x={800} y={386} r={34} c="cyan" delay={1.9} />
    <PfFxDraw d="M 948 386 Q 1059 210 1170 386" delay={1.2} /><PfFxPing x={1170} y={386} r={30} c="amber" delay={3.1} />
  </> },
  // 09 · My Perfect Timeline — спогади до NOW, цілі до точки в майбутньому
  'lesson-04-personal-timeline': { t: 4.8, fy: 0.36, draw: u => <>
    {[[167, 145, 221, 142, 0.1], [444, 88, 220, 136, 0.5], [334, 503, 220, 142, 0.9], [938, 111, 224, 140, 1.6], [1040, 503, 225, 142, 2.0], [1220, 161, 224, 141, 2.4]].map(([x, y, w, h, dl], i) => <PfFxFrame key={i} x={x} y={y} w={w} h={h} delay={dl} c={i < 3 ? 'violet' : 'amber'} />)}
    <PfFxFlow d="M 413 400 Q 606 200 799 400" delay={0.2} /><PfFxPing x={799} y={400} r={34} c="cyan" delay={2.0} />
    <PfFxFlow d="M 955 400 Q 1068 236 1182 400" delay={1.6} /><PfFxPing x={1182} y={400} r={30} c="amber" delay={3.1} />
  </> },
  // 10 · Instinct Challenge — усі три зв’язки працюють
  'lesson-04-challenge': { t: 3.4, fy: 0.27, draw: u => <>
    <PfFxGlow u={u} x={320} y={420} r={150} c="violet" /><PfFxGlow u={u} x={800} y={410} r={150} c="cyan" delay={1.1} /><PfFxGlow u={u} x={1275} y={410} r={150} c="amber" delay={2.2} />
    <PfFxFlow d="M 365 425 Q 560 268 755 420" /><PfFxFlow d="M 842 420 Q 1035 268 1230 425" delay={1.1} /><PfFxFlow d="M 340 287 Q 800 7 1255 287" delay={2.0} />
    <PfFxPing x={800} y={695} r={105} delay={2.6} />
  </> },
  // 02 · картки (Sentence A / B)
  'lesson-04-card-key-yesterday': { t: 3.6, draw: u => <>
    <PfFxFrame x={115} y={108} w={350} h={360} rx={40} c="violet" />
    <PfFxFlow d="M 560 330 Q 790 98 970 318" delay={0.5} /><PfFxFlow d="M 560 390 Q 730 240 895 385" delay={0.8} />
    <PfFxGlow u={u} x={1015} y={480} r={130} delay={2.1} />
    <PfFxLabel x={290} y={560} text="YESTERDAY" c="violet" k={2.1} />
  </> },
  'lesson-04-card-door-now': { t: 3.2, draw: u => <>
    <PfFxFrame x={505} y={78} w={598} h={722} rx={70} c="cyan" breathe />
    <PfFxGlow u={u} x={287} y={129} r={75} />
    <PfFxBlink x={1174} y={428} r={13} /><PfFxPing x={1174} y={428} r={36} c="red" delay={0.3} />
    <PfFxLabel x={1175} y={610} text="NOW" c="cyan" k={2.1} />
  </> },
  'lesson-04-card-robot-yesterday': { t: 3.6, draw: u => <>
    <PfFxFrame x={95} y={118} w={350} h={360} rx={30} c="violet" />
    <PfFxFlow d="M 1150 410 L 1455 206" delay={0.6} c="white" /><PfFxGlow u={u} x={1440} y={215} r={90} c="white" delay={1.6} />
    <PfFxLabel x={270} y={560} text="YESTERDAY" c="violet" k={2.1} />
  </> },
  'lesson-04-card-robot-now': { t: 1.8, draw: u => <>
    <PfFxWaves cx={1020} cy={190} radii={[90, 140, 190]} from={-48} to={48} />
    <PfFxGlow u={u} x={731} y={384} r={60} c="cyan" /><PfFxGlow u={u} x={869} y={384} r={60} c="cyan" />
    <PfFxPing x={808} y={100} r={30} c="cyan" delay={0.4} />
    <PfFxSweep u={u} x={185} y={728} w={873} h={44} />
    <PfFxLabel x={420} y={190} text="NOW" c="cyan" k={2.1} />
  </> },
};
const pfImgName = src => (src || '').split('/').pop().replace(/\.(webp|png|jpe?g)$/i, '');

function PfStage({ src, alt, fy = 0.5, onError, compact }) {
  const u = useTwUid('pfx');
  const spec = PF_FX[pfImgName(src)];
  const C = { gold: '#FFD36B', cyan: '#5CE1FF', violet: '#B794FF', amber: '#FFB054', red: '#FF4D5E', white: '#F4F8FF' };
  return (
    <div className={cx('pf-stage-box', compact && 'is-compact')}>
      <div className="pf-stage" style={{ '--fy': fy }}>
        <img src={src} alt={alt || ''} decoding="async" onError={onError} />
        {spec && (
          <svg className="pf-photofx" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden="true" style={{ '--t': `${spec.t}s` }}>
            <defs>
              {Object.entries(C).map(([k, v]) => (
                <radialGradient key={k} id={`${u}-${k}`}><stop offset="0" stopColor={v} stopOpacity="0.75" /><stop offset="0.45" stopColor={v} stopOpacity="0.28" /><stop offset="1" stopColor={v} stopOpacity="0" /></radialGradient>
              ))}
              <linearGradient id={`${u}-sweep`} x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.75" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
            </defs>
            {spec.draw(u)}
          </svg>
        )}
      </div>
    </div>
  );
}

function PfBackdrop({ bd, className, children, restored, big, banner }) {
  const b = bd || {};
  const [failed, setFailed] = useState(null);
  const usePhoto = !!b.image && failed !== b.image;
  const spec = PF_FX[pfImgName(b.image)] || {};
  const fy = banner ? (spec.fy != null ? spec.fy : 0.5) : big ? (spec.fyBig != null ? spec.fyBig : 0.5) : 0.5;
  return (
    <figure className={cx('pf-bd', big && 'is-big', `pf-tint-${b.tint || 'gold'}`, usePhoto && 'is-photo', className)}>
      {usePhoto
        ? <PfStage src={b.image} alt={b.alt} fy={fy} compact={banner} onError={() => setFailed(b.image)} />
        : <div className="pf-bd-art" role="img" aria-label={b.alt || ''}><PfArt art={b.art} tint={b.tint} restored={restored || 0} /></div>}
      {children}
    </figure>
  );
}
// Картинка картки в The Perfect Mystery: фото з анімацією або SVG-ілюстрація
function PfCardArt({ cd }) {
  const [failed, setFailed] = useState(false);
  if (cd.image && !failed) return <div className="pf-card-art is-photo"><PfStage src={cd.image} alt={cd.alt || cd.caption} onError={() => setFailed(true)} /></div>;
  return <div className="pf-card-art"><PfMiniArt kind={cd.art} /></div>;
}

// Міні-ілюстрації до карток The Perfect Mystery (SVG, без тексту)
function PfMiniArt({ kind }) {
  const u = useTwUid('pfm');
  const past = kind === 'key-yesterday' || kind === 'robot-yesterday';
  return (
    <svg viewBox="0 0 320 180" className={cx('pf-mini', `is-${kind}`, past ? 'is-past' : 'is-now')} aria-hidden="true">
      <defs><linearGradient id={`${u}-g`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={past ? '#2A1F4D' : '#0E2A44'} /><stop offset="1" stopColor="#070A16" /></linearGradient></defs>
      <rect width="320" height="180" fill={`url(#${u}-g)`} />
      {kind === 'key-yesterday' && <>
        <rect x="24" y="22" width="68" height="70" rx="8" className="pf-mini-cal" /><rect x="24" y="22" width="68" height="18" rx="8" className="pf-mini-calh" />
        <path d="M 38 66 l 10 10 l 22 -24" className="pf-mini-tick" />
        <g transform="translate(205 98) rotate(28)" className="pf-mini-key"><circle r="17" /><circle r="6" className="pf-mini-hole" /><path d="M 15 -4 H 78 V 4 H 15 Z M 58 4 v 12 h 8 V 4 M 70 4 v 9 h 6 V 4" /></g>
        <path d="M 140 50 q 30 -20 54 14" className="pf-mini-motion" /><path d="M 130 70 q 30 -16 50 10" className="pf-mini-motion" />
      </>}
      {kind === 'door-now' && <>
        <rect x="104" y="20" width="112" height="150" rx="10" className="pf-mini-door" /><line x1="160" y1="26" x2="160" y2="164" className="pf-mini-split" />
        <rect x="226" y="80" width="16" height="30" rx="4" className="pf-mini-lock" /><circle cx="234" cy="88" r="4" className="pf-mini-red" />
        <g transform="translate(58 112)" className="pf-mini-person"><circle cy="-46" r="14" /><path d="M -22 40 V 0 q 0 -26 22 -26 q 22 0 22 26 v 40 z" /></g>
        <text x="58" y="34" textAnchor="middle" className="pf-mini-q" aria-hidden="true">?</text>
      </>}
      {(kind === 'robot-yesterday' || kind === 'robot-now') && <>
        <rect x="40" y="140" width="240" height="14" rx="6" className="pf-mini-desk" />
        <g transform="translate(160 92)" className={cx('pf-mini-robot', kind === 'robot-now' && 'is-on')}><rect x="-44" y="-36" width="88" height="70" rx="16" /><rect x="-30" y="-20" width="60" height="26" rx="9" className="pf-mini-visor" /><circle cx="-13" cy="-7" r="5" className="pf-mini-eye" /><circle cx="13" cy="-7" r="5" className="pf-mini-eye" /><line x1="0" y1="-36" x2="0" y2="-54" /><circle cy="-58" r="5" className="pf-mini-eye" /></g>
        {kind === 'robot-yesterday' ? <g transform="translate(250 56) rotate(-30)" className="pf-mini-wrench"><path d="M -6 0 h 50 M 44 -8 a 8 8 0 1 0 0 16" /></g>
          : <>{[0, 1, 2].map(i => <path key={i} d={`M ${215 + i * 10} 60 q 10 -14 0 -28`} className="pf-mini-wave" style={{ '--i': i }} />)}</>}
        {kind === 'robot-yesterday' && <><rect x="24" y="22" width="56" height="56" rx="8" className="pf-mini-cal" /><rect x="24" y="22" width="56" height="15" rx="8" className="pf-mini-calh" /></>}
      </>}
    </svg>
  );
}

/* ═══ Модулі Chrono Compass (статус з прогресу уроку) ═══════════ */
function pfRestoredList(ctx, lesson) {
  const mods = (lesson && lesson.modules) || [{ key: 'present', screen: 's04' }, { key: 'past', screen: 's05' }, { key: 'future', screen: 's06' }];
  return mods.map(m => ({ ...m, on: !!((ctx.lstate[m.screen] || {}).done) }));
}
function PfModules({ ctx, lesson, compact }) {
  const list = pfRestoredList(ctx, lesson);
  return (
    <ul className={cx('pf-mods', compact && 'is-compact')} aria-label="Chrono Compass modules">
      {list.map(m => (
        <li key={m.key} className={cx('pf-mod', `is-${pfZoneOfModule(m.key)}`, m.on && 'is-on')}>
          <i aria-hidden="true" /><span className="pf-mod-l">{compact ? pfCap(m.key) : (m.label || pfCap(m.key))}</span>
          <b>{m.on ? 'ONLINE' : 'OFFLINE'}</b>
        </li>
      ))}
    </ul>
  );
}

// «MODULE RESTORED» — показуємо, коли модуль щойно відновлено (не при поверненні)
function PfRestored({ text, zone, onDone }) {
  const { anim } = usePfMotion();
  useEffect(() => { twPlay('portal'); const t = setTimeout(() => onDone && onDone(), anim ? 2800 : 1800); return () => clearTimeout(t); }, []);
  return (
    <div className={cx('pf-restored', `is-${zone}`)} role="status">
      <div className="pf-restored-card">
        <span className="pf-restored-icon" aria-hidden="true"><TiIcon name="bolt" size={26} /></span>
        <div><div className="pf-restored-t">{text}</div><div className="pf-restored-s">Chrono Compass module online</div></div>
        <button type="button" className="ti-link" onClick={() => onDone && onDone()}>Close</button>
      </div>
    </div>
  );
}

/* ═══ PfFrame — рамка кожної сцени ═════════════════════════════
 * Номер сцени, тривалість, статус модулів, Reset activity, перемикачі
 * анімацій і звуку, фон-банер, кроки екрана.
 * ═══════════════════════════════════════════════════════════════ */
function PfFrame({ screen, ctx, light, steps, children, className, head = true, banner = true, restored }) {
  const c = screen.content || {};
  const motion = usePfMotion();
  const total = ctx.screens.filter(s => !s.optional && s.type !== 'pf-complete').length;
  const sceneLabel = screen.type === 'pf-complete' ? 'Final' : `Scene ${String(screen.scene || ctx.index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
  const done = !!ctx.sstate.done;
  const nRestored = pfRestoredList(ctx, ctx.lesson).filter(m => m.on).length;
  return (
    <div className={cx('ti-l02 ti-l04 pf-screen', light && `pf-light-${light}`, !motion.anim && 'pf-still', className)}>
      <div className="pf-bar" role="group" aria-label="Scene tools">
        <span className="pf-scene-chip"><TiIcon name="film" size={14} /> {sceneLabel}</span>
        {screen.minutes ? <span className="pf-time-chip"><TiIcon name="clock" size={14} /> ~{screen.minutes} min</span> : null}
        {done && <span className="pf-done-chip"><TiIcon name="check" size={14} /> Done</span>}
        <PfModules ctx={ctx} lesson={ctx.lesson} compact />
        <span className="pf-bar-tools">
          {ctx.pfReset && <TiButton size="sm" icon="refresh" onClick={ctx.pfReset} title="Reset this activity" aria-label="Reset this activity">Reset</TiButton>}
          <TiButton size="sm" icon="motion" onClick={() => motion.set(!motion.on)} aria-pressed={motion.on} title={motion.reduced ? 'Your system asks for reduced motion' : 'Animations'} disabled={motion.reduced}>{motion.on && !motion.reduced ? 'Motion on' : 'Motion off'}</TiButton>
          <TwSoundToggle />
        </span>
      </div>
      {head && (
        <header className={cx('pf-head', banner && c.backdrop && 'has-banner', banner && c.backdrop && c.backdrop.image && 'has-photo')}>
          {banner && c.backdrop && <PfBackdrop bd={c.backdrop} banner className="pf-head-bd" restored={nRestored} />}
          <div className="pf-head-text">
            <div className="ti-eyebrow">{c.kicker}</div>
            <h2 className="ti-screen-title pf-title">{screen.title}</h2>
            {c.subtitle && <p className="pf-sub">{c.subtitle}</p>}
            <Uk show={ctx.showUk} block>{c.subtitleUk}</Uk>
          </div>
        </header>
      )}
      {steps}
      {children}
      {restored}
    </div>
  );
}

/* Кроки всередині екрана. Self-Study: наступний крок відкривається після
 * виконання попереднього; Teacher Mode: усі кроки доступні одразу. */
function usePfSteps(ctx, labels) {
  const base = useScreenSteps(ctx, labels.length);
  const reached = ctx.teacherMode ? labels.length - 1 : base.reached;
  const el = <DSteps steps={labels} cur={base.cur} reached={reached} onPick={base.go} />;
  return { ...base, reached, el, next: () => base.go(Math.min(labels.length - 1, base.cur + 1)) };
}
function PfNext({ ok, onClick, ctx, children = 'Continue', need }) {
  return (
    <div className="ti-ex-actions pf-next">
      {!ok && need && <span className="ti-muted" aria-live="polite"><TiIcon name="target" size={14} /> {need}</span>}
      {!ok && ctx.teacherMode && <span className="ti-muted">Teacher Mode: you can skip.</span>}
      <TiButton variant={ok ? 'primary' : 'ghost'} iconRight="right" disabled={!ok && !ctx.teacherMode} onClick={onClick}>{children}</TiButton>
    </div>
  );
}

// Обгортка екрана: Reset activity перемонтовує екран і очищає його стан
function pfScreen(C) {
  return function PfScreenHost({ screen, lesson, ctx }) {
    const [n, setN] = useState(0);
    const reset = () => { ctx.resetScreen(); setN(x => x + 1); };
    const c2 = { ...ctx, lesson: (window.INKWELL.tiLessons || {})[lesson.id] || null, pfReset: reset };
    return <C key={`${ctx.exKey}:${n}`} screen={screen} lesson={lesson} ctx={c2} />;
  };
}

/* ═══ Optional intro video ═════════════════════════════════════ */
function PfVideo({ video, onSkip, onFail }) {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [failed, setFailed] = useState(false);
  if (!video || failed) return null;
  const v = () => ref.current;
  return (
    <div className="pf-video">
      <video ref={ref} src={video.src} poster={video.poster || undefined} muted={muted} playsInline preload="metadata" aria-label={video.alt}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} onError={() => { setFailed(true); if (onFail) onFail(); }} />
      <div className="ti-ex-actions pf-video-ctl">
        {playing ? <TiButton size="sm" icon="pause" onClick={() => v() && v().pause()}>Pause</TiButton>
          : <TiButton size="sm" variant="primary" icon="play" onClick={() => { const x = v(); if (x) x.play().catch(() => {}); }}>Play</TiButton>}
        <TiButton size="sm" icon="replay" onClick={() => { const x = v(); if (x) { x.currentTime = 0; x.play().catch(() => {}); } }}>Replay</TiButton>
        <TiButton size="sm" icon={muted ? 'volumeOff' : 'volume'} aria-pressed={!muted} onClick={() => setMuted(m => !m)}>{muted ? 'Sound off' : 'Sound on'}</TiButton>
        <TiButton size="sm" icon="expand" onClick={() => { const x = v(); if (x && x.requestFullscreen) x.requestFullscreen().catch(() => {}); }}>Fullscreen</TiButton>
        <TiButton size="sm" iconRight="next" onClick={() => { const x = v(); if (x) x.pause(); onSkip && onSkip(); }}>Skip</TiButton>
      </div>
    </div>
  );
}

/* ═══ 01 · MISSION BRIEFING ════════════════════════════════════ */
function ScreenPfBriefing({ screen, ctx }) {
  const c = screen.content || {};
  const S = ctx.sstate;
  const motion = usePfMotion();
  const lines = c.status || [];
  const totalLines = lines.length + 1;
  const [shown, setShown] = useState(() => (S.seenAll || !motion.anim) ? totalLines : 0);
  const talkTotal = (c.dialogue || []).length;
  const [talk, setTalk] = useState(() => (S.seenAll || !motion.anim) ? talkTotal : 0);
  const [video, setVideo] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  useEffect(() => {
    if (shown < totalLines) { const t = setTimeout(() => setShown(n => n + 1), shown === 0 ? 500 : 650); return () => clearTimeout(t); }
    if (talk < talkTotal) { const t = setTimeout(() => setTalk(n => n + 1), talk === 0 ? 500 : 1300); return () => clearTimeout(t); }
    if (!S.seenAll) ctx.setS(p => ({ ...p, seenAll: true }));
  }, [shown, talk]);
  const showAll = () => { setShown(totalLines); setTalk(talkTotal); };
  const w = c.warmup || {};
  const pick = (id) => {
    if (!S.warm) ctx.onResult({ correct: true, self: true, exercise: { id: 'warmup-w1', tags: { skill: 'natural' } } });
    ctx.setS(p => ({ ...p, warm: id }));
    twPlay('soft');
  };
  const chosen = (w.options || []).find(o => o.id === S.warm);
  const start = () => { ctx.setS(p => ({ ...p, done: true, started: true, seenAll: true })); twPlay('portal'); ctx.next(); };
  return (
    <PfFrame screen={screen} ctx={ctx} head={false} className="pf-brief">
      <header className="pf-brief-head">
        <div className="ti-eyebrow">{c.kicker}</div>
        <h1 className="ti-cover-title pf-brief-title">{c.heading || screen.title}</h1>
        <p className="ti-cover-sub">{c.subtitle}</p>
        <Uk show={ctx.showUk} block>{c.subtitleUk}</Uk>
      </header>
      {video && c.video
        ? <PfVideo video={c.video} onSkip={() => setVideo(false)} onFail={() => { setVideoFailed(true); setVideo(false); }} />
        : (
          <PfBackdrop bd={c.backdrop} big className="pf-brief-bd" restored={0}>
            {c.backdrop && c.backdrop.image && !PF_FX[pfImgName(c.backdrop.image)] && <svg className="pf-break-overlay" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <path d="M 400 330 Q 560 230 660 300" className="pf-art-link is-broken" /><path d="M 720 290 Q 760 270 790 300" className="pf-art-link is-broken" />
              <path d="M 830 300 Q 960 220 1080 300" className="pf-art-link is-broken" /><path d="M 1120 310 Q 1180 280 1240 330" className="pf-art-link is-broken" />
              {[[690, 300], [700, 288], [1100, 300], [1092, 316]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="4" className="pf-art-spark" style={{ '--i': i }} />)}
            </svg>}
            <div className="pf-console" role="status" aria-label="Chrono Compass system status">
              <div className="pf-console-h"><TiIcon name="compass" size={15} /> Chrono Compass</div>
              <ul>
                {lines.slice(0, shown).map(l => (
                  <li key={l.id} className={cx('pf-console-row', `is-${l.state}`)}>
                    <span>{l.label}</span>{l.state !== 'scan' && <b>{l.state.toUpperCase()}</b>}
                  </li>
                ))}
              </ul>
              {shown >= totalLines && <p className="pf-console-err"><TiIcon name="alert" size={15} /> {c.error}</p>}
            </div>
          </PfBackdrop>
        )}
      <div className="ti-ex-actions pf-brief-tools">
        {(shown < totalLines || talk < talkTotal) && <button type="button" className="ti-link" onClick={showAll}>Show all</button>}
        {c.video && !video && !videoFailed && <TiButton size="sm" icon="play" onClick={() => setVideo(true)}>Watch the intro (10 s)</TiButton>}
      </div>
      <div className="pf-brief-row">
        <div className="pf-brief-talk">{talk > 0 ? <TwAlex lines={c.dialogue} count={talk} showUk={ctx.showUk} /> : <p className="ti-muted">Scanning the system…</p>}</div>
        <div className={cx('pf-mission', talk >= talkTotal && 'is-on')}>
          <div className="tw-mission-label"><TiIcon name="flag" size={16} /> Mission</div>
          <p className="pf-mission-t">{c.mission}</p>
          <Uk show={ctx.showUk} block>{c.missionUk}</Uk>
          <ul className="pf-mission-mods">
            {(ctx.lesson ? ctx.lesson.modules : []).map(m => (
              <li key={m.key} className={cx('pf-mm', `is-${pfZoneOfModule(m.key)}`)}><TiIcon name="lock" size={16} /> <span>{m.label}</span> <b>OFFLINE</b></li>
            ))}
          </ul>
        </div>
      </div>
      <section className="pf-warm ti-panel" aria-labelledby="pf-warm-q">
        <div className="ti-eyebrow"><TiIcon name="message" size={14} /> Warm-up</div>
        <h3 id="pf-warm-q" className="pf-q">{w.prompt}</h3>
        <Uk show={ctx.showUk} block>{w.promptUk}</Uk>
        <div className="ti-dq-options pf-warm-opts" role="group" aria-label="Your opinion">
          {(w.options || []).map(o => (
            <button key={o.id} type="button" className={cx('ti-option is-small', S.warm === o.id && 'is-on')} aria-pressed={S.warm === o.id} onClick={() => pick(o.id)}>
              <span className="ti-option-text">{o.text}<Uk show={ctx.showUk}>{` · ${o.uk}`}</Uk></span>
            </button>
          ))}
        </div>
        {chosen && (
          <div className="pf-warm-after" aria-live="polite">
            <p className="pf-note"><TiIcon name="sparkles" size={14} /> {chosen.reply}<Uk show={ctx.showUk}>{` · ${chosen.replyUk}`}</Uk></p>
            <div className="pf-warm-cards">
              {w.situation.map((s, i) => (
                <div key={i} className={cx('pf-sit', i === 0 ? 'is-past' : 'is-now')}>
                  <span className="pf-sit-when">{s.when}</span>
                  <p>{s.en}</p><Uk show={ctx.showUk} block>{s.uk}</Uk>
                </div>
              ))}
            </div>
            <PfTimeline compact anim={motion.anim} spec={{ ref: { t: 50, label: 'today: the door is locked' }, events: [{ t: 26, label: 'yesterday: lose the key' }] }} label="Yesterday Alex lost his key. The problem exists now: a golden connection links the earlier action to NOW." />
            <TwAlex lines={w.alex} showUk={ctx.showUk} />
          </div>
        )}
        <div className="ti-ex-actions pf-start">
          {!chosen && !ctx.teacherMode && <span className="ti-muted">Answer the question to start the mission.</span>}
          <TiButton variant="primary" size="lg" iconRight="next" disabled={!chosen && !ctx.teacherMode} onClick={start}>{S.started ? 'Continue the mission' : c.cta}</TiButton>
        </div>
      </section>
    </PfFrame>
  );
}

/* ═══ 02 · THE PERFECT MYSTERY ═════════════════════════════════ */
function PfCompareCards({ cards, reveal, glow, showUk, tl, anim }) {
  return (
    <div className="pf-cmp">
      {cards.map(cd => (
        <article key={cd.id} className={cx('pf-card', `is-${cd.id}`, glow && glow.includes(cd.id) && 'is-glow', reveal && (cd.id === 'b' ? 'is-perfect' : 'is-simple'))}>
          <div className="pf-card-top">
            <span className="pf-card-l">{cd.label}</span>
            {reveal ? <span className={cx('pf-tense-tag', cd.id === 'b' ? 'is-perfect' : 'is-simple')}>{cd.tense}</span> : <span className="pf-tense-tag is-hidden">? tense</span>}
          </div>
          <PfCardArt cd={cd} />
          <p className="pf-card-s">“<PfSent text={cd.text} hl={reveal ? (cd.id === 'b' ? cd.hl : []) : []} refHl={reveal && cd.id === 'a' ? 'yesterday' : null} />” <SpeakButton text={cd.text.replace(/[’]/g, "'")} /></p>
          <Uk show={showUk} block>{cd.uk}</Uk>
          <p className="pf-card-cap">{cd.caption}<Uk show={showUk}>{` · ${cd.captionUk}`}</Uk></p>
          {reveal && tl && tl[cd.id] && <PfTimeline compact anim={anim} spec={tl[cd.id]} label={cd.id === 'a' ? 'Past Simple: the event and its time (yesterday). No connection to NOW is shown.' : 'Present Perfect: the event is connected with NOW by a golden line.'} />}
        </article>
      ))}
    </div>
  );
}
function ScreenPfMystery({ screen, ctx }) {
  const c = screen.content || {};
  const S = ctx.sstate;
  const motion = usePfMotion();
  const steps = usePfSteps(ctx, c.steps);
  const [glow, setGlow] = useState(null);
  const [tr, setTr] = useState(false);
  const q1 = c.cmp1.questions, q2 = c.cmp2.questions;
  const done1 = pfAllDone(S, q1), done2 = pfAllDone(S, q2);
  const fst = (S.q || {})[c.formula.id];
  const formulaDone = qDone(fst);
  useEffect(() => { if (formulaDone && !S.done) ctx.setS(p => ({ ...p, done: true })); }, [formulaDone]);
  const onSolved = (q) => { const g = q.answer === 'yes' ? ['a', 'b'] : [q.answer]; setGlow(g); twPlay('ok'); setTimeout(() => setGlow(null), 1600); };
  const formula = { ...c.formula, explanation: ctx.hideExplanation ? null : c.formula.explanation };
  return (
    <PfFrame screen={screen} ctx={ctx} steps={steps.el} light="now">
      {steps.cur === 0 && (
        <section className="pf-step">
          <PfCompareCards cards={c.cmp1.cards} reveal={done1} glow={glow} showUk={ctx.showUk} tl={c.cmp1.tl} anim={motion.anim} />
          <PfQSeq ctx={ctx} items={q1} idPrefix="mystery-" onSolved={onSolved} />
          <PfNext ok={done1} ctx={ctx} onClick={steps.next} need="Answer the four questions.">Next: the robot</PfNext>
        </section>
      )}
      {steps.cur === 1 && (
        <section className="pf-step">
          <PfCompareCards cards={c.cmp2.cards} reveal={done2} glow={glow} showUk={ctx.showUk} />
          <PfQSeq ctx={ctx} items={q2} idPrefix="mystery-" onSolved={onSolved} />
          {done2 && <div className="ti-feedback is-info pf-careful"><div className="ti-feedback-title"><TiIcon name="alert" size={16} /> Careful!</div><p>{c.cmp2.note}</p><Uk show={ctx.showUk} block>{c.cmp2.noteUk}</Uk></div>}
          <PfNext ok={done2} ctx={ctx} onClick={steps.next} need="Answer both questions.">Next: the formula</PfNext>
        </section>
      )}
      {steps.cur === 2 && (
        <section className="pf-step">
          <div className={cx('pf-eq', formulaDone && 'is-linked')} aria-live="polite">
            <span className="pf-eq-box is-perf">Perfect</span><b>=</b>
            <span className="pf-eq-box is-earlier">Earlier Situation</span><b>+</b>
            <span className={cx('pf-eq-box is-slot', formulaDone && 'is-filled')}>{formulaDone ? 'A reference point' : '________'}</span>
            <svg className="pf-eq-link" viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true"><path d="M 20 30 Q 200 -10 380 30" /></svg>
          </div>
          <DiscoveryQuestion q={formula} st={fst} reveal={ctx.revealAnswers} showUk={ctx.showUk}
            onChange={(v) => { setNested(ctx, 'q', c.formula.id, v); if (v.solved) twPlay('portal'); }}
            onFirst={(ok) => ctx.onResult({ correct: ok, score: ok ? 1 : 0, exercise: { id: 'mystery-formula', tags: { skill: 'understanding', aspect: 'perfect' } } })} />
          <PfNext ok={formulaDone} ctx={ctx} onClick={steps.next} need="Complete the formula.">See the discovery</PfNext>
        </section>
      )}
      {steps.cur === 3 && (
        <section className="pf-step">
          <div className="pf-discovery">
            <span className="pf-discovery-icon" aria-hidden="true"><TiIcon name="sparkles" size={26} /></span>
            <h3 className="pf-discovery-t">{c.discovery.title}</h3>
            <p className="pf-discovery-s">{c.discovery.text}</p>
            <div className="ti-ex-actions">
              <TiButton size="sm" aria-expanded={tr || ctx.showUk} onClick={() => setTr(t => !t)} icon="book">{tr ? 'Hide translation' : 'Show translation'}</TiButton>
            </div>
            {(tr || ctx.showUk) && <p className="ti-uk pf-discovery-uk" lang="uk">{c.discovery.uk}</p>}
          </div>
          <dl className="pf-gloss">
            {(ctx.lesson ? ctx.lesson.glossary : []).map(g => (
              <div key={g.term}><dt>{g.term}</dt><dd>— {g.en}{(tr || ctx.showUk) && <span className="ti-uk ti-uk-line is-block" lang="uk">{g.uk}</span>}</dd></div>
            ))}
          </dl>
          <PfNext ok ctx={ctx} onClick={ctx.next}>Enter the Reference Point Lab</PfNext>
        </section>
      )}
    </PfFrame>
  );
}

/* ═══ 03 · REFERENCE POINT LAB ═════════════════════════════════ */
function PfRefButtons({ states, value, onPick, visited }) {
  const order = ['past', 'now', 'future'];
  const list = order.map(k => states.find(s => s.key === k)).filter(Boolean);
  const refs = useRef([]);
  const move = (d, e) => { const i = list.findIndex(s => s.key === value); const n = clamp((i < 0 ? 1 : i) + d, 0, list.length - 1); onPick(list[n].key); if (refs.current[n]) refs.current[n].focus(); e.preventDefault(); };
  return (
    <div className="pf-refbtns" role="radiogroup" aria-label="Choose the reference point" onKeyDown={(e) => { if (e.key === 'ArrowRight' || e.key === 'ArrowDown') move(1, e); else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') move(-1, e); }}>
      {list.map((s, i) => (
        <button key={s.key} ref={el => (refs.current[i] = el)} type="button" role="radio" aria-checked={value === s.key} tabIndex={value === s.key || (!value && i === 1) ? 0 : -1}
          className={cx('pf-refbtn', `is-${s.key}`, value === s.key && 'is-on', visited && visited.includes(s.key) && 'is-seen')} onClick={() => onPick(s.key)}>
          <span className="pf-refbtn-l">{s.button}</span>
          <span className="pf-refbtn-s">{s.tense}</span>
          {visited && visited.includes(s.key) && <span className="pf-refbtn-seen" aria-hidden="true"><TiIcon name="check" size={13} /></span>}
        </button>
      ))}
    </div>
  );
}
function PfExplorer({ c, ctx, anim }) {
  const S = ctx.sstate; const ex = S.ex || { ref: 50, ev: 30, kind: 'event' };
  const set = (patch) => ctx.setS(p => ({ ...p, ex: { ...(p.ex || { ref: 50, ev: 30, kind: 'event' }), ...patch }, explored: true }));
  const snapRef = (t) => Math.round(clamp(t, 6, 94));
  const zone = pfZone(ex.ref);
  const E = c.explore;
  const invalid = ex.ev > (zone === 'now' ? 50 : ex.ref) - 0.8;
  const key = `${zone}-${ex.kind}`;
  const sen = E.sentences[key];
  const beforeNow = zone === 'future' && ex.kind === 'event' && ex.ev < 50;
  const shownRef = zone === 'now' ? 50 : ex.ref; // у вікні NOW маркер «прилипає» до NOW
  const spec = { ref: { t: shownRef, label: E.refLabels[zone] }, events: ex.kind === 'event' ? [{ t: ex.ev, label: E.eventLabels.event }] : [], bar: ex.kind === 'bar' ? { from: ex.ev, label: E.eventLabels.bar } : null };
  return (
    <div className={cx('pf-explore', `is-${zone}`)}>
      <p className="ti-instructions">{E.intro}<Uk show={ctx.showUk} block>{E.introUk}</Uk></p>
      <div className="ti-seg pf-kind" role="radiogroup" aria-label="Type of situation">
        {E.kinds.map(k => <button key={k.id} type="button" role="radio" aria-checked={ex.kind === k.id} className={cx('ti-seg-btn', ex.kind === k.id && 'is-on')} onClick={() => set({ kind: k.id })}>{k.label}<Uk show={ctx.showUk}>{` · ${k.uk}`}</Uk></button>)}
      </div>
      <PfTimeline spec={spec} anim={anim} refValue={ex.ref} eventValue={ex.ev} onRef={(t) => set({ ref: snapRef(t) })} onEvent={(t) => set({ ev: Math.round(clamp(t, 3, 97)) })} />
      <div className="pf-explore-ctl">
        <div className="pf-ctl-group" role="group" aria-label="Move the reference point">
          <span className="pf-ctl-l"><i className="pf-ico-ref" aria-hidden="true" /> Reference point</span>
          <TiButton size="sm" icon="left" aria-label="Move the reference point earlier" onClick={() => set({ ref: snapRef(ex.ref - 6) })} />
          <TiButton size="sm" icon="right" aria-label="Move the reference point later" onClick={() => set({ ref: snapRef(ex.ref + 6) })} />
          <TiButton size="sm" onClick={() => set({ ref: 50 })}>NOW</TiButton>
        </div>
        <div className="pf-ctl-group" role="group" aria-label="Move the earlier situation">
          <span className="pf-ctl-l"><i className="pf-ico-ev" aria-hidden="true" /> {ex.kind === 'bar' ? 'Start of the situation' : 'Event'}</span>
          <TiButton size="sm" icon="left" aria-label="Move the situation earlier" onClick={() => set({ ev: Math.round(clamp(ex.ev - 6, 3, 97)) })} />
          <TiButton size="sm" icon="right" aria-label="Move the situation later" onClick={() => set({ ev: Math.round(clamp(ex.ev + 6, 3, 97)) })} />
        </div>
        <TiButton size="sm" icon="replay" onClick={() => ctx.setS(p => ({ ...p, ex: { ref: 50, ev: 30, kind: 'event' } }))}>Reset timeline</TiButton>
      </div>
      <div className={cx('pf-readout', `is-${zone}`, invalid && 'is-invalid')} aria-live="polite">
        {invalid ? (
          <div className="ti-feedback is-mid"><div className="ti-feedback-title"><TiIcon name="alert" size={16} /> Connection broken</div><p>{E.invalid}</p><Uk show={ctx.showUk} block>{E.invalidUk}</Uk></div>
        ) : (
          <>
            <div className="pf-readout-top"><span className={cx('pf-zone-tag', `is-${zone}`)}>Reference point: {PF_ZONE[zone].ref}</span><span className="pf-tense-tag is-perfect">{sen.tense}</span></div>
            <PfSay text={sen.text} hl={sen.hl} uk={sen.uk} showUk={ctx.showUk} big />
            <p className="pf-why"><TiIcon name="eye" size={14} /> {sen.why}<Uk show={ctx.showUk}>{` · ${sen.whyUk}`}</Uk></p>
            {beforeNow && <p className="pf-note"><TiIcon name="hint" size={14} /> {E.beforeNowNote}<Uk show={ctx.showUk} block>{E.beforeNowNoteUk}</Uk></p>}
          </>
        )}
      </div>
    </div>
  );
}
function ScreenPfRefLab({ screen, ctx }) {
  const c = screen.content || {};
  const S = ctx.sstate;
  const motion = usePfMotion();
  const steps = usePfSteps(ctx, c.steps);
  const visited = S.visited || ['now'];
  const sel = S.sel || 'now';
  const st = c.states.find(s => s.key === sel) || c.states[1];
  const pick = (k) => { ctx.setS(p => ({ ...p, sel: k, visited: Array.from(new Set([...(p.visited || ['now']), k])) })); twPlay('soft'); };
  const allSeen = ['past', 'now', 'future'].every(k => visited.includes(k));
  const miniDone = pfAllDone(S, c.mini);
  useEffect(() => { if (miniDone && !S.done) ctx.setS(p => ({ ...p, done: true })); }, [miniDone]);
  const light = steps.cur === 0 ? sel : steps.cur === 1 ? pfZone((S.ex || {}).ref == null ? 50 : S.ex.ref) : 'gold';
  return (
    <PfFrame screen={screen} ctx={ctx} steps={steps.el} light={light}>
      {steps.cur === 0 && (
        <section className="pf-step">
          <div className="pf-model">
            <span className="pf-model-f"><b className="is-earlier">Earlier situation</b> <span aria-hidden="true">→</span> <b className="is-ref">Reference point</b></span>
            <span className="pf-model-n">{c.modelNote}<Uk show={ctx.showUk} block>{c.modelNoteUk}</Uk></span>
          </div>
          <PfRefButtons states={c.states} value={sel} onPick={pick} visited={visited} />
          <PfTimeline spec={st.tl} anim={motion.anim} connKey={sel} label={`${st.tense}. ${st.sentence} Earlier: ${st.earlier} Reference point: ${st.refLabel}.`} />
          <div className={cx('pf-readout', `is-${st.key}`)} aria-live="polite" key={st.key}>
            <div className="pf-readout-top"><span className="pf-tense-tag is-perfect">{st.tense}</span><span className="pf-formula-mini">{st.aux} + V3</span></div>
            <PfSay text={st.sentence} hl={st.hl} refHl={st.refHl} uk={st.uk} showUk={ctx.showUk} big />
            <dl className="pf-facts">
              <div><dt>Earlier situation</dt><dd>{st.earlier}<Uk show={ctx.showUk}>{` · ${st.earlierUk}`}</Uk></dd></div>
              <div><dt>Reference point</dt><dd>{st.refLabel}<Uk show={ctx.showUk}>{` · ${st.refLabelUk}`}</Uk></dd></div>
            </dl>
            <p className="pf-why"><TiIcon name="eye" size={14} /> {st.explanation}<Uk show={ctx.showUk}>{` · ${st.explanationUk}`}</Uk></p>
            <p className="ti-muted">{st.detail}<Uk show={ctx.showUk}>{` · ${st.detailUk}`}</Uk></p>
          </div>
          <PfNext ok={allSeen} ctx={ctx} onClick={steps.next} need={`Try all three reference points (${visited.length}/3).`}>Free exploration</PfNext>
        </section>
      )}
      {steps.cur === 1 && (
        <section className="pf-step">
          <PfExplorer c={c} ctx={ctx} anim={motion.anim} />
          <PfNext ok ctx={ctx} onClick={steps.next}>Mini challenge</PfNext>
        </section>
      )}
      {steps.cur === 2 && (
        <section className="pf-step">
          <PfQSeq ctx={ctx} items={c.mini} idPrefix="reflab-" label="Situation"
            render={(q) => <><span className="pf-qsent">“<PfSent text={q.sentence} hl={q.hl} />”</span><span className="pf-qprompt">{q.prompt}</span></>}
            onSolved={() => twPlay('ok')}
            after={(q) => <PfTimeline compact anim={motion.anim} spec={q.tl} highlight={q.answer} label={`Reference point: ${q.answer}.`} />} />
          {miniDone && <DiscoveryBanner title="Key takeaway" text={c.takeaway} uk={c.takeawayUk} showUk={ctx.showUk} icon="sparkles" />}
          <PfNext ok={miniDone} ctx={ctx} onClick={ctx.next} need="Find the reference point in all three situations.">Restore the Present Connection</PfNext>
        </section>
      )}
    </PfFrame>
  );
}

/* ═══ Спільне для трьох модулів: «модуль відновлено» ══════════════ */
function usePfModuleDone(ctx, ok, zone) {
  const S = ctx.sstate;
  const [flash, setFlash] = useState(false);
  useEffect(() => {
    if (ok && !S.done) { ctx.setS(p => ({ ...p, done: true, restoredAt: p.restoredAt || new Date().toISOString() })); setFlash(true); }
  }, [ok]);
  return { flash, close: () => setFlash(false) };
}

/* ── Matching (Connect the Situation) ── */
function PfMatchTask({ task, ctx, stateKey = 'match', idPrefix = '', onDone }) {
  const S = ctx.sstate; const st = S[stateKey] || {};
  const value = st.value || {};
  const slots = task.targets.map(t => ({ ...t, label: t.text }));
  // answer: item → target; для слотів: target → item
  const bySlot = {}; Object.keys(task.answer).forEach(i => { bySlot[task.answer[i]] = i; });
  const results = st.results || {};
  const done = !!st.done;
  const set = (patch) => ctx.setS(p => ({ ...p, [stateKey]: { ...(p[stateKey] || {}), ...patch } }));
  const check = () => {
    const r = {}; slots.forEach(s => { if (value[s.id]) r[s.id] = value[s.id] === bySlot[s.id] ? 'ok' : 'bad'; });
    const allOk = slots.every(s => r[s.id] === 'ok');
    const checks = (st.checks || 0) + 1;
    if (!st.checks) ctx.onResult({ correct: allOk, score: slots.filter(s => r[s.id] === 'ok').length / slots.length, exercise: { id: `${idPrefix}${task.id}`, tags: { skill: 'understanding', aspect: 'perfect', world: 'present' } } });
    set({ results: r, checks, done: allOk, how: allOk ? 'ok' : undefined });
    twPlay(allOk ? 'ok' : 'soft');
    if (allOk && onDone) onDone();
  };
  const full = slots.every(s => value[s.id]);
  const show = () => { set({ value: { ...bySlot }, results: Object.fromEntries(slots.map(s => [s.id, 'ok'])), done: true, how: 'shown' }); if (onDone) onDone(); };
  const bad = Object.values(results).filter(x => x === 'bad').length;
  return (
    <div className="pf-match">
      <p className="ti-instructions">{task.prompt}<Uk show={ctx.showUk} block>{task.promptUk}</Uk></p>
      <p className="ti-muted pf-dnd-help"><TiIcon name="grip" size={14} /> Drag a card onto an explanation — or tap a card, then tap the explanation.</p>
      <PfDropBoard items={task.items} slots={slots} value={value} results={results} locked={done} showUk={ctx.showUk}
        reveal={ctx.revealAnswers} answer={bySlot} label="Situations"
        onChange={(v) => { const r = { ...results }; Object.keys(r).forEach(k => { if (r[k] === 'bad' && v[k] !== value[k]) delete r[k]; }); set({ value: v, results: r }); }} />
      <div className="ti-ex-actions">
        {!done && <TiButton variant="primary" icon="check" disabled={!full} onClick={check}>Check</TiButton>}
        {!done && (st.checks || 0) >= 1 && <TiButton size="sm" icon="hint" onClick={() => set({ hint: true })}>Hint</TiButton>}
        {!done && (st.checks || 0) >= 2 && <TiButton size="sm" icon="eye" onClick={show}>Show answer</TiButton>}
        {!full && !done && <span className="ti-muted">Place all four cards, then check.</span>}
      </div>
      <div aria-live="polite">
        {!done && bad > 0 && <div className="ti-feedback is-mid"><div className="ti-feedback-title"><TiIcon name="refresh" size={16} /> {bad === 1 ? 'One connection is unstable.' : `${bad} connections are unstable.`} Move the red cards.</div>{st.hint && <p><TiIcon name="hint" size={14} /> {task.hint}<Uk show={ctx.showUk}>{` · ${task.hintUk}`}</Uk></p>}</div>}
        {done && <div className={cx('ti-feedback', st.how === 'ok' ? 'is-good' : 'is-info')}><div className="ti-feedback-title"><TiIcon name={st.how === 'ok' ? 'check' : 'eye'} size={16} /> {st.how === 'ok' ? 'All connections restored!' : 'Answer shown'}</div>
          {task.explanations && task.explanations.p3 && !ctx.hideExplanation && <p><b>“{task.items.find(i => i.id === 'p3').text}”</b> — {task.explanations.p3}<Uk show={ctx.showUk} block>{task.explanations.p3Uk}</Uk></p>}</div>}
      </div>
    </div>
  );
}

/* ═══ 04 · THE PRESENT CONNECTION ══════════════════════════════ */
function ScreenPfPresent({ screen, ctx }) {
  const c = screen.content || {};
  const S = ctx.sstate;
  const motion = usePfMotion();
  const steps = usePfSteps(ctx, c.steps);
  const seen = S.auxSeen || [];
  const both = seen.includes('have') && seen.includes('has');
  const opened = S.opened || [];
  const card = c.connections.find(x => x.id === (S.card || 'A')) || c.connections[0];
  const allOpen = c.connections.every(x => opened.includes(x.id));
  const matchDone = !!((S.match || {}).done);
  const focusDone = pfAllDone(S, c.focus);
  const mod = usePfModuleDone(ctx, matchDone && focusDone, 'now');
  useEffect(() => { if (!opened.includes('A') && steps.cur === 1) ctx.setS(p => ({ ...p, opened: Array.from(new Set([...(p.opened || []), 'A'])) })); }, [steps.cur]);
  const openCard = (id) => ctx.setS(p => ({ ...p, card: id, opened: Array.from(new Set([...(p.opened || []), id])) }));
  return (
    <PfFrame screen={screen} ctx={ctx} steps={steps.el} light="now"
      restored={mod.flash && <PfRestored text={c.restored} zone="now" onDone={mod.close} />}>
      {steps.cur === 0 && (
        <section className="pf-step">
          <TwAlex lines={c.dialogue} showUk={ctx.showUk} />
          <DiscoveryBanner title="Present Perfect = looking back from NOW." text="Subject + have / has + V3" uk="Present Perfect = погляд назад від «ЗАРАЗ»." showUk={ctx.showUk} icon="eye" />
          <PfAuxBuilder cfg={c.builder} ctx={ctx} tone="now" onSeen={(aux) => { if (!seen.includes(aux)) ctx.setS(p => ({ ...p, auxSeen: Array.from(new Set([...(p.auxSeen || []), aux])) })); }} />
          <div className="pf-examples"><span className="ti-h4">Examples</span>{['I have finished.', 'She has finished.', 'They have finished.', 'Alex has finished.'].map(x => <span key={x} className="pf-ex">{x}</span>)}</div>
          <PfNext ok={both} ctx={ctx} onClick={steps.next} need="Try a subject with have and a subject with has.">Three types of connection</PfNext>
        </section>
      )}
      {steps.cur === 1 && (
        <section className="pf-step">
          <div className="pf-conn-tabs" role="tablist" aria-label="Three types of present connection">
            {c.connections.map(x => (
              <button key={x.id} type="button" role="tab" aria-selected={card.id === x.id} className={cx('pf-conn-tab', card.id === x.id && 'is-on', opened.includes(x.id) && 'is-seen')} onClick={() => openCard(x.id)}>
                <span className="pf-conn-k">{x.id}</span><TiIcon name={x.icon} size={18} /><span>{x.title}<Uk show={ctx.showUk} block>{x.titleUk}</Uk></span>
              </button>
            ))}
          </div>
          <article className="pf-conn-card" role="tabpanel" key={card.id}>
            <PfSay text={card.sentence} hl={card.hl} uk={card.uk} showUk={ctx.showUk} big />
            <p className="pf-why"><TiIcon name="eye" size={14} /> {card.meaning}<Uk show={ctx.showUk}>{` · ${card.meaningUk}`}</Uk></p>
            <PfTimeline spec={card.tl} anim={motion.anim} connKey={card.id} label={`${card.title}: ${card.meaning}`} />
          </article>
          {allOpen && <DiscoveryBanner title={c.notFinished} uk={c.notFinishedUk} showUk={ctx.showUk} icon="alert" tone="gold" />}
          <PfNext ok={allOpen} ctx={ctx} onClick={steps.next} need={`Open all three cards (${opened.length}/3).`}>Connect the situation</PfNext>
        </section>
      )}
      {steps.cur === 2 && (
        <section className="pf-step">
          <PfMatchTask task={c.match} ctx={ctx} idPrefix="present-" />
          <PfNext ok={matchDone} ctx={ctx} onClick={steps.next} need="Restore all four connections.">Choose the focus</PfNext>
        </section>
      )}
      {steps.cur === 3 && (
        <section className="pf-step">
          <PfQSeq ctx={ctx} items={c.focus} idPrefix="present-" label="Sentence"
            render={(q) => <><span className="pf-qsent">{q.prompt}</span><Uk show={ctx.showUk} block>{q.promptUk}</Uk></>} onSolved={() => twPlay('ok')} />
          {(matchDone && focusDone) && <DiscoveryBanner title={c.restored} text="Module 1 of 3 is online." icon="bolt" tone="gold" showUk={false} />}
          <PfNext ok={matchDone && focusDone} ctx={ctx} onClick={ctx.next} need={!matchDone ? 'Finish “Connect the situation” first.' : 'Answer all four sentences.'}>Go to the Past Connection</PfNext>
        </section>
      )}
    </PfFrame>
  );
}

/* ═══ 05 · THE PAST CONNECTION ═════════════════════════════════ */
function PfLegend({ items, showUk, zone = 'past' }) {
  return (
    <ul className={cx('pf-legend', `is-z-${zone}`)}>
      {items.map(l => <li key={l.k} className={`is-${l.k}`}><i aria-hidden="true" /> <span>{l.en}<Uk show={showUk}>{` · ${l.uk}`}</Uk></span></li>)}
    </ul>
  );
}
function PfOrderCase({ item, ctx, slots, st = {}, onChange, anim }) {
  const value = st.value || {};
  const done = !!st.done;
  const right = { first: item.first, second: item.cards.find(x => x.id !== item.first).id };
  const results = st.results || {};
  const check = () => {
    const ok = value.first === right.first && value.second === right.second;
    if (!st.tries) ctx.onResult({ correct: ok, score: ok ? 1 : 0, exercise: { id: `past-${item.id}`, tags: { skill: 'understanding', aspect: 'perfect', world: 'past' } } });
    const r = { first: value.first === right.first ? 'ok' : 'bad', second: value.second === right.second ? 'ok' : 'bad' };
    onChange({ ...st, tries: (st.tries || 0) + 1, results: r, done: ok, how: ok ? 'ok' : undefined });
    twPlay(ok ? 'ok' : 'soft');
  };
  const full = value.first && value.second;
  const sl = slots.map(s => ({ ...s, label: s.label }));
  return (
    <div className="pf-order">
      <p className="pf-qsent">“<PfSent text={item.sentence} hl={item.hl} />” <SpeakButton text={item.sentence.replace(/[’]/g, "'")} /></p>
      <Uk show={ctx.showUk} block>{item.uk}</Uk>
      <p className="pf-qprompt">What happened first? Put the events on the timeline.</p>
      <PfDropBoard mode="order" items={item.cards} slots={sl} value={value} results={done ? { first: 'ok', second: 'ok' } : results} locked={done} showUk={ctx.showUk}
        reveal={ctx.revealAnswers} answer={right} label="Events"
        onChange={(v) => onChange({ ...st, value: v, results: {} })} />
      <div className="ti-ex-actions">
        {!done && <TiButton variant="primary" icon="check" disabled={!full} onClick={check}>Check</TiButton>}
        {!done && (st.tries || 0) >= 2 && <TiButton size="sm" icon="eye" onClick={() => onChange({ ...st, value: right, done: true, how: 'shown' })}>Show answer</TiButton>}
      </div>
      <div aria-live="polite">
        {!done && st.tries > 0 && <div className="ti-feedback is-mid"><div className="ti-feedback-title"><TiIcon name="refresh" size={16} /> Connection unstable — try again.</div><p><TiIcon name="hint" size={14} /> Which verb uses had + V3? That action happened first.</p><Uk show={ctx.showUk} block>Яке дієслово має had + V3? Ця дія сталася першою.</Uk></div>}
        {done && <div className={cx('ti-feedback', st.how === 'ok' ? 'is-good' : 'is-info')}><div className="ti-feedback-title"><TiIcon name={st.how === 'ok' ? 'check' : 'eye'} size={16} /> {st.how === 'ok' ? 'Connection repaired!' : 'Answer'}</div>{!ctx.hideExplanation && <p>{item.explanation}</p>}<Uk show={ctx.showUk} block>{item.explanationUk}</Uk></div>}
      </div>
      {done && <PfTimeline compact anim={anim} spec={{ ref: { t: 36, label: item.cards.find(x => x.id === right.second).text.replace(/\.$/, '') }, events: [{ t: 16, label: item.cards.find(x => x.id === right.first).text.replace(/\.$/, '') }], refEvent: true }} label={`First: ${item.cards.find(x => x.id === right.first).text} Then: ${item.cards.find(x => x.id === right.second).text}`} />}
    </div>
  );
}
function ScreenPfPast({ screen, ctx }) {
  const c = screen.content || {};
  const S = ctx.sstate;
  const motion = usePfMotion();
  const steps = usePfSteps(ctx, c.steps);
  const fq = S.first || {};
  const firstDone = !!(fq.solved || fq.revealed);
  const pickRecord = (id) => {
    if (firstDone) return;
    const ok = id === c.firstQ.answer;
    if (!(fq.tries || []).length) ctx.onResult({ correct: ok, score: ok ? 1 : 0, exercise: { id: 'past-first', tags: { skill: 'understanding', aspect: 'perfect', world: 'past' } } });
    ctx.setS(p => ({ ...p, first: { ...(p.first || {}), tries: [...((p.first || {}).tries || []), id], solved: ok } }));
    twPlay(ok ? 'ok' : 'soft');
  };
  const cases = S.cases || {};
  const caseIdx = clamp(S.caseIdx || 0, 0, c.cases.length - 1);
  const casesDone = c.cases.every(x => (cases[x.id] || {}).done);
  const build = S.build || {};
  const buildDone = c.build.every(b => (build[b.id] || {}).done);
  const mod = usePfModuleDone(ctx, casesDone && buildDone, 'past');
  const wrongFirst = (fq.tries || []).filter(t => t !== c.firstQ.answer).length;
  return (
    <PfFrame screen={screen} ctx={ctx} steps={steps.el} light="past"
      restored={mod.flash && <PfRestored text={c.restored} zone="past" onDone={mod.close} />}>
      {steps.cur === 0 && (
        <section className="pf-step">
          <p className="pf-qprompt">{c.firstQ.prompt}<Uk show={ctx.showUk} block>{c.firstQ.promptUk}</Uk></p>
          <div className="pf-records" role="group" aria-label={c.firstQ.prompt} data-ti-keys>
            {c.records.map(r => {
              const tried = (fq.tries || []).includes(r.id); const isAns = r.id === c.firstQ.answer;
              return (
                <button key={r.id} type="button" className={cx('pf-record', tried && (isAns ? 'is-right' : 'is-wrong'), (ctx.revealAnswers || fq.revealed) && isAns && 'is-answer')} disabled={firstDone && !isAns} onClick={() => pickRecord(r.id)}>
                  <span className="pf-record-time"><TiIcon name="clock" size={15} /> {r.time}</span>
                  <span className="pf-record-t">{r.text}<Uk show={ctx.showUk} block>{r.uk}</Uk></span>
                  {tried && <span className="ti-sr-only">{isAns ? ' — correct' : ' — not correct'}</span>}
                </button>
              );
            })}
          </div>
          <div aria-live="polite">
            {!firstDone && wrongFirst > 0 && <div className="ti-feedback is-mid"><p><TiIcon name="hint" size={14} /> {c.firstQ.hint}<Uk show={ctx.showUk}>{` · ${c.firstQ.hintUk}`}</Uk></p>{wrongFirst >= 1 && <TiButton size="sm" icon="eye" onClick={() => ctx.setS(p => ({ ...p, first: { ...(p.first || {}), revealed: true } }))}>Show answer</TiButton>}</div>}
            {firstDone && (
              <div className="pf-built">
                <div className="ti-feedback is-good"><div className="ti-feedback-title"><TiIcon name="check" size={16} /> {c.firstQ.explanation}</div><Uk show={ctx.showUk} block>{c.firstQ.explanationUk}</Uk></div>
                <PfSay text={c.built.text} hl={c.built.hl} refHl={c.built.refHl} uk={c.built.uk} showUk={ctx.showUk} big />
                <PfTimeline spec={c.tl} anim={motion.anim} label="The robot stopped at 7:00 (earlier situation, Past Perfect). Alex arrived at 7:30 (past reference point, Past Simple). NOW: the speaker tells the story and moves the viewpoint into the past." legend={<PfLegend items={c.tlLegend} showUk={ctx.showUk} />} />
                <p className="pf-note"><TiIcon name="eye" size={14} /> {c.shiftNote}<Uk show={ctx.showUk} block>{c.shiftNoteUk}</Uk></p>
              </div>
            )}
          </div>
          <PfNext ok={firstDone} ctx={ctx} onClick={steps.next} need="Choose the event that happened first.">The structure</PfNext>
        </section>
      )}
      {steps.cur === 1 && (
        <section className="pf-step">
          <DiscoveryBanner title="Past Perfect = looking back from a past reference point." text="Subject + had + V3" uk="Past Perfect = погляд назад від точки відліку в минулому." showUk={ctx.showUk} icon="eye" />
          <PfAuxBuilder cfg={c.structure} fixedAux="had" ctx={ctx} tone="past" />
          <DiscoveryBanner title="Teaching note" text={c.teachNote} uk={c.teachNoteUk} showUk={ctx.showUk} icon="book" />
          <p className="pf-note"><TiIcon name="hint" size={14} /> {c.teachNote2}<Uk show={ctx.showUk} block>{c.teachNote2Uk}</Uk></p>
          <PfNext ok ctx={ctx} onClick={steps.next}>What happened first?</PfNext>
        </section>
      )}
      {steps.cur === 2 && (
        <section className="pf-step">
          <div className="ti-qseq-head">
            <span className="ti-counter">Case {caseIdx + 1} of {c.cases.length}</span>
            <div className="ti-qseq-dots" aria-hidden="true">{c.cases.map((x, i) => <span key={x.id} className={cx('ti-qdot', i === caseIdx && 'is-on', (cases[x.id] || {}).done && 'is-done')} />)}</div>
          </div>
          <PfOrderCase key={c.cases[caseIdx].id} item={c.cases[caseIdx]} ctx={ctx} slots={c.slots} st={cases[c.cases[caseIdx].id]} anim={motion.anim}
            onChange={(v) => setNested(ctx, 'cases', c.cases[caseIdx].id, v)} />
          <div className="ti-ex-actions">
            {caseIdx > 0 && <TiButton size="sm" icon="left" onClick={() => ctx.setS(p => ({ ...p, caseIdx: caseIdx - 1 }))}>Previous case</TiButton>}
            {caseIdx < c.cases.length - 1 && <TiButton size="sm" variant={(cases[c.cases[caseIdx].id] || {}).done ? 'primary' : 'ghost'} iconRight="right" disabled={!(cases[c.cases[caseIdx].id] || {}).done && !ctx.teacherMode} onClick={() => ctx.setS(p => ({ ...p, caseIdx: caseIdx + 1 }))}>Next case</TiButton>}
          </div>
          <PfNext ok={casesDone} ctx={ctx} onClick={steps.next} need="Put the events in order in all four cases.">Build the connection</PfNext>
        </section>
      )}
      {steps.cur === 3 && (
        <section className="pf-step">
          <p className="ti-instructions">Complete the sentences. Use had + V3.<Uk show={ctx.showUk} block>Доповни речення. Використай had + V3.</Uk></p>
          <div className="pf-gaps">
            {c.build.map((b, i) => (
              <PfGapItem key={b.id} item={b} number={i + 1} st={build[b.id]} reveal={ctx.revealAnswers} showUk={ctx.showUk} hideExpl={ctx.hideExplanation}
                onChange={(v) => setNested(ctx, 'build', b.id, v)}
                onFirst={(ok) => ctx.onResult({ correct: ok, score: ok ? 1 : 0, exercise: { id: `past-${b.id}`, tags: { skill: 'production', aspect: 'perfect', world: 'past' } } })} />
            ))}
          </div>
          {casesDone && buildDone && <DiscoveryBanner title={c.restored} text="Module 2 of 3 is online." icon="bolt" tone="gold" showUk={false} />}
          <PfNext ok={casesDone && buildDone} ctx={ctx} onClick={ctx.next} need={!casesDone ? 'Finish “What happened first?” first.' : 'Complete all three sentences.'}>Go to the Future Connection</PfNext>
        </section>
      )}
    </PfFrame>
  );
}

/* ═══ 06 · THE FUTURE CONNECTION ═══════════════════════════════ */
function PfDeadlineSim({ sim, ctx }) {
  const S = ctx.sstate;
  const dec = S.dec || {};
  const dl = S.dl || {};
  const play = !!S.play;
  const span = sim.max - sim.now;
  const pct = (h) => clamp(((h - sim.now) / span) * 100, 0, 100);
  const decided = (t) => { const d = dec[t.id] || {}; return !!(d.solved || d.revealed); };
  const allDecided = sim.tasks.every(decided);
  const pick = (t, v) => {
    const d = dec[t.id] || {};
    if (d.solved || d.revealed) return;
    const doneBy = t.done <= t.deadline;
    const ok = (v === 'yes') === doneBy;
    if (!(d.tries || []).length) ctx.onResult({ correct: ok, score: ok ? 1 : 0, exercise: { id: `future-sim-${t.id}`, tags: { skill: 'understanding', aspect: 'perfect', world: 'future' } } });
    setNested(ctx, 'dec', t.id, { ...d, tries: [...(d.tries || []), v], solved: ok });
    twPlay(ok ? 'ok' : 'soft');
  };
  return (
    <div className="pf-sim">
      <p className="ti-instructions">{sim.intro}<Uk show={ctx.showUk} block>{sim.introUk}</Uk></p>
      <p className="pf-note"><TiIcon name="clock" size={14} /> {sim.byNote}<Uk show={ctx.showUk}>{` · ${sim.byNoteUk}`}</Uk></p>
      <div className="pf-sim-board">
        <div className="pf-sim-scale" aria-hidden="true">
          {Array.from({ length: span + 1 }, (_, i) => sim.now + i).map(h => <span key={h} style={{ left: `${pct(h)}%` }}>{h === sim.now ? 'NOW' : pfHour(h).replace(' ', '')}</span>)}
        </div>
        {sim.tasks.map(t => {
          const d = dec[t.id] || {};
          const isDec = decided(t);
          const deadline = play ? (dl[t.id] != null ? dl[t.id] : t.deadline) : t.deadline;
          const doneBy = t.done <= deadline;
          const sentence = doneBy ? `By ${pfHour(deadline)}, Alex will have ${t.v3} ${t.obj}.` : `By ${pfHour(deadline)}, Alex won’t have ${t.v3} ${t.obj}.`;
          const hl = doneBy ? `will have ${t.v3}` : `won’t have ${t.v3}`;
          const wrong = (d.tries || []).filter(x => (x === 'yes') !== (t.done <= t.deadline)).length;
          return (
            <div key={t.id} className={cx('pf-sim-row', isDec && (doneBy ? 'is-ok' : 'is-late'))}>
              <div className="pf-sim-task">
                <strong>{t.task}</strong><Uk show={ctx.showUk} block>{t.taskUk}</Uk>
                <span className="pf-sim-times"><span><i className="pf-ico-ev" aria-hidden="true" /> done at {pfHour(t.done)}</span> <span><i className="pf-ico-ref" aria-hidden="true" /> deadline {pfHour(deadline)}</span></span>
              </div>
              <div className="pf-sim-track" aria-hidden="true">
                <span className="pf-sim-now" style={{ left: '0%' }} />
                {isDec && <span className={cx('pf-sim-link', doneBy ? 'is-ok' : 'is-late')} style={{ left: `${pct(Math.min(t.done, deadline))}%`, width: `${Math.abs(pct(deadline) - pct(t.done))}%` }} />}
                <span className="pf-sim-done" style={{ left: `${pct(t.done)}%` }} />
                <span className="pf-sim-dl" style={{ left: `${pct(deadline)}%` }} />
              </div>
              <div className="pf-sim-act">
                {!isDec ? (
                  <div className="pf-sim-q" role="group" aria-label={`${t.task}: ${sim.q}`} data-ti-keys>
                    <span className="pf-sim-qt">{sim.q}</span>
                    {['yes', 'no'].map(v => {
                      const tried = (d.tries || []).includes(v);
                      return <button key={v} type="button" className={cx('ti-option is-small', tried && 'is-wrong', ctx.revealAnswers && ((v === 'yes') === (t.done <= t.deadline)) && 'is-answer')} disabled={tried} onClick={() => pick(t, v)}>{v === 'yes' ? 'Yes — done by then' : 'No — not yet'}</button>;
                    })}
                    {wrong > 0 && <p className="pf-note"><TiIcon name="hint" size={14} /> {sim.hint}<Uk show={ctx.showUk}>{` · ${sim.hintUk}`}</Uk> <button type="button" className="ti-link" onClick={() => setNested(ctx, 'dec', t.id, { ...d, revealed: true })}>Show answer</button></p>}
                  </div>
                ) : (
                  <div className="pf-sim-out" aria-live="polite">
                    <p className="pf-sim-s"><TiIcon name={doneBy ? 'check' : 'x'} size={16} /> <PfSent text={sentence} hl={hl} refHl={`By ${pfHour(deadline)}`} /> <SpeakButton text={sentence.replace(/[’]/g, "'")} /></p>
                    {play && (
                      <div className="pf-sim-step" role="group" aria-label={`Change the deadline for ${t.task}`}>
                        <TiButton size="sm" icon="left" aria-label="Deadline one hour earlier" disabled={deadline <= sim.min} onClick={() => ctx.setS(p => ({ ...p, dl: { ...(p.dl || {}), [t.id]: Math.max(sim.min, deadline - 1) } }))}>−1 h</TiButton>
                        <input type="range" min={sim.min} max={sim.max} step="1" value={deadline} aria-label={`Deadline for ${t.task}`} aria-valuetext={pfHour(deadline)}
                          onChange={(e) => { const v = Number(e.target.value); ctx.setS(p => ({ ...p, dl: { ...(p.dl || {}), [t.id]: v } })); }} />
                        <TiButton size="sm" iconRight="right" aria-label="Deadline one hour later" disabled={deadline >= sim.max} onClick={() => ctx.setS(p => ({ ...p, dl: { ...(p.dl || {}), [t.id]: Math.min(sim.max, deadline + 1) } }))}>+1 h</TiButton>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
      {allDecided && (
        <div className="ti-ex-actions">
          {!play ? <TiButton variant="primary" icon="clock" onClick={() => ctx.setS(p => ({ ...p, play: true }))}>Change the deadlines</TiButton>
            : <><span className="ti-muted">{sim.playNote}<Uk show={ctx.showUk}>{` · ${sim.playNoteUk}`}</Uk></span><TiButton size="sm" icon="replay" onClick={() => ctx.setS(p => ({ ...p, dl: {} }))}>Reset deadlines</TiButton></>}
        </div>
      )}
    </div>
  );
}
function ScreenPfFuture({ screen, ctx }) {
  const c = screen.content || {};
  const S = ctx.sstate;
  const motion = usePfMotion();
  const steps = usePfSteps(ctx, c.steps);
  const [view, setView] = useState(S.jumped ? 84 : 50);
  const jump = () => { setView(50); setTimeout(() => setView(84), 60); ctx.setS(p => ({ ...p, jumped: true })); twPlay('portal'); };
  const simDone = c.sim.tasks.every(t => { const d = (S.dec || {})[t.id] || {}; return d.solved || d.revealed; });
  const pred = S.pred || {};
  const predDone = c.predict.every(b => (pred[b.id] || {}).done);
  const mod = usePfModuleDone(ctx, simDone && predDone, 'future');
  return (
    <PfFrame screen={screen} ctx={ctx} steps={steps.el} light="future"
      restored={mod.flash && <PfRestored text={c.restored} zone="future" onDone={mod.close} />}>
      {steps.cur === 0 && (
        <section className="pf-step">
          <TwAlex lines={c.dialogue} showUk={ctx.showUk} />
          <PfSay text={c.example.text} hl={c.example.hl} refHl={c.example.refHl} uk={c.example.uk} showUk={ctx.showUk} big />
          <PfTimeline spec={c.tl} anim={motion.anim} viewT={view} label="NOW is 2 p.m. The repair will be complete before the 8 p.m. deadline. We imagine we are at 8 p.m. and look back." legend={<PfLegend items={c.tlLegend} showUk={ctx.showUk} zone="future" />} />
          <div className="ti-ex-actions">
            <TiButton variant={S.jumped ? 'ghost' : 'primary'} icon="play" onClick={jump}>{S.jumped ? 'Replay: jump to 8 p.m.' : 'Jump to 8 p.m. and look back'}</TiButton>
          </div>
          <PfNext ok={!!S.jumped} ctx={ctx} onClick={steps.next} need="Jump to 8 p.m. and look back.">The structure</PfNext>
        </section>
      )}
      {steps.cur === 1 && (
        <section className="pf-step">
          <DiscoveryBanner title="Future Perfect = looking back from a future reference point." text="Subject + will have + V3" uk="Future Perfect = погляд назад від точки відліку в майбутньому." showUk={ctx.showUk} icon="eye" />
          <PfAuxBuilder cfg={c.structure} fixedAux="will have" ctx={ctx} tone="future" />
          <PfNext ok ctx={ctx} onClick={steps.next}>Deadline Simulator</PfNext>
        </section>
      )}
      {steps.cur === 2 && (
        <section className="pf-step">
          <PfDeadlineSim sim={c.sim} ctx={ctx} />
          <PfNext ok={simDone} ctx={ctx} onClick={steps.next} need="Decide for all three tasks.">Complete the prediction</PfNext>
        </section>
      )}
      {steps.cur === 3 && (
        <section className="pf-step">
          <p className="ti-instructions">Complete the predictions. Use will have + V3.<Uk show={ctx.showUk} block>Доповни прогнози. Використай will have + V3.</Uk></p>
          <div className="pf-gaps">
            {c.predict.map((b, i) => (
              <PfGapItem key={b.id} item={b} number={i + 1} st={pred[b.id]} reveal={ctx.revealAnswers} showUk={ctx.showUk} hideExpl={ctx.hideExplanation}
                onChange={(v) => setNested(ctx, 'pred', b.id, v)}
                onFirst={(ok) => ctx.onResult({ correct: ok, score: ok ? 1 : 0, exercise: { id: `future-${b.id}`, tags: { skill: 'production', aspect: 'perfect', world: 'future' } } })} />
            ))}
          </div>
          <section className="pf-insight">
            <div className="ti-eyebrow"><TiIcon name="sparkles" size={14} /> Additional insight</div>
            <PfSay text={c.insight.text} hl={c.insight.hl} uk={c.insight.uk} showUk={ctx.showUk} />
            <p className="pf-why">{c.insight.note}<Uk show={ctx.showUk} block>{c.insight.noteUk}</Uk></p>
            <PfTimeline compact spec={c.insight.tl} anim={motion.anim} label="A Situation Bar from ten years ago up to next June." />
            <p className="ti-muted pf-pc"><TiIcon name="book" size={14} /> {c.insight.pc}<Uk show={ctx.showUk} block>{c.insight.pcUk}</Uk></p>
          </section>
          {simDone && predDone && <DiscoveryBanner title={c.restored} text="All three modules are online!" icon="bolt" tone="gold" showUk={false} />}
          <PfNext ok={simDone && predDone} ctx={ctx} onClick={ctx.next} need={!simDone ? 'Finish the Deadline Simulator first.' : 'Complete all three predictions.'}>Three Connections Lab</PfNext>
        </section>
      )}
    </PfFrame>
  );
}

/* ═══ 07 · THREE CONNECTIONS LAB ═══════════════════════════════ */
function PfMorph({ card, showUk }) {
  const chain = ['have / has', 'had', 'will have'];
  const parts = card.example.split(` ${card.auxIn} ${card.v3}`);
  return (
    <div className="pf-morph" aria-live="polite">
      <div className="pf-morph-chain" aria-label="The auxiliary changes the time perspective">
        {chain.map((a, i) => <React.Fragment key={a}>{i > 0 && <span aria-hidden="true" className="pf-morph-arrow">→</span>}<span className={cx('pf-morph-aux', card.aux === a && 'is-on', `is-${['now', 'past', 'future'][i]}`)}>{a}</span></React.Fragment>)}
      </div>
      <p className="pf-morph-s">
        {parts[0]} <span className={cx('pf-morph-box is-aux', `is-${card.key}`)} key={card.key}>{card.auxIn}</span> <span className="pf-morph-box is-v3">{card.v3}</span>{parts[1] || ''}
      </p>
      <Uk show={showUk} block>{card.uk}</Uk>
    </div>
  );
}
function ScreenPfMatrix({ screen, ctx }) {
  const c = screen.content || {};
  const S = ctx.sstate;
  const motion = usePfMotion();
  const steps = usePfSteps(ctx, c.steps);
  const seen = S.seen || ['now'];
  const sel = S.sel || 'now';
  const card = c.cards.find(x => x.key === sel) || c.cards[0];
  const allSeen = c.cards.every(x => seen.includes(x.key));
  const detDone = pfAllDone(S, c.detector);
  useEffect(() => { if (detDone && !S.done) ctx.setS(p => ({ ...p, done: true })); }, [detDone]);
  const pick = (k) => { ctx.setS(p => ({ ...p, sel: k, seen: Array.from(new Set([...(p.seen || ['now']), k])) })); twPlay('soft'); };
  const items = c.detector.map(x => ({ ...x, options: [{ id: 'now', text: 'Present Connection' }, { id: 'past', text: 'Past Connection' }, { id: 'future', text: 'Future Connection' }], hint: 'Look at the auxiliary: have / has, had or will have?', hintUk: 'Подивися на допоміжне дієслово: have / has, had чи will have?' }));
  return (
    <PfFrame screen={screen} ctx={ctx} steps={steps.el} light={steps.cur === 0 ? sel : 'gold'}>
      {steps.cur === 0 && (
        <section className="pf-step">
          <div className="pf-matrix" role="radiogroup" aria-label="The Perfect Matrix">
            {c.cards.map(x => (
              <button key={x.key} type="button" role="radio" aria-checked={sel === x.key} className={cx('pf-mcard', `is-${x.key}`, sel === x.key && 'is-on', seen.includes(x.key) && 'is-seen')} onClick={() => pick(x.key)}>
                <span className="pf-mcard-t">{x.tense}</span>
                <span className="pf-mcard-r"><span>Reference point</span> <b>{x.refText}</b></span>
                <span className="pf-mcard-f">{x.aux} + <u>V3</u></span>
                <span className="pf-mcard-e">“{x.example}”</span>
              </button>
            ))}
          </div>
          <PfTimeline spec={card.tl} anim={motion.anim} connKey={card.key} label={`${card.tense}: ${card.example}`} />
          <PfMorph card={card} showUk={ctx.showUk} />
          <div className="pf-split2">
            <p className="pf-note is-v3"><span className="pf-morph-box is-v3">V3</span> {c.constant}<Uk show={ctx.showUk}>{` · ${c.constantUk}`}</Uk></p>
            <p className="pf-note is-aux"><span className="pf-morph-box is-aux">aux</span> {c.changing}<Uk show={ctx.showUk} block>{c.changingUk}</Uk></p>
          </div>
          {allSeen && <DiscoveryBanner title={c.insight} uk={c.insightUk} showUk={ctx.showUk} icon="sparkles" tone="gold" />}
          <PfNext ok={allSeen} ctx={ctx} onClick={steps.next} need={`Open all three cards (${seen.length}/3).`}>Connection Detector</PfNext>
        </section>
      )}
      {steps.cur === 1 && (
        <section className="pf-step">
          <PfQSeq ctx={ctx} items={items} idPrefix="matrix-" label="Sentence"
            render={(q) => <><span className="pf-qsent">“<PfSent text={q.sentence} hl={q.hl} />”</span><span className="pf-qprompt">Which connection is it?</span></>}
            onSolved={() => twPlay('ok')}
            after={(q) => (
              <div className="pf-det-after">
                {q.continuing && <p className="pf-flag"><TiIcon name="alert" size={15} /> {c.continuingNote}<Uk show={ctx.showUk}>{` · ${c.continuingNoteUk}`}</Uk></p>}
                <PfTimeline compact anim={motion.anim} spec={q.tl} highlight={q.answer} label={q.explanation} />
              </div>
            )} />
          <PfNext ok={detDone} ctx={ctx} onClick={ctx.next} need="Detect all six connections.">Timeline Repair</PfNext>
        </section>
      )}
    </PfFrame>
  );
}

/* ═══ 08 · TIMELINE REPAIR ═════════════════════════════════════ */
function pfSeeded(arr, seed) {
  const a = [...arr]; let x = 0; for (let i = 0; i < seed.length; i++) x = (x * 31 + seed.charCodeAt(i)) >>> 0;
  for (let i = a.length - 1; i > 0; i--) { x = (x * 1103515245 + 12345) >>> 0; const j = x % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
const PF_CAT_HINT = {
  aux: { en: 'Check the auxiliary: does it match the subject and the reference point?', uk: 'Перевір допоміжне дієслово: чи пасує воно до підмета й точки відліку?' },
  v3: { en: 'Check the verb form: Perfect needs V3 (the third form).', uk: 'Перевір форму дієслова: Perfect потребує V3 (третьої форми).' },
  time: { en: 'Check the time expression: is it a finished past time?', uk: 'Перевір вираз часу: це завершений час у минулому?' },
};
function PfRepairCard({ e, st = {}, mode, ctx, onChange, fb }) {
  const i = e.broken.indexOf(e.bad);
  const before = e.broken.slice(0, i), after = e.broken.slice(i + e.bad.length);
  const done = !!st.done;
  const opts = useMemo(() => pfSeeded(e.options, e.id), [e.id]);
  const picks = st.picks || [];
  const first = (ok) => {
    if (st.tries) return {};
    ctx.onResult({ correct: ok, score: ok ? 1 : 0, exercise: { id: `repair-${e.id}`, tags: { skill: mode === 'challenge' ? 'production' : 'accuracy', aspect: 'perfect', world: e.ref === 'now' ? 'present' : e.ref } } });
    return { firstOk: ok, firstMode: mode };
  };
  const pick = (o) => {
    if (done) return;
    const ok = o === e.fix;
    onChange({ ...st, ...first(ok), tries: (st.tries || 0) + 1, picks: [...picks, o], done: ok, how: ok ? 'ok' : undefined, msg: ok ? 'ok' : 'bad', level: ok ? st.level : Math.min(3, (st.level || 0) + 1) });
    twPlay(ok ? 'ok' : 'soft');
  };
  const val = st.value == null ? e.broken : st.value;
  const check = () => {
    if (done) return;
    if (!String(val).trim()) return;
    const okMain = pfMatch(val, e.accept);
    const alt = !okMain && (e.alt || []).find(a => pfMatch(val, [a.text]));
    const ok = okMain || !!alt;
    let hint = null;
    if (!ok && pfHas(val, e.bad) && !pfHas(e.correct, e.bad)) hint = { en: `The damaged part is still there: “${e.bad}”.`, uk: `Пошкоджена частина досі на місці: «${e.bad}».` };
    onChange({ ...st, ...first(ok), tries: (st.tries || 0) + 1, done: ok, how: ok ? 'ok' : undefined, msg: ok ? 'ok' : 'bad', altNote: alt ? { en: alt.note, uk: alt.noteUk } : null, hint, level: ok ? st.level : Math.min(3, (st.level || 0) + 1) });
    twPlay(ok ? 'ok' : 'soft');
  };
  return (
    <article className={cx('pf-rcard', done && 'is-done', st.msg === 'bad' && !done && 'is-unstable')}>
      <div className="pf-rcard-top">
        <span className={cx('pf-zone-tag', `is-${e.ref}`)}>{PF_ZONE[e.ref].label}</span>
        <span className="pf-rcard-status">{done ? <><TiIcon name="check" size={14} /> Repaired</> : <><TiIcon name="alert" size={14} /> Damaged</>}</span>
      </div>
      <p className="pf-rcard-s" aria-label={done ? e.correct : `Damaged sentence: ${e.broken}. Damaged part: ${e.bad}.`}>
        {done
          ? <PfSent text={st.altNote ? (e.alt[0] || {}).text : e.correct} hl={st.altNote ? [] : [e.fix]} />
          : <>{before}<span className="pf-damaged">{e.bad}</span>{after}</>}
      </p>
      {!done && mode === 'guided' && (
        <div className="pf-ropts" role="group" aria-label={`Replace “${e.bad}” with…`} data-ti-keys>
          <span className="ti-muted">Replace <b>“{e.bad}”</b> with:</span>
          {opts.map(o => {
            const tried = picks.includes(o); const isAns = o === e.fix;
            return <button key={o} type="button" className={cx('ti-option is-small', tried && !isAns && 'is-wrong', ctx.revealAnswers && isAns && 'is-answer')} disabled={tried} onClick={() => pick(o)}>{o}</button>;
          })}
        </div>
      )}
      {!done && mode === 'challenge' && (
        <div className="pf-rinput">
          <label className="ti-muted" htmlFor={`pfr-${e.id}`}>Edit the sentence and check it:</label>
          <div className="tw-afield-row">
            <input id={`pfr-${e.id}`} className="ti-input" value={val} autoComplete="off" autoCapitalize="off" spellCheck="false"
              onChange={(ev) => onChange({ ...st, value: ev.target.value, msg: null })} onKeyDown={(ev) => { if (ev.key === 'Enter') { ev.preventDefault(); check(); } }} />
            <TiButton variant="primary" icon="check" onClick={check}>Check</TiButton>
          </div>
        </div>
      )}
      <div aria-live="polite">
        {!done && st.msg === 'bad' && <div className="ti-feedback is-mid"><div className="ti-feedback-title"><TiIcon name="refresh" size={16} /> {fb.bad}</div><Uk show={ctx.showUk} block>{fb.badUk}</Uk>{st.hint && <p><TiIcon name="search" size={14} /> {st.hint.en}<Uk show={ctx.showUk}>{` · ${st.hint.uk}`}</Uk></p>}</div>}
        {!done && <PfHints level={st.level || 0} showUk={ctx.showUk} extra={PF_CAT_HINT[e.cat]} />}
        {!done && ctx.revealAnswers && <p className="pf-note is-reveal"><TiIcon name="eye" size={14} /> {e.correct}</p>}
        {done && <div className={cx('ti-feedback', st.how === 'ok' ? 'is-good' : 'is-info')}><div className="ti-feedback-title"><TiIcon name={st.how === 'ok' ? 'check' : 'eye'} size={16} /> {st.how === 'ok' ? fb.ok : `Answer: ${e.correct}`}</div>
          {st.altNote && <p>{st.altNote.en}<Uk show={ctx.showUk} block>{st.altNote.uk}</Uk></p>}
          {!ctx.hideExplanation && <p>{e.explanation}</p>}<Uk show={ctx.showUk} block>{e.explanationUk}</Uk></div>}
      </div>
      {!done && (
        <div className="ti-ex-actions">
          {(st.level || 0) < 3 && <TiButton size="sm" icon="hint" onClick={() => onChange({ ...st, level: (st.level || 0) + 1 })}>{st.level ? 'Next hint' : 'Hint'}</TiButton>}
          {(st.tries || 0) > 0 && <TiButton size="sm" icon="refresh" onClick={() => onChange({ ...st, msg: null, value: mode === 'challenge' ? e.broken : st.value, picks: [] })}>Try again</TiButton>}
          {(st.tries || 0) > 0 && <TiButton size="sm" icon="eye" onClick={() => onChange({ ...st, done: true, how: 'shown', msg: null })}>Show answer</TiButton>}
        </div>
      )}
    </article>
  );
}
function ScreenPfRepair({ screen, ctx }) {
  const c = screen.content || {};
  const S = ctx.sstate;
  const mode = S.mode || 'guided';
  const items = S.items || {};
  const errs = c.errors;
  const [startIdx] = useState(() => Math.max(0, errs.findIndex(e => !(items[e.id] || {}).done)));
  const idx = clamp(S.i == null ? startIdx : S.i, 0, errs.length - 1);
  const e = errs[idx];
  const allDone = errs.every(x => (items[x.id] || {}).done);
  useEffect(() => { if (allDone && !S.done) { ctx.setS(p => ({ ...p, done: true })); twPlay('win'); } }, [allDone]);
  const repaired = errs.filter(x => (items[x.id] || {}).how === 'ok').length;
  const firstOk = errs.filter(x => (items[x.id] || {}).firstOk).length;
  const attempted = errs.filter(x => (items[x.id] || {}).firstOk != null).length;
  const miss = {}; errs.forEach(x => { const st = items[x.id] || {}; if (st.firstOk === false || st.how === 'shown') miss[x.cat] = (miss[x.cat] || 0) + 1; });
  const common = Object.keys(miss).sort((a, b) => miss[b] - miss[a])[0];
  return (
    <PfFrame screen={screen} ctx={ctx} light="gold">
      <div className="pf-repair-modes ti-seg" role="radiogroup" aria-label="Repair mode">
        {c.modes.map(m => (
          <button key={m.id} type="button" role="radio" aria-checked={mode === m.id} className={cx('ti-seg-btn', mode === m.id && 'is-on')} onClick={() => ctx.setS(p => ({ ...p, mode: m.id }))}>
            {m.label} <small>· {m.desc}</small><Uk show={ctx.showUk}>{` · ${m.descUk}`}</Uk>
          </button>
        ))}
      </div>
      <div className="pf-repair-map" role="tablist" aria-label="Damaged connections">
        {errs.map((x, i) => {
          const st = items[x.id] || {};
          return <button key={x.id} type="button" role="tab" aria-selected={i === idx} aria-label={`Sentence ${i + 1}${st.done ? ' — repaired' : ''}`} className={cx('pf-rnode', i === idx && 'is-on', st.done && 'is-done', st.done && st.how !== 'ok' && 'is-shown')} onClick={() => ctx.setS(p => ({ ...p, i }))}>{st.done ? <TiIcon name="check" size={13} /> : i + 1}</button>;
        })}
      </div>
      <PfRepairCard key={`${e.id}-${mode}`} e={e} st={items[e.id]} mode={mode} ctx={ctx} fb={c.feedback} onChange={(v) => setNested(ctx, 'items', e.id, v)} />
      <div className="ti-ex-actions">
        {idx > 0 && <TiButton size="sm" icon="left" onClick={() => ctx.setS(p => ({ ...p, i: idx - 1 }))}>Previous</TiButton>}
        {idx < errs.length - 1 && <TiButton size="sm" variant={(items[e.id] || {}).done ? 'primary' : 'ghost'} iconRight="right" onClick={() => ctx.setS(p => ({ ...p, i: idx + 1 }))}>Next sentence</TiButton>}
        <span className="ti-muted">Repaired: {errs.filter(x => (items[x.id] || {}).done).length} / {errs.length}</span>
      </div>
      {allDone && (
        <section className="pf-stats" aria-label="Repair statistics">
          <h3 className="ti-h3"><TiIcon name="award" size={17} /> Repair report</h3>
          <div className="pf-stats-grid">
            <div><b>{repaired} / {errs.length}</b><span>Connections repaired by you</span></div>
            <div><b>{attempted ? Math.round((firstOk / errs.length) * 100) : 0}%</b><span>First-attempt accuracy ({firstOk} / {errs.length})</span></div>
            <div><b>{common ? c.categories[common].en : 'None'}</b><span>Most common error type{common ? <Uk show={ctx.showUk}>{` · ${c.categories[common].uk}`}</Uk> : ''}</span></div>
          </div>
          {!common && <p className="ti-muted">No first-attempt mistakes. Excellent!</p>}
        </section>
      )}
      <PfNext ok={allDone} ctx={ctx} onClick={ctx.next} need="Repair all eight sentences (Show answer also counts).">My Perfect Timeline</PfNext>
    </PfFrame>
  );
}

/* ═══ 09 · MY PERFECT TIMELINE ═════════════════════════════════ */
const PF_AUX_RE = {
  now: /\b(have|has)( not| never| already| just| ever| recently| always| finally)? [a-z]+/,
  past: /\bhad( not| never| already| just| ever| always)? [a-z]+/,
  future: /\bwill( not)? have [a-z]+/,
};
function ScreenPfPersonal({ screen, ctx }) {
  const c = screen.content || {};
  const S = ctx.sstate;
  const motion = usePfMotion();
  const entries = S.entries || [];
  const part = S.part || 'now';
  const zone = c.zones.find(z => z.key === part) || c.zones[0];
  const [draft, setDraft] = useState('');
  const [dzone, setDzone] = useState(part);
  const [editing, setEditing] = useState(null);
  const [editText, setEditText] = useState('');
  const [model, setModel] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);
  const [lastId, setLastId] = useState(null);
  useEffect(() => { setDzone(part); setModel(false); }, [part]);
  const per = { now: entries.filter(x => x.zone === 'now').length, past: entries.filter(x => x.zone === 'past').length, future: entries.filter(x => x.zone === 'future').length };
  const allZones = per.now > 0 && per.past > 0 && per.future > 0;
  useEffect(() => { if (allZones && !S.done) ctx.setS(p => ({ ...p, done: true })); }, [allZones]);
  const add = () => {
    const t = draft.trim(); if (!t) return;
    const id = 'e' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
    ctx.setS(p => ({ ...p, entries: [...(p.entries || []), { id, text: t, zone: dzone, at: new Date().toISOString() }] }));
    ctx.onResult({ correct: true, self: true, exercise: { id: `personal-${dzone}`, tags: { skill: 'natural', aspect: 'perfect' } } });
    setDraft(''); setLastId(id); twPlay('ok');
  };
  const upd = (id, patch) => ctx.setS(p => ({ ...p, entries: (p.entries || []).map(x => (x.id === id ? { ...x, ...patch } : x)) }));
  const del = (id) => ctx.setS(p => ({ ...p, entries: (p.entries || []).filter(x => x.id !== id) }));
  const auxOk = (x) => PF_AUX_RE[x.zone].test(pfNorm(x.text));
  const insertStarter = (s) => { setDraft(s.replace(/…$/, ' ').replace(/\s+$/, ' ')); setDzone(part); setTimeout(() => { const el = document.getElementById('pf-pt-input'); if (el) { el.focus(); const n = el.value.length; try { el.setSelectionRange(n, n); } catch (e) {} } }, 0); };
  const zoneOrder = ['past', 'now', 'future'];
  return (
    <PfFrame screen={screen} ctx={ctx} light={part}>
      <div className="pf-pt-tabs" role="tablist" aria-label="Parts of your timeline">
        {c.zones.map((z, i) => (
          <button key={z.key} type="button" role="tab" aria-selected={part === z.key} className={cx('pf-pt-tab', `is-${z.key}`, part === z.key && 'is-on')} onClick={() => ctx.setS(p => ({ ...p, part: z.key }))}>
            <span className="pf-pt-tab-k">Part {'ABC'[i]}</span><span>{z.title}<Uk show={ctx.showUk} block>{z.uk}</Uk></span><b className="pf-pt-count">{per[z.key]}</b>
          </button>
        ))}
      </div>
      <section className={cx('pf-pt-part', `is-${part}`)} role="tabpanel">
        <div className="pf-pt-cols">
          <div>
            <div className="ti-h4">Questions · <span className="pf-formula-mini">{zone.aux}</span></div>
            <ol className="pf-pt-qs">{zone.questions.map((q, i) => <li key={i}>{q.en}<Uk show={ctx.showUk} block>{q.uk}</Uk></li>)}</ol>
          </div>
          <div>
            <div className="ti-h4">Sentence starters</div>
            <div className="pf-chips">{zone.starters.map(s => <button key={s} type="button" className="ti-chip" onClick={() => insertStarter(s)}><TiIcon name="pen" size={13} /> {s}</button>)}</div>
            <div className="ti-ex-actions">
              <TiButton size="sm" icon="eye" aria-expanded={model} onClick={() => setModel(m => !m)}>{model ? 'Hide model answer' : 'Model answer'}</TiButton>
            </div>
            {model && <p className="pf-model-ans">“{zone.model}”</p>}
          </div>
        </div>
        <div className="pf-pt-add">
          <label className="ti-h4" htmlFor="pf-pt-input">Your sentence</label>
          <div className="tw-afield-row">
            <input id="pf-pt-input" className="ti-input" value={draft} placeholder={zone.starters[0]} autoComplete="off" onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); add(); } }} />
          </div>
          <div className="pf-pt-addrow">
            <div className="ti-seg is-small" role="radiogroup" aria-label="Reference point for this sentence">
              {zoneOrder.map(k => <button key={k} type="button" role="radio" aria-checked={dzone === k} className={cx('ti-seg-btn', dzone === k && 'is-on')} onClick={() => setDzone(k)}>{k === 'now' ? 'From NOW' : k === 'past' ? 'From the PAST' : 'From the FUTURE'}</button>)}
            </div>
            <TiButton variant="primary" icon="plus" disabled={!draft.trim()} onClick={add}>Add to my timeline</TiButton>
          </div>
        </div>
      </section>
      <section className="pf-pt" aria-label="My Perfect Timeline">
        <div className="pf-pt-axis" aria-hidden="true"><span className="is-past">PAST</span><span className="is-now">NOW</span><span className="is-future">FUTURE</span></div>
        <div className="pf-pt-lanes">
          {zoneOrder.map(k => (
            <div key={k} className={cx('pf-pt-lane', `is-${k}`)}>
              <div className="pf-pt-lane-h"><i aria-hidden="true" /> {c.zones.find(z => z.key === k).title}</div>
              {!entries.filter(x => x.zone === k).length && <p className="ti-muted pf-pt-empty">No sentences yet.</p>}
              <ul>
                {entries.filter(x => x.zone === k).map(x => (
                  <li key={x.id} className={cx('pf-pt-entry', x.id === lastId && motion.anim && 'is-new', x.mark && `is-${x.mark}`)}>
                    <span className="pf-pt-link" aria-hidden="true" />
                    {editing === x.id ? (
                      <div className="pf-pt-edit">
                        <input className="ti-input is-small" value={editText} aria-label="Edit sentence" onChange={(e) => setEditText(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') { upd(x.id, { text: editText.trim() || x.text, checks: {} }); setEditing(null); } if (e.key === 'Escape') setEditing(null); }} />
                        <TiButton size="sm" variant="primary" icon="check" onClick={() => { upd(x.id, { text: editText.trim() || x.text, checks: {} }); setEditing(null); }}>Save</TiButton>
                        <TiButton size="sm" onClick={() => setEditing(null)}>Cancel</TiButton>
                      </div>
                    ) : (
                      <p className="pf-pt-text">“{x.text}” <SpeakButton text={x.text} /></p>
                    )}
                    {!auxOk(x) && editing !== x.id && <p className="pf-pt-tip"><TiIcon name="hint" size={13} /> Tip: looking back {k === 'now' ? 'from NOW usually needs have / has + V3' : k === 'past' ? 'from the PAST usually needs had + V3' : 'from the FUTURE usually needs will have + V3'}.</p>}
                    <div className="pf-pt-checks" role="group" aria-label="Self-check">
                      {c.selfCheck.map((q, i) => (
                        <label key={i} className="pf-check"><input type="checkbox" checked={!!(x.checks || {})[i]} onChange={(e) => upd(x.id, { checks: { ...(x.checks || {}), [i]: e.target.checked } })} /> {q.en}<Uk show={ctx.showUk}>{` · ${q.uk}`}</Uk></label>
                      ))}
                    </div>
                    <div className="pf-pt-tools">
                      {ctx.teacherMode && (
                        <span className="pf-pt-mark" role="group" aria-label="Teacher evaluation">
                          <button type="button" className={cx('ti-chip', x.mark === 'good' && 'is-on')} aria-pressed={x.mark === 'good'} onClick={() => upd(x.id, { mark: x.mark === 'good' ? null : 'good' })}><TiIcon name="check" size={13} /> Good</button>
                          <button type="button" className={cx('ti-chip', x.mark === 'work' && 'is-on')} aria-pressed={x.mark === 'work'} onClick={() => upd(x.id, { mark: x.mark === 'work' ? null : 'work' })}><TiIcon name="pen" size={13} /> Needs work</button>
                        </span>
                      )}
                      {!ctx.teacherMode && x.mark && <span className={cx('pf-pt-badge', `is-${x.mark}`)}>{x.mark === 'good' ? 'Teacher: good' : 'Teacher: needs work'}</span>}
                      <TiButton size="sm" icon="pen" onClick={() => { setEditing(x.id); setEditText(x.text); }} aria-label={`Edit “${x.text}”`}>Edit</TiButton>
                      <TiButton size="sm" icon="trash" onClick={() => del(x.id)} aria-label={`Remove “${x.text}”`}>Remove</TiButton>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <p className="ti-muted pf-honest"><TiIcon name="eye" size={14} /> {c.honest}<Uk show={ctx.showUk} block>{c.honestUk}</Uk></p>
      <div className="ti-ex-actions">
        {entries.length > 0 && (confirmClear
          ? <><span className="ti-muted">Remove all {entries.length} sentences?</span><TiButton size="sm" icon="trash" onClick={() => { ctx.setS(p => ({ ...p, entries: [] })); setConfirmClear(false); }}>Yes, clear</TiButton><TiButton size="sm" onClick={() => setConfirmClear(false)}>Cancel</TiButton></>
          : <TiButton size="sm" icon="trash" onClick={() => setConfirmClear(true)}>Clear the timeline</TiButton>)}
      </div>
      <PfNext ok={allZones} ctx={ctx} onClick={ctx.next} need={`${c.need} (${['now', 'past', 'future'].filter(k => per[k]).length}/3)`}>Instinct Challenge</PfNext>
    </PfFrame>
  );
}

/* ═══ 10 · INSTINCT CHALLENGE ══════════════════════════════════ */
function pfChallengeScore(qs, a) {
  const ok = (q) => !!(a[q.id] && a[q.id].first === true);
  return { score: qs.filter(ok).length, ok };
}
function ScreenPfChallenge({ screen, ctx }) {
  const c = screen.content || {};
  const S = ctx.sstate;
  const qs = c.questions;
  const run = S.run || 1;
  const a = S.a || {};
  const i = clamp(S.i || 0, 0, qs.length - 1);
  const q = qs[i];
  const st = a[q.id] || {};
  const answered = st.first != null;
  const [review, setReview] = useState(false);
  const { score, ok } = pfChallengeScore(qs, a);
  const round = c.rounds.find(r => r.id === q.round);
  const setA = (v) => setNested(ctx, 'a', q.id, v);
  const record = (isOk) => { if (run === 1) ctx.onResult({ correct: isOk, score: isOk ? 1 : 0, exercise: { id: `challenge-${q.id}`, tags: { skill: q.type === 'gap' ? 'production' : 'recognition', aspect: 'perfect', world: q.ref === 'now' ? 'present' : q.ref } } }); };
  const choose = (id) => { if (answered) return; const isOk = id === q.answer; record(isOk); setA({ ...st, pick: id, first: isOk }); twPlay(isOk ? 'ok' : 'soft'); };
  const finish = () => {
    ctx.setS(p => {
      const sc = pfChallengeScore(qs, p.a || {}).score;
      return { ...p, finished: true, done: true, best: Math.max(p.best || 0, sc), firstRun: p.firstRun || { score: sc, at: new Date().toISOString() }, history: [...(p.history || []), { run, score: sc, at: new Date().toISOString() }] };
    });
    twPlay('win');
  };
  const nextQ = () => { if (i + 1 < qs.length) ctx.setS(p => ({ ...p, i: i + 1 })); else finish(); };
  const retry = () => { setReview(false); ctx.setS(p => ({ ...p, run: (p.run || 1) + 1, i: 0, a: {}, finished: false })); };
  if (!S.started) {
    return (
      <PfFrame screen={screen} ctx={ctx} light="gold">
        <TwAlex lines={c.dialogue} showUk={ctx.showUk} />
        <div className="pf-rounds">{c.rounds.map(r => <div key={r.id} className="pf-round"><b>{r.title}</b><Uk show={ctx.showUk} block>{r.uk}</Uk></div>)}</div>
        <p className="ti-muted">{c.rule}<Uk show={ctx.showUk} block>{c.ruleUk}</Uk></p>
        <div className="ti-ex-actions"><TiButton variant="primary" size="lg" iconRight="next" onClick={() => ctx.setS(p => ({ ...p, started: true }))}>Start the challenge</TiButton></div>
      </PfFrame>
    );
  }
  if (S.finished) {
    const pct = Math.round((score / qs.length) * 100);
    const tier = c.results.find(r => score >= r.min) || c.results[c.results.length - 1];
    const byRef = ['now', 'past', 'future'].map(k => { const list = qs.filter(x => x.ref === k); return { k, n: list.length, ok: list.filter(ok).length }; });
    const byRound = c.rounds.map(r => { const list = qs.filter(x => x.round === r.id); return { r, n: list.length, ok: list.filter(ok).length }; });
    const missed = qs.filter(x => !ok(x));
    const optText = (x, id) => { const o = (x.options || []).find(o => o.id === id); return o ? o.text : id; };
    return (
      <PfFrame screen={screen} ctx={ctx} light="gold">
        <section className="pf-results">
          <div className="ti-eyebrow"><TiIcon name="award" size={15} /> Your result{run > 1 ? ` · attempt ${run}` : ''}</div>
          <div className="ti-results-big"><span>{score}/{qs.length}</span><small>{pct}% · correct on the first try</small></div>
          <h3 className="pf-tier">{tier.title}<Uk show={ctx.showUk} block>{tier.uk}</Uk></h3>
          <p className="tw-results-msg">{tier.msg}<Uk show={ctx.showUk} block>{tier.msgUk}</Uk></p>
          {run > 1 && S.firstRun && <p className="ti-muted">First attempt: {S.firstRun.score}/{qs.length} · Best: {Math.max(S.best || 0, score)}/{qs.length}</p>}
          <div className="pf-perf">
            <div><div className="ti-h4">By reference point</div>
              {byRef.map(x => <div key={x.k} className={cx('pf-perf-row', `is-${x.k}`)}><span>{PF_ZONE[x.k].label}</span><span className="pf-perf-bar"><i style={{ width: `${(x.ok / x.n) * 100}%` }} /></span><b>{x.ok}/{x.n}</b></div>)}
            </div>
            <div><div className="ti-h4">By task type</div>
              {byRound.map(x => <div key={x.r.id} className="pf-perf-row is-gold"><span>{x.r.title.replace(/^Round \d · /, '')}</span><span className="pf-perf-bar"><i style={{ width: `${(x.ok / x.n) * 100}%` }} /></span><b>{x.ok}/{x.n}</b></div>)}
            </div>
          </div>
          <div className="ti-ex-actions ti-center">
            <TiButton icon="book" onClick={() => setReview(r => !r)} aria-expanded={review} disabled={!missed.length}>{missed.length ? (review ? 'Hide mistakes' : `Review Mistakes (${missed.length})`) : 'No mistakes to review'}</TiButton>
            <TiButton icon="replay" onClick={retry}>Retry Challenge</TiButton>
            <TiButton icon="compass" onClick={() => ctx.goToScreen('s03')}>Return to Reference Point Lab</TiButton>
            <TiButton variant="primary" iconRight="next" onClick={ctx.next}>Complete Lesson</TiButton>
          </div>
          {review && (
            <ol className="ti-review pf-review">
              {missed.map(x => { const s = a[x.id] || {}; return (
                <li key={x.id} className="is-miss">
                  <div className="ti-review-t"><span className={cx('pf-zone-tag', `is-${x.ref}`)}>{PF_ZONE[x.ref].label}</span> {x.sentence ? <>“{x.sentence}” · </> : null}{x.type === 'gap' ? x.template.replace('{0}', '_____') : x.prompt}</div>
                  <p>Your answer: <span className="ti-muted">{x.type === 'gap' ? (s.vals || [])[0] || '—' : (s.pick ? optText(x, s.pick) : '—')}</span> · Correct: <strong>{x.type === 'gap' ? x.gaps[0][0] : optText(x, x.answer)}</strong></p>
                  <p className="ti-feedback-expl">{x.explanation}</p><Uk show={ctx.showUk} block>{x.explanationUk}</Uk>
                </li>
              ); })}
            </ol>
          )}
        </section>
      </PfFrame>
    );
  }
  return (
    <PfFrame screen={screen} ctx={ctx} light="gold" head={false}>
      <div className="pf-chal-head">
        <div><div className="ti-eyebrow">{c.kicker}</div><h2 className="ti-screen-title pf-title">{screen.title}</h2></div>
        <span className="pf-round-tag">{round.title}<Uk show={ctx.showUk} block>{round.uk}</Uk></span>
      </div>
      <div className="tw-qcard pf-qcard" key={`${run}-${q.id}`}>
        <div className="ti-qseq-head">
          <span className="ti-counter">Question {i + 1} of {qs.length}</span>
          <div className="ti-challenge-bar" role="progressbar" aria-label="Challenge progress" aria-valuemin={0} aria-valuemax={qs.length} aria-valuenow={i + (answered ? 1 : 0)}><span style={{ width: `${((i + (answered ? 1 : 0)) / qs.length) * 100}%` }} /></div>
        </div>
        {q.type === 'choice' && (
          <div className="pf-cq">
            {q.sentence && <p className="pf-qsent is-big">“{q.sentence}” <SpeakButton text={q.sentence.replace(/[’]/g, "'")} /></p>}
            <p className="pf-qprompt">{q.prompt}<Uk show={ctx.showUk} block>{q.promptUk}</Uk></p>
            <div className="ti-dq-options" role="group" aria-label={q.prompt} data-ti-keys>
              {q.options.map(o => {
                const mine = st.pick === o.id; const isAns = o.id === q.answer;
                return (
                  <button key={o.id} type="button" disabled={answered} className={cx('ti-option', mine && (isAns ? 'is-right' : 'is-wrong'), answered && isAns && 'is-answer', !answered && ctx.revealAnswers && isAns && 'is-answer')} onClick={() => choose(o.id)}>
                    {o.key && <span className="ti-option-key" aria-hidden="true">{o.key}</span>}<span className="ti-option-text">{o.text}</span>
                    {mine && <span className="ti-sr-only">{isAns ? ' — correct' : ' — not correct'}</span>}
                  </button>
                );
              })}
            </div>
          </div>
        )}
        {q.type === 'gap' && (
          <PfGapItem item={q} st={st.gap || {}} lockOnFirst reveal={ctx.revealAnswers} showUk={ctx.showUk} hideExpl={ctx.hideExplanation} noHints
            onFirst={(isOk) => record(isOk)}
            onChange={(v) => setA({ ...st, gap: v, vals: v.vals, first: v.tries ? (v.how === 'ok') : st.first })} />
        )}
        {!answered && (
          <div className="ti-ex-actions">
            {(st.level || 0) < 3 && <TiButton size="sm" icon="hint" onClick={() => setA({ ...st, level: (st.level || 0) + 1 })}>{st.level ? 'Next hint' : 'Hint'}</TiButton>}
          </div>
        )}
        {!answered && <PfHints level={st.level || 0} showUk={ctx.showUk} />}
        {answered && q.type === 'choice' && (
          <div className={cx('ti-feedback', st.first ? 'is-good' : 'is-info')} aria-live="polite">
            <div className="ti-feedback-title"><TiIcon name={st.first ? 'check' : 'eye'} size={16} /> {st.first ? 'Correct!' : `Answer: ${(q.options.find(o => o.id === q.answer) || {}).text}`}</div>
            {!ctx.hideExplanation && <p>{q.explanation}</p>}<Uk show={ctx.showUk} block>{q.explanationUk}</Uk>
          </div>
        )}
        {answered && q.type === 'gap' && !ctx.hideExplanation && <p className="ti-feedback-expl">{q.explanation}<Uk show={ctx.showUk} block>{q.explanationUk}</Uk></p>}
        {answered && <div className="ti-ex-actions"><TiButton variant="accent" iconRight="next" className="ti-ex-next" onClick={nextQ}>{i + 1 < qs.length ? 'Next question' : 'See my result'}</TiButton></div>}
      </div>
    </PfFrame>
  );
}

/* ═══ FINAL · MISSION COMPLETE ═════════════════════════════════ */
function ScreenPfComplete({ screen, ctx }) {
  const c = screen.content || {};
  const S = ctx.sstate;
  const motion = usePfMotion();
  const seq = c.sequence || [];
  const [shown, setShown] = useState(() => (S.synced || !motion.anim) ? seq.length : 0);
  const [restart, setRestart] = useState(false);
  useEffect(() => {
    if (shown < seq.length) { const t = setTimeout(() => setShown(n => n + 1), shown === 3 ? 1100 : 600); return () => clearTimeout(t); }
    if (!S.synced) { ctx.setS(p => ({ ...p, synced: true })); twPlay('win'); }
  }, [shown]);
  const L = (id) => ctx.lstate[id] || {};
  const chal = L('s10');
  const best = Math.max(chal.best || 0, 0);
  const instinctMin = (((ctx.screens.find(s => s.id === 's10') || {}).content) || {}).instinctMin || 9;
  const ach = c.achievements.map(a => ({ ...a, ok: a.challenge ? (chal.finished || chal.best != null) && best >= instinctMin : !!L(a.screen).done }));
  const coreIds = ctx.screens.filter(s => !s.optional && s.id !== screen.id).map(s => s.id);
  const reqs = [
    { key: 'visited', label: 'Visit every scene of the lesson', ok: coreIds.every(id => ctx.visited.includes(id)), go: coreIds.find(id => !ctx.visited.includes(id)) },
    ...c.requirements.map(r => ({ key: r.screen, label: r.label, ok: !!L(r.screen).done, go: r.screen })),
  ];
  const allOk = reqs.every(r => r.ok);
  useEffect(() => {
    if (allOk && !ctx.lessonCompleted) ctx.completeLesson();
    if (allOk && !S.done) ctx.setS(p => ({ ...p, done: true }));
  }, [allOk]);
  const screenTitle = (id) => { const s = ctx.screens.find(x => x.id === id); return s ? (s.navTitle || s.title) : id; };
  const synced = shown >= seq.length;
  const doRestart = () => {
    ctx.screens.forEach(s => ctx.setLState(s.id, () => ({})));
    ctx.setLState('_nav', () => ({}));
    setRestart(false); ctx.goTo(0);
  };
  return (
    <PfFrame screen={screen} ctx={ctx} head={false} light="gold" className="pf-complete">
      <div className="pf-complete-hero">
        <PfBackdrop bd={c.backdrop} big restored={synced ? 3 : Math.min(3, shown)} className={cx('pf-complete-bd', synced && 'is-synced')}>
          {c.backdrop && c.backdrop.image && synced && !PF_FX[pfImgName(c.backdrop.image)] && <svg className="pf-break-overlay is-ok" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <path d="M 400 330 Q 600 200 790 300" className="pf-art-link is-ok" /><path d="M 830 300 Q 1040 200 1240 330" className="pf-art-link is-ok" /><path d="M 330 260 Q 800 40 1270 260" className="pf-art-link is-ok" />
          </svg>}
          <div className="pf-console is-sync" role="status" aria-label="Synchronisation">
            <div className="pf-console-h"><TiIcon name="compass" size={15} /> Chrono Compass</div>
            <ul>{seq.slice(0, shown).map((l, i) => <li key={i} className={cx('pf-console-row', /ONLINE|RESTORED/.test(l) ? 'is-online' : 'is-scan')}><span>{l}</span></li>)}</ul>
          </div>
        </PfBackdrop>
        {shown < seq.length && <button type="button" className="ti-link" onClick={() => setShown(seq.length)}>Skip animation</button>}
      </div>
      <div className="pf-complete-row">
        <div><div className="ti-eyebrow">{c.kicker}</div><h2 className="ti-cover-title pf-title">{screen.title}</h2><TwAlex lines={c.dialogue} showUk={ctx.showUk} /></div>
        <section className="pf-kcard" aria-label={c.card.title}>
          <h3 className="pf-kcard-t">{c.card.title}</h3>
          {c.card.rows.map(r => (
            <div key={r.key} className={cx('pf-kcard-row', `is-${r.key}`)}>
              <span className="pf-kcard-tense">{r.tense}</span><span className="pf-kcard-txt">{r.text}<Uk show={ctx.showUk} block>{r.uk}</Uk></span><span className="pf-formula-mini">{r.form}</span>
            </div>
          ))}
          <p className="pf-kcard-note"><TiIcon name="alert" size={14} /> {c.card.note}<Uk show={ctx.showUk}>{` · ${c.card.noteUk}`}</Uk></p>
          <p className="pf-kcard-motto">{c.card.motto}<Uk show={ctx.showUk} block>{c.card.mottoUk}</Uk></p>
        </section>
      </div>
      <section className="pf-ach" aria-label="Lesson achievements">
        <h3 className="ti-h3"><TiIcon name="award" size={17} /> Lesson achievements</h3>
        <ul>
          {ach.map(a => (
            <li key={a.id} className={cx('pf-ach-i', a.ok && 'is-on')}>
              <span className="pf-ach-ico" aria-hidden="true"><TiIcon name={a.ok ? 'star' : 'lock'} size={18} /></span>
              <span><b>{a.label}</b><Uk show={ctx.showUk} block>{a.uk}</Uk>{!a.ok && <span className="ti-muted pf-ach-how">{a.how}{a.challenge && chal.finished ? ` · your best: ${best}/12` : ''}</span>}</span>
              <span className="ti-sr-only">{a.ok ? 'unlocked' : 'locked'}</span>
            </li>
          ))}
        </ul>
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
            <h3 className="ti-h3"><TiIcon name="flag" size={17} /> To complete the mission</h3>
            <ul className="ti-reqs">
              {reqs.map(r => (
                <li key={r.key} className={r.ok ? 'is-ok' : ''}>
                  <TiIcon name={r.ok ? 'check' : 'target'} size={15} /> <span>{r.label}</span>
                  {!r.ok && r.go && <button type="button" className="ti-link" onClick={() => ctx.goToScreen(r.go)}>Go to “{screenTitle(r.go)}”</button>}
                </li>
              ))}
            </ul>
            <p className="ti-muted">A perfect score is not required.</p>
          </>
        )}
        <div className="ti-ex-actions ti-center">
          <TiButton icon="replay" onClick={() => ctx.goTo(0)}>Review Lesson</TiButton>
          <TiButton icon="compass" onClick={() => ctx.goToScreen('s03')}>Explore the Timeline</TiButton>
          <TiButton icon="map" onClick={ctx.goCourse}>Return to Course</TiButton>
          {ctx.nextLesson && <TiButton variant="primary" iconRight="next" onClick={ctx.goNextLesson}>Next: {ctx.nextLesson.title}</TiButton>}
        </div>
        {!ctx.nextLesson && ctx.upcomingLesson && <p className="ti-muted ti-center">Next: Lesson {String(ctx.upcomingLesson.number).padStart(2, '0')} · {ctx.upcomingLesson.title} — {lessonHasContent(ctx.upcomingLesson) ? 'your teacher will open it for you.' : 'coming soon.'}</p>}
        <div className="ti-ex-actions ti-center pf-restart">
          {restart
            ? <><span className="ti-muted">This clears your answers in Lesson 04 only. Other lessons stay as they are.</span><TiButton size="sm" icon="trash" onClick={doRestart}>Yes, restart Lesson 04</TiButton><TiButton size="sm" onClick={() => setRestart(false)}>Cancel</TiButton></>
            : <TiButton size="sm" icon="refresh" onClick={() => setRestart(true)}>Restart this lesson</TiButton>}
        </div>
      </section>
    </PfFrame>
  );
}

/* ═══ Реєстрація екранів ═══════════════════════════════════════ */
Object.assign(TI_SCREEN_TEMPLATES, {
  'pf-briefing': { label: 'Mission Briefing (Perfect)', C: pfScreen(ScreenPfBriefing) },
  'pf-mystery': { label: 'The Perfect Mystery (discovery)', C: pfScreen(ScreenPfMystery) },
  'pf-reflab': { label: 'Reference Point Lab', C: pfScreen(ScreenPfRefLab) },
  'pf-present': { label: 'The Present Connection', C: pfScreen(ScreenPfPresent) },
  'pf-past': { label: 'The Past Connection', C: pfScreen(ScreenPfPast) },
  'pf-future': { label: 'The Future Connection', C: pfScreen(ScreenPfFuture) },
  'pf-matrix': { label: 'Three Connections Lab', C: pfScreen(ScreenPfMatrix) },
  'pf-repair': { label: 'Timeline Repair', C: pfScreen(ScreenPfRepair) },
  'pf-personal': { label: 'My Perfect Timeline', C: pfScreen(ScreenPfPersonal) },
  'pf-challenge': { label: 'Instinct Challenge (Perfect)', C: pfScreen(ScreenPfChallenge) },
  'pf-complete': { label: 'Mission Complete (Perfect)', C: pfScreen(ScreenPfComplete) },
});
