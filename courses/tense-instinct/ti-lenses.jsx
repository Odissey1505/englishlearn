/* ═══════════════════════════════════════════════════════════════
 * TENSE INSTINCT · Lesson 03 · The Two Lenses: Simple vs Continuous
 * Історія: The Broken Lens (Alex + Chrono Compass, продовження L02).
 * Контент — у lessons/ti-03.js, стан — через ctx.sstate / ctx.setS.
 *
 * Багаторазові компоненти (префікс Ln):
 *  LnLensSwitch     — 📸 Simple / 🎬 Continuous (radiogroup)
 *  LnLensFrame      — «фото» чи «відео» поверх будь-якої сцени
 *  LnChoice         — питання з контекстом, пропуском, поясненням для
 *                     кожного хибного варіанта, повтором і «Show answer»
 *  LnQuestionSeq    — послідовність LnChoice, одне за раз
 *  LnCompassArt     — Chrono Compass з двома лінзами (зламані → відновлені)
 *  LnRoomArt / LnActivityArt — SVG-сцени, поки немає фото
 *  LnMemory, LnSchedule — анімовані часові осі (Past / Future)
 *  LnGrammarCards, LnNotebook — граматика, яку вже відкрито
 *  + 12 екранів (тип 'ln-…'), зареєстровані в TI_SCREEN_TEMPLATES.
 * Використовує спільне: Timeline, TwScene, TwCompass, TwSentence, DSteps,
 * DiscoveryBanner, Uk, TiButton, TiIcon, twPlay.
 * ═══════════════════════════════════════════════════════════════ */

Object.assign(TI_ICON_PATHS, {
  cup: <><path d="M17 8h1a4 4 0 0 1 0 8h-1" /><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" /><line x1="6" y1="2" x2="6" y2="4" /><line x1="10" y1="2" x2="10" y2="4" /><line x1="14" y1="2" x2="14" y2="4" /></>,
  moon: <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />,
  alert: <><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></>,
  phone: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />,
  wrench: <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />,
  aperture: <><circle cx="12" cy="12" r="10" /><line x1="14.31" y1="8" x2="20.05" y2="17.94" /><line x1="9.69" y1="8" x2="21.17" y2="8" /><line x1="7.38" y1="12" x2="13.12" y2="2.06" /><line x1="9.69" y1="16" x2="3.95" y2="6.06" /><line x1="14.31" y1="16" x2="2.83" y2="16" /><line x1="16.62" y1="12" x2="10.88" y2="21.94" /></>,
  pin: <><path d="M12 17v5" /><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V17h14v-1.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V6h1a2 2 0 0 0 0-4H8a2 2 0 0 0 0 4h1z" /></>,
  dice2: <><rect x="3" y="3" width="18" height="18" rx="3" /><circle cx="8.5" cy="8.5" r="1.3" /><circle cx="15.5" cy="15.5" r="1.3" /></>,
});

/* ── Лінзи ── */
const LN_LENSES = [
  { key: 'simple', label: 'Simple', icon: 'camera', mark: '📸', mode: 'Photo', sub: 'the whole picture', uk: 'дія цілком' },
  { key: 'continuous', label: 'Continuous', icon: 'video', mark: '🎬', mode: 'Video', sub: 'in progress', uk: 'дія в процесі' },
];
const lnLens = (k) => LN_LENSES.find(l => l.key === k) || LN_LENSES[0];
const LN_CELL = (w, l) => `${w}-${l}`;
const lnCellName = (id) => { const [w, l] = String(id).split('-'); return `${twWorld(w).label} ${lnLens(l).label}`; };
const lnPair = (w) => `${w}-simple|${w}-continuous`;

/* ── LensSwitcher ── */
function LnLensSwitch({ value, onChange, label = 'Choose a lens', size, disabled, seen = [] }) {
  const refs = useRef([]);
  const idx = LN_LENSES.findIndex(l => l.key === value);
  const onKeys = (e) => {
    const d = (e.key === 'ArrowRight' || e.key === 'ArrowDown') ? 1 : (e.key === 'ArrowLeft' || e.key === 'ArrowUp') ? -1 : 0;
    if (!d) return; e.preventDefault();
    const n = clamp((idx < 0 ? 0 : idx) + d, 0, 1); onChange(LN_LENSES[n].key); refs.current[n] && refs.current[n].focus();
  };
  return (
    <div className={cx('ln-switch', size && `is-${size}`, idx >= 0 && `at-${LN_LENSES[idx].key}`)} role="radiogroup" aria-label={label} onKeyDown={onKeys}>
      <span className="ln-switch-knob" aria-hidden="true" />
      {LN_LENSES.map((l, i) => (
        <button key={l.key} ref={el => (refs.current[i] = el)} type="button" role="radio" aria-checked={value === l.key} tabIndex={value === l.key || (idx < 0 && i === 0) ? 0 : -1}
          disabled={disabled} className={cx('ln-switch-opt', `is-${l.key}`, value === l.key && 'is-on')} onClick={() => onChange(l.key)}>
          <span className="ln-switch-ico" aria-hidden="true"><TiIcon name={l.icon} size={size === 'sm' ? 16 : 20} /></span>
          <span className="ln-switch-txt"><span className="ln-switch-l">{l.label}</span>{size !== 'sm' && <span className="ln-switch-s">{seen.includes(l.key) && value !== l.key ? <><TiIcon name="check" size={11} /> tried</> : l.sub}</span>}</span>
        </button>
      ))}
    </div>
  );
}

function LnLensTag({ lens, small }) {
  const l = lnLens(lens);
  return <span className={cx('ln-tag', `is-${l.key}`, small && 'is-small')}><TiIcon name={l.icon} size={small ? 12 : 14} /> {l.label}</span>;
}
function LnSentence({ lens, ...p }) { return <span className={cx('ln-sent', lens && `is-${lens}`)}><TwSentence {...p} /></span>; }

/* ── «Фото» або «відео» поверх сцени ── */
function LnLensFrame({ lens, label }) {
  const reduced = useReducedMotion();
  const [sec, setSec] = useState(12);
  useEffect(() => {
    if (lens !== 'continuous' || reduced) return;
    const t = setInterval(() => setSec(s => s + 1), 1000);
    return () => clearInterval(t);
  }, [lens, reduced]);
  const tc = `00:${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
  if (lens === 'continuous') return (
    <div className="ln-frame is-continuous" aria-hidden="true">
      <span className="ln-frame-rec"><i /> REC</span>
      <span className="ln-frame-tc">{tc}</span>
      <span className="ln-frame-bar"><b /></span>
      {label && <span className="ln-frame-label"><TiIcon name="video" size={13} /> {label}</span>}
    </div>
  );
  return (
    <div className="ln-frame is-simple" aria-hidden="true" key={label || 'p'}>
      <span className="ln-frame-c is-tl" /><span className="ln-frame-c is-tr" /><span className="ln-frame-c is-bl" /><span className="ln-frame-c is-br" />
      <span className="ln-frame-flash" />
      {label && <span className="ln-frame-label"><TiIcon name="camera" size={13} /> {label}</span>}
    </div>
  );
}

/* ── Співрозмовники: Alex і Guidance System ── */
function LnDialogue({ lines, count, showUk, compact }) {
  const shown = (lines || []).slice(0, count == null ? (lines || []).length : count);
  return (
    <div className={cx('ln-dialogue', compact && 'is-compact')} aria-live="polite">
      {shown.map((l, i) => (
        <div key={i} className={cx('ln-line', `is-${l.who}`)} style={{ '--d': `${i * 0.06}s` }}>
          <span className="ln-line-av" aria-hidden="true">{l.who === 'alex' ? <span>A</span> : <TiIcon name="compass" size={20} />}</span>
          <div className="ln-line-body">
            <span className="ln-line-who">{l.who === 'alex' ? 'Alex' : 'Guidance System'}</span>
            <p className="ln-line-text">{l.who === 'alex' ? `“${l.en}”` : l.en}</p>
            <Uk show={showUk} block>{l.uk}</Uk>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ═══ LnChoice ════════════════════════════════════════════════
 * q = { id, prompt, text ('…___…'), context, options: [{ id, text, why, key }],
 *       answer, hint, explanation, lens }
 * st = { tries: [], solved, revealed, hint }
 * Перша спроба повідомляється через onFirst(correct) — один раз.
 * ═══════════════════════════════════════════════════════════════ */
function lnGapParts(text) { const i = String(text || '').indexOf('___'); return i < 0 ? null : [text.slice(0, i), text.slice(i + 3)]; }
function LnChoice({ q, st = {}, onChange, reveal, hideExpl, showUk, onFirst, number, compact, lensOptions, optionOrder }) {
  const tries = st.tries || [];
  const solved = !!st.solved, revealed = !!st.revealed, finished = solved || revealed;
  const wrong = tries.filter(t => t !== q.answer);
  const last = tries[tries.length - 1];
  const opts = optionOrder ? optionOrder.map(id => (q.options || []).find(o => o.id === id)).filter(Boolean) : (q.options || []);
  const ans = (q.options || []).find(o => o.id === q.answer) || {};
  const pick = (id) => {
    if (finished || tries.includes(id)) return;
    const ok = id === q.answer;
    if (!tries.length && onFirst) onFirst(ok);
    onChange({ ...st, tries: [...tries, id], solved: ok });
    twPlay(ok ? 'ok' : 'soft');
  };
  const gap = lnGapParts(q.text);
  const lastOpt = (q.options || []).find(o => o.id === last) || {};
  const whyOf = (o) => (o && o.why) || (q.why && q.why[o.id]);
  const whyUkOf = (o) => (o && o.whyUk) || (q.whyUk && q.whyUk[o.id]);
  return (
    <div className={cx('ln-q', compact && 'is-compact', finished && 'is-finished', q.lens && `is-${q.lens}`)}>
      {(q.prompt || number) && <div className="ti-dq-prompt">{number && <span className="ti-dq-n">{number}</span>}<span>{q.prompt}<Uk show={showUk} block>{q.promptUk}</Uk></span></div>}
      {q.context && <p className="ln-q-context"><TiIcon name="search" size={14} /> <span>{q.context}<Uk show={showUk} block>{q.contextUk}</Uk></span></p>}
      {q.text && (
        <p className="ln-q-text">
          {gap ? <>{gap[0]}<span className={cx('ln-gap', finished && `is-filled is-${q.lens || 'simple'}`)}>{finished ? ans.text : '____'}</span>{gap[1]}</>
            : <LnSentence text={q.text} verb={q.verb} marker={q.marker} lens={finished ? q.lens : null} showVerb={finished || !!q.showVerb} />}
          {' '}{(!gap || finished) && <SpeakButton text={gap ? `${gap[0]}${ans.text}${gap[1]}` : q.text} />}
        </p>
      )}
      <div className={cx('ln-q-opts', lensOptions && 'is-lens')} role="group" aria-label={q.prompt || 'Choose an answer'} data-ti-keys>
        {opts.map(o => {
          const chosen = tries.includes(o.id); const isAns = o.id === q.answer;
          return (
            <button key={o.id} type="button" disabled={(finished && !isAns) || (chosen && !isAns)} aria-pressed={chosen && o.id === last}
              className={cx('ti-option is-small ln-opt', lensOptions && `is-lens is-${o.id}`, chosen && (isAns ? 'is-right' : 'is-wrong'), (revealed || reveal) && isAns && 'is-answer')}
              onClick={() => pick(o.id)}>
              {o.key && <span className="ti-option-key" aria-hidden="true">{o.key}</span>}
              {lensOptions && <TiIcon name={lnLens(o.id).icon} size={18} />}
              <span className="ti-option-text">{o.text}</span>
              {chosen && <span className="ln-opt-mark" aria-hidden="true"><TiIcon name={isAns ? 'check' : 'x'} size={16} /></span>}
              {chosen && <span className="ti-sr-only">{isAns ? ' — correct' : ' — not correct'}</span>}
            </button>
          );
        })}
      </div>
      {!finished && st.hint && q.hint && !tries.length && <p className="ti-dq-hint"><TiIcon name="hint" size={14} /> {q.hint}<Uk show={showUk}>{q.hintUk ? ` · ${q.hintUk}` : ''}</Uk></p>}
      <div aria-live="polite">
        {solved && <div className="ti-feedback is-good"><div className="ti-feedback-title"><TiIcon name="check" size={16} /> {tries.length === 1 ? 'Correct!' : 'Yes — you got it.'}</div>{!hideExpl && q.explanation && <p>{q.explanation}</p>}{!hideExpl && <Uk show={showUk} block>{q.explanationUk}</Uk>}</div>}
        {revealed && !solved && <div className="ti-feedback is-info"><div className="ti-feedback-title"><TiIcon name="eye" size={16} /> Answer: {ans.text}</div>{!hideExpl && q.explanation && <p>{q.explanation}</p>}{!hideExpl && <Uk show={showUk} block>{q.explanationUk}</Uk>}</div>}
        {!finished && last != null && (
          <div className="ti-feedback is-mid">
            <div className="ti-feedback-title"><TiIcon name="refresh" size={16} /> {wrong.length >= 2 ? 'Almost! Look at the situation once more.' : 'Not quite — try again.'}</div>
            <p>{whyOf(lastOpt) || q.hint}</p>
            <Uk show={showUk} block>{whyUkOf(lastOpt) || q.hintUk}</Uk>
          </div>
        )}
      </div>
      {!finished && (
        <div className="ti-ex-actions">
          {!tries.length && q.hint && !st.hint && <TiButton size="sm" icon="hint" onClick={() => onChange({ ...st, hint: true })}>Hint</TiButton>}
          {wrong.length >= 2 && <TiButton size="sm" icon="eye" onClick={() => onChange({ ...st, revealed: true })}>Show answer</TiButton>}
        </div>
      )}
    </div>
  );
}

// Послідовність питань — одне за раз
function LnQuestionSeq({ ctx, items, stateKey = 'q', idPrefix = '', tags, label = 'Question', compact, lensOptions, onSolved }) {
  const S = ctx.sstate; const qs = S[stateKey] || {};
  const firstOpen = items.findIndex(q => !qDone(qs[q.id]));
  const [view, setView] = useState(firstOpen < 0 ? items.length - 1 : firstOpen);
  const q = items[clamp(view, 0, items.length - 1)];
  const done = qDone(qs[q.id]);
  return (
    <div className="ln-qseq">
      <div className="ti-qseq-head">
        <span className="ti-counter">{label} {view + 1} of {items.length}</span>
        <div className="ti-qseq-dots" aria-hidden="true">{items.map((x, i) => <span key={x.id} className={cx('ti-qdot', i === view && 'is-on', qDone(qs[x.id]) && 'is-done')} />)}</div>
      </div>
      <LnChoice key={q.id} q={q} st={qs[q.id]} reveal={ctx.revealAnswers} hideExpl={ctx.hideExplanation} showUk={ctx.showUk} compact={compact} lensOptions={lensOptions || q.lensOptions}
        onChange={(v) => { setNested(ctx, stateKey, q.id, v); if (v.solved && onSolved) onSolved(q); }}
        onFirst={(ok) => ctx.onResult({ correct: ok, score: ok ? 1 : 0, exercise: { id: `${idPrefix}${q.id}`, tags: { skill: 'understanding', ...(tags ? tags(q) : {}) } } })} />
      <div className="ti-ex-actions">
        {view > 0 && <TiButton size="sm" icon="left" onClick={() => setView(view - 1)}>Previous</TiButton>}
        {view < items.length - 1 && <TiButton size="sm" variant={done ? 'primary' : 'ghost'} iconRight="right" disabled={!done && !ctx.teacherMode} onClick={() => setView(view + 1)}>Next {label.toLowerCase()}</TiButton>}
      </div>
    </div>
  );
}

/* ── Граматичні картки (Simple vs Continuous одного світу) ── */
function LnGrammarCards({ grammar, showUk, world }) {
  return (
    <div className="ln-gcards">
      {['simple', 'continuous'].map(k => {
        const g = grammar[k]; if (!g) return null;
        return (
          <section key={k} className={cx('ln-gcard', `is-${k}`)}>
            <div className="ln-gcard-top"><LnLensTag lens={k} small />{world && <span className={cx('tw-wtag', `is-${world}`)}>{twWorld(world).label}</span>}</div>
            <h4 className="ln-gcard-name">{g.name}</h4>
            <p className="ln-gcard-form">{g.form}</p>
            <ul className="ln-gcard-ex">{g.examples.map((e, i) => <li key={i}>{e}</li>)}</ul>
            <p className="ln-gcard-uses"><strong>Often:</strong> {g.uses.join(' · ')}</p>
            <Uk show={showUk} block>{g.usesUk}</Uk>
          </section>
        );
      })}
    </div>
  );
}

// Нотатник: граматика, яку учень уже відкрив (для самостійного повторення)
function LnNotebook({ ctx }) {
  const items = [];
  const lensDone = !!(ctx.lstate.s03 || {}).done;
  if (lensDone) items.push({ key: 'lens' });
  ['s04', 's05', 's06'].forEach(id => { if ((ctx.lstate[id] || {}).gram) { const s = ctx.screens.find(x => x.id === id); if (s) items.push({ key: id, world: s.content.world, grammar: s.content.grammar }); } });
  if (!items.length) return null;
  return (
    <details className="ln-notebook">
      <summary><TiIcon name="book" size={15} /> Lens notes <small>({items.length} unlocked)</small></summary>
      <div className="ln-notebook-body">
        {items.map(it => it.key === 'lens'
          ? <div key="lens" className="ln-nb-lens">{LN_LENSES.map(l => <p key={l.key}><LnLensTag lens={l.key} small /> {l.key === 'simple' ? 'A habit, fact, state or event seen as a whole.' : 'An action in progress at a particular time or around now.'}</p>)}</div>
          : <LnGrammarCards key={it.key} grammar={it.grammar} world={it.world} showUk={ctx.showUk} />)}
      </div>
    </details>
  );
}

function LnLocked({ text, uk, showUk, button, onOpen, icon = 'lock' }) {
  return (
    <div className="tw-locked ln-locked">
      <TiIcon name={icon} size={22} />
      <p>{text}</p>
      <Uk show={showUk} block>{uk}</Uk>
      <TiButton variant="primary" icon="unlock" onClick={onOpen}>{button}</TiButton>
    </div>
  );
}

/* ═══ Ілюстрації (SVG, без зовнішніх запитів) ═══════════════════ */

// Chrono Compass з двома лінзами. phase: broken | restoring | restored
function LnCompassArt({ simple, continuous, phase = 'broken' }) {
  const u = useTwUid('lc');
  const sector = (a0, a1, r0, r1) => {
    const p = (a, r) => { const t = (a - 90) * Math.PI / 180; return `${(Math.cos(t) * r).toFixed(1)} ${(Math.sin(t) * r).toFixed(1)}`; };
    return `M ${p(a0, r1)} A ${r1} ${r1} 0 0 1 ${p(a1, r1)} L ${p(a1, r0)} A ${r0} ${r0} 0 0 0 ${p(a0, r0)} Z`;
  };
  const lens = (key, x, on, i) => (
    <g className={cx('ln-cl', `is-${key}`, on ? 'is-on' : 'is-off')} transform={`translate(${x} 240)`} style={{ '--i': i }}>
      <circle r="88" fill={`url(#${u}-brass)`} className="ln-cl-housing" />
      <circle r="72" className="ln-cl-rim" />
      <circle r="62" fill={`url(#${u}-${key})`} className="ln-cl-glass" />
      <circle r="62" className="ln-cl-glow" />
      {key === 'simple'
        ? <g className="ln-cl-icon"><rect x="-24" y="-14" width="48" height="32" rx="6" /><circle cx="0" cy="2" r="10" /><rect x="-10" y="-21" width="16" height="8" rx="2" /></g>
        : <g className="ln-cl-icon"><rect x="-26" y="-15" width="36" height="30" rx="6" /><path d="M 12 -6 L 26 -14 L 26 14 L 12 6 Z" /></g>}
      <path d="M -34 -44 L -8 -10 L -26 14 L 2 46 M -8 -10 L 26 -22 L 46 -6 M -26 14 L -52 22 M 26 -22 L 30 -50" className="ln-cl-crack" />
      <path d="M -40 -28 A 48 48 0 0 1 -8 -50" className="ln-cl-glint" />
      <text y="122" textAnchor="middle" className="ln-cl-label">{key === 'simple' ? 'SIMPLE' : 'CONTINUOUS'}</text>
      <text y="142" textAnchor="middle" className="ln-cl-state">{on ? 'ONLINE' : 'OFFLINE'}</text>
    </g>
  );
  const allOn = simple && continuous;
  return (
    <svg viewBox="0 0 800 460" className={cx('ln-compass-art', `is-${phase}`, allOn && 'is-all')} aria-hidden="true">
      <defs>
        <linearGradient id={`${u}-brass`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F6DC9A" /><stop offset="0.45" stopColor="#C0903F" /><stop offset="1" stopColor="#5E421A" /></linearGradient>
        <radialGradient id={`${u}-simple`} cx="0.38" cy="0.34" r="0.8"><stop offset="0" stopColor="#FFF4D2" /><stop offset="0.35" stopColor="#F5C76B" /><stop offset="1" stopColor="#7A4E12" /></radialGradient>
        <radialGradient id={`${u}-continuous`} cx="0.38" cy="0.34" r="0.8"><stop offset="0" stopColor="#E6FCFF" /><stop offset="0.35" stopColor="#38D5F2" /><stop offset="1" stopColor="#0B4A66" /></radialGradient>
        <radialGradient id={`${u}-face`} cx="0.5" cy="0.45" r="0.6"><stop offset="0" stopColor="#1A2350" /><stop offset="1" stopColor="#070A1C" /></radialGradient>
      </defs>
      <ellipse cx="400" cy="420" rx="330" ry="26" className="ln-ca-shadow" />
      <path d="M 238 226 L 262 222 L 262 258 L 238 254 Z M 562 222 L 538 226 L 538 254 L 562 258 Z" fill={`url(#${u}-brass)`} />
      <g transform="translate(400 240)">
        <circle r="158" className="ln-ca-halo" />
        <circle r="150" fill={`url(#${u}-brass)`} />
        <circle r="128" fill={`url(#${u}-face)`} className="ln-ca-face" />
        {Array.from({ length: 48 }, (_, i) => <line key={i} x1="0" y1="-124" x2="0" y2={i % 4 ? -116 : -106} transform={`rotate(${i * 7.5})`} className="ln-ca-tick" />)}
        <path d={sector(-80, -40, 64, 100)} className="ln-ca-sec is-past" />
        <path d={sector(-20, 20, 64, 100)} className="ln-ca-sec is-present" />
        <path d={sector(40, 80, 64, 100)} className="ln-ca-sec is-future" />
        <text y="44" textAnchor="middle" className="ln-ca-t">TIME WORLDS · ONLINE</text>
        <g className="ln-ca-needle"><path d="M 0 -108 L 10 0 L 0 22 L -10 0 Z" /></g>
        <circle r="14" fill={`url(#${u}-brass)`} />
        <g className="ln-ca-persp" transform="translate(0 78)">
          <rect x="-82" y="-14" width="164" height="28" rx="14" />
          <text y="5" textAnchor="middle">{allOn ? 'PERSPECTIVE · OK' : 'PERSPECTIVE · ERR'}</text>
        </g>
      </g>
      {lens('simple', 150, simple, 0)}
      {lens('continuous', 650, continuous, 1)}
      <g transform="translate(400 52)" className={cx('ln-lamp', allOn ? 'is-ok' : 'is-warn')}>
        <circle r="26" className="ln-lamp-halo" /><circle r="13" className="ln-lamp-core" />
      </g>
    </svg>
  );
}

// Кімната Алекса: той самий кадр для «фото» і «відео»
function LnRoomArt({ lens }) {
  const u = useTwUid('rm');
  const live = lens === 'continuous';
  return (
    <svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" className={cx('tw-art ln-room', `is-${lens}`)} aria-hidden="true">
      <defs>
        <linearGradient id={`${u}-w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#222C5A" /><stop offset="1" stopColor="#141A38" /></linearGradient>
        <linearGradient id={`${u}-sky`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A2F6E" /><stop offset="1" stopColor="#E59A6A" /></linearGradient>
        <radialGradient id={`${u}-lamp`} cx="0.5" cy="0" r="1"><stop offset="0" stopColor="#FFE7A8" stopOpacity="0.55" /><stop offset="1" stopColor="#FFE7A8" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width="640" height="400" fill={`url(#${u}-w)`} />
      <rect x="44" y="46" width="170" height="150" rx="6" fill={`url(#${u}-sky)`} className="ln-room-window" />
      <path d="M 129 46 L 129 196 M 44 121 L 214 121" className="ln-room-frame" />
      <circle cx="176" cy="84" r="12" className="ln-room-moon" />
      <g className="ln-room-shelf">
        <rect x="452" y="60" width="150" height="8" /><rect x="452" y="140" width="150" height="8" />
        {[0, 1, 2, 3, 4, 5, 6].map(i => <rect key={i} x={458 + i * 19} y={i % 3 ? 82 : 76} width="15" height={i % 3 ? 58 : 64} rx="2" style={{ '--h': i }} className="ln-book" />)}
        {[0, 1, 2, 3, 4].map(i => <rect key={i} x={466 + i * 24} y="104" width="20" height="36" rx="2" style={{ '--h': i + 3 }} className="ln-book" />)}
      </g>
      <path d="M 520 300 L 520 238 L 470 196" className="ln-lamp-arm" />
      <path d="M 450 186 L 494 176 L 500 202 L 456 212 Z" className="ln-lamp-head" />
      <path d="M 458 210 L 500 200 L 560 300 L 380 300 Z" fill={`url(#${u}-lamp)`} className={cx('ln-lamp-light', live && 'is-live')} />
      <rect x="40" y="296" width="560" height="16" rx="4" className="ln-desk" />
      <rect x="64" y="312" width="14" height="88" className="ln-desk" /><rect x="562" y="312" width="14" height="88" className="ln-desk" />
      <g className="ln-enbook"><rect x="96" y="268" width="96" height="28" rx="3" /><text x="144" y="288" textAnchor="middle">ENGLISH</text></g>
      <g className="ln-notebook-art">
        <path d="M 318 296 L 336 262 L 446 262 L 430 296 Z" />
        {[0, 1, 2].map(i => <path key={i} d={`M ${340 - i * 4} ${272 + i * 8} L ${404 - i * 4} ${272 + i * 8}`} className={cx('ln-nb-line', live && 'is-writing')} style={{ '--i': i }} />)}
      </g>
      <g className="ln-alex">
        <path d="M 236 400 L 236 316 C 236 262 262 236 300 236 C 338 236 364 262 364 316 L 364 400 Z" className="ln-alex-hoodie" />
        <path d="M 262 246 C 270 222 330 222 338 246 C 322 238 278 238 262 246 Z" className="ln-alex-hood" />
        <circle cx="300" cy="198" r="34" className="ln-alex-head" />
        <path d="M 267 204 C 260 158 340 158 333 204 C 330 226 270 226 267 204 Z" className="ln-alex-hair" />
        <g className={cx('ln-alex-arm', live && 'is-writing')}>
          <path d="M 350 262 C 372 270 380 282 384 292" className="ln-alex-sleeve" />
          <path d="M 384 292 L 398 268" className="ln-pen" />
        </g>
      </g>
      <rect width="640" height="400" className="ln-room-vignette" />
    </svg>
  );
}

// Сцени для перемикача лінз: Emma / Leo / Maya
function LnPerson({ x, y, color, hair = '#2A1B12', skin = '#C98D68', pose, live }) {
  return (
    <g className={cx('ln-person', `is-${pose}`, live && 'is-live')} transform={`translate(${x} ${y})`}>
      {pose === 'read' && <>
        <path d="M -20 0 L 34 0 L 40 52" className="ln-p-leg" />
        <path d="M -30 -84 C -34 -40 -30 -10 -18 2 L 22 2 C 30 -20 30 -60 22 -84 Z" style={{ fill: color }} />
        <circle cx="-4" cy="-106" r="22" style={{ fill: skin }} />
        <path d="M -28 -106 C -30 -136 22 -140 20 -108 C 8 -122 -12 -122 -28 -106 Z" style={{ fill: hair }} />
        <path d="M -24 -112 C -34 -96 -34 -82 -28 -76" style={{ stroke: hair }} className="ln-p-hairlong" />
        <path d="M 16 -64 L 40 -52" className="ln-p-arm" style={{ stroke: color }} />
        <g className="ln-p-book" transform="translate(48 -58)"><path d="M -18 -16 L 0 -12 L 0 14 L -18 10 Z" /><path d="M 0 -12 L 18 -16 L 18 10 L 0 14 Z" className="ln-p-page" /></g>
      </>}
      {pose === 'dribble' && <>
        <path d="M -8 -40 L -22 40" className="ln-p-leg is-a" /><path d="M 10 -40 L 24 40" className="ln-p-leg is-b" />
        <path d="M -24 -122 C -28 -90 -24 -56 -16 -40 L 20 -40 C 28 -56 30 -90 24 -122 Z" style={{ fill: color }} />
        <text x="0" y="-74" textAnchor="middle" className="ln-p-num">7</text>
        <circle cx="0" cy="-146" r="22" style={{ fill: skin }} />
        <path d="M -22 -150 C -22 -176 22 -178 22 -148 C 12 -160 -10 -162 -22 -150 Z" style={{ fill: hair }} />
        <path d="M -20 -112 L -40 -70" className="ln-p-arm" style={{ stroke: color }} />
        <path d="M 20 -112 L 44 -76" className="ln-p-arm" style={{ stroke: color }} />
        <g className="ln-p-ball"><circle cx="54" cy="-30" r="16" /><path d="M 38 -30 L 70 -30 M 54 -46 C 46 -36 46 -24 54 -14 M 54 -46 C 62 -36 62 -24 54 -14" /></g>
      </>}
      {pose === 'walk' && <>
        <g className="ln-p-legs"><path d="M -6 -40 L -24 36" className="ln-p-leg is-a" /><path d="M 8 -40 L 26 36" className="ln-p-leg is-b" /></g>
        <rect x="-44" y="-112" width="26" height="46" rx="8" className="ln-p-bag" />
        <path d="M -22 -122 C -26 -90 -22 -56 -16 -40 L 20 -40 C 26 -56 28 -90 22 -122 Z" style={{ fill: color }} />
        <circle cx="2" cy="-146" r="22" style={{ fill: skin }} />
        <path d="M -20 -150 C -24 -178 24 -180 24 -148 C 14 -162 -6 -164 -20 -150 Z" style={{ fill: hair }} />
        <path d="M -18 -152 C -34 -140 -32 -118 -24 -108" style={{ stroke: hair }} className="ln-p-hairlong" />
        <g className="ln-p-arms"><path d="M 18 -112 L 30 -70" className="ln-p-arm is-a" style={{ stroke: color }} /><path d="M -14 -110 L -26 -70" className="ln-p-arm is-b" style={{ stroke: color }} /></g>
      </>}
    </g>
  );
}
function LnActivityArt({ scene, lens }) {
  const u = useTwUid('ac');
  const live = lens === 'continuous';
  if (scene === 'emma') return (
    <svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" className={cx('tw-art ln-act is-emma', live && 'is-live')} aria-hidden="true">
      <defs><linearGradient id={`${u}-w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3A2A55" /><stop offset="1" stopColor="#1E1836" /></linearGradient>
        <radialGradient id={`${u}-l`} cx="0.5" cy="0.1" r="0.9"><stop offset="0" stopColor="#FFDFA0" stopOpacity="0.5" /><stop offset="1" stopColor="#FFDFA0" stopOpacity="0" /></radialGradient></defs>
      <rect width="640" height="360" fill={`url(#${u}-w)`} />
      <rect x="400" y="40" width="180" height="130" rx="6" className="ln-act-window" /><circle cx="530" cy="80" r="16" className="ln-room-moon" />
      {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={410 + (i * 37) % 160} cy={52 + (i * 23) % 100} r="1.6" className="tw-star" style={{ '--i': i }} />)}
      <rect y="300" width="640" height="60" className="ln-act-floor" />
      <path d="M 140 300 L 140 190 C 140 160 170 150 230 150 C 290 150 320 160 320 190 L 320 300 Z" className="ln-act-chair" />
      <rect x="120" y="230" width="220" height="70" rx="20" className="ln-act-chair2" />
      <path d="M 60 300 L 60 120 M 36 120 L 84 120 L 72 86 L 48 86 Z" className="ln-act-lamp" />
      <circle cx="60" cy="120" r="150" fill={`url(#${u}-l)`} className={cx('ln-lamp-light', live && 'is-live')} />
      <LnPerson x={226} y={246} color="#2DA89A" hair="#5A3420" pose="read" live={live} />
    </svg>
  );
  if (scene === 'leo') return (
    <svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" className={cx('tw-art ln-act is-leo', live && 'is-live')} aria-hidden="true">
      <defs><linearGradient id={`${u}-w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1C2A4A" /><stop offset="1" stopColor="#2E3F66" /></linearGradient>
        <linearGradient id={`${u}-f`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#C98B4E" /><stop offset="1" stopColor="#8A5A2E" /></linearGradient></defs>
      <rect width="640" height="360" fill={`url(#${u}-w)`} />
      {[0, 1, 2, 3].map(i => <rect key={i} x={40 + i * 160} y="20" width="120" height="14" rx="7" className="ln-act-light" />)}
      <path d="M 0 250 L 640 250 L 640 360 L 0 360 Z" fill={`url(#${u}-f)`} />
      <path d="M 0 300 L 640 300 M 320 250 L 320 360" className="ln-act-court" />
      <g className="ln-act-hoop"><rect x="520" y="70" width="12" height="180" /><rect x="470" y="60" width="110" height="74" rx="4" className="ln-act-board" /><rect x="502" y="90" width="46" height="30" className="ln-act-board2" />
        <ellipse cx="500" cy="140" rx="30" ry="7" className="ln-act-rim" /><path d="M 472 142 L 482 176 L 518 176 L 528 142 M 486 142 L 492 176 M 500 142 L 500 176 M 514 142 L 508 176" className="ln-act-net" /></g>
      <LnPerson x={250} y={300} color="#E0473C" hair="#1E1410" skin="#8D5A3C" pose="dribble" live={live} />
      {live && <g className="ln-act-motion"><path d="M 340 220 L 372 220 M 336 236 L 362 236" /></g>}
    </svg>
  );
  return (
    <svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" className={cx('tw-art ln-act is-maya', live && 'is-live')} aria-hidden="true">
      <defs><linearGradient id={`${u}-s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7CC0EE" /><stop offset="1" stopColor="#E6F4FB" /></linearGradient></defs>
      <rect width="640" height="360" fill={`url(#${u}-s)`} />
      <circle cx="90" cy="70" r="30" className="ln-act-sun" />
      <g className="ln-act-street">
        {[0, 1, 2, 3, 4, 5, 6, 7].map(i => <g key={i} transform={`translate(${i * 170 - 40} 0)`}><rect x="0" y={150 + (i % 3) * 14} width="120" height={140 - (i % 3) * 14} className="ln-act-house" style={{ '--h': i }} /><path d={`M -8 ${152 + (i % 3) * 14} L 60 ${108 + (i % 3) * 14} L 128 ${152 + (i % 3) * 14} Z`} className="ln-act-roof" /><rect x="22" y="200" width="24" height="26" className="ln-act-win" /><rect x="72" y="200" width="24" height="26" className="ln-act-win" /></g>)}
      </g>
      <g className="ln-act-school"><rect x="470" y="120" width="170" height="170" /><path d="M 460 122 L 555 76 L 650 122 Z" className="ln-act-roof" /><text x="555" y="160" textAnchor="middle">SCHOOL</text><rect x="532" y="220" width="46" height="70" className="ln-act-door" /></g>
      <rect y="290" width="640" height="70" className="ln-act-pave" />
      <path d="M 0 322 L 640 322" className="ln-act-kerb" />
      <LnPerson x={250} y={318} color="#F2B33D" hair="#1F1A17" skin="#E0B08C" pose="walk" live={live} />
    </svg>
  );
}

/* ── Тижнева смужка: «звичка» як цілий візерунок ── */
const LN_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
// cycle: дні «збираються» по черзі, на кожен день звички — клацання затвора; в кінці видно весь візерунок
function LnWeek({ days, label, cycle }) {
  const reduced = useReducedMotion();
  const [step, setStep] = useState(() => (cycle && !reduced ? -1 : 7));
  useEffect(() => {
    if (step >= 7) return;
    const t = setTimeout(() => setStep(n => n + 1), step < 0 ? 650 : 480);
    return () => clearTimeout(t);
  }, [step]);
  const flash = step >= 0 && step < 7 && days[step];
  return (
    <>
      {flash && <span className="ln-week-flash" key={step} aria-hidden="true" />}
      <div className={cx('ln-week', step < 7 && 'is-cycling', step >= 7 && 'is-whole')} role="img" aria-label={`Pattern: ${label}. ${LN_DAYS.filter((d, i) => days[i]).join(', ')}.`}>
        {LN_DAYS.map((d, i) => <span key={d} className={cx('ln-week-d', days[i] && i <= step && 'is-on', i === step && 'is-cur')}><b>{d.slice(0, 2)}</b><i /></span>)}
        <span className="ln-week-l">{label}</span>
      </div>
    </>
  );
}

/* ═══ Фото Lesson 03 + анімації поверх них ═════════════════════
 * Координати — у пікселях самих файлів з assets/l03 (viewBox = розмір фото,
 * тому накладки точно лягають на кадр при будь-якому масштабі).
 * Якщо заміниш фото на кадр з іншою композицією — онови числа тут.
 * Simple (фото): кадр нерухомий, тижнева смужка «збирає» звичку день за днем.
 * Continuous (відео): камера повільно рухається, сцена «живе» (дія в процесі).
 * ═══════════════════════════════════════════════════════════════ */
const LN_FX = {
  study: { w: 1584, h: 990, lamp: [1172, 524], pencil: [1029, 646] },
  emma: { w: 1600, h: 900, lamp: [184, 171], candle: [1192, 539], book: [712, 467] },
  leo: { w: 1600, h: 900, ball: [739, 800], beams: [70, 150, 420, 560] },
  maya: { w: 1600, h: 900, sun: [128, 117] },
  kitchen: { w: 1800, h: 600, phone: [1340, 285, 110, 190], clock: [1222, 160, 98], pan: [600, 395] },
};
const LN_COMPASS_PTS = {
  broken: { s: [355, 420], c: [1208, 420], lamp: [781, 115], badge: [781, 544] },
  restored: { s: [347, 432], c: [1222, 432], lamp: [782, 131], badge: [782, 552] },
};
const lnRand = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };

function LnFx({ w, h, className, children }) {
  return <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMidYMid slice" className={cx('ln-fx', className)} aria-hidden="true">{children}</svg>;
}
function LnGlowDefs({ u }) {
  const g = (id, color, mid = 0.3) => (
    <radialGradient id={`${u}-${id}`}><stop offset="0" stopColor={color} stopOpacity="0.85" /><stop offset="0.42" stopColor={color} stopOpacity={mid} /><stop offset="1" stopColor={color} stopOpacity="0" /></radialGradient>
  );
  return (
    <defs>
      {g('warm', '#FFC877')}{g('gold', '#F5C76B')}{g('cyan', '#38D5F2')}{g('red', '#FF4D5E')}{g('green', '#34D399')}{g('white', '#FFFFFF', 0.2)}
    </defs>
  );
}

// «Живі» деталі сцени під лінзою Continuous
function LnSceneFx({ kind }) {
  const u = useTwUid('fx');
  const f = LN_FX[kind]; if (!f) return null;
  return (
    <LnFx w={f.w} h={f.h} className={`is-${kind}`}>
      <LnGlowDefs u={u} />
      {kind === 'study' && <>
        <circle cx={f.lamp[0]} cy={f.lamp[1]} r="330" fill={`url(#${u}-warm)`} className="ln-fx-lamp" />
        <g transform={`translate(${f.pencil[0]} ${f.pencil[1]})`}><g className="ln-fx-write"><circle r="16" fill={`url(#${u}-white)`} /><circle r="3" className="ln-fx-dot" /></g></g>
      </>}
      {kind === 'emma' && <>
        <circle cx={f.lamp[0]} cy={f.lamp[1]} r="340" fill={`url(#${u}-warm)`} className="ln-fx-lamp" />
        <circle cx={f.candle[0]} cy={f.candle[1]} r="95" fill={`url(#${u}-warm)`} className="ln-fx-candle" />
        <g transform={`translate(${f.book[0]} ${f.book[1]})`}><ellipse rx="44" ry="86" fill={`url(#${u}-white)`} className="ln-fx-page" /></g>
      </>}
      {kind === 'leo' && <>
        {Array.from({ length: 18 }, (_, i) => {
          const [x0, y0, bw, bh] = f.beams;
          return <circle key={i} cx={x0 + lnRand(i, 1) * bw} cy={y0 + lnRand(i, 2) * bh} r={2 + lnRand(i, 3) * 3.5} className="ln-fx-dust" style={{ '--i': i, '--d': `${4 + lnRand(i, 4) * 4}s` }} />;
        })}
        <g transform={`translate(${f.ball[0]} ${f.ball[1]})`}><ellipse rx="62" ry="15" className="ln-fx-ring" /><ellipse rx="62" ry="15" className="ln-fx-ring is-2" /></g>
      </>}
      {kind === 'maya' && <>
        <circle cx={f.sun[0]} cy={f.sun[1]} r="230" fill={`url(#${u}-warm)`} className="ln-fx-sun" />
        {Array.from({ length: 10 }, (_, i) => (
          <g key={i} className="ln-fx-leaf" style={{ '--x': `${120 + lnRand(i, 5) * 1400}px`, '--i': i, '--d': `${6 + lnRand(i, 6) * 5}s`, '--s': lnRand(i, 7) > 0.5 ? 1 : -1 }}>
            <path d="M 0 -12 C 9 -7 9 7 0 12 C -9 7 -9 -7 0 -12 Z" style={{ fill: ['#E8A33A', '#D9822B', '#F2C14E'][i % 3] }} />
          </g>
        ))}
      </>}
    </LnFx>
  );
}

// Фото сцени з лінзою: Simple — нерухомий кадр; Continuous — камера рухається + «живі» деталі
function LnPhotoScene({ src, alt, lens, fx, onFail }) {
  const live = lens === 'continuous';
  return (
    <div className={cx('ln-kb', live && 'is-live', live && fx === 'maya' && 'is-track')}>
      <img src={src} alt={alt || ''} onError={onFail} decoding="async" />
      {live && <LnSceneFx kind={fx} />}
    </div>
  );
}

// Chrono Compass на фото: broken → restoring (лінзи спалахують, кадр змінюється) → restored
function LnCompassPhoto({ broken, restored, phase = 'broken', fallback }) {
  const u = useTwUid('cp');
  const [failed, setFailed] = useState(false);
  if (failed || (phase === 'broken' ? !broken : !restored)) return fallback || null;
  const B = LN_COMPASS_PTS.broken, R = LN_COMPASS_PTS.restored;
  const P = phase === 'broken' ? B : R;
  const pill = (p, cls) => <rect x={p.badge[0] - 136} y={p.badge[1] - 22} width="272" height="44" rx="22" className={cls} />;
  return (
    <div className={cx('ln-cp', `is-${phase}`)}>
      {phase !== 'restored' && broken && <img className="ln-cp-img is-broken" src={broken} alt="" onError={() => setFailed(true)} />}
      {phase !== 'broken' && <img className="ln-cp-img is-restored" src={restored} alt="" onError={() => setFailed(true)} />}
      <LnFx w={1600} h={900}>
        <LnGlowDefs u={u} />
        {phase === 'broken' && <>
          <circle cx={P.lamp[0]} cy={P.lamp[1]} r="90" fill={`url(#${u}-red)`} className="ln-cp-alarm" />
          <circle cx={P.s[0]} cy={P.s[1]} r="114" className="ln-cp-dim" />
          <circle cx={P.c[0]} cy={P.c[1]} r="114" className="ln-cp-dim is-2" />
          <path d={`M ${P.s[0] - 60} ${P.s[1] - 70} l 40 52 l -22 30 l 34 46`} className="ln-cp-spark" />
          <path d={`M ${P.c[0] + 50} ${P.c[1] - 64} l -34 44 l 26 28 l -40 50`} className="ln-cp-spark is-2" />
          {pill(P, 'ln-cp-err')}
        </>}
        {phase !== 'broken' && <>
          <circle cx={R.s[0]} cy={R.s[1]} r="190" fill={`url(#${u}-gold)`} className="ln-cp-glow is-s" />
          <circle cx={R.c[0]} cy={R.c[1]} r="190" fill={`url(#${u}-cyan)`} className="ln-cp-glow is-c" />
          <circle cx={R.lamp[0]} cy={R.lamp[1]} r="80" fill={`url(#${u}-green)`} className="ln-cp-ok" />
          {pill(R, 'ln-cp-okpill')}
        </>}
        {phase === 'restoring' && <>
          <circle cx={B.s[0]} cy={B.s[1]} r="260" fill={`url(#${u}-gold)`} className="ln-cp-burst is-s" />
          <circle cx={B.c[0]} cy={B.c[1]} r="260" fill={`url(#${u}-cyan)`} className="ln-cp-burst is-c" />
          <rect width="1600" height="900" className="ln-cp-flash" />
        </>}
      </LnFx>
    </div>
  );
}

// Past World: кухня. 0 — спогад ще не почався; 1–2 — готування триває (пара, секундна стрілка);
// 3 — дзвонить телефон: екран вмикається, хвилі дзвінка, камера на мить наближається.
function LnMemoryPhoto({ src, phase, onFail }) {
  const u = useTwUid('mp');
  const f = LN_FX.kitchen;
  const [x, y, w, h] = f.phone; const [cxk, cyk, r] = f.clock;
  const px = x + w / 2, py = y + h / 2;
  return (
    <div className={cx('ln-mem-photo', `is-p${phase}`)} role="img" aria-label={phase >= 3 ? 'Yesterday evening in the kitchen: dinner is cooking on the stove and the phone on the counter is ringing.' : 'Yesterday evening in the kitchen: dinner is cooking on the stove; the phone on the counter is quiet.'}>
      <div className="ln-mem-cam" style={{ transformOrigin: `${(px / f.w) * 100}% ${(py / f.h) * 100}%` }}>
        <img src={src} alt="" onError={onFail} decoding="async" />
        <LnFx w={f.w} h={f.h}>
          <LnGlowDefs u={u} />
          <circle cx={f.pan[0]} cy={f.pan[1] + 70} r="280" fill={`url(#${u}-warm)`} className="ln-mp-stove" />
          <g className="ln-mp-steam">{[0, 1, 2, 3, 4].map(i => <path key={i} d={`M ${520 + i * 42} 370 C ${496 + i * 42} 300 ${560 + i * 42} 250 ${528 + i * 42} 170`} style={{ '--i': i }} />)}</g>
          <g transform={`translate(${cxk} ${cyk})`}><g className="ln-mp-hand"><circle r={r} className="ln-mp-hand-box" /><line x1="0" y1="16" x2="0" y2={-r + 8} /></g><circle r="5" className="ln-mp-hub" /></g>
          <circle cx={px} cy={py} r="190" fill={`url(#${u}-gold)`} className="ln-mp-glow" />
          <rect x={x} y={y} width={w} height={h} rx="15" className="ln-mp-screen" />
          <g transform={`translate(${px} ${py})`} className="ln-mp-ring">{[0, 1, 2].map(i => <ellipse key={i} rx={w * 0.95} ry={h * 0.72} style={{ '--i': i }} />)}</g>
        </LnFx>
      </div>
    </div>
  );
}

/* ── Кінематографічна сцена: фото-фон + SVG поверх ── */
function LnHero({ backdrop = {}, className, children, overlay }) {
  const [failed, setFailed] = useState(false);
  const src = backdrop.photo || backdrop.image;
  return (
    <figure className={cx('ln-hero', className)}>
      {src && !failed ? <img src={src} alt="" decoding="async" onError={() => setFailed(true)} /> : <div className="ln-hero-fallback" aria-hidden="true" />}
      <div className="ln-hero-shade" aria-hidden="true" />
      <div className="ln-hero-art" role="img" aria-label={backdrop.alt || ''}>{!backdrop.photo && children}</div>
      {overlay}
    </figure>
  );
}

/* ── Past World: спогад на часовій осі ── */
function LnMemory({ ex, phase, setPhase, showUk }) {
  const reduced = useReducedMotion();
  const [imgFailed, setImgFailed] = useState(false);
  const usePhoto = ex.image && !imgFailed;
  const timers = useRef([]);
  const clear = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  useEffect(() => clear, []);
  const play = () => {
    clear();
    if (reduced) { setPhase(3); return; }
    setPhase(1);
    timers.current.push(setTimeout(() => setPhase(2), 1500));
    timers.current.push(setTimeout(() => { setPhase(3); twPlay('soft'); }, 3000));
  };
  const off = phase >= 0 && phase <= 3 ? [1, 0.72, 0.5, 0][phase] : 1;
  const bg = ex.background, evt = ex.event;
  const i1 = ex.sentence.indexOf(bg.text), i2 = ex.sentence.indexOf(evt.text);
  return (
    <div className={cx('ln-memory', `is-p${phase}`)}>
      <div className="ln-mem-stage">
        {usePhoto ? <LnMemoryPhoto src={ex.image} phase={phase} onFail={() => setImgFailed(true)} /> :
        <svg viewBox="0 0 640 210" className="ln-mem-scene" role="img" aria-label="Yesterday evening in the kitchen: a pan on the stove and a phone on the counter.">
          <rect width="640" height="210" className="ln-mem-wall" />
          <rect x="40" y="26" width="120" height="84" rx="4" className="ln-mem-window" />
          <g transform="translate(420 58)" className="ln-mem-clock"><circle r="26" /><path d="M 0 0 L 0 -16 M 0 0 L 12 6" /></g>
          <rect x="0" y="150" width="640" height="60" className="ln-mem-counter" />
          <rect x="110" y="128" width="170" height="22" rx="4" className="ln-mem-stove" />
          <g className="ln-mem-pan"><path d="M 140 106 L 250 106 L 240 128 L 150 128 Z" /><path d="M 250 112 L 300 104" className="ln-mem-handle" /></g>
          <g className="ln-mem-steam">{[0, 1, 2].map(i => <path key={i} d={`M ${170 + i * 26} 100 C ${160 + i * 26} 82 ${184 + i * 26} 72 ${172 + i * 26} 52`} style={{ '--i': i }} />)}</g>
          <g transform="translate(470 132)"><g className="ln-mem-phone"><rect x="-14" y="-24" width="28" height="44" rx="6" /><rect x="-10" y="-18" width="20" height="30" rx="2" className="ln-mem-screen" />
            <g className="ln-mem-waves"><path d="M 22 -16 Q 32 -4 22 8" /><path d="M 30 -24 Q 46 -4 30 16" /><path d="M -22 -16 Q -32 -4 -22 8" /><path d="M -30 -24 Q -46 -4 -30 16" /></g></g></g>
        </svg>}
        <svg viewBox="0 0 640 132" className="ln-mem-tl" role="img" aria-label="Timeline: cooking dinner is already in progress; the phone rings in the middle of it, and the cooking continues.">
          <line x1="24" y1="92" x2="616" y2="92" className="ln-mem-axis" />
          <text x="24" y="122" className="tl-label">YESTERDAY EVENING</text>
          <text x="616" y="122" textAnchor="end" className="tl-label">LATER</text>
          <path d={wavePath(84, 560, 70, 6, 18)} pathLength="1" className="ln-mem-band" style={{ strokeDashoffset: off }} />
          <text x="574" y="76" className="tl-ellipsis ln-mem-dots">…</text>
          <g className="ln-mem-ring"><line x1="330" y1="40" x2="330" y2="100" /><circle cx="330" cy="92" r="9" /><path d="M 330 14 L 322 30 L 332 30 L 324 44" className="ln-mem-bolt" /></g>
          <text x="200" y="52" textAnchor="middle" className="ln-mem-lab is-bg">{bg.label}</text>
          <text x="330" y="10" textAnchor="middle" className="ln-mem-lab is-ev" dy="0">{evt.label}</text>
        </svg>
      </div>
      <div className="ln-mem-ctrl">
        <TiButton variant={phase ? 'ghost' : 'primary'} icon={phase ? 'replay' : 'play'} onClick={play}>{phase ? 'Replay the memory' : 'Play the memory'}</TiButton>
        <div className="ln-mem-steps" role="group" aria-label="Memory steps">
          {ex.steps.map((s, k) => <button key={k} type="button" className={cx('ln-mem-step', phase === k + 1 && 'is-on', phase > k && 'is-seen')} aria-pressed={phase === k + 1} onClick={() => { clear(); setPhase(k + 1); }}>{k + 1}</button>)}
        </div>
        <p className="ln-mem-cap" aria-live="polite">{phase ? ex.steps[phase - 1].en : 'Press play — or use the step buttons.'}<Uk show={showUk && !!phase} block>{phase ? ex.steps[phase - 1].uk : ''}</Uk></p>
      </div>
      <p className={cx('ln-mem-sentence', phase >= 3 && 'is-on')}>
        “{ex.sentence.slice(0, i1)}<mark className="ln-m-bg">{bg.text}</mark>{ex.sentence.slice(i1 + bg.text.length, i2)}<mark className="ln-m-ev">{evt.text}</mark>{ex.sentence.slice(i2 + evt.text.length)}” <SpeakButton text={ex.sentence} />
      </p>
      <Uk show={showUk} block>{ex.uk}</Uk>
      {phase >= 3 && <div className="ln-mem-legend"><span className="ln-tag is-continuous"><TiIcon name="video" size={13} /> {bg.text} — {bg.label}</span><span className="ln-tag is-simple"><TiIcon name="camera" size={13} /> {evt.text} — {evt.label}</span></div>}
    </div>
  );
}

/* ── Future World: розклад на завтра + «зонд» часу ── */
const lnHour = (h) => { const hh = Math.floor(h); const m = Math.round((h - hh) * 60); const ap = hh >= 12 ? 'p.m.' : 'a.m.'; const d = hh > 12 ? hh - 12 : hh; return `${d}${m ? ':' + String(m).padStart(2, '0') : ''} ${ap}`; };
function LnSchedule({ ex, sel, onSel, seen = [], showUk }) {
  const pos = (h) => ((h - ex.start) / (ex.end - ex.start)) * 100;
  const cur = ex.slots.find(s => s.id === sel);
  const refs = useRef([]);
  const idx = ex.slots.findIndex(s => s.id === sel);
  const onKeys = (e) => {
    const d = (e.key === 'ArrowRight' || e.key === 'ArrowDown') ? 1 : (e.key === 'ArrowLeft' || e.key === 'ArrowUp') ? -1 : 0;
    if (!d) return; e.preventDefault(); const n = clamp((idx < 0 ? 0 : idx) + d, 0, ex.slots.length - 1); onSel(ex.slots[n].id); refs.current[n] && refs.current[n].focus();
  };
  const hours = []; for (let h = ex.start; h <= ex.end; h++) hours.push(h);
  return (
    <div className="ln-sched">
      <div className="ln-sched-head"><span className="tw-wtag is-future">Tomorrow</span> <strong>{ex.title}</strong><Uk show={showUk}>{` · ${ex.titleUk}`}</Uk></div>
      <div className="ln-sched-track" aria-hidden="true">
        {hours.map(h => <span key={h} className="ln-sched-tick" style={{ left: `${pos(h)}%` }}><i />{(h - ex.start) % 2 === 0 && <b>{lnHour(h)}</b>}</span>)}
        {ex.slots.map(s => (
          <span key={s.id} className={cx('ln-sched-block', s.id === sel && 'is-on', seen.includes(s.id) && 'is-seen')} style={{ left: `${pos(s.from)}%`, width: `${pos(s.to) - pos(s.from)}%` }}>
            <TiIcon name={s.icon} size={15} /><em>{s.activity}</em>
          </span>
        ))}
        {cur && <span className="ln-sched-probe" style={{ left: `${pos(cur.at)}%` }}><b>{cur.label}</b></span>}
      </div>
      <div className="ln-sched-btns" role="radiogroup" aria-label="Choose a time tomorrow" onKeyDown={onKeys}>
        {ex.slots.map((s, i) => (
          <button key={s.id} ref={el => (refs.current[i] = el)} type="button" role="radio" aria-checked={s.id === sel} tabIndex={s.id === sel || (idx < 0 && i === 0) ? 0 : -1}
            className={cx('ln-sched-btn', s.id === sel && 'is-on')} onClick={() => onSel(s.id)}>
            <TiIcon name="clock" size={15} /> {s.label}{seen.includes(s.id) && <TiIcon name="check" size={13} />}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {cur ? (
          <div className="ln-sched-out" key={cur.id}>
            <span className="ln-sched-ico"><TiIcon name={cur.icon} size={24} /></span>
            <div>
              <p className="ln-sched-sent"><LnSentence text={cur.text} verb={cur.verb} lens="continuous" showMarker={false} /> <SpeakButton text={cur.text} /></p>
              <Uk show={showUk} block>{cur.uk}</Uk>
            </div>
          </div>
        ) : <p className="ti-muted"><TiIcon name="target" size={15} /> Pick a time to see what Alex will be doing.</p>}
      </div>
      <p className="ln-note"><TiIcon name="hint" size={14} /> {ex.note}<Uk show={showUk}>{` · ${ex.noteUk}`}</Uk></p>
      <div className="ln-sched-compare">
        <div className="ln-mini is-simple">
          <LnLensTag lens="simple" small />
          <p><LnSentence text={ex.whole.text} verb={ex.whole.verb} lens="simple" /></p>
          <Timeline spec={{ items: [{ t: 'span', from: 68, to: 94, label: 'tomorrow' }] }} compact />
          <small>{ex.whole.meaning}<Uk show={showUk} block>{ex.whole.meaningUk}</Uk></small>
        </div>
        <div className="ln-mini is-continuous">
          <LnLensTag lens="continuous" small />
          <p><LnSentence text="Alex will be studying at 8 p.m. tomorrow." verb="will be studying" lens="continuous" /></p>
          <Timeline spec={{ ref: { x: 84, label: '8 p.m.' }, items: [{ t: 'span', from: 74, to: 94, ongoing: true, open: 'both' }] }} compact />
          <small>Future Continuous: in progress at that moment.<Uk show={showUk} block>Future Continuous: дія триває в той момент.</Uk></small>
        </div>
      </div>
    </div>
  );
}

/* ── Матриця 3 × 2 (Six Perspectives) ── */
function LnMatrix({ forms, explored = [], current, onPick }) {
  return (
    <div className="ln-matrix" role="group" aria-label="Six perspectives: explored cells">
      <span className="ln-mx-h" /><span className="ln-mx-h is-simple"><TiIcon name="camera" size={13} /> Simple</span><span className="ln-mx-h is-continuous"><TiIcon name="video" size={13} /> Continuous</span>
      {TW_WORLDS.map(w => (
        <React.Fragment key={w.key}>
          <span className={cx('ln-mx-w', `is-${w.key}`)}>{w.label}</span>
          {LN_LENSES.map(l => {
            const id = LN_CELL(w.key, l.key); const f = forms[id];
            return (
              <button key={id} type="button" className={cx('ln-mx-cell', `is-${l.key}`, `is-${w.key}`, explored.includes(id) && 'is-seen', current === id && 'is-on')} aria-pressed={current === id}
                aria-label={`${f.name}${explored.includes(id) ? ' (explored)' : ''}`} onClick={() => onPick(w.key, l.key)}>
                {explored.includes(id) ? f.verb : '?'}
              </button>
            );
          })}
        </React.Fragment>
      ))}
    </div>
  );
}

/* ── Бейдж Perspective Master ── */
function LnBadge({ title, subtitle, image }) {
  const u = useTwUid('lb');
  const [failed, setFailed] = useState(false);
  if (image && !failed) return (
    <div className="ln-badge is-photo" role="img" aria-label={`${title} — ${subtitle}`}>
      <img src={image} alt="" onError={() => setFailed(true)} />
      <span className="ln-badge-shine" style={{ WebkitMaskImage: `url(${image})`, maskImage: `url(${image})` }} aria-hidden="true" />
    </div>
  );
  return (
    <svg viewBox="0 0 240 270" className="ln-badge" role="img" aria-label={`${title} — ${subtitle}`}>
      <defs>
        <linearGradient id={`${u}-g`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FBE3A2" /><stop offset="0.5" stopColor="#D9A441" /><stop offset="1" stopColor="#8A5F1C" /></linearGradient>
        <radialGradient id={`${u}-s`} cx="0.38" cy="0.34" r="0.8"><stop offset="0" stopColor="#FFF4D2" /><stop offset="0.4" stopColor="#F5C76B" /><stop offset="1" stopColor="#8A5A16" /></radialGradient>
        <radialGradient id={`${u}-c`} cx="0.38" cy="0.34" r="0.8"><stop offset="0" stopColor="#E6FCFF" /><stop offset="0.4" stopColor="#38D5F2" /><stop offset="1" stopColor="#0B4A66" /></radialGradient>
      </defs>
      <path d="M 72 168 L 48 258 L 84 240 L 106 266 L 120 184 Z" className="ln-badge-rib is-s" />
      <path d="M 168 168 L 192 258 L 156 240 L 134 266 L 120 184 Z" className="ln-badge-rib is-c" />
      <circle cx="120" cy="110" r="100" fill={`url(#${u}-g)`} />
      <circle cx="120" cy="110" r="82" className="ln-badge-face" />
      <circle cx="88" cy="104" r="30" fill={`url(#${u}-s)`} className="ln-badge-lens" />
      <circle cx="152" cy="104" r="30" fill={`url(#${u}-c)`} className="ln-badge-lens" />
      <path d="M 116 104 L 124 104" className="ln-badge-bridge" />
      <path d="M 74 92 A 18 18 0 0 1 90 80" className="ln-badge-glint" /><path d="M 138 92 A 18 18 0 0 1 154 80" className="ln-badge-glint" />
      <text x="120" y="158" textAnchor="middle" className="ln-badge-t">PERSPECTIVE</text>
      <text x="120" y="174" textAnchor="middle" className="ln-badge-t">MASTER</text>
    </svg>
  );
}

/* ═══ 01 · Mission Briefing ════════════════════════════════════ */
function ScreenLnBriefing({ screen, ctx }) {
  const c = screen.content;
  const S = ctx.sstate;
  const reduced = useReducedMotion();
  const total = c.dialogue.length;
  const [count, setCount] = useState(() => (S.seen || reduced) ? total : 0);
  useEffect(() => {
    if (count >= total) { if (!S.seen) ctx.setS(p => ({ ...p, seen: true })); return; }
    const t = setTimeout(() => setCount(n => Math.min(total, n + 1)), count === 0 ? 2200 : 1300);
    return () => clearTimeout(t);
  }, [count]);
  const qs = S.q || {}; const st = qs[c.question.id];
  const solved = qDone(st);
  useEffect(() => { if (solved && !S.done) { ctx.setS(p => ({ ...p, done: true })); } }, [solved]);
  const statusPanel = (
    <div className={cx('ln-status', (S.seen || reduced) && 'is-static')} role="status" aria-label="Chrono Compass status">
      <div className="ln-status-main">
        <div className="ln-status-h"><TiIcon name="compass" size={15} /> Chrono Compass</div>
        <ul>{c.status.map((s, i) => <li key={s.id} className={cx('ln-status-row', `is-${s.state}`)} style={{ '--i': i }}><i aria-hidden="true" /> <span>{s.label}</span> <b>{s.state.toUpperCase()}</b></li>)}</ul>
      </div>
      <div className="ln-error">
        <div className="ln-error-t"><TiIcon name="alert" size={16} /> {c.error.title}</div>
        {c.error.lines.map((l, i) => <p key={i} style={{ '--i': i }}>&gt; {l}</p>)}
      </div>
    </div>
  );
  return (
    <div className="ti-l02 ti-l03 ln-brief">
      <header className="tw-brief-head">
        <div className="ti-eyebrow">{c.kicker}</div>
        <h1 className="ti-cover-title tw-brief-title">{screen.title}</h1>
        <p className="ti-cover-sub">{c.subtitle}</p>
        <Uk show={ctx.showUk} block>{c.subtitleUk}</Uk>
      </header>
      {c.backdrop.photo ? (
        <>
          <figure className="ln-hero ln-photo-hero" role="img" aria-label={c.backdrop.alt}>
            <LnCompassPhoto broken={c.backdrop.photo} phase="broken" fallback={<LnCompassArt simple={false} continuous={false} phase="broken" />} />
          </figure>
          <div className="ln-status-below">{statusPanel}</div>
        </>
      ) : (
        <LnHero backdrop={c.backdrop} className="ln-brief-hero" overlay={statusPanel}>
          <LnCompassArt simple={false} continuous={false} phase="broken" />
        </LnHero>
      )}
      <div className="ln-brief-row">
        <div className="ln-brief-talk">
          <LnDialogue lines={c.dialogue} count={count} showUk={ctx.showUk} />
          {count < total && <button type="button" className="ti-link" onClick={() => setCount(total)}>Show all lines</button>}
        </div>
        <div className="ln-brief-task">
          <div className="ln-ex2">
            {c.examples.map(e => (
              <p key={e.id} className="ln-ex2-row"><span className="ln-ex2-k">{e.id}</span> <span><LnSentence text={e.text} verb={e.verb} marker={e.marker} lens={solved ? e.lens : null} showVerb={solved} showMarker={solved} /> <SpeakButton text={e.text} /><Uk show={ctx.showUk} block>{e.uk}</Uk></span>{solved && <LnLensTag lens={e.lens} small />}</p>
            ))}
          </div>
          <LnChoice q={c.question} st={st} reveal={ctx.revealAnswers} hideExpl={ctx.hideExplanation} showUk={ctx.showUk}
            onChange={(v) => setNested(ctx, 'q', c.question.id, v)}
            onFirst={(ok) => ctx.onResult({ correct: ok, score: ok ? 1 : 0, exercise: { id: 'briefing-b1', tags: { skill: 'understanding', world: 'present', pair: lnPair('present') } } })} />
          {(solved || ctx.teacherMode) && (
            <div className="ln-mission-go">
              <p className="ln-mission-t"><TiIcon name="flag" size={16} /> {c.mission}<Uk show={ctx.showUk} block>{c.missionUk}</Uk></p>
              <div className="ti-ex-actions">
                <TiButton variant="primary" size="lg" icon="wrench" onClick={() => { twPlay('portal'); ctx.next(); }}>{c.cta}</TiButton>
                <TwSoundToggle />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ═══ 02 · One Action. Two Views. ══════════════════════════════ */
function LnViewPanel({ p, marks, showUk, reveal }) {
  const [failed, setFailed] = useState(false);
  return (
    <figure className={cx('ln-view', `is-${p.lens}`)}>
      <div className="ln-view-media">
        {p.image && !failed ? <LnPhotoScene src={p.image} alt={p.alt} lens={p.lens} fx="study" onFail={() => setFailed(true)} /> : <div className="ln-view-art" role="img" aria-label={p.alt}><LnRoomArt lens={p.lens} /></div>}
        <LnLensFrame lens={p.lens} label={p.label} />
        {p.lens === 'simple' && <LnWeek days={[1, 1, 1, 1, 1, 1, 1]} label="every day" cycle />}
        <span className="ln-view-k">{p.id}</span>
      </div>
      <figcaption>
        <p className="ln-view-sent"><LnSentence text={p.text} verb={p.verb} marker={p.marker} lens={reveal ? p.lens : null} showVerb={marks.verb} showMarker={marks.marker} /> <SpeakButton text={p.text} /></p>
        <Uk show={showUk} block>{p.uk}</Uk>
        <p className="ln-view-cap">{p.caption}<Uk show={showUk}>{` · ${p.captionUk}`}</Uk></p>
      </figcaption>
    </figure>
  );
}
function ScreenLnViews({ screen, ctx }) {
  const c = screen.content;
  const S = ctx.sstate; const qs = S.q || {};
  const questions = c.questions.map(q => q.panelOptions ? { ...q, options: c.panels.map(p => ({ id: p.id, key: p.id, text: p.text })) } : q);
  const allDone = questions.every(q => qDone(qs[q.id]));
  useEffect(() => { if (allDone && !S.done) ctx.setS(p => ({ ...p, done: true })); }, [allDone]);
  const marks = (pid) => {
    const m = { verb: false, marker: false };
    questions.forEach(q => { if (qDone(qs[q.id])) (q.highlight || []).forEach(([id, part]) => { if (id === pid) m[part] = true; }); });
    return m;
  };
  return (
    <div className="ti-l02 ti-l03 ln-views">
      <DHead kicker={c.kicker} title={screen.title} subtitle={c.subtitle} uk={c.subtitleUk} showUk={ctx.showUk} />
      <div className="ln-views-split">
        {c.panels.map(p => <LnViewPanel key={p.id} p={p} marks={marks(p.id)} showUk={ctx.showUk} reveal={!!S.rev} />)}
      </div>
      <LnQuestionSeq ctx={ctx} items={questions} idPrefix="views-" tags={() => ({ world: 'present', pair: lnPair('present') })} />
      {(allDone || ctx.teacherMode) && (
        <>
          <DiscoveryBanner title={c.discovery.title} text={c.discovery.text} uk={c.discovery.uk} showUk={ctx.showUk} icon="aperture" />
          {!S.rev ? (
            <div className="ti-ex-actions ti-center"><TiButton variant="primary" icon="unlock" onClick={() => { ctx.setS(p => ({ ...p, rev: true })); twPlay('ok'); }}>Name the two views</TiButton></div>
          ) : (
            <>
              <div className="ln-reveal2">
                {c.reveal.map(r => (
                  <div key={r.lens} className={cx('ln-reveal', `is-${r.lens}`)}>
                    <LnLensTag lens={r.lens} />
                    <p className="ln-reveal-eq"><strong>{r.name}</strong> = {r.text}<Uk show={ctx.showUk}>{` · ${r.uk}`}</Uk></p>
                    <p className="ln-reveal-ex">“{r.example}”</p>
                  </div>
                ))}
              </div>
              <p className="ln-note"><TiIcon name="hint" size={14} /> {c.revealNote}<Uk show={ctx.showUk} block>{c.revealNoteUk}</Uk></p>
              <div className="ti-ex-actions ti-center"><TiButton variant="primary" iconRight="next" onClick={ctx.next}>Continue</TiButton></div>
            </>
          )}
        </>
      )}
    </div>
  );
}

/* ═══ 03 · The Lens Switch ═════════════════════════════════════ */
function LnSceneView({ sc, lens }) {
  const [failed, setFailed] = useState(false);
  const f = sc[lens];
  const src = (sc.images && sc.images[lens]) || sc.image;
  return (
    <figure className={cx('ln-sceneview', `is-${lens}`)}>
      {src && !failed ? <LnPhotoScene src={src} alt={`${sc.name}: ${f.text}`} lens={lens} fx={sc.id} onFail={() => setFailed(true)} />
        : <div className="ln-view-art" role="img" aria-label={`${sc.name}, ${sc.activity}. ${lens === 'simple' ? 'A still photo with a weekly pattern.' : 'A moving video: the action is in progress.'}`}><LnActivityArt scene={sc.id} lens={lens} /></div>}
      <LnLensFrame lens={lens} label={lens === 'simple' ? 'Photo · the whole pattern' : 'Video · in progress'} />
      {lens === 'simple' && <LnWeek days={f.days} label={f.pattern} cycle />}
    </figure>
  );
}
function ScreenLnSwitch({ screen, ctx }) {
  const c = screen.content;
  const S = ctx.sstate;
  const steps = useScreenSteps(ctx, 3);
  const sceneId = S.scene || c.scenes[0].id;
  const sc = c.scenes.find(s => s.id === sceneId) || c.scenes[0];
  const lenses = S.lens || {}; const tried = S.tried || {};
  const lens = lenses[sc.id] || 'simple';
  const f = sc[lens];
  useEffect(() => { if (!(tried[sc.id] || []).includes(lens)) ctx.setS(p => ({ ...p, tried: { ...(p.tried || {}), [sc.id]: [...((p.tried || {})[sc.id] || []), lens] } })); }, [sc.id, lens]);
  const setLens = (k) => { if (k !== lens) twPlay('spin'); ctx.setS(p => ({ ...p, lens: { ...(p.lens || {}), [sc.id]: k } })); };
  const full = (id) => ((tried[id] || []).length >= 2);
  const allTried = c.scenes.every(s => full(s.id));
  const qs = S.q || {}; const qDoneAll = c.questions.every(q => qDone(qs[q.id]));
  useEffect(() => { if (qDoneAll && !S.done) ctx.setS(p => ({ ...p, done: true })); }, [qDoneAll]);
  const sceneRefs = useRef([]);
  const sIdx = c.scenes.findIndex(s => s.id === sc.id);
  const onSceneKeys = (e) => {
    const d = (e.key === 'ArrowRight' || e.key === 'ArrowDown') ? 1 : (e.key === 'ArrowLeft' || e.key === 'ArrowUp') ? -1 : 0;
    if (!d) return; e.preventDefault(); const n = clamp(sIdx + d, 0, c.scenes.length - 1); ctx.setS(p => ({ ...p, scene: c.scenes[n].id })); sceneRefs.current[n] && sceneRefs.current[n].focus();
  };
  const careful = (
    <div className="ln-careful">
      <div className="ln-careful-t"><TiIcon name="alert" size={16} /> {c.careful.title}<Uk show={ctx.showUk}>{` · ${c.careful.titleUk}`}</Uk></div>
      {c.careful.points.map((p, i) => <p key={i}><LnLensTag lens={p.lens} small /> {p.en}<Uk show={ctx.showUk} block>{p.uk}</Uk></p>)}
    </div>
  );
  return (
    <div className="ti-l02 ti-l03 ln-switchscr">
      <DHead kicker={c.kicker} title={screen.title} subtitle={c.subtitle} uk={c.subtitleUk} showUk={ctx.showUk} />
      <DSteps steps={['Switch the lenses', 'Discovery challenge', 'Lenses recovered']} cur={steps.cur} reached={steps.reached} onPick={steps.go} />
      {steps.cur === 0 && (
        <>
          <div className="ln-scenes" role="radiogroup" aria-label="Choose a scene" onKeyDown={onSceneKeys}>
            {c.scenes.map((s, i) => (
              <button key={s.id} ref={el => (sceneRefs.current[i] = el)} type="button" role="radio" aria-checked={s.id === sc.id} tabIndex={s.id === sc.id ? 0 : -1}
                className={cx('ln-scene-btn', s.id === sc.id && 'is-on', full(s.id) && 'is-full')} onClick={() => ctx.setS(p => ({ ...p, scene: s.id }))}>
                <TiIcon name={s.icon} size={18} /> <span><strong>{s.name}</strong><small>{s.activity}</small></span>
                <span className="ln-scene-st" aria-label={full(s.id) ? 'both lenses tried' : `${(tried[s.id] || []).length} of 2 lenses tried`}>{LN_LENSES.map(l => <i key={l.key} className={cx(`is-${l.key}`, (tried[s.id] || []).includes(l.key) && 'is-on')} />)}</span>
              </button>
            ))}
          </div>
          <div className="ln-switch-stage">
            <div className="ln-switch-view">
              <LnSceneView sc={sc} lens={lens} key={`${sc.id}-${lens}`} />
            </div>
            <div className={cx('ln-switch-panel', `is-${lens}`)}>
              <p className="ti-instructions">{c.instructions}<Uk show={ctx.showUk} block>{c.instructionsUk}</Uk></p>
              <LnLensSwitch value={lens} onChange={setLens} size="lg" seen={tried[sc.id] || []} label={`Lens for ${sc.name}`} />
              <div className="ln-active" aria-live="polite" key={`${sc.id}-${lens}`}>
                <div className="ln-active-h">Active lens: <LnLensTag lens={lens} /></div>
                <p className="ln-active-sent"><LnSentence text={f.text} verb={f.verb} marker={f.marker} lens={lens} /> <SpeakButton text={f.text} /></p>
                <Uk show={ctx.showUk} block>{f.uk}</Uk>
                <p className="ln-active-mean"><TiIcon name="sparkles" size={15} /> {f.meaning}<Uk show={ctx.showUk} block>{f.meaningUk}</Uk></p>
              </div>
            </div>
          </div>
          <div className={cx('ln-tl', `is-${lens}`)}><Timeline spec={f.timeline} label={lens === 'simple' ? 'Simple: the whole pattern' : 'Continuous: in progress around now'} key={`${sc.id}-${lens}`} /></div>
          {allTried && careful}
          <div className="ti-ex-actions tw-foot">
            <span className="ti-muted" aria-live="polite">{allTried ? 'Both lenses tested in all three scenes.' : `Scenes tested with both lenses: ${c.scenes.filter(s => full(s.id)).length} / ${c.scenes.length}`}</span>
            <TiButton variant="primary" iconRight="right" disabled={!allTried && !ctx.teacherMode} onClick={() => steps.go(1)}>Discovery challenge</TiButton>
          </div>
        </>
      )}
      {steps.cur === 1 && (
        <div className="ln-qstack">
          {c.questions.map((q, i) => (
            <LnChoice key={q.id} q={q} number={i + 1} compact st={qs[q.id]} reveal={ctx.revealAnswers} hideExpl={ctx.hideExplanation} showUk={ctx.showUk}
              onChange={(v) => setNested(ctx, 'q', q.id, v)}
              onFirst={(ok) => ctx.onResult({ correct: ok, score: ok ? 1 : 0, exercise: { id: `switch-${q.id}`, tags: { skill: 'understanding', aspect: i === 0 ? 'simple' : 'continuous' } } })} />
          ))}
          {careful}
          {(qDoneAll || ctx.teacherMode) && <div className="ti-ex-actions ti-center"><TiButton variant="primary" icon="sparkles" onClick={() => { steps.go(2); twPlay('win'); }}>Recover the lenses</TiButton></div>}
        </div>
      )}
      {steps.cur === 2 && (
        <div className="ln-recovered">
          {c.recovered.images && c.recovered.images.restored
            ? <div className="ln-recovered-art is-photo" role="img" aria-label="The Chrono Compass is repaired: the Simple Lens glows gold and the Continuous Lens glows blue."><LnCompassPhoto broken={c.recovered.images.broken} restored={c.recovered.images.restored} phase="restoring" fallback={<LnCompassArt simple continuous phase="restoring" />} /></div>
            : <div className="ln-recovered-art"><LnCompassArt simple continuous phase="restoring" /></div>}
          <div className="ln-recovered-txt" role="status">
            <div className="ti-eyebrow"><TiIcon name="check" size={15} /> Status update</div>
            <h3 className="ln-big">{c.recovered.title}</h3>
            <div className="ln-recovered-tags"><LnLensTag lens="simple" /> <LnLensTag lens="continuous" /></div>
            <p className="ln-recovered-next"><TiIcon name="flag" size={16} /> {c.recovered.next}<Uk show={ctx.showUk} block>{c.recovered.nextUk}</Uk></p>
            {!qDoneAll && <p className="ti-muted">Answer the two discovery questions to complete this screen.</p>}
            <div className="ti-ex-actions"><TiButton variant="primary" iconRight="next" onClick={ctx.next}>Enter the Present World</TiButton></div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ═══ 04–06 · Time World screens (Present / Past / Future) ════════ */
function LnPairs({ ex, scanned = [], onScan, showUk }) {
  return (
    <div className="ln-pairs">
      <p className="ti-instructions">{ex.instructions}<Uk show={showUk} block>{ex.instructionsUk}</Uk></p>
      <div className="ln-pairs-cols">
        {['simple', 'continuous'].map(k => (
          <div key={k} className={cx('ln-pairs-col', `is-${k}`)}>
            <div className="ln-pairs-h"><LnLensTag lens={k} /></div>
            {ex[k].map(it => {
              const on = scanned.includes(it.id);
              return (
                <button key={it.id} type="button" className={cx('ln-pcard', `is-${k}`, on && 'is-on')} aria-expanded={on} onClick={() => onScan(it.id)}>
                  <span className="ln-pcard-s"><LnSentence text={it.text} verb={it.verb} marker={it.marker} lens={on ? k : null} showVerb={on} showMarker={on} /></span>
                  {on ? <span className="ln-pcard-tag"><TiIcon name="aperture" size={14} /> {it.tag}<Uk show={showUk}>{` · ${it.tagUk}`}</Uk></span>
                    : <span className="ln-pcard-scan"><TiIcon name="search" size={14} /> Scan</span>}
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
function ScreenLnWorld({ screen, ctx }) {
  const c = screen.content;
  const S = ctx.sstate;
  const w = c.world; const ex = c.explore;
  const steps = useScreenSteps(ctx, 4);
  const qs = S.q || {}; const sc = S.sc || {};
  const discDone = c.discover.every(q => qDone(qs[q.id]));
  const scanDone = c.scanner.items.every(q => qDone(sc[q.id]));
  const explored = !!S.explored;
  const markExplored = () => { if (!S.explored) ctx.setS(p => ({ ...p, explored: true })); };
  useEffect(() => { if (scanDone && !S.done) ctx.setS(p => ({ ...p, done: true })); }, [scanDone]);
  // Explore-стан для кожного типу
  const scanned = S.scanned || [];
  useEffect(() => { if (ex.kind === 'pairs' && scanned.length >= ex.simple.length + ex.continuous.length) markExplored(); }, [scanned.length]);
  const phase = S.phase || 0;
  useEffect(() => { if (ex.kind === 'memory' && phase >= 3) markExplored(); }, [phase]);
  const seenSlots = S.slots || [];
  useEffect(() => { if (ex.kind === 'schedule' && seenSlots.length >= ex.slots.length) markExplored(); }, [seenSlots.length]);
  const tags = (q) => ({ world: w, aspect: q.lens, pair: lnPair(w) });
  return (
    <div className={cx('ti-l02 ti-l03 ln-world', `is-${w}`)}>
      <DHead kicker={c.kicker} title={screen.title} subtitle={c.subtitle} showUk={ctx.showUk} />
      <TwScene scene={c.scene} className="ln-banner" />
      <TwAlexLine line={c.alexLine} showUk={ctx.showUk} />
      <DSteps steps={['Explore', 'Discover', 'Lens Scanner', 'Grammar']} cur={steps.cur} reached={steps.reached} onPick={steps.go} />
      {steps.cur === 0 && (
        <>
          {ex.kind === 'pairs' && <LnPairs ex={ex} scanned={scanned} showUk={ctx.showUk} onScan={(id) => ctx.setS(p => ({ ...p, scanned: (p.scanned || []).includes(id) ? p.scanned : [...(p.scanned || []), id] }))} />}
          {ex.kind === 'memory' && <LnMemory ex={ex} phase={phase} setPhase={(n) => ctx.setS(p => ({ ...p, phase: n }))} showUk={ctx.showUk} />}
          {ex.kind === 'schedule' && <LnSchedule ex={ex} sel={S.slot} seen={seenSlots} showUk={ctx.showUk} onSel={(id) => ctx.setS(p => ({ ...p, slot: id, slots: (p.slots || []).includes(id) ? p.slots : [...(p.slots || []), id] }))} />}
          <div className="ti-ex-actions tw-foot">
            <span className="ti-muted" aria-live="polite">{explored ? 'Explored. The discovery questions are unlocked.'
              : ex.kind === 'pairs' ? `Scanned: ${scanned.length} / ${ex.simple.length + ex.continuous.length}`
              : ex.kind === 'memory' ? 'Watch the whole memory (all three steps).' : `Times checked: ${seenSlots.length} / ${ex.slots.length}`}</span>
            <TiButton variant="primary" iconRight="right" disabled={!explored && !ctx.teacherMode} onClick={() => steps.go(1)}>Discover</TiButton>
          </div>
        </>
      )}
      {steps.cur === 1 && (
        <>
          <LnQuestionSeq ctx={ctx} items={c.discover} idPrefix={`${w}-`} tags={() => ({ world: w, pair: lnPair(w) })} />
          {(discDone || ctx.teacherMode) && <div className="ti-ex-actions ti-center"><TiButton variant="primary" iconRight="right" onClick={() => steps.go(2)}>Open the {c.scanner.title}</TiButton></div>}
        </>
      )}
      {steps.cur === 2 && (
        <>
          <h3 className="ti-h3 ln-scan-h"><TiIcon name="aperture" size={18} /> {c.scanner.title}</h3>
          <LnQuestionSeq ctx={ctx} items={c.scanner.items} stateKey="sc" idPrefix={`${w}-`} tags={tags} label="Item" />
          {(scanDone || ctx.teacherMode) && <div className="ti-ex-actions ti-center"><TiButton variant="primary" icon="book" onClick={() => steps.go(3)}>Grammar</TiButton></div>}
        </>
      )}
      {steps.cur === 3 && (
        <>
          {!S.gram ? (
            <LnLocked text={`Talk first: what’s the difference between the two lenses in the ${twWorld(w).label} World? Then reveal the grammar.`}
              uk="Спершу обговоріть: у чому різниця між двома лінзами в цьому світі? Потім відкрийте граматику." showUk={ctx.showUk}
              button="Reveal grammar" onOpen={() => { ctx.setS(p => ({ ...p, gram: true })); twPlay('ok'); }} />
          ) : (
            <>
              <LnGrammarCards grammar={c.grammar} world={w} showUk={ctx.showUk} />
              <p className="ln-note"><TiIcon name="hint" size={14} /> The meaning comes first; the form is how English shows it.<Uk show={ctx.showUk}> · Спершу значення, а форма — це те, як англійська його показує.</Uk></p>
            </>
          )}
          {c.nuance && (
            <div className="ln-nuance">
              <div className="ln-nuance-t"><TiIcon name="alert" size={15} /> Important nuance</div>
              {c.nuance.map((n, i) => <p key={i}><LnLensTag lens={n.lens} small /> {n.en}<Uk show={ctx.showUk} block>{n.uk}</Uk></p>)}
            </div>
          )}
          {c.connected && S.gram && (
            <div className="ln-connected" role="status">
              <div className="ln-connected-row">{TW_WORLDS.map((x, i) => <React.Fragment key={x.key}>{i > 0 && <span className="ln-link-line" aria-hidden="true" />}<span className={cx('ln-portal', `is-${x.key}`)}>{x.label}</span></React.Fragment>)}</div>
              <h3 className="ln-big">{c.connected.title}</h3>
              <p>{c.connected.text}<Uk show={ctx.showUk} block>{c.connected.uk}</Uk></p>
            </div>
          )}
          {!scanDone && <p className="ti-muted">Finish the {c.scanner.title} to complete this screen.</p>}
          <div className="ti-ex-actions ti-center"><TiButton variant="primary" iconRight="next" onClick={ctx.next}>Continue</TiButton></div>
        </>
      )}
      <LnNotebook ctx={ctx} />
    </div>
  );
}

/* ═══ 07 · The Six Perspectives Lab ════════════════════════════ */
function LnCompare({ world, forms, showUk }) {
  return (
    <div className="ln-compare" aria-label={`Compare both lenses in the ${twWorld(world).label} World`}>
      {LN_LENSES.map(l => {
        const f = forms[LN_CELL(world, l.key)];
        return (
          <div key={l.key} className={cx('ln-compare-col', `is-${l.key}`)}>
            <div className="ln-compare-h"><LnLensTag lens={l.key} /> <strong>{f.name}</strong></div>
            <p className="ln-compare-s"><LnSentence text={f.text} verb={f.verb} marker={f.marker} lens={l.key} /></p>
            <div className={cx('ln-tl', `is-${l.key}`)}><Timeline spec={f.timeline} compact /></div>
            <p className="ln-compare-m">{f.meaning}<Uk show={showUk} block>{f.meaningUk}</Uk></p>
          </div>
        );
      })}
    </div>
  );
}
function ScreenLnLab({ screen, ctx }) {
  const c = screen.content;
  const S = ctx.sstate;
  const world = S.world || 'present'; const lens = S.lens || 'simple';
  const id = LN_CELL(world, lens); const f = c.forms[id];
  const explored = S.explored || [];
  useEffect(() => { if (!(S.explored || []).includes(id)) ctx.setS(p => ({ ...p, explored: [...(p.explored || []), id] })); }, [id, explored.length]);
  const set = (patch) => ctx.setS(p => ({ ...p, ...patch, mfb: null }));
  const changeWorld = (k) => { if (k !== world) twPlay('spin'); set({ world: k }); };
  const changeLens = (k) => { if (k !== lens) twPlay('spin'); set({ lens: k }); };
  const m = S.m || {};
  const cur = c.mission.find(t => !(m[t.id] || {}).done);
  const missionDone = !cur;
  useEffect(() => { if (missionDone && !S.done) ctx.setS(p => ({ ...p, done: true })); }, [missionDone]);
  const lockIn = () => {
    if (!cur) return;
    const okW = world === cur.world, okL = lens === cur.lens; const ok = okW && okL;
    const prev = m[cur.id] || {};
    if (!prev.tries) ctx.onResult({ correct: ok, score: ok ? 1 : 0, exercise: { id: `lab-${cur.id}`, tags: { skill: 'understanding', world: cur.world, aspect: cur.lens, pair: lnPair(cur.world) } } });
    let msg;
    if (ok) msg = { ok: true, en: `Locked! ${f.name}: “${f.text}”`, uk: `Зафіксовано! ${f.name}.` };
    else if (okW) msg = { en: `Right Time World. Now check the lens: ${cur.lens === 'continuous' ? 'is the action in progress?' : 'is it a habit, fact or whole event?'}`, uk: `Світ часу правильний. Тепер перевір лінзу.` };
    else if (okL) msg = { en: `Right lens! Now check the Time World: ${cur.prompt.replace(/^Show /, '')}`, uk: 'Лінза правильна! Тепер перевір світ часу.' };
    else msg = { en: 'Check both controls: first the Time World (WHEN?), then the lens (HOW do we see it?).', uk: 'Перевір обидва перемикачі: спершу світ часу (КОЛИ?), потім лінзу (ЯК ми бачимо дію?).' };
    ctx.setS(p => ({ ...p, mfb: msg, m: { ...(p.m || {}), [cur.id]: { tries: (prev.tries || 0) + 1, done: ok || prev.done } } }));
    twPlay(ok ? 'win' : 'soft');
  };
  const ukOn = S.ukOn || ctx.showUk;
  const worldImg = (c.worlds || {})[world] || {};
  const visitedWorlds = TW_WORLDS.map(x => x.key).filter(k => explored.some(e => e.startsWith(k + '-')));
  return (
    <div className={cx('ti-l02 ti-l03 ln-lab', `at-${lens}`)}>
      <DHead kicker={c.kicker} title={screen.title} subtitle={c.subtitle} uk={c.subtitleUk} showUk={ctx.showUk} />
      <p className="ti-instructions">{c.instructions}<Uk show={ctx.showUk} block>{c.instructionsUk}</Uk></p>
      <div className="ln-lab-grid">
        <div className="ln-lab-view">
          <TwScene scene={{ kind: 'mini', world, image: worldImg.image, alt: worldImg.alt, badge: `${twWorld(world).label} World` }} key={world}>
            <LnLensFrame lens={lens} label={f.focus} />
          </TwScene>
          <div className={cx('ln-lab-out', `is-${lens}`)} aria-live="polite" key={id}>
            <div className="ln-lab-name"><span className={cx('tw-wtag', `is-${world}`)}>{twWorld(world).label}</span><span className="ln-plus" aria-hidden="true">+</span><LnLensTag lens={lens} /><span className="ln-eq" aria-hidden="true">=</span><strong>{f.name}</strong></div>
            <p className="ln-lab-sent"><LnSentence text={f.text} verb={f.verb} marker={f.marker} lens={lens} /> <SpeakButton text={f.text} /></p>
            <p className="ln-lab-mean"><TiIcon name="sparkles" size={15} /> {f.meaning}</p>
            {ukOn && <p className="ti-uk ti-uk-line is-block" lang="uk">{f.uk} — {f.meaningUk}</p>}
            {S.gram && <p className="ln-lab-form"><TiIcon name="book" size={15} /> <span>Structure:</span> <code>{f.structure}</code></p>}
          </div>
        </div>
        <div className="ln-lab-ctrl">
          <div className="ln-ctrl-label">Control 1 · Time World <small>WHEN?</small></div>
          <TwCompass value={world} onChange={changeWorld} visited={visitedWorlds} label="Control 1: Time World" small />
          <div className="ln-ctrl-label">Control 2 · Perspective <small>HOW do we see it?</small></div>
          <LnLensSwitch value={lens} onChange={changeLens} label="Control 2: Perspective" />
          <div className="ln-lab-tools">
            <TiButton size="sm" icon="book" aria-pressed={!!S.gram} onClick={() => ctx.setS(p => ({ ...p, gram: !p.gram }))}>{S.gram ? 'Hide Grammar' : 'Show Grammar'}</TiButton>
            <TiButton size="sm" aria-pressed={!!S.ukOn} onClick={() => ctx.setS(p => ({ ...p, ukOn: !p.ukOn }))}><b className="ti-uk-flag" aria-hidden="true">UA</b> Explain in Ukrainian</TiButton>
            <TiButton size="sm" icon="layers" aria-pressed={!!S.compare} onClick={() => ctx.setS(p => ({ ...p, compare: !p.compare }))}>Compare Both Lenses</TiButton>
            <TiButton size="sm" icon="refresh" onClick={() => ctx.setS(p => ({ ...p, world: 'present', lens: 'simple', explored: [], compare: false, gram: false, ukOn: false, mfb: null }))}>Reset Laboratory</TiButton>
          </div>
          <div className="ln-ctrl-label">Explored <small>{new Set(explored).size} / 6</small></div>
          <LnMatrix forms={c.forms} explored={explored} current={id} onPick={(w2, l2) => set({ world: w2, lens: l2 })} />
        </div>
      </div>
      <section className="ln-mission" aria-labelledby="ln-mission-h">
        <div className="ln-mission-top">
          <h3 id="ln-mission-h" className="ti-h3"><TiIcon name="target" size={17} /> Mini mission</h3>
          <div className="ln-mission-dots" aria-label={`${c.mission.filter(t => (m[t.id] || {}).done).length} of ${c.mission.length} done`}>{c.mission.map(t => <span key={t.id} className={cx('ti-qdot', (m[t.id] || {}).done && 'is-done', cur && cur.id === t.id && 'is-on')} />)}</div>
        </div>
        {cur ? (
          <>
            <p className="ln-mission-q">{cur.prompt}<Uk show={ctx.showUk} block>{cur.promptUk}</Uk></p>
            <p className="ti-muted">Set both controls above, then lock in.</p>
            <div className="ti-ex-actions">
              <TiButton variant="primary" icon="target" onClick={lockIn}>Lock in: {f.name}</TiButton>
              {ctx.revealAnswers && <span className="ln-answer-note"><TiIcon name="eye" size={14} /> Answer: {twWorld(cur.world).label} + {lnLens(cur.lens).label}</span>}
            </div>
          </>
        ) : <p className="ln-mission-q"><TiIcon name="check" size={16} /> Mission complete: all three perspectives found.</p>}
        <div aria-live="polite">
          {S.mfb && <div className={cx('ti-feedback', S.mfb.ok ? 'is-good' : 'is-mid')}><div className="ti-feedback-title"><TiIcon name={S.mfb.ok ? 'check' : 'refresh'} size={16} /> {S.mfb.en}</div><Uk show={ctx.showUk} block>{S.mfb.uk}</Uk></div>}
        </div>
      </section>
      <div className={cx('ln-tl', `is-${lens}`)}><Timeline spec={f.timeline} label={`${f.name}: ${f.meaning}`} key={id} /></div>
      {S.compare && <LnCompare world={world} forms={c.forms} showUk={ukOn} />}
      {missionDone && (
        <>
          <DiscoveryBanner title={c.aha.title} text={c.aha.text} uk={c.aha.uk} showUk={ctx.showUk} icon="compass" />
          <div className="ln-formula" aria-label="Time World plus Lens equals Tense"><span className="ln-portal is-present">Time World</span><span>+</span><span className="ln-tag is-simple"><TiIcon name="camera" size={14} /> / <TiIcon name="video" size={14} /> Lens</span><span>=</span><strong>Tense</strong></div>
          <div className="ti-ex-actions ti-center"><TiButton variant="primary" iconRight="next" onClick={ctx.next}>Continue</TiButton></div>
        </>
      )}
      <LnNotebook ctx={ctx} />
    </div>
  );
}

/* ═══ 08 · Context Detective ═══════════════════════════════════ */
function ScreenLnDetective({ screen, ctx }) {
  const c = screen.content;
  const S = ctx.sstate; const qs = S.q || {};
  const cards = c.cards;
  const firstOpen = cards.findIndex(k => !qDone(qs[k.id]));
  const [view, setView] = useState(firstOpen < 0 ? 0 : firstOpen);
  const card = cards[view];
  const allDone = cards.every(k => qDone(qs[k.id]));
  useEffect(() => { if (allDone && !S.done) ctx.setS(p => ({ ...p, done: true })); }, [allDone]);
  const fin = qDone(qs[card.id]);
  const q = { ...card, text: null };
  const nextOpen = cards.findIndex((k, i) => i !== view && !qDone(qs[k.id]));
  return (
    <div className="ti-l02 ti-l03 ln-detective">
      <DHead kicker={c.kicker} title={screen.title} subtitle={c.subtitle} uk={c.subtitleUk} showUk={ctx.showUk} />
      <TwAlexLine line={c.alexLine} showUk={ctx.showUk} />
      <div className="ln-det-grid">
        <article className={cx('ln-case', fin && 'is-solved')} key={card.id} aria-labelledby={`ln-case-${card.id}`}>
          <div className="ln-case-top"><span className="ln-case-no">Case file {view + 1} / {cards.length}</span>{fin && <span className="ln-case-stamp">Solved</span>}</div>
          <h3 id={`ln-case-${card.id}`} className="ln-case-title">{card.title}</h3>
          <p className="ln-case-sit">“<LnSentence text={card.situation} verb={card.verb} marker={card.marker} lens={fin ? (card.lensOptions ? card.answer : null) : null} showVerb={fin} showMarker={fin} />” <SpeakButton text={card.situation} /></p>
          <Uk show={ctx.showUk} block>{card.uk}</Uk>
          <LnChoice q={q} st={qs[card.id]} reveal={ctx.revealAnswers} hideExpl={ctx.hideExplanation} showUk={ctx.showUk} lensOptions={card.lensOptions} compact
            onChange={(v) => { setNested(ctx, 'q', card.id, v); if (v.solved) twPlay('ok'); }}
            onFirst={(ok) => ctx.onResult({ correct: ok, score: ok ? 1 : 0, exercise: { id: `detective-${card.id}`, tags: { skill: 'understanding' } } })} />
          <div className="ti-ex-actions">
            {view > 0 && <TiButton size="sm" icon="left" onClick={() => setView(view - 1)}>Previous file</TiButton>}
            {fin && nextOpen >= 0 && <TiButton size="sm" variant="primary" iconRight="right" onClick={() => setView(nextOpen)}>Next case file</TiButton>}
            {!fin && ctx.teacherMode && view < cards.length - 1 && <TiButton size="sm" iconRight="right" onClick={() => setView(view + 1)}>Skip (teacher)</TiButton>}
          </div>
        </article>
        <aside className="ln-board" aria-label="Investigation board">
          <div className="ln-board-h"><TiIcon name="pin" size={15} /> Investigation board <small>{cards.filter(k => qDone(qs[k.id])).length} / {cards.length} clues</small></div>
          <ol className="ln-clues">
            {cards.map((k, i) => {
              const ok = qDone(qs[k.id]);
              return (
                <li key={k.id}>
                  <button type="button" className={cx('ln-clue', ok && 'is-found', i === view && 'is-on')} onClick={() => setView(i)} aria-current={i === view ? 'true' : undefined} style={{ '--r': `${((i * 37) % 7) - 3}deg` }}>
                    <span className="ln-clue-n">{i + 1}</span>
                    <span className="ln-clue-t">{ok ? k.clue : k.title}</span>
                    {!ok && <TiIcon name="lock" size={13} />}
                  </button>
                </li>
              );
            })}
          </ol>
        </aside>
      </div>
      {allDone && (
        <section className="ln-final-clue">
          <div className="ti-eyebrow"><TiIcon name="search" size={15} /> {c.finalClue.title}<Uk show={ctx.showUk}>{` · ${c.finalClue.titleUk}`}</Uk></div>
          <p className="ln-final-clue-t">{c.finalClue.text}<Uk show={ctx.showUk} block>{c.finalClue.uk}</Uk></p>
          <div className="ln-counter">
            {c.finalClue.examples.map((e, i) => (
              <div key={i} className={cx('ln-counter-ex', `is-${e.lens}`)}>
                <LnLensTag lens={e.lens} small />
                <p>“<LnSentence text={e.text} verb={e.verb} marker={e.marker} lens={e.lens} />” <SpeakButton text={e.text} /></p>
                <small>{e.note}<Uk show={ctx.showUk} block>{e.noteUk}</Uk></small>
              </div>
            ))}
          </div>
          <div className="ti-ex-actions ti-center"><TiButton variant="primary" iconRight="next" onClick={ctx.next}>Continue</TiButton></div>
        </section>
      )}
      <LnNotebook ctx={ctx} />
    </div>
  );
}

/* ═══ 09 · Repair the Timeline ═════════════════════════════════ */
function lnTokens(item) {
  const i = item.broken.indexOf(item.error);
  const words = (s) => s.split(/\s+/).filter(Boolean).map(t => ({ t }));
  return [...words(item.broken.slice(0, i)), ...item.error.split(/\s+/).map(t => ({ t, err: true })), ...words(item.broken.slice(i + item.error.length))];
}
function LnRepairItem({ item, st = {}, onChange, ctx, onFirst }) {
  const taps = st.taps || []; const tries = st.tries || [];
  const found = !!st.found;
  const solved = !!st.solved, revealed = !!st.revealed, finished = solved || revealed;
  const okFix = item.fixes.find(x => x.ok);
  const last = item.fixes.find(x => x.id === tries[tries.length - 1]);
  const wrongFix = tries.filter(t => t !== okFix.id).length;
  const tokens = useMemo(() => lnTokens(item), [item.id]);
  const tap = (k, tok) => {
    if (found) return;
    if (tok.err) { onChange({ ...st, found: true }); twPlay('ok'); }
    else { onChange({ ...st, taps: [...taps, k] }); twPlay('soft'); }
  };
  const fix = (x) => {
    if (finished || tries.includes(x.id)) return;
    if (!tries.length && onFirst) onFirst(!!x.ok);
    onChange({ ...st, tries: [...tries, x.id], solved: !!x.ok });
    twPlay(x.ok ? 'win' : 'soft');
  };
  const iErr = item.broken.indexOf(item.error);
  const iFix = item.correct.indexOf(okFix.text, Math.max(0, iErr - 2));
  return (
    <div className={cx('ln-repair-item', finished && 'is-fixed')}>
      <p className="ln-repair-ctx"><TiIcon name="target" size={14} /> {item.context}<Uk show={ctx.showUk} block>{item.contextUk}</Uk></p>
      {!finished ? (
        <>
          <div className="ln-step-label"><span>1</span> Find the error <small>— tap the part that is wrong</small></div>
          <p className="ln-tokens" role="group" aria-label="Broken sentence: choose the wrong part" data-ti-keys>
            {tokens.map((tok, k) => (
              <button key={k} type="button" className={cx('ln-token', tok.err && found && 'is-err', taps.includes(k) && 'is-ok-part', tok.err && (ctx.revealAnswers || st.showErr) && !found && 'is-hint')}
                aria-pressed={tok.err && found} disabled={found && !tok.err} onClick={() => tap(k, tok)}>{tok.t}</button>
            ))}
          </p>
          <div aria-live="polite">
            {!found && taps.length > 0 && <div className="ti-feedback is-mid"><div className="ti-feedback-title"><TiIcon name="refresh" size={16} /> That part is fine.</div><p>Look at the verb. Does it match the meaning above?</p><Uk show={ctx.showUk} block>Ця частина правильна. Подивися на дієслово: чи відповідає воно значенню?</Uk></div>}
          </div>
          {!found && taps.length >= 2 && <div className="ti-ex-actions"><TiButton size="sm" icon="eye" onClick={() => onChange({ ...st, found: true, showErr: true })}>Show me the error</TiButton></div>}
          {found && (
            <>
              <div className="ln-step-label"><span>2</span> Choose the repair <small>for “{item.error}”</small></div>
              <div className="ln-q-opts" role="group" aria-label={`Repair for ${item.error}`} data-ti-keys>
                {item.fixes.map(x => {
                  const chosen = tries.includes(x.id);
                  return <button key={x.id} type="button" disabled={chosen && !x.ok} className={cx('ti-option is-small ln-opt', chosen && (x.ok ? 'is-right' : 'is-wrong'), ctx.revealAnswers && x.ok && 'is-answer')} onClick={() => fix(x)}>
                    <span className="ti-option-text">{x.text}</span>{chosen && <span className="ti-sr-only">{x.ok ? ' — correct' : ' — not correct'}</span>}
                  </button>;
                })}
              </div>
              <div aria-live="polite">{last && !last.ok && <div className="ti-feedback is-mid"><div className="ti-feedback-title"><TiIcon name="refresh" size={16} /> Not quite.</div><p>{last.why}</p><Uk show={ctx.showUk} block>{last.whyUk}</Uk></div>}</div>
              {wrongFix >= 2 && <div className="ti-ex-actions"><TiButton size="sm" icon="eye" onClick={() => onChange({ ...st, revealed: true })}>Show answer</TiButton></div>}
            </>
          )}
        </>
      ) : (
        <div className="ln-repaired" role="status">
          <p className="ln-repaired-old" aria-label={`Broken: ${item.broken}`}><s>{item.broken}</s></p>
          <p className="ln-repaired-new">
            <TiIcon name="check" size={18} /> {iFix >= 0 ? <>{item.correct.slice(0, iFix)}<mark className={cx('ln-fixmark', `is-${item.lens}`)}>{okFix.text}</mark>{item.correct.slice(iFix + okFix.text.length)}</> : item.correct} <SpeakButton text={item.correct} />
          </p>
          {!ctx.hideExplanation && (
            <div className="ln-why">
              <span className={cx('tw-wtag', `is-${item.world}`)}>{twWorld(item.world).label} World</span>
              <LnLensTag lens={item.lens} small />
              <code>{item.structure}</code>
              <p>{item.why}<Uk show={ctx.showUk} block>{item.whyUk}</Uk></p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
function ScreenLnRepair({ screen, ctx }) {
  const c = screen.content;
  const S = ctx.sstate; const r = S.r || {};
  const items = c.items;
  const fixed = (it) => !!(r[it.id] && (r[it.id].solved || r[it.id].revealed));
  const firstOpen = items.findIndex(it => !fixed(it));
  const [view, setView] = useState(firstOpen < 0 ? 0 : firstOpen);
  const item = items[view];
  const allDone = items.every(fixed);
  useEffect(() => { if (allDone && !S.done) ctx.setS(p => ({ ...p, done: true })); }, [allDone]);
  const nextOpen = items.findIndex((it, i) => i > view && !fixed(it));
  const anyOpen = items.findIndex(it => !fixed(it));
  return (
    <div className="ti-l02 ti-l03 ln-repair">
      <DHead kicker={c.kicker} title={screen.title} subtitle={c.subtitle} uk={c.subtitleUk} showUk={ctx.showUk} />
      <div className={cx('ln-rbar', allDone && 'is-all')} role="group" aria-label="Timeline repair progress">
        {items.map((it, i) => (
          <button key={it.id} type="button" className={cx('ln-rseg', fixed(it) && 'is-fixed', i === view && 'is-on')} onClick={() => setView(i)} aria-current={i === view ? 'step' : undefined}
            aria-label={`Sentence ${i + 1}${fixed(it) ? ' — repaired' : ' — broken'}`}>
            <span className="ln-rseg-n">{i + 1}</span>
          </button>
        ))}
      </div>
      <div className="ln-repair-card" key={item.id}>
        <div className="ti-counter">Broken sentence {view + 1} of {items.length}</div>
        <LnRepairItem item={item} st={r[item.id]} ctx={ctx}
          onChange={(v) => setNested(ctx, 'r', item.id, v)}
          onFirst={(ok) => ctx.onResult({ correct: ok, score: ok ? 1 : 0, exercise: { id: `repair-${item.id}`, tags: { skill: 'form', world: item.world, aspect: item.lens, pair: lnPair(item.world) } } })} />
        <div className="ti-ex-actions">
          {view > 0 && <TiButton size="sm" icon="left" onClick={() => setView(view - 1)}>Previous</TiButton>}
          {fixed(item) && (nextOpen >= 0 || anyOpen >= 0) && <TiButton size="sm" variant="primary" iconRight="right" onClick={() => setView(nextOpen >= 0 ? nextOpen : anyOpen)}>Next broken sentence</TiButton>}
          {!fixed(item) && ctx.teacherMode && view < items.length - 1 && <TiButton size="sm" iconRight="right" onClick={() => setView(view + 1)}>Skip (teacher)</TiButton>}
        </div>
      </div>
      {allDone && (
        <>
          <DiscoveryBanner title="Timeline restored" text={c.restored} uk={c.restoredUk} showUk={ctx.showUk} icon="wrench" />
          <div className="ti-ex-actions ti-center"><TiButton variant="primary" iconRight="next" onClick={ctx.next}>Continue</TiButton></div>
        </>
      )}
      <LnNotebook ctx={ctx} />
    </div>
  );
}

/* ═══ 10 · My Life Through Two Lenses ══════════════════════════ */
function lnRoster() { try { return JSON.parse(localStorage.getItem('inkwell-ti-roster') || '[]'); } catch (e) { return []; } }
function ScreenLnSpeaking({ screen, ctx }) {
  const c = screen.content;
  const S = ctx.sstate;
  const qsAll = c.questions;
  const curId = S.cur || qsAll[0].id;
  const q = qsAll.find(x => x.id === curId) || qsAll[0];
  const answered = S.answered || {};
  const [ui, setUi] = useState({});
  const [student, setStudent] = useState(null);
  const rosterQ = useRef([]);
  useEffect(() => { setUi({}); }, [curId]);
  const show = (k) => !!ui[k];
  const flip = (k) => setUi(u => ({ ...u, [k]: !u[k] }));
  const worldsDone = TW_WORLDS.filter(w => qsAll.some(x => x.world === w.key && answered[x.id])).length;
  useEffect(() => { if (worldsDone === 3 && !S.done) ctx.setS(p => ({ ...p, done: true })); }, [worldsDone]);
  const go = (id) => ctx.setS(p => ({ ...p, cur: id }));
  const randomQ = () => {
    let deck = (S.deck || []).filter(id => id !== curId);
    if (!deck.length) deck = shuffleArr(qsAll.map(x => x.id).filter(id => id !== curId));
    const [n, ...rest] = deck;
    ctx.setS(p => ({ ...p, cur: n, deck: rest }));
  };
  const nextQ = () => { const i = qsAll.findIndex(x => x.id === curId); go(qsAll[(i + 1) % qsAll.length].id); };
  const markAnswered = () => {
    const count = Object.keys(answered).filter(k => answered[k]).length + (answered[q.id] ? 0 : 1);
    ctx.setS(p => ({ ...p, answered: { ...(p.answered || {}), [q.id]: true }, sw: count % 2 === 1 ? { ...(p.sw || {}), [q.id]: true } : (p.sw || {}) }));
    twPlay('ok');
  };
  const nextStudent = () => {
    const names = lnRoster(); if (!names.length) { setStudent(''); return; }
    if (!rosterQ.current.length) rosterQ.current = shuffleArr(names);
    const [n, ...rest] = rosterQ.current; rosterQ.current = rest; setStudent(n);
  };
  const swOn = !!(S.sw || {})[q.id];
  const myLens = (S.mylens || {})[q.id];
  const note = (S.notes || {})[q.id] || '';
  return (
    <div className="ti-l02 ti-l03 ln-speak">
      <DHead kicker={c.kicker} title={screen.title} subtitle={c.subtitle} uk={c.subtitleUk} showUk={ctx.showUk} />
      <div className="ln-speak-nav" role="group" aria-label="Questions by time world">
        {TW_WORLDS.map(w => (
          <div key={w.key} className={cx('ln-speak-world', `is-${w.key}`)}>
            <span className={cx('tw-wtag', `is-${w.key}`)}>{w.label}</span>
            {qsAll.filter(x => x.world === w.key).map((x, i) => (
              <button key={x.id} type="button" className={cx('ln-speak-dot', x.id === curId && 'is-on', answered[x.id] && 'is-done')} aria-current={x.id === curId ? 'true' : undefined}
                aria-label={`${w.label} question ${i + 1}${answered[x.id] ? ' (answered)' : ''}`} onClick={() => go(x.id)}>{answered[x.id] ? <TiIcon name="check" size={13} /> : i + 1}</button>
            ))}
          </div>
        ))}
      </div>
      <article className={cx('ln-speak-card', `is-${q.world}`)} key={q.id} aria-labelledby={`ln-sq-${q.id}`}>
        <div className="ln-speak-top"><span className={cx('tw-wtag', `is-${q.world}`)}>{twWorld(q.world).label}</span>{answered[q.id] && <span className="ln-speak-ok"><TiIcon name="check" size={14} /> answered</span>}
          {ctx.teacherMode && student != null && <span className="ln-student" aria-live="polite"><TiIcon name="users" size={14} /> {student || 'Add students in the Teacher panel'}</span>}</div>
        <h3 id={`ln-sq-${q.id}`} className="ln-speak-q">{q.q} <SpeakButton text={q.q} /></h3>
        <Uk show={ctx.showUk} block>{q.uk}</Uk>
        <div className="ln-speak-tools">
          <TiButton size="sm" icon="message" aria-expanded={show('sample')} onClick={() => flip('sample')}>{show('sample') ? 'Hide sample answer' : 'Show sample answer'}</TiButton>
          <TiButton size="sm" icon="users" aria-expanded={show('follow')} onClick={() => flip('follow')}>{show('follow') ? 'Hide follow-ups' : 'Show follow-up questions'}</TiButton>
          <TiButton size="sm" icon="book" aria-expanded={show('hint')} onClick={() => flip('hint')}>{show('hint') ? 'Hide grammar hint' : 'Show grammar hint'}</TiButton>
          {(show('sample') || show('follow') || show('hint')) && <TiButton size="sm" icon="eyeOff" onClick={() => setUi({})}>Hide all hints</TiButton>}
        </div>
        {show('sample') && <div className="ti-model"><p>“{q.sample}” <SpeakButton text={q.sample} /></p></div>}
        {show('follow') && <ul className="ln-follow">{q.followUps.map((f, i) => <li key={i}>{f}</li>)}</ul>}
        {show('hint') && <p className="ln-note"><LnLensTag lens={q.lens} small /> {q.hint}<Uk show={ctx.showUk} block>{q.hintUk}</Uk></p>}
        {!ctx.teacherMode && (
          <div className="ln-speak-self">
            <label className="ti-sr-only" htmlFor={`ln-note-${q.id}`}>Your answer (optional)</label>
            <textarea id={`ln-note-${q.id}`} className="ti-input" rows={2} value={note} placeholder="Say it aloud — or type a few words here (optional)…"
              onChange={(e) => ctx.setS(p => ({ ...p, notes: { ...(p.notes || {}), [q.id]: e.target.value } }))} />
            <div className="ln-speak-lens">
              <span>Which lens did you use?</span>
              <LnLensSwitch value={myLens} size="sm" label="Which lens did you use?" onChange={(k) => ctx.setS(p => ({ ...p, mylens: { ...(p.mylens || {}), [q.id]: k } }))} />
            </div>
            {myLens && <p className="ln-note" aria-live="polite"><TiIcon name={myLens === q.lens ? 'check' : 'hint'} size={14} /> {myLens === q.lens
              ? `That fits: the question is about ${q.lens === 'simple' ? 'a habit, fact or whole event' : 'an action in progress'}.`
              : `The question invites the ${lnLens(q.lens).label} Lens (${q.lens === 'simple' ? 'a habit or whole event' : 'in progress'}). If your meaning was different, explain it to your teacher!`}</p>}
          </div>
        )}
        {ctx.teacherMode && (
          <div className="ln-teacher-box">
            <div className="ti-eyebrow"><TiIcon name="notes" size={14} /> Teacher prompts</div>
            <ul>{c.teacherPrompts.map((t, i) => <li key={i}>{t}</li>)}</ul>
          </div>
        )}
        <div className="ti-ex-actions">
          {!answered[q.id] ? <TiButton variant="primary" icon="check" onClick={markAnswered}>{ctx.teacherMode ? 'Answered — good!' : 'I answered it'}</TiButton>
            : !swOn && <TiButton variant="accent" icon="refresh" onClick={() => ctx.setS(p => ({ ...p, sw: { ...(p.sw || {}), [q.id]: true } }))}>Switch the lens!</TiButton>}
        </div>
        {answered[q.id] && swOn && (
          <div className={cx('ln-switchcard', `is-${q.switchTo.lens}`)} role="status">
            <div className="ln-switchcard-t"><TiIcon name="refresh" size={16} /> Switch the lens!</div>
            <p className="ln-switchcard-q">{q.switchTo.prompt} <SpeakButton text={q.switchTo.prompt} /><Uk show={ctx.showUk} block>{q.switchTo.promptUk}</Uk></p>
            {show('swx') ? <p className="ti-model">“{q.switchTo.expected}” <LnLensTag lens={q.switchTo.lens} small /></p> : <button type="button" className="ti-link" onClick={() => flip('swx')}>Show an example</button>}
            <p className="ti-muted">{c.switchNote}<Uk show={ctx.showUk} block>{c.switchNoteUk}</Uk></p>
          </div>
        )}
      </article>
      <div className="ti-ex-actions">
        <TiButton icon="shuffle" onClick={randomQ}>Random question</TiButton>
        <TiButton iconRight="right" onClick={nextQ}>Next question</TiButton>
        {ctx.teacherMode && <TiButton icon="users" onClick={nextStudent}>Next student</TiButton>}
      </div>
      <p className="ti-model-note"><TiIcon name="hint" size={15} /> {c.selfNote}<Uk show={ctx.showUk} block>{c.selfNoteUk}</Uk></p>
      <div className="ti-ex-actions tw-foot">
        <span className="ti-muted" aria-live="polite">Time worlds covered: {worldsDone} / 3 · questions answered: {Object.values(answered).filter(Boolean).length} / {qsAll.length}</span>
        <TiButton variant="primary" iconRight="next" onClick={ctx.next}>Continue</TiButton>
      </div>
    </div>
  );
}

/* ═══ 11 · Instinct Challenge ══════════════════════════════════ */
const LN_CATS = ['present-simple', 'present-continuous', 'past-simple', 'past-continuous', 'future-simple', 'future-continuous'];
function lnBuildRound(bank, size) {
  const pool = shuffleArr(bank); const pick = [];
  LN_CATS.forEach(cat => { const it = pool.find(x => x.cat === cat && !pick.includes(x)); if (it) pick.push(it); });
  pool.forEach(x => { if (pick.length < size && !pick.includes(x)) pick.push(x); });
  const ids = shuffleArr(pick).map(x => x.id);
  const ord = {}; pick.forEach(x => { if (x.options) ord[x.id] = shuffleArr(x.options.map(o => o.id)); });
  return { round: ids, ord };
}
function lnInstinctQ(item) {
  if (item.type === 'lens') return { ...item, prompt: 'Which lens is this?', promptUk: 'Яка це лінза?', showVerb: true, options: [{ id: 'simple', text: 'Simple Lens', why: 'Is it in progress at that time? Look again at the situation.' }, { id: 'continuous', text: 'Continuous Lens', why: 'Is it a habit, a fact or a whole event?' }] };
  if (item.type === 'part') return { ...item, promptUk: 'Яка дія вже тривала?' };
  return { ...item, prompt: item.prompt || 'Choose the correct form.', promptUk: 'Обери правильну форму.' };
}
function LnTenseItem({ item, st = {}, onChange, reveal, showUk, hideExpl, onFirst }) {
  const tries = st.tries || [];
  const solved = !!st.solved, revealed = !!st.revealed, finished = solved || revealed;
  const [aw, al] = item.cat.split('-');
  const pick = st.pick || {};
  const setPick = (patch) => onChange({ ...st, pick: { ...pick, ...patch } });
  const check = () => {
    if (!pick.w || !pick.l || finished) return;
    const val = `${pick.w}-${pick.l}`; if (tries.includes(val)) return;
    const ok = val === item.cat;
    if (!tries.length && onFirst) onFirst(ok);
    onChange({ ...st, tries: [...tries, val], solved: ok });
    twPlay(ok ? 'ok' : 'soft');
  };
  const last = tries[tries.length - 1];
  const wrong = tries.filter(t => t !== item.cat).length;
  let fb = null;
  if (!finished && last) {
    const [lw, ll] = last.split('-');
    fb = lw === aw ? { en: `Right Time World! Now the lens: ${al === 'continuous' ? 'is the action in progress at that time?' : 'is it a habit, fact or whole event?'}`, uk: 'Світ часу правильний! Тепер перевір лінзу.' }
      : ll === al ? { en: `Right lens! Now check WHEN: before now, now / generally, or after now?`, uk: 'Лінза правильна! Тепер перевір, КОЛИ: до, зараз чи після?' }
      : { en: 'Check both: WHEN does it happen, and HOW do we see it?', uk: 'Перевір обидва: КОЛИ це відбувається і ЯК ми це бачимо?' };
  }
  return (
    <div className={cx('ln-q ln-tense', finished && 'is-finished')}>
      <div className="ti-dq-prompt"><span>Which tense is it? Choose the Time World and the Lens.<Uk show={showUk} block>Який це час? Обери світ часу й лінзу.</Uk></span></div>
      <p className="ln-q-text">“<LnSentence text={item.text} verb={item.verb} lens={finished ? al : null} showMarker={false} />” <SpeakButton text={item.text} /></p>
      <div className="ln-tense-row" role="group" aria-label="Time World" data-ti-keys>
        {TW_WORLDS.map(w => <button key={w.key} type="button" disabled={finished} aria-pressed={pick.w === w.key} className={cx('ln-tbtn', `is-${w.key}`, pick.w === w.key && 'is-on', (reveal || revealed) && w.key === aw && 'is-answer')} onClick={() => setPick({ w: w.key })}>{w.label}</button>)}
      </div>
      <div className="ln-tense-row" role="group" aria-label="Lens" data-ti-keys>
        {LN_LENSES.map(l => <button key={l.key} type="button" disabled={finished} aria-pressed={pick.l === l.key} className={cx('ln-tbtn is-lens', `is-${l.key}`, pick.l === l.key && 'is-on', (reveal || revealed) && l.key === al && 'is-answer')} onClick={() => setPick({ l: l.key })}><TiIcon name={l.icon} size={16} /> {l.label}</button>)}
      </div>
      {!finished && <div className="ti-ex-actions"><TiButton variant="primary" icon="check" disabled={!pick.w || !pick.l} onClick={check}>Check{pick.w && pick.l ? `: ${lnCellName(`${pick.w}-${pick.l}`)}` : ''}</TiButton>{wrong >= 2 && <TiButton size="sm" icon="eye" onClick={() => onChange({ ...st, revealed: true })}>Show answer</TiButton>}</div>}
      <div aria-live="polite">
        {solved && <div className="ti-feedback is-good"><div className="ti-feedback-title"><TiIcon name="check" size={16} /> {tries.length === 1 ? 'Correct' : 'Yes'} — {lnCellName(item.cat)}!</div>{!hideExpl && <><p>{item.explanation}</p><Uk show={showUk} block>{item.explanationUk}</Uk></>}</div>}
        {revealed && !solved && <div className="ti-feedback is-info"><div className="ti-feedback-title"><TiIcon name="eye" size={16} /> Answer: {lnCellName(item.cat)}</div>{!hideExpl && <><p>{item.explanation}</p><Uk show={showUk} block>{item.explanationUk}</Uk></>}</div>}
        {fb && <div className="ti-feedback is-mid"><div className="ti-feedback-title"><TiIcon name="refresh" size={16} /> Not quite — {lnCellName(last)}.</div><p>{fb.en}</p><Uk show={showUk} block>{fb.uk}</Uk></div>}
      </div>
    </div>
  );
}
function lnFirstOk(item, st) {
  const t = ((st || {}).tries || [])[0];
  return item.type === 'tense' ? t === item.cat : t === item.answer;
}
function ScreenLnInstinct({ screen, ctx }) {
  const c = screen.content;
  const S = ctx.sstate;
  const bank = c.bank;
  const init = useRef(null);
  if (!S.round && !init.current) init.current = lnBuildRound(bank, c.roundSize);
  const roundIds = S.round || init.current.round;
  const ord = S.ord || (init.current && init.current.ord) || {};
  useEffect(() => { if (!S.round && init.current) ctx.setS(p => ({ ...p, round: init.current.round, ord: init.current.ord, run: p.run || 1 })); }, [S.round]);
  const items = roundIds.map(id => bank.find(b => b.id === id)).filter(Boolean);
  const run = S.run || 1;
  const qs = S.q || {};
  const i = clamp(S.i || 0, 0, items.length - 1);
  const item = items[i];
  const st = qs[item.id] || {};
  const finished = qDone(st);
  const [review, setReview] = useState(false);
  const score = items.filter(x => lnFirstOk(x, qs[x.id])).length;
  let streak = 0; for (let k = 0; k <= i; k++) { const x = items[k]; if (!qDone(qs[x.id])) break; streak = lnFirstOk(x, qs[x.id]) ? streak + 1 : 0; }
  const nextQ = () => {
    if (i + 1 < items.length) ctx.setS(p => ({ ...p, i: i + 1 }));
    else { ctx.setS(p => ({ ...p, finished: true, done: true, firstRun: p.firstRun || { score, n: items.length, at: new Date().toISOString() } })); twPlay('win'); }
  };
  const newRound = () => { setReview(false); const r = lnBuildRound(bank, c.roundSize); ctx.setS(p => ({ ...p, run: (p.run || 1) + 1, round: r.round, ord: r.ord, i: 0, q: {}, finished: false })); };
  const report = (ok) => run === 1 && ctx.onResult({ correct: ok, score: ok ? 1 : 0, exercise: { id: `instinct-${item.id}`, tags: { skill: 'recognition', world: item.cat.split('-')[0], aspect: item.cat.split('-')[1], pair: lnPair(item.cat.split('-')[0]) } } });
  if (S.finished) {
    const pct = items.length ? score / items.length : 0;
    const msg = (c.results || []).find(r => pct >= r.min) || {};
    const byCat = LN_CATS.map(cat => { const xs = items.filter(x => x.cat === cat); return { cat, n: xs.length, ok: xs.filter(x => lnFirstOk(x, qs[x.id])).length }; }).filter(r => r.n);
    const strengths = byCat.filter(r => r.ok === r.n);
    const weak = byCat.filter(r => r.ok < r.n);
    const lensAcc = LN_LENSES.map(l => { const xs = items.filter(x => x.cat.endsWith(l.key)); return { l, n: xs.length, ok: xs.filter(x => lnFirstOk(x, qs[x.id])).length }; });
    return (
      <div className="ti-l02 ti-l03 ln-instinct">
        <DHead kicker={c.kicker} title={screen.title} />
        <div className="ln-results">
          <div className="ti-eyebrow"><TiIcon name="award" size={15} /> Your result{run > 1 ? ` · round ${run}` : ''}</div>
          <div className="ln-results-top">
            <div className="ti-results-big"><span>{score}/{items.length}</span><small>correct on the first try</small></div>
            <ul className="ln-results-stats">
              <li><strong>{Math.round(pct * 100)}%</strong> accuracy</li>
              <li><strong>{items.length}</strong> questions completed</li>
              {lensAcc.map(r => r.n > 0 && <li key={r.l.key}><LnLensTag lens={r.l.key} small /> <strong>{r.ok}/{r.n}</strong></li>)}
            </ul>
          </div>
          <p className="tw-results-msg">{msg.en}<Uk show={ctx.showUk} block>{msg.uk}</Uk></p>
          {strengths.length > 0 && <div className="ln-diag is-good"><h4 className="ti-h4"><TiIcon name="check" size={14} /> Strengths</h4><ul>{strengths.map(r => <li key={r.cat}>You recognised {c.review[r.cat].strength}.</li>)}</ul></div>}
          {weak.length > 0 && <div className="ln-diag is-mid"><h4 className="ti-h4"><TiIcon name="target" size={14} /> Suggested review</h4><ul>{weak.map(r => <li key={r.cat}>{c.review[r.cat].review} <span className="ti-muted">({r.ok}/{r.n} on the first try)</span></li>)}</ul></div>}
          {run > 1 && S.firstRun && <p className="ti-muted">First round: {S.firstRun.score}/{S.firstRun.n}.</p>}
          <p className="ti-muted">Only first answers count. Hints and second tries help you learn — they don’t lower your progress.</p>
          <div className="ti-ex-actions ti-center">
            <TiButton icon="book" onClick={() => setReview(r => !r)} aria-expanded={review}>{review ? 'Hide answers' : 'Review answers'}</TiButton>
            <TiButton icon="shuffle" onClick={newRound}>New round</TiButton>
            <TiButton variant="primary" iconRight="next" onClick={ctx.next}>Continue</TiButton>
          </div>
          {review && (
            <ol className="ti-review ln-review">
              {items.map(x => { const ok = lnFirstOk(x, qs[x.id]); const ans = x.type === 'tense' ? lnCellName(x.cat) : ((x.options || lnInstinctQ(x).options || []).find(o => o.id === x.answer) || {}).text; return (
                <li key={x.id} className={ok ? 'is-ok' : 'is-miss'}>
                  <div className="ti-review-t"><TiIcon name={ok ? 'check' : 'x'} size={15} /> {x.text.replace('___', '____')}</div>
                  <p><strong>{ans}</strong> · <span className="ti-muted">{lnCellName(x.cat)}</span></p>
                  <p className="ti-feedback-expl">{x.explanation}</p><Uk show={ctx.showUk} block>{x.explanationUk}</Uk>
                </li>
              ); })}
            </ol>
          )}
        </div>
      </div>
    );
  }
  return (
    <div className="ti-l02 ti-l03 ln-instinct">
      <DHead kicker={c.kicker} title={screen.title} subtitle={c.subtitle} uk={c.subtitleUk} showUk={ctx.showUk} />
      <div className="ln-station">
        <div className="ln-station-lenses" aria-hidden="true"><span className="is-simple" /><span className="is-continuous" /></div>
        <div className="ti-qseq-head">
          <span className="ti-counter">Question {i + 1} of {items.length}</span>
          <div className="ti-challenge-bar" role="progressbar" aria-label="Challenge progress" aria-valuemin={0} aria-valuemax={items.length} aria-valuenow={i + (finished ? 1 : 0)}><span style={{ width: `${((i + (finished ? 1 : 0)) / items.length) * 100}%` }} /></div>
          {streak >= 3 && <span className="ln-streak" aria-live="polite"><TiIcon name="sparkles" size={14} /> {streak} correct answers in a row!</span>}
        </div>
        <div className="ln-qcard" key={`${run}-${item.id}`}>
          {item.type === 'tense'
            ? <LnTenseItem item={item} st={st} reveal={ctx.revealAnswers} showUk={ctx.showUk} hideExpl={ctx.hideExplanation} onChange={(v) => setNested(ctx, 'q', item.id, v)} onFirst={report} />
            : <LnChoice q={lnInstinctQ(item)} st={st} reveal={ctx.revealAnswers} hideExpl={ctx.hideExplanation} showUk={ctx.showUk} lensOptions={item.type === 'lens'} optionOrder={item.type === 'lens' ? null : ord[item.id]}
                onChange={(v) => setNested(ctx, 'q', item.id, v)} onFirst={report} />}
          {finished && <div className="ti-ex-actions"><TiButton variant="accent" iconRight="next" className="ti-ex-next" onClick={nextQ}>{i + 1 < items.length ? 'Next question' : 'See my result'}</TiButton></div>}
        </div>
      </div>
    </div>
  );
}

/* ═══ 12 · Mission Complete ════════════════════════════════════ */
function ScreenLnComplete({ screen, ctx }) {
  const c = screen.content;
  const S = ctx.sstate;
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState(() => (S.played || reduced) ? 'restored' : 'restoring');
  useEffect(() => {
    if (phase === 'restored') return;
    const t = setTimeout(() => { setPhase('restored'); if (!S.played) ctx.setS(p => ({ ...p, played: true })); }, 2600);
    return () => clearTimeout(t);
  }, [phase]);
  const coreIds = ctx.screens.filter(s => !s.optional && s.id !== screen.id).map(s => s.id);
  const reqs = [
    { key: 'visited', label: 'Visit every lesson screen', ok: coreIds.every(id => ctx.visited.includes(id)), go: coreIds.find(id => !ctx.visited.includes(id)) },
    ...c.requirements.map(r => ({ key: r.screen, label: r.label, ok: !!((ctx.lstate[r.screen] || {}).done), go: r.screen })),
    { key: 'reflection', label: 'Think about the reflection question (above)', ok: !!S.rf },
  ];
  const allOk = reqs.every(r => r.ok);
  useEffect(() => {
    if (allOk && !ctx.lessonCompleted) { ctx.completeLesson(); twPlay('win'); }
    if (allOk && !S.done) ctx.setS(p => ({ ...p, done: true }));
  }, [allOk]);
  const screenTitle = (id) => { const s = ctx.screens.find(x => x.id === id); return s ? (s.navTitle || s.title) : id; };
  const retryChallenge = () => { ctx.setLState('s11', p => ({ ...p, finished: false, round: null, ord: null, i: 0, q: {}, run: (p.run || 1) + 1 })); ctx.goToScreen('s11'); };
  const up = ctx.upcomingLesson;
  return (
    <div className="ti-l02 ti-l03 ln-complete">
      {c.backdrop.photo ? (
        <>
          <div className="ln-complete-title is-above" role="status"><div className="ti-eyebrow">{c.kicker}</div><h2 className="ti-cover-title">{c.final.title}</h2><p className="ln-complete-sub">{c.final.sub}</p></div>
          <figure className={cx('ln-hero ln-photo-hero', `is-${phase}`)} role="img" aria-label={c.backdrop.alt}>
            <LnCompassPhoto broken={c.backdrop.brokenPhoto} restored={c.backdrop.photo} phase={phase} fallback={<LnCompassArt simple continuous phase={phase} />} />
          </figure>
        </>
      ) : (
        <LnHero backdrop={c.backdrop} className={cx('ln-complete-hero', `is-${phase}`)}
          overlay={<div className="ln-complete-title" role="status"><div className="ti-eyebrow">{c.kicker}</div><h2 className="ti-cover-title">{c.final.title}</h2><p className="ln-complete-sub">{c.final.sub}</p></div>}>
          <LnCompassArt simple continuous phase={phase} />
        </LnHero>
      )}
      <LnDialogue lines={c.dialogue} showUk={ctx.showUk} />
      <section className="ln-sum" aria-labelledby="ln-sum-h">
        <h3 id="ln-sum-h" className="ti-h3"><TiIcon name="grid" size={17} /> One system: six perspectives</h3>
        <table className="ln-grid6">
          <thead><tr><th scope="col">Time</th><th scope="col" className="is-simple"><TiIcon name="camera" size={14} /> Simple</th><th scope="col" className="is-continuous"><TiIcon name="video" size={14} /> Continuous</th></tr></thead>
          <tbody>{c.grid.map(r => (
            <tr key={r.world}><th scope="row"><span className={cx('tw-wtag', `is-${r.world}`)}>{twWorld(r.world).label}</span></th><td className="is-simple">{r.simple}</td><td className="is-continuous">{r.continuous}</td></tr>
          ))}</tbody>
        </table>
      </section>
      <section className="ln-reflect">
        <h3 className="ti-h3"><TiIcon name="target" size={17} /> Reflection</h3>
        <p className="ln-reflect-q">{c.reflection.prompt}<Uk show={ctx.showUk} block>{c.reflection.promptUk}</Uk></p>
        {S.rf || ctx.revealAnswers
          ? <div className="ti-feedback is-info"><div className="ti-feedback-title"><TiIcon name="message" size={16} /> A possible answer</div><p>{c.reflection.answer}</p><Uk show={ctx.showUk} block>{c.reflection.answerUk}</Uk></div>
          : <div className="ti-ex-actions"><TiButton icon="eye" onClick={() => ctx.setS(p => ({ ...p, rf: true }))}>Think first — then show a possible answer</TiButton></div>}
      </section>
      <section className={cx('ti-final-status tw-status', allOk && 'is-complete')} aria-live="polite">
        {allOk ? (
          <div className="tw-award">
            <LnBadge title={c.badge.title} subtitle={c.badge.subtitle} image={c.badge.image} />
            <div>
              <div className="ti-eyebrow"><TiIcon name="award" size={15} /> Badge earned</div>
              <h3 className="ti-h2">{c.badge.title}</h3>
              <p className="tw-award-sub">{c.badge.subtitle}<Uk show={ctx.showUk} block>{c.badge.subtitleUk}</Uk></p>
              {!ctx.persist && <p className="ti-demo-note">Teacher mode / demo: completion is not saved to anyone’s progress.</p>}
              {ctx.persist && <p className="ti-muted"><TiIcon name="check" size={14} /> Lesson marked as completed in your Tense Instinct progress.</p>}
            </div>
          </div>
        ) : (
          <>
            <h3 className="ti-h3"><TiIcon name="flag" size={17} /> To restore the compass completely</h3>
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
          <TiButton icon="grid" onClick={() => ctx.goToScreen('s07')}>Review the Six Perspectives</TiButton>
          <TiButton icon="replay" onClick={retryChallenge}>Retry the Instinct Challenge</TiButton>
          <TiButton icon="map" onClick={ctx.goCourse}>Back to Course</TiButton>
          {ctx.nextLesson
            ? <TiButton variant="primary" iconRight="next" onClick={ctx.goNextLesson}>Continue to Lesson {String(ctx.nextLesson.number).padStart(2, '0')}</TiButton>
            : up && <TiButton icon="lock" disabled aria-disabled="true" title={lessonHasContent(up) ? 'Your teacher will open it for you.' : 'Coming soon'}>Lesson {String(up.number).padStart(2, '0')} · {lessonHasContent(up) ? 'locked' : 'coming soon'}</TiButton>}
        </div>
        {!ctx.nextLesson && up && <p className="ti-muted ti-center">Next: Lesson {String(up.number).padStart(2, '0')} · {up.title} — {lessonHasContent(up) ? 'your teacher will open it for you.' : 'coming soon.'}</p>}
      </section>
    </div>
  );
}

/* ── Реєстрація типів екранів Lesson 03 ── */
Object.assign(TI_SCREEN_TEMPLATES, {
  'ln-briefing': { label: 'Mission Briefing · The Broken Lens', C: ScreenLnBriefing },
  'ln-views': { label: 'One action, two views (discovery)', C: ScreenLnViews },
  'ln-switch': { label: 'Lens Switch (Simple / Continuous)', C: ScreenLnSwitch },
  'ln-world': { label: 'Time World: Simple vs Continuous', C: ScreenLnWorld },
  'ln-lab': { label: 'Six Perspectives Lab', C: ScreenLnLab },
  'ln-detective': { label: 'Context Detective', C: ScreenLnDetective },
  'ln-repair': { label: 'Repair the Timeline (error correction)', C: ScreenLnRepair },
  'ln-speaking': { label: 'My Life Through Two Lenses (speaking)', C: ScreenLnSpeaking },
  'ln-instinct': { label: 'Instinct Challenge (lenses)', C: ScreenLnInstinct },
  'ln-complete': { label: 'Mission Complete · Perspective Restored', C: ScreenLnComplete },
});
