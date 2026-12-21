/* KAYA app: screens, sheets and interactions. */
(function (K) {
  const S = K.S, D = K.date;
  const $ = s => document.querySelector(s);
  const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = n => n == null || isNaN(n) ? '–' : Math.round(n).toLocaleString('en-IN');
  const f1 = n => n == null || isNaN(n) ? '–' : (Math.round(n * 10) / 10).toString();
  const num = v => (v === '' || v == null || isNaN(+v)) ? null : +v;
  const TODAY = () => D.today();

  // ---------- icons (Lucide-style strokes) ----------
  const ic = (d, cls) => `<svg class="i ${cls || ''}" viewBox="0 0 24 24">${d}</svg>`;
  const I = {
    dumbbell: ic('<path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11"/>'),
    food: ic('<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/>'),
    pulse: ic('<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>'),
    cal: ic('<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>'),
    plus: ic('<path d="M12 5v14M5 12h14"/>'),
    check: '<svg viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg>',
    right: ic('<path d="m9 18 6-6-6-6"/>'),
    left: ic('<path d="m15 18-6-6 6-6"/>'),
    x: ic('<path d="M18 6 6 18M6 6l12 12"/>'),
    flame: ic('<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1.1-2.1-.2-4 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.3 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>'),
    moon: ic('<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>'),
    zap: ic('<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>'),
    trend: ic('<path d="m22 7-8.5 8.5-5-5L2 17M16 7h6v6"/>'),
    heart: ic('<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/>'),
    alert: ic('<path d="M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>'),
    shoe: ic('<path d="M4 16v-2.4C4 11.5 3 10.5 3 8c0-2.7 1.5-6 4.5-6C9.4 2 10 3.8 10 5.5c0 3.1-2 5.7-2 8.7V16a2 2 0 1 1-4 0zM20 20v-2.4c0-2.1 1-3.1 1-5.6 0-2.7-1.5-6-4.5-6C14.6 6 14 7.8 14 9.5c0 3.1 2 5.7 2 8.7V20a2 2 0 1 0 4 0z"/>'),
    run: ic('<circle cx="13" cy="4" r="2"/><path d="m7 21 3-6 3 2v5M5 12l3-3 4 1 3 3 3 1M10 15l-1-4"/>'),
    scale: ic('<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 9a5 5 0 0 1 8 0M12 9l1.5-2"/>'),
    sparkle: ic('<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>'),
    down: ic('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>'),
    up: ic('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>'),
    key: ic('<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6M15.5 7.5l3 3L22 7l-3-3"/>'),
    book: ic('<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>'),
    user: ic('<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>'),
    search: ic('<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>'),
    thumb: ic('<path d="M7 10v12M15 5.9 14 10h5.8a2 2 0 0 1 1.9 2.6l-2.3 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.8a2 2 0 0 0 1.8-1.1L12 2a3.1 3.1 0 0 1 3 3.9z"/>'),
    target: ic('<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>')
  };

  // ---------- view state ----------
  const ui = S.st.ui || (S.st.ui = {});
  let tab = ui.tab || 'ex', sel = TODAY(), screen = S.P ? 'main' : 'setup', microWeek = false, busy = null;
  let animNext = true, prevTab = null;
  let reflectN = 15;

  // ---------- toast, burst ----------
  let tt;
  function toast(msg, undo, ms) {
    const t = $('#toast');
    t.innerHTML = `<span>${esc(msg)}</span>${undo ? '<button data-a="undo">Undo</button>' : ''}`;
    t._undo = undo; t.classList.add('on'); clearTimeout(tt);
    tt = setTimeout(() => t.classList.remove('on'), ms || (undo ? 5000 : 2600));
  }
  function burst(el) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !el) return;
    const r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const cols = ['#2CC98E', '#6C83F5', '#FF7A6B', '#FFB938', '#9B87F5', '#FFC9B8'];
    for (let i = 0; i < 36; i++) {
      const b = document.createElement('i'); b.className = 'conf';
      const a = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.4, d = 90 + Math.random() * 140;
      b.style.cssText = `left:${cx}px;top:${cy}px;background:${cols[i % 6]};--x:${Math.cos(a) * d}px;--y:${Math.sin(a) * d + 160}px;--r:${(Math.random() * 720 - 360) | 0}deg;border-radius:${i % 3 ? '2px' : '50%'};animation-delay:${Math.random() * 0.12}s`;
      document.body.appendChild(b); setTimeout(() => b.remove(), 1500);
    }
  }
  const buzz = ms => { try { navigator.vibrate && navigator.vibrate(ms || 12); } catch (e) {} };
  let rt = null;
  function restTimer() {
    if (S.st.ui.restOff) return;
    clearInterval(rt); let left = 90;
    let el = document.getElementById('rest');
    if (!el) { el = document.createElement('div'); el.id = 'rest'; el.className = 'rest-pill'; document.body.appendChild(el); }
    const draw = () => { el.innerHTML = `<span class="rp-ring" style="--p:${left / 90}"></span><b>${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}</b><span>rest</span><button data-a="restskip" aria-label="Skip rest">Skip</button>`; };
    draw(); requestAnimationFrame(() => el.classList.add('on'));
    rt = setInterval(() => { left--; if (left <= 0) { clearInterval(rt); buzz([120, 80, 120]); el.innerHTML = '<b>Next set</b><button data-a="restskip">OK</button>'; setTimeout(() => el.classList.remove('on'), 4000); return; } draw(); }, 1000);
  }
  const save = () => { if (!S.save()) toast('This browser blocked saving. Data lasts until you close it.'); };

  // ---------- sheets (back button closes them first) ----------
  const stack = [];
  const canHist = (() => { try { return window.top === window; } catch (e) { return false; } })();
  function openSheet(html, opts) {
    opts = opts || {};
    const host = $('#sheets');
    const veil = document.createElement('div'); veil.className = 'veil';
    const sh = document.createElement('div'); sh.className = 'sheet'; sh.setAttribute('role', 'dialog');
    sh.innerHTML = '<div class="grab"></div>' + html;
    host.append(veil, sh);
    const o = { sh, veil, onClose: opts.onClose };
    stack.push(o);
    veil.addEventListener('click', () => closeSheet());
    requestAnimationFrame(() => { veil.classList.add('on'); sh.classList.add('on'); });
    if (canHist) try { history.pushState({ kaya: stack.length }, ''); } catch (e) {}
    return sh;
  }
  function closeSheet(fromPop) {
    const o = stack.pop(); if (!o) return;
    o.sh.classList.remove('on'); o.veil.classList.remove('on');
    setTimeout(() => { o.sh.remove(); o.veil.remove(); }, 320);
    if (o.onClose) o.onClose();
    if (canHist && !fromPop) try { history.back(); } catch (e) {}
  }
  function closeAll() { while (stack.length) closeSheet(); }
  window.addEventListener('popstate', () => {
    if (stack.length) closeSheet(true);
    else if (screen === 'settings') { screen = 'main'; animNext = true; render(); }
  });

  // ---------- helpers ----------
  const P = () => S.P, data = () => S.data;
  const dayHas = iso => { const d = data().days[iso]; return d && ((d.ex || []).length || (d.act || []).length); };
  const foodHas = iso => { const d = data().days[iso]; return d && (d.food || []).length; };
  const lastWeigh = () => (data().weigh || []).slice().sort((a, b) => a.d < b.d ? 1 : -1)[0];
  const weighDue = () => { const w = lastWeigh(); return !w || D.diff(TODAY(), w.d) >= 7; };
  const setsTxt = e => [num(e.sets) ? e.sets + ' sets' : '', num(e.reps) ? '× ' + e.reps : '', num(e.kg) != null ? '@ ' + f1(e.kg) + ' kg' : ''].filter(Boolean).join(' ');
  const exName = e => e.n || (K.EX[e.m].find(x => x.id === e.id) || {}).name || K.MUSCLES[e.m];

  // ---------- render root ----------
  function render() {
    const app = $('#app');
    if (!S.P) screen = 'setup';
    if (screen === 'setup') { app.classList.remove('calm'); app.innerHTML = setupView(); afterSetup(); return; }
    if (screen === 'settings') { app.classList.toggle('calm', !animNext); animNext = false; app.innerHTML = settingsView(); return; }
    const body = tab === 'ex' ? exView() : tab === 'food' ? foodView() : bodyView();
    app.classList.toggle('calm', !animNext); animNext = false;
    app.innerHTML = body + tabsView();
    requestAnimationFrame(() => requestAnimationFrame(animateIn));
    const st = $('.strip'); if (st) { const s = st.querySelector('.sel'); if (s) s.scrollIntoView({ inline: 'end', block: 'nearest' }); }
  }
  function animateIn() {
    document.querySelectorAll('[data-h]').forEach(el => el.style.height = el.dataset.h);
    document.querySelectorAll('[data-w]').forEach(el => el.style.width = el.dataset.w);
    document.querySelectorAll('[data-off]').forEach(el => el.style.strokeDashoffset = el.dataset.off);
    const pill = document.querySelector('.tabs .pill'); if (pill) pill.style.transform = 'translateX(' + pill.dataset.to * 100 + '%)';
    const calm = $('#app').classList.contains('calm') || matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.querySelectorAll('[data-count]').forEach(el => {
      const to = +el.dataset.count, dec = +(el.dataset.dec || 0), suf = el.dataset.suf || '';
      const show = v => el.textContent = (dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en-IN')) + suf;
      if (calm || isNaN(to)) { show(to); return; }
      const t0 = performance.now(), dur = 900;
      const step = now => { const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3); show(to * e); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    });
  }
  const cnt = (v, dec, suf) => v == null || isNaN(v) ? '–' + (suf || '') : `<span data-count="${v}" data-dec="${dec || 0}" data-suf="${suf || ''}">${dec ? (+v).toFixed(dec) : fmt(v)}${suf || ''}</span>`;
  const greet = () => { const h = new Date().getHours(); return (h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening') + ', ' + (P().name || 'there'); };
  function topBar(title, cal) {
    const p = P();
    return `<header class="top"><div class="ttl"><div class="hi">${esc(greet())}</div><h1>${title}</h1></div>${cal ? `<button class="ib" data-a="cal" aria-label="Calendar">${I.cal}</button>` : ''}<button class="av" data-a="settings" aria-label="Settings">${esc((p.name || 'M')[0].toUpperCase())}</button></header>`;
  }
  function strip(kind) {
    const t = TODAY();
    return `<div class="strip">${D.range(t, 14).map(x => {
      const d = D.parse(x), has = kind === 'food' ? foodHas(x) : dayHas(x);
      return `<button class="dy ${x === sel ? 'sel' : ''}" data-a="day" data-d="${x}"><small>${x === t ? 'Today' : D.WD[d.getDay()]}</small><b>${d.getDate()}</b><i class="${has ? 'on' : ''}"></i></button>`;
    }).join('')}</div>`;
  }
  function tabsView() {
    const T = [['ex', 'Exercise', I.dumbbell], ['food', 'Food', I.food], ['body', 'My Body', I.pulse]];
    const idx = T.findIndex(x => x[0] === tab), from = prevTab == null ? idx : T.findIndex(x => x[0] === prevTab); prevTab = tab;
    return `<nav class="tabs"><span class="pill" data-to="${idx}" style="transform:translateX(${from * 100}%)"></span>${T.map(([k, n, i]) => `<button class="${tab === k ? 'on' : ''}" data-a="tab" data-t="${k}">${i}${n}${k === 'body' && weighDue() ? '<span class="dot"></span>' : ''}</button>`).join('')}</nav>`;
  }
  function nudgeView(n) {
    if (!n) return '';
    const icn = { refeed: I.flame, refeedon: I.flame, off: I.alert, easy: I.moon, easeoff: I.heart }[n.kind];
    const act = n.kind === 'refeed' ? `<button class="chip on" data-a="refeed">Take it</button>` : n.kind === 'refeedon' ? `<button class="chip" data-a="unrefeed">Undo</button>` : '';
    return `<div class="nudge n-${n.kind}"><div class="ic">${icn}</div><div class="sp"><b>${esc(n.title)}</b><span>${esc(n.text)}</span></div>${act}</div>`;
  }

  // ---------- EXERCISE ----------
  const lastAct = iso => {
    const ds = Object.keys(data().days).filter(x => x <= iso).sort().reverse();
    for (const x of ds) { const a = (data().days[x].act || []).slice(-1)[0]; if (a) return a; }
    return null;
  };
  const actName = a => (K.ACTS.find(x => x[0] === a.a) || [, a.a])[1];
  function exView() {
    const p = P(), d = data(), iso = sel, isToday = iso === TODAY();
    const ms = K.mapState(p, d, iso), pl = ms.plan, day = d.days[iso] || {};
    const sname = pl.kind === 'gym' ? (pl.session === 'X' ? 'Your session' : K.SESSIONS[pl.session].name) : pl.kind === 'badminton' ? 'Badminton day' : 'Rest day';
    const chip = pl.kind === 'gym' ? (pl.optional ? 'Optional' : pl.light ? 'Light day' : 'Gym day') : pl.kind === 'badminton' ? 'Cardio' : 'Recovery';
    let h = topBar('Exercise', true) + strip('ex') + '<div class="view">';
    if (isToday) h += nudgeView(K.nudge(p, d, iso));
    if (isToday && D.dow(iso) === 1 && day.rec == null && !(day.ex || []).length) {
      h += `<div class="card"><div class="row" style="margin-bottom:10px">${I.moon}<b class="sp">Recovered from the weekend?</b></div><div class="chips"><button class="chip on" data-a="rec" data-v="1">Yes, train</button><button class="chip" data-a="rec" data-v="0">No, rest today</button></div></div>`;
    }
    const runDay = p.set.runDay != null && +p.set.runDay === D.dow(iso);
    // hero: compact map beside the day summary
    const showPlan = pl.kind === 'gym' && pl.session !== 'X' && iso >= D.add(TODAY(), -1);
    const recs = showPlan ? K.recommend(p, d, iso, pl.session) : [];
    const loggedIds = (day.ex || []).map(e => e.id);
    const core = recs.filter(r => !r.optional), doneN = core.filter(r => loggedIds.includes(r.ex.id)).length, doneAll = showPlan && doneN === core.length;
    h += `<div class="card hero"><div class="hero-h"><div class="sp"><div class="k">${isToday ? 'Today' : D.short(iso)}</div><div class="h2">${esc(sname)}</div></div><span class="chip ${pl.kind === 'gym' ? 'on' : pl.kind === 'badminton' ? 'blue' : ''}">${chip}</span></div>
      <div class="mapwrap"><div class="map">${K.bodySVG('front', ms.st)}${K.bodySVG('back', ms.st)}</div>
      <div class="mapside">${showPlan ? `<div class="prog-ring" style="--p:${core.length ? doneN / core.length : 0}"><b>${doneN}/${core.length}</b><small>done</small></div>` : ''}
        <div class="legend v"><span><i style="background:var(--blue)"></i>10+ sets</span><span><i style="background:#BFC9FF"></i>Started</span>${pl.kind === 'gym' ? '<span><i style="background:var(--mint)"></i>Today</span>' : ''}</div>
        <div class="k3">Tap a muscle to log</div></div></div></div>`;
    if (showPlan) {
      h += `<div class="card plan"><div class="row" style="margin-bottom:2px"><div class="sp"><div class="h2" style="font-size:18px">${doneAll ? 'Workout done' : 'Your 5 for today'}</div><div class="k3">${pl.light ? 'Keep it light before badminton · ' : ''}6–12 reps, stop with 1–3 in the tank</div></div></div>
        ${doneAll ? `<div class="done-banner">${I.thumb}Nice work. Every core exercise ticked.</div>` : ''}
        ${recs.map(r => {
          const on = loggedIds.includes(r.ex.id), e = (day.ex || []).find(x => x.id === r.ex.id);
          const last = r.last ? `Last: ${setsTxt(r.last) || 'done'}` : '';
          const step = on && e ? stepper(e, r.ex) : '';
          return `<div class="ex ${on ? 'is-on' : ''}"><button class="tick ${on ? 'on' : ''}" data-a="tick" data-id="${r.ex.id}" data-m="${r.m}" aria-label="Done ${esc(r.ex.name)}">${I.check}</button>
            <button class="sp" style="text-align:left" data-a="sets" data-id="${r.ex.id}" data-m="${r.m}"><div class="nm">${esc(r.ex.name)}${r.optional ? '<em>optional</em>' : ''}</div>
            <div class="meta"><span class="mtag">${K.MUSCLES[r.m]}</span>${on ? '' : r.sets + ' × ' + r.reps}${!on && last ? ' · ' + esc(last) : ''}</div>${!on && r.cue ? `<div class="cue">${esc(r.cue)}</div>` : ''}</button></div>${step}`;
        }).join('')}</div>`;
    } else if (pl.kind === 'rest' && isToday) {
      h += `<div class="card rest"><div class="moon"></div><div class="big">Rest</div><div class="k">${esc(pl.why || 'Recovery day')}. Muscle grows while you recover.</div></div>`;
    } else if (pl.kind === 'badminton' && isToday && !(day.act || []).some(a => a.a === 'badminton')) {
      h += `<div class="card"><div class="row"><div class="sp"><div class="h2" style="font-size:17px">Badminton today</div><div class="k">Moderate, 60 min. Change it after if needed.</div></div><button class="chip on" data-a="quickact" data-v="badminton">Log it</button></div></div>`;
    }
    if (runDay && isToday) h += `<div class="card"><div class="row">${I.run}<div class="sp"><b>Outdoor run day</b><div class="k">Optional. Easy pace, 20–40 min.</div></div><button class="chip" data-a="act" data-pre="running">Log run</button></div></div>`;
    // day log: only what is not already in the plan list
    const exAll = (day.ex || []).map((e, i) => [e, i]), extra = exAll.filter(([e]) => !(showPlan && recs.some(r => r.ex.id === e.id)));
    const act = day.act || [], la = lastAct(iso);
    h += `<div class="card"><div class="row" style="margin-bottom:6px"><div class="h2 sp" style="font-size:17px">${showPlan ? 'Also logged' : isToday ? 'Logged today' : 'Logged on ' + D.short(iso)}</div><button class="chip ${day.steps ? 'on' : ''}" data-a="steps">${I.shoe}7,000 steps</button></div>`;
    if (!extra.length && !act.length) h += `<div class="k3" style="padding:4px 0 8px">${showPlan ? 'Anything outside the plan shows here.' : 'Nothing logged yet. Tap a muscle on the body or use the buttons below.'}</div>`;
    extra.forEach(([e, i]) => { h += `<button class="ex" style="width:100%;text-align:left" data-a="editex" data-i="${i}"><span class="mtag">${K.MUSCLES[e.m]}</span><span class="sp nm" style="font-size:15px">${esc(exName(e))}</span><span class="meta">${esc(setsTxt(e) || (e.seed ? '' : '3 sets'))}</span></button>`; });
    act.forEach((a, i) => { const kc = K.actKcal(a, K.latest(data(), 'w', iso) || 70); h += `<button class="ex" style="width:100%;text-align:left" data-a="editact" data-i="${i}"><span class="mtag act">Activity</span><span class="sp nm" style="font-size:15px">${esc(actName(a))}</span><span class="meta">${['Low', 'Moderate', 'High'][a.lvl ?? 1]} · ${a.min || 60} min · ${kc} kcal</span></button>`; });
    h += `<div class="g2" style="margin-top:10px"><button class="btn btn2" data-a="pick">${I.plus}Exercise</button><button class="btn btn2" data-a="act">${I.plus}Activity</button></div>
      ${la ? `<button class="chip" style="margin-top:10px" data-a="againact">${I.plus}Again: ${esc(actName(la))} · ${la.min || 60} min</button>` : ''}</div>`;
    return h + '</div>';
  }
  // inline sets / reps / kg stepper under a ticked exercise
  function stepper(e, ex) {
    const kgStep = ex && ex.comp ? 2.5 : 1;
    const f = (k, label, v, stepv) => `<div class="stp"><small>${label}</small><div class="stpb"><button data-a="bump" data-id="${e.id}" data-f="${k}" data-v="${-stepv}" aria-label="Less ${label}">−</button><b>${v == null ? '–' : f1(v)}</b><button data-a="bump" data-id="${e.id}" data-f="${k}" data-v="${stepv}" aria-label="More ${label}">+</button></div></div>`;
    return `<div class="steps">${f('sets', 'Sets', e.sets, 1)}${f('reps', 'Reps', e.reps, 1)}${f('kg', 'kg', e.kg, kgStep)}</div>`;
  }

  function logEx(iso, m, id, name) {
    const day = S.day(iso); day.ex = day.ex || [];
    if (day.ex.some(e => e.id === id)) return false;
    const last = K.lastLog(data(), id, iso);
    day.ex.push({ id, m, n: name, sets: last && last.sets != null ? last.sets : 3, reps: last && last.reps != null ? last.reps : 10, kg: last && last.kg != null ? last.kg : null }); return true;
  }
  function unlogEx(iso, id) {
    const day = S.day(iso); const i = (day.ex || []).findIndex(e => e.id === id);
    if (i < 0) return null; const [e] = day.ex.splice(i, 1); S.clean(iso); return { e, i };
  }

  // muscle sheet: full list grouped, search as an extra
  function openMuscle(m, iso) {
    iso = iso || sel;
    const p = P(), d = data();
    const pl = K.planFor(p, d, iso);
    const picks = pl.kind === 'gym' && pl.session !== 'X' ? K.recommend(p, d, iso, pl.session).filter(r => r.m === m).map(r => r.ex.id) : [];
    const sets = K.setsByMuscle(d, iso, 7)[m];
    const groups = {};
    K.EX[m].forEach(e => (groups[e.group] = groups[e.group] || []).push(e));
    const row = (e, extra) => {
      const on = ((d.days[iso] || {}).ex || []).some(x => x.id === e.id), last = K.lastLog(d, e.id, iso), ok = K.allowed(p, e);
      return `<div class="ex" data-name="${esc(e.name.toLowerCase())}"><button class="tick ${on ? 'on' : ''}" data-a="mtick" data-id="${e.id}" data-m="${m}" aria-label="Done ${esc(e.name)}">${I.check}</button>
        <button class="sp" style="text-align:left" data-a="sets" data-id="${e.id}" data-m="${m}" data-from="m"><div class="nm">${esc(e.name)}${!ok ? '<em>check your injury</em>' : ''}</div>${last ? `<div class="meta">Last ${esc(D.short(last.d).slice(4))}: ${esc(setsTxt(last) || 'done')}</div>` : ''}</button></div>`;
    };
    const sh = openSheet(`<div class="sh"><div class="sp"><div class="h2">${K.MUSCLES[m]}</div><div class="k">${sets} sets in 7 days · aim for 10–20</div></div><button class="ib" data-a="close" aria-label="Close">${I.x}</button></div>
      <div class="strack" style="margin-bottom:12px"><div class="band"></div><i class="${sets > 20 ? 'over' : sets < 10 ? 'low' : ''}" style="width:${Math.min(100, sets / 25 * 100)}%"></i></div>
      <div class="row" style="margin-bottom:10px"><span class="k sp">Logging for</span><button class="chip on" data-a="mdate" data-m="${m}">${I.cal}${iso === TODAY() ? 'Today' : esc(D.short(iso))}</button></div>
      <div style="position:relative;margin-bottom:4px"><input id="msearch" placeholder="Search, or scroll the full list" aria-label="Search exercises" autocomplete="off"></div>
      <div id="mlist">${picks.length ? `<div class="grp today">TODAY'S PICKS</div>` + picks.map(id => row(K.EX[m].find(e => e.id === id))).join('') : ''}
      ${Object.entries(groups).map(([g, xs]) => `<div class="grp">${esc(g.toUpperCase())} · ${xs.length}</div>` + xs.map(e => row(e)).join('')).join('')}</div>
      <div style="height:12px"></div><button class="btn" data-a="close">Done</button>`, { onClose: render });
    sh.dataset.iso = iso;
    sh.querySelector('#msearch').addEventListener('input', ev => {
      const q = ev.target.value.trim().toLowerCase();
      sh.querySelectorAll('#mlist .ex').forEach(r => r.style.display = !q || r.dataset.name.includes(q) ? '' : 'none');
      sh.querySelectorAll('#mlist .grp').forEach(g => g.style.display = q ? 'none' : '');
    });
  }
  function openPicker() {
    openSheet(`<div class="sh"><div class="h2 sp">Which muscle?</div><button class="ib" data-a="close">${I.x}</button></div>
      <div class="g3">${Object.entries(K.MUSCLES).map(([m, n]) => `<button class="tile" data-a="pickm" data-m="${m}">${n}<span class="k3" style="display:block">${K.EX[m].length} exercises</span></button>`).join('')}</div>`);
  }
  function openSets(id, m, iso, idx) {
    iso = iso || sel;
    const d = data(), day = d.days[iso] || {}, list = day.ex || [];
    const entry = idx != null ? list[idx] : list.find(e => e.id === id);
    const ex = id ? K.EX[m].find(e => e.id === id) : null;
    const name = entry ? exName(entry) : ex.name;
    const last = id ? K.lastLog(d, id, iso) : null, cue = ex ? K.cue(ex, last) : '';
    const v = k => entry && entry[k] != null ? entry[k] : '';
    const sh = openSheet(`<div class="sh"><div class="sp"><div class="k">${K.MUSCLES[m]} · ${iso === TODAY() ? 'today' : esc(D.short(iso))}</div><div class="h2">${esc(name)}</div></div><button class="ib" data-a="close">${I.x}</button></div>
      ${last ? `<div class="card" style="margin:0 0 12px;padding:12px"><div class="k">Last time, ${esc(D.short(last.d))}</div><b>${esc(setsTxt(last) || 'Logged, no numbers')}</b>${cue ? `<div class="cue" style="color:var(--green);font-size:14px">${esc(cue)}</div>` : ''}</div>` : ''}
      <div class="g3"><div class="field"><label for="s-sets">Sets</label><input id="s-sets" type="number" inputmode="numeric" min="1" max="12" placeholder="3" value="${esc(v('sets'))}"></div>
      <div class="field"><label for="s-reps">Reps</label><input id="s-reps" type="number" inputmode="numeric" min="1" max="50" placeholder="6–12" value="${esc(v('reps'))}"></div>
      <div class="field"><label for="s-kg">kg</label><input id="s-kg" type="number" inputmode="decimal" step="0.5" min="0" placeholder="${last && last.kg != null ? esc(last.kg) : '—'}" value="${esc(v('kg'))}"></div></div>
      <div class="k3" style="margin:-4px 0 14px">All optional. 6–12 reps, stop with 1–3 reps left.</div>
      <button class="btn" data-a="savesets">Save</button>
      ${entry ? `<div style="text-align:center;margin-top:8px"><button class="link danger" data-a="delex">Remove from this day</button></div>` : ''}`);
    Object.assign(sh.dataset, { id: id || '', m, iso, idx: idx != null ? idx : '' });
  }
  function openAct(pre, iso, idx) {
    iso = iso || sel;
    const day = data().days[iso] || {}, a = idx != null ? (day.act || [])[idx] : null;
    const st = { a: a ? a.a : pre || 'badminton', lvl: a ? (a.lvl ?? 1) : 1, min: a ? (a.min || 60) : 60, watch: a && a.watch != null ? a.watch : '' };
    const W = K.latest(data(), 'w', iso) || 70;
    const sh = openSheet(`<div class="sh"><div class="h2 sp">${a ? 'Edit activity' : 'Add activity'}</div><button class="ib" data-a="close">${I.x}</button></div>
      <div class="g3" id="atiles">${K.ACTS.map(x => `<button class="tile ${x[0] === st.a ? 'on' : ''}" data-a="atile" data-v="${x[0]}">${x[1]}</button>`).join('')}</div>
      <label style="margin-top:14px">How hard?</label><div class="seg" id="alvl">${['Low', 'Moderate', 'High'].map((n, i) => `<button class="${i === st.lvl ? 'on' : ''}" data-a="alvl" data-v="${i}">${n}</button>`).join('')}</div>
      <label style="margin-top:14px">How long?</label><div class="chips" id="amin">${[30, 45, 60, 90, 120].map(n => `<button class="chip ${n === st.min ? 'on' : ''}" data-a="amin" data-v="${n}">${n < 120 ? n + ' min' : '2 h'}</button>`).join('')}</div>
      <div class="field" style="margin-top:14px"><label for="a-watch">Watch calories (optional)</label><input id="a-watch" type="number" inputmode="numeric" placeholder="from your watch" value="${esc(st.watch)}"></div>
      <div class="k" id="akc" style="margin:-4px 0 14px"></div>
      <button class="btn" data-a="saveact">Save</button>
      ${a ? `<div style="text-align:center;margin-top:8px"><button class="link danger" data-a="delact">Remove</button></div>` : ''}`);
    sh._st = st; Object.assign(sh.dataset, { iso, idx: idx != null ? idx : '' });
    const upd = () => { st.watch = sh.querySelector('#a-watch').value; sh.querySelector('#akc').textContent = '≈ ' + K.actKcal({ a: st.a, lvl: st.lvl, min: st.min, watch: num(st.watch) }, W) + ' kcal counted (60% of the estimate)'; };
    sh._upd = upd; sh.querySelector('#a-watch').addEventListener('input', upd); upd();
  }
  function openCal(pick) {
    const first = D.parse(sel); first.setDate(1);
    let y = first.getFullYear(), mo = first.getMonth();
    const sh = openSheet('<div id="calbody"></div>');
    const draw = () => {
      const start = new Date(y, mo, 1), pad = (start.getDay() + 6) % 7, n = new Date(y, mo + 1, 0).getDate(), t = TODAY();
      let g = ['M', 'T', 'W', 'T', 'F', 'S', 'S'].map(x => `<div class="wd">${x}</div>`).join('') + '<div></div>'.repeat(pad);
      for (let i = 1; i <= n; i++) {
        const iso = D.iso(new Date(y, mo, i)), e = dayHas(iso), f = foodHas(iso);
        g += `<button class="${iso === sel ? 'sel' : ''}" ${iso > t ? 'disabled' : ''} data-a="calpick" data-d="${iso}">${i}${e ? `<i class="${f ? 'x' : ''}"></i>` : ''}${f ? `<i class="f ${e ? '' : 'solo'}"></i>` : ''}</button>`;
      }
      sh.querySelector('#calbody').innerHTML = `<div class="sh"><button class="ib" data-a="calnav" data-v="-1" aria-label="Previous month">${I.left}</button><div class="h2 sp" style="text-align:center">${D.MO[mo]} ${y}</div><button class="ib" data-a="calnav" data-v="1" aria-label="Next month">${I.right}</button></div>
        <div class="cal">${g}</div><div class="legend" style="margin:12px 0"><span><i style="background:var(--blue)"></i>Exercise</span><span><i style="background:var(--green)"></i>Food</span></div>
        <button class="btn btn2" data-a="close">Close</button>`;
    };
    sh._nav = dir => { mo += dir; if (mo < 0) { mo = 11; y--; } if (mo > 11) { mo = 0; y++; } draw(); };
    sh._pick = pick; draw();
  }

  // ---------- FOOD ----------
  function foodView() {
    const p = P(), d = data(), iso = sel, tg = K.dayTarget(p, d, iso), fd = K.dayFood(d, iso), day = d.days[iso] || {};
    let h = topBar('Food', true) + strip('food') + '<div class="view">';
    if (iso === TODAY()) { const n = K.nudge(p, d, iso); if (n && (n.kind === 'refeed' || n.kind === 'refeedon' || n.kind === 'off')) h += nudgeView(n); }
    if (!tg) {
      h += `<div class="card empty"><b>Your targets need a few numbers</b>Add weight, height, age, sex and body fat % to get daily targets.<div style="height:12px"></div><button class="btn" data-a="weigh">${I.scale}Add a weigh-in</button></div>`;
    } else {
      const type = { training: 'Training day', rest: 'Rest day', refeed: 'Refeed day' }[tg.type];
      const B = [['Protein', fd.p, tg.p, 'good', 'p'], ['Fibre', fd.fib, tg.fib, 'good', 'fib'], ['Carbs', fd.c, tg.c, 'limit', 'c'], ['Fat', fd.f, tg.f, 'limit', 'f']];
      h += `<div class="card"><div class="row"><div class="sp"><div class="k">${type}${tg.extra ? ' · +' + tg.extra + ' kcal from activity' : ''}</div><div class="kc"><b>${cnt(fd.kcal)}</b><span class="k">of ${fmt(tg.kcal)} kcal</span></div></div><span class="chip ${tg.type === 'refeed' ? 'on' : tg.type === 'rest' ? 'blue' : ''}">${tg.type === 'rest' ? I.moon : tg.type === 'refeed' ? I.flame : I.zap}${tg.type === 'rest' ? 'Lower' : tg.type === 'refeed' ? 'Maintenance' : 'Fuel up'}</span></div>
        <div class="bars">${B.map(([n, v, t, kind, cls]) => {
          const pc = t ? Math.round(v / t * 100) : 0, over = pc > 100;
          return `<div class="bar ${cls}"><div class="pc">${cnt(pc, 0, '%')}</div><div class="tube ${over ? 'over' : ''}">${over ? '<i class="bub"></i><i class="bub"></i><i class="bub"></i><i class="bub"></i>' : ''}<i class="tline"></i><div class="fill ${pc ? '' : 'empty'}" data-h="${Math.min(125, pc) / 1.25}%"></div></div><div class="nm">${n}${over && kind === 'limit' ? ' <span style="color:var(--c)">over</span>' : ''}</div><div class="g">${fmt(v)} / ${fmt(t)} g</div></div>`;
        }).join('')}</div>${fd.pending ? `<div class="k3" style="text-align:center;margin-top:10px"><span class="pend" style="display:inline-block;margin-right:6px"></span>${fd.pending} item${fd.pending > 1 ? 's' : ''} not counted yet. Tap Run.</div>` : ''}</div>`;
    }
    const emptySlots = K.SLOTS.filter(sl => !(day.food || []).some(e => e.slot === sl));
    for (const slot of K.SLOTS) {
      const es = (day.food || []).map((e, i) => [e, i]).filter(([e]) => e.slot === slot);
      if (!es.length) continue;
      const kc = es.reduce((a, [e]) => a + (e.est ? +e.est.kcal || 0 : 0), 0);
      h += `<div class="card slot"><div class="slot-h"><div class="h2">${slot}</div>${kc ? `<span class="sk">${fmt(kc)} kcal</span>` : ''}<button class="plus" data-a="food" data-s="${slot}" aria-label="Add to ${slot}">${I.plus}</button></div>
        ${es.map(([e, i]) => `<button class="fe" style="width:100%;text-align:left" data-a="editfood" data-i="${i}">${e.est ? '' : '<span class="pend" aria-label="Not estimated"></span>'}<span class="t">${esc(e.txt)}${e.time ? `<small>${esc(e.time)}</small>` : ''}</span><span class="v">${e.est ? fmt(e.est.kcal) + ' kcal · ' + fmt(e.est.p) + ' g P' : 'not run'}</span></button>`).join('')}</div>`;
    }
    if (emptySlots.length) h += `<div class="card addrow"><div class="k3" style="margin-bottom:8px">${emptySlots.length === 4 ? 'Nothing logged yet. Add a meal:' : 'Add a meal'}</div><div class="chips">${emptySlots.map(sl => `<button class="chip add" data-a="food" data-s="${sl}">${I.plus}${sl}</button>`).join('')}</div></div>`;
    // micronutrients
    if (tg) {
      const sex = p.sex || 'M';
      let src = fd, label = 'today';
      if (microWeek) {
        const ds = D.range(iso, 7).filter(x => K.dayFood(d, x).n);
        src = { fe: 0, ca: 0, vd: 0, b12: 0, na: 0 };
        ds.forEach(x => { const f = K.dayFood(d, x); for (const k in src) src[k] += f[k]; });
        for (const k in src) src[k] = ds.length ? src[k] / ds.length : 0;
        label = ds.length ? 'daily average, ' + ds.length + ' logged days' : 'no logged days';
      }
      h += `<div class="card"><div class="row" style="margin-bottom:8px"><div class="sp"><div class="h2" style="font-size:17px">Micronutrients</div><div class="k3">${label} · ICMR-NIN targets</div></div><div class="seg" style="width:130px"><button class="${microWeek ? '' : 'on'}" data-a="micro" data-v="0">Day</button><button class="${microWeek ? 'on' : ''}" data-a="micro" data-v="1">Week</button></div></div>
        ${K.MICRO.map(([k, n, u, t, lim]) => { const v = src[k] || 0, tv = t[sex] || t.M, pc = Math.round(v / tv * 100); return `<div class="mrow"><span>${n}</span><div class="mbar"><i class="${lim && pc > 100 ? 'over' : ''}" data-w="${Math.min(100, pc)}%"></i></div><span class="v">${lim ? pc + '% of limit' : pc + '%'}</span></div>`; }).join('')}</div>`;
    }
    h += '</div>';
    const ai = K.aiPick(), pend = fd.pending;
    h += `<div class="fab"><button class="btn" data-a="run" ${busy === 'food' || !pend || !ai ? 'disabled' : ''}>${busy === 'food' ? `<span class="spin"></span>Estimating ${pend} with ${K.aiName()}…` : `${I.sparkle}Run${pend ? ' · estimate ' + pend + ' new' : ''}`}</button>
      <div class="fabnote">${!ai ? '<button class="link" style="pointer-events:auto;min-height:32px" data-a="settings">Add an AI key in Settings to estimate</button>' : !pend ? 'Nothing new to estimate' : 'Uses your ' + K.aiName() + ' key'}</div></div>`;
    return h;
  }
  // recent distinct meals for a slot (last 21 days), estimated ones first
  function recentMeals(slot) {
    const out = [], seen = new Set();
    const ds = Object.keys(data().days).filter(x => x <= sel && x >= D.add(sel, -21)).sort().reverse();
    for (const x of ds) for (const f of (data().days[x].food || []).slice().reverse()) {
      const k = f.txt.trim().toLowerCase(); if (seen.has(k)) continue; seen.add(k);
      out.push({ f, same: f.slot === slot });
    }
    return out.sort((a, b) => (b.same - a.same) || (!!b.f.est - !!a.f.est)).slice(0, 8).map(o => o.f);
  }
  function openFood(slot, idx) {
    const day = data().days[sel] || {}, e = idx != null ? day.food[idx] : null;
    slot = e ? e.slot : slot;
    const rec = e ? [] : recentMeals(slot);
    const sh = openSheet(`<div class="sh"><div class="sp"><div class="k">${sel === TODAY() ? 'Today' : esc(D.short(sel))}</div><div class="h2">${esc(slot)}</div></div><button class="ib" data-a="close">${I.x}</button></div>
      ${rec.length ? `<label>Again? One tap adds it${rec.some(r => r.est) ? ', with its numbers' : ''}</label><div class="chips recent" style="margin-bottom:14px">${rec.map((r, i) => `<button class="chip" data-a="foodagain" data-i="${i}">${r.est ? '' : '<span class="pend"></span>'}${esc(r.txt.length > 34 ? r.txt.slice(0, 32) + '…' : r.txt)}</button>`).join('')}</div>` : ''}
      <div class="field"><label for="f-txt">${rec.length ? 'Or type something new' : 'What did you eat?'}</label><textarea id="f-txt" rows="3" placeholder="2 chapati, 1 katori dal, curd">${esc(e ? e.txt : '')}</textarea></div>
      <div class="field"><label for="f-time">Time (optional)</label><input id="f-time" type="time" value="${esc(e ? e.time : '')}"></div>
      ${e && e.est ? `<div class="k3" style="margin:-4px 0 12px">${fmt(e.est.kcal)} kcal · P ${fmt(e.est.p)} g · C ${fmt(e.est.c)} g · F ${fmt(e.est.f)} g · fibre ${fmt(e.est.fib)} g. Changing the text clears this.</div>` : ''}
      <button class="btn" data-a="savefood">${e ? 'Save' : 'Add'}</button>
      ${e ? `<div style="text-align:center;margin-top:8px"><button class="link danger" data-a="delfood">Remove</button></div>` : '<div class="k3" style="text-align:center;margin-top:8px">Numbers appear after you tap Run.</div>'}`);
    Object.assign(sh.dataset, { slot, idx: idx != null ? idx : '' }); sh._rec = rec;
    setTimeout(() => { const t = sh.querySelector('#f-txt'); if (!e && !rec.length) t.focus(); }, 320);
  }
  async function runFood() {
    const day = S.day(sel), items = (day.food || []).filter(e => !e.est);
    if (!items.length || busy) return;
    busy = 'food'; render();
    try {
      const out = await K.estimateFood(items);
      let n = 0;
      out.forEach(r => { const it = items[r.i]; if (!it) return; it.est = {}; ['kcal', 'p', 'c', 'f', 'fib', 'fe', 'ca', 'vd', 'b12', 'na'].forEach(k => it.est[k] = Math.max(0, +r[k] || 0)); n++; });
      save(); busy = null; render(); toast(n + ' item' + (n > 1 ? 's' : '') + ' estimated');
    } catch (err) { busy = null; render(); toast(err.message, null, 6000); }
  }

  // ---------- MY BODY ----------
  function spark(pts, color, unit) {
    if (pts.length < 2) return `<div class="k3" style="height:90px;display:grid;place-items:center">${pts.length ? 'One reading so far: ' + f1(pts[0].v) + unit : 'No readings yet'}</div>`;
    const W = 300, H = 90, xs = pts.map((_, i) => 8 + i * (W - 16) / (pts.length - 1)), vs = pts.map(p => p.v);
    const lo = Math.min(...vs), hi = Math.max(...vs), rg = hi - lo || 1, y = v => 12 + (H - 30) * (1 - (v - lo) / rg);
    const d = pts.map((p, i) => (i ? 'L' : 'M') + xs[i].toFixed(1) + ' ' + y(p.v).toFixed(1)).join(' ');
    return `<svg class="chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" style="height:90px"><path d="${d} L${xs[xs.length - 1]} ${H - 14} L8 ${H - 14}Z" fill="${color}" opacity=".12"/><path d="${d}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>${pts.map((p, i) => `<circle cx="${xs[i]}" cy="${y(p.v)}" r="3" fill="${color}"/>`).join('')}</svg>
      <div class="row k3"><span>${esc(D.short(pts[0].d).slice(4))}</span><span class="sp"></span><span>${esc(D.short(pts[pts.length - 1].d).slice(4))}</span></div>`;
  }
  function bodyView() {
    const p = P(), d = data(), t = TODAY(), plan = p.plan && !p.plan.missing ? p.plan : null;
    const seg = ui.bodySeg || 'over';
    let h = topBar('My Body', false) + `<div class="segwrap"><div class="seg">${[['over', 'Overview'], ['trend', 'Trends'], ['plan', 'Plan']].map(([k, n]) => `<button class="${seg === k ? 'on' : ''}" data-a="bseg" data-v="${k}">${n}</button>`).join('')}</div></div><div class="view">`;
    const fatNow = K.avg7(d, 'fat', t), wNow = K.latest(d, 'w', t);
    const ws = (d.weigh || []).slice().sort((a, b) => a.d < b.d ? -1 : 1);
    const lastTwo = k => { const xs = ws.filter(w => num(w[k]) != null); return [xs.length ? +xs[xs.length - 1][k] : null, xs.length > 1 ? +xs[xs.length - 2][k] : null]; };
    const delta = (k, good) => { const [v, pv] = lastTwo(k), dl = v != null && pv != null ? v - pv : null; if (!dl) return ''; const cls = (dl < 0) === (good === 'down') ? 'dn' : 'up'; return `<em class="${cls}">${dl > 0 ? '▲' : '▼'}${f1(Math.abs(dl))}</em>`; };
    const days = D.range(t, 14);
    if (seg === 'over') {
      if (plan) {
        const start = p.start || { fat: plan.F }, span = start.fat - plan.targetFat;
        const prog = span > 0 && fatNow != null ? Math.max(0, Math.min(1, (start.fat - fatNow) / span)) : 0;
        const C = 2 * Math.PI * 56, pr = Math.max(prog, 0.02), th = 2 * Math.PI * pr;
        h += `<div class="card hero"><div class="ringwrap"><div class="ring"><svg viewBox="0 0 132 132"><circle class="tr" cx="66" cy="66" r="56"/><circle class="pr" cx="66" cy="66" r="56" stroke-dasharray="${C}" stroke-dashoffset="${C}" data-off="${C * (1 - pr)}"/><circle class="cap" cx="${(66 + 56 * Math.cos(th)).toFixed(1)}" cy="${(66 + 56 * Math.sin(th)).toFixed(1)}" r="7"/></svg><div class="ct"><b>${cnt(fatNow, 1, '%')}</b><small>body fat</small></div></div>
          <div class="sp"><div class="k">Weight</div><div class="bigw">${cnt(wNow, 1)}<small> kg</small>${delta('w', 'down')}</div><div class="k" style="margin-top:8px">Target ${plan.targetFat}% by</div><div class="bigt">${esc(D.nice(plan.targetDate))}</div><div class="k3" style="margin-top:4px">${Math.round(prog * 100)}% of the way</div></div></div>
          ${weighDue() ? `<div class="row due">${I.scale}<span class="sp" style="font-size:14px">Weekly weigh-in is due</span></div>` : ''}</div>`;
      } else {
        h += `<div class="card hero empty"><b>No plan yet</b>${p.plan && p.plan.missing ? 'Still needed: ' + esc(p.plan.missing.join(', ')) + '.' : 'Add a weigh-in with your weight and body fat %.'}<div style="height:12px"></div><button class="btn" data-a="planlock">${I.target}See my plan</button></div>`;
      }
      const waist = K.latest(d, 'waist', t), whtr = waist && num(p.height) ? waist / p.height : null;
      const KP = [['Muscle', 'mus', '%', 'up'], ['Visceral fat', 'visc', '', 'down'], ['Resting HR', 'rhr', 'bpm', 'down'], ['BMI', 'bmi', '', 'down'], ['Waist', 'waist', 'cm', 'down']];
      h += `<div class="card"><div class="kpis">${KP.map(([n, k, u, good]) => { const [v] = lastTwo(k); return `<div class="kpi"><small>${n}</small><b>${v == null ? '–' : f1(v)}</b><span class="k3">${v == null ? '' : u}</span>${delta(k, good)}</div>`; }).join('')}
        <div class="kpi"><small>Waist ÷ height</small><b class="${whtr == null ? '' : whtr < 0.5 ? 'ok' : 'bad'}">${whtr == null ? '–' : whtr.toFixed(whtr >= 0.495 && whtr < 0.505 ? 3 : 2)}</b><span class="k3">${whtr == null ? '' : whtr < 0.5 ? ' good' : ' aim < 0.5'}</span></div></div></div>`;
      const col = s => s == null ? '' : s >= 80 ? 'background:linear-gradient(135deg,#2CC98E,#22B57E);color:#fff;box-shadow:0 6px 12px -6px rgba(34,181,126,.8)' : s >= 60 ? 'background:rgba(44,201,142,.28);color:#11694a' : s >= 40 ? 'background:rgba(108,131,245,.24);color:#3f55c9' : 'background:rgba(255,122,107,.22);color:#B8402F';
      const scores = days.map(x => K.score(p, d, x));
      const vals = scores.filter(Boolean).map(s => s.total), avg = vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : null;
      let streak = 0; for (let i = scores.length - 1; i >= 0; i--) { const s = scores[i]; if (s && s.total >= 60) streak++; else if (i === scores.length - 1) continue; else break; }
      h += `<div class="card"><div class="row" style="margin-bottom:10px"><div class="sp"><div class="h2" style="font-size:18px">Last 14 days</div><div class="k3">Workout 40 · protein 30 · calories 20 · steps 10</div></div>
        ${streak ? `<div class="streak">${I.flame}<b>${streak}</b><small>day${streak > 1 ? 's' : ''}</small></div>` : ''}<div style="text-align:right"><b style="font:800 26px var(--fd)">${avg == null ? '–' : cnt(avg)}</b><div class="k3">average</div></div></div>
        <div class="sq">${days.slice(0, 7).map(x => `<small>${D.WD[D.dow(x)][0]}</small>`).join('')}${days.map((x, i) => `<button style="${col(scores[i] ? scores[i].total : null)};animation:rise .4s ${i * 0.03}s var(--e) both" data-a="score" data-d="${x}" aria-label="${esc(D.short(x))}">${scores[i] ? scores[i].total : '–'}</button>`).join('')}</div>
        <div class="k3" style="margin-top:8px">${streak ? 'Streak = days in a row scoring 60 or more.' : 'Score 60 or more on consecutive days to start a streak.'}</div></div>`;
    }
    if (seg === 'trend') {
      const pts = k => ws.filter(w => num(w[k]) != null).slice(-12).map(w => ({ d: w.d, v: +w[k] }));
      h += `<div class="card"><div class="k">Weight</div><b class="bigw">${f1(wNow)}<small> kg</small></b>${spark(pts('w'), '#6C83F5', ' kg')}</div>
        <div class="card"><div class="k">Body fat (7-day average)</div><b class="bigw">${f1(fatNow)}<small>%</small></b>${spark(pts('fat'), '#FF7A6B', '%')}</div>`;
      const cal = days.map(x => { const fd = K.dayFood(d, x), tg = K.dayTarget(p, d, x); return { x, v: fd.n ? fd.kcal : null, t: tg ? tg.kcal : null }; });
      const mx = Math.max(1, ...cal.map(c => Math.max(c.v || 0, c.t || 0)));
      h += `<div class="card"><div class="h2" style="font-size:18px">Calories vs target</div><div class="k3" style="margin-bottom:8px">Mint = within 10% · honey = over · blue = under · line = target</div>
        <div class="calbars">${cal.map(c => {
          const r = c.v != null && c.t ? c.v / c.t : null, bg = r == null ? '#F1E9E4' : r > 1.1 ? 'linear-gradient(#FFDA8C,#FFB938)' : r < 0.9 ? 'linear-gradient(#C3CEFF,#8A9CFA)' : 'linear-gradient(#8EE8C3,#2CC98E)';
          return `<div><div class="cb" style="background:${bg}" data-h="${c.v != null ? Math.max(4, c.v / mx * 100) : 4}%"></div>${c.t ? `<i style="bottom:${c.t / mx * 100}%"></i>` : ''}</div>`;
        }).join('')}</div><div class="row k3" style="margin-top:4px"><span>${esc(D.short(days[0]).slice(4))}</span><span class="sp"></span><span>Today</span></div></div>`;
      const sets = K.setsByMuscle(d, t, 7);
      h += `<div class="card"><div class="h2" style="font-size:18px">Sets per muscle, 7 days</div><div class="k3" style="margin-bottom:6px">Shaded band = 10–20 sets, the growth zone</div>${Object.entries(K.MUSCLES).map(([m, n]) => `<div class="srow"><span>${n}</span><div class="strack"><div class="band"></div><i class="${sets[m] > 20 ? 'over' : sets[m] < 10 ? 'low' : ''}" data-w="${Math.min(100, sets[m] / 25 * 100)}%"></i></div><span class="k" style="text-align:right">${sets[m]}</span></div>`).join('')}</div>`;
    }
    if (seg === 'plan') {
      if (plan) {
        const tr = K.macros(plan.kcal.training, plan.p), rs = K.macros(plan.kcal.rest, plan.p), rp = K.replan(p, d, t);
        h += `<div class="card hero"><div class="row"><div class="sp"><div class="k">${f1(plan.F)}% → ${plan.targetFat}% body fat</div><div class="bigt">${esc(D.nice(plan.targetDate))}</div><div class="k3">Locked ${esc(D.nice(plan.date))} · BMR ${fmt(plan.bmr)} from ${plan.bmrFrom} · ${f1(plan.weekly)} kg fat a week</div></div>${I.target}</div>
          <div class="pgrid"><div><b>${fmt(plan.kcal.training)}</b><small>kcal training</small></div><div><b>${fmt(plan.kcal.rest)}</b><small>kcal rest</small></div><div><b>${fmt(plan.kcal.refeed)}</b><small>kcal refeed</small></div></div>
          <div class="pgrid"><div><b>${tr.p} g</b><small>protein</small></div><div><b>${tr.f}/${rs.f} g</b><small>fat train/rest</small></div><div><b>${tr.fib} g</b><small>fibre</small></div></div>
          ${plan.notes && plan.notes.length ? `<div class="k3" style="margin-top:8px">${esc(plan.notes.join(' · '))}</div>` : ''}</div>
          <div class="card">${rp && rp.due ? `<b>Re-plan</b><div class="k">${esc(rp.text)}</div>${rp.enough ? `<div style="height:10px"></div><button class="btn" data-a="applyreplan" data-v="${rp.delta}">${rp.delta ? 'Apply ' + (rp.delta > 0 ? '+' : '') + rp.delta + ' kcal' : 'Keep plan for 2 more weeks'}</button>` : ''}` : `<div class="row">${I.cal}<div class="sp"><b>Next re-plan</b><div class="k">${esc(D.nice(rp ? rp.dueDate : t))}, from your weigh-ins</div></div></div>`}</div>`;
      } else {
        h += `<div class="card empty"><b>No plan yet</b>${p.plan && p.plan.missing ? 'Still needed: ' + esc(p.plan.missing.join(', ')) + '.' : 'Add a weigh-in with your weight and body fat %.'}<div style="height:12px"></div><button class="btn" data-a="planlock">${I.target}See my plan</button></div>`;
      }
    }
    h += `</div><div class="fab"><button class="btn" data-a="weigh">${I.scale}Weigh-in</button></div>`;
    return h;
  }
  function openWeigh() {
    const t = TODAY(), ex = (data().weigh || []).find(w => w.d === t) || {};
    const prev = k => K.latest(data(), k, t);
    const F = [['w', 'Weight (kg)', 'decimal'], ['fat', 'Body fat %', 'decimal'], ['mus', 'Muscle %', 'decimal'], ['bmi', 'BMI', 'decimal'], ['bmr', 'BMR (kcal)', 'numeric'], ['visc', 'Visceral fat', 'decimal'], ['rhr', 'Resting heart rate', 'numeric'], ['waist', 'Waist (cm)', 'decimal']];
    const T = [['chest', 'Chest (cm)'], ['arm', 'Arm (cm)'], ['hip', 'Hip (cm)'], ['thigh', 'Thigh (cm)']];
    const ph = k => { const v = prev(k); return v == null ? '' : 'Last ' + f1(v); };
    const sh = openSheet(`<div class="sh"><div class="sp"><div class="k">Grey numbers are last time. Type only what changed.</div><div class="h2">Weigh-in</div></div><button class="ib" data-a="close">${I.x}</button></div>
      <div class="field"><label for="w-d">Date</label><input id="w-d" type="date" max="${t}" value="${t}"></div>
      <div class="g2">${F.map(([k, n, m]) => `<div class="field"><label for="w-${k}">${n}</label><input id="w-${k}" type="number" inputmode="${m}" step="any" placeholder="${esc(ph(k))}" value="${esc(ex[k] ?? '')}"></div>`).join('')}</div>
      <details style="margin-bottom:12px"><summary class="k" style="min-height:44px;display:flex;align-items:center;cursor:pointer">More tape measurements</summary><div class="g2">${T.map(([k, n]) => `<div class="field"><label for="w-${k}">${n}</label><input id="w-${k}" type="number" inputmode="decimal" step="any" placeholder="${esc(ph(k))}" value="${esc(ex[k] ?? '')}"></div>`).join('')}</div></details>
      <button class="btn" data-a="saveweigh">Save</button>`);
    sh._keys = F.map(f => f[0]).concat(T.map(x => x[0]));
  }
  function planSheet(onLock) {
    const p = P(), plan = K.buildPlan(p, data(), TODAY(), 0);
    if (plan.missing) {
      openSheet(`<div class="sh"><div class="h2 sp">Your plan</div><button class="ib" data-a="close">${I.x}</button></div><div class="empty"><b>A few numbers are missing</b>Still needed: ${esc(plan.missing.join(', '))}.</div>
        <div class="g2"><button class="btn btn2" data-a="editprof">Edit profile</button><button class="btn" data-a="weigh">Weigh-in</button></div>`);
      return;
    }
    const tr = K.macros(plan.kcal.training, plan.p);
    const sh = openSheet(`<div class="sh"><div class="h2 sp">Your plan</div><button class="ib" data-a="close">${I.x}</button></div>${planCard(plan, tr)}<div style="height:14px"></div><button class="btn" data-a="lockplan">Lock plan</button><div class="k3" style="text-align:center;margin-top:8px">Re-planned every 2 weeks from your weigh-ins.</div>`);
    sh._plan = plan; sh._onLock = onLock;
  }
  const planCard = (plan, tr) => `<div class="plan-card"><div class="k">${f1(plan.F)}% → ${plan.targetFat}% body fat</div><div class="dt">${plan.weeks ? esc(D.nice(plan.targetDate)) : 'Already there'}</div><div class="k3">${plan.weeks ? plan.weeks + ' weeks at ' + f1(plan.weekly) + ' kg fat a week' : 'Hold and build muscle'}</div>
    <div class="pgrid"><div><b>${fmt(plan.kcal.training)}</b><small>kcal training</small></div><div><b>${fmt(plan.kcal.rest)}</b><small>kcal rest</small></div><div><b>${tr.p} g</b><small>protein</small></div></div>${plan.notes.length ? `<div class="k3" style="margin-top:8px">${esc(plan.notes.join(' · '))}</div>` : ''}</div>`;
  function lockPlan(plan) {
    const p = P(); p.plan = plan;
    if (!p.start) p.start = { d: plan.date, fat: plan.F, w: plan.W };
    save();
  }
  function scoreSheet(iso) {
    const s = K.score(P(), data(), iso);
    const rows = s ? [['Workout', s.wk, 40, K.planFor(P(), data(), iso).kind === 'rest' ? 'Rest honoured' : s.wk ? 'Done' : 'Missed'], ['Protein', s.pr, 30, s.food.n && s.tg ? fmt(s.food.p) + ' of ' + fmt(s.tg.p) + ' g' : 'No food estimated'], ['Calories', s.ca, 20, s.food.n && s.tg ? fmt(s.food.kcal) + ' of ' + fmt(s.tg.kcal) : 'No food estimated'], ['Steps', s.stp, 10, s.stp ? '7,000 ticked' : 'Not ticked']] : [];
    openSheet(`<div class="sh"><div class="sp"><div class="k">${esc(D.short(iso))}</div><div class="h2">${s ? 'Score ' + s.total : 'Nothing logged'}</div></div><button class="ib" data-a="close">${I.x}</button></div>
      ${rows.map(([n, v, mx, note]) => `<div class="srow" style="grid-template-columns:80px 1fr 46px;padding:8px 0"><span>${n}</span><div class="strack"><i class="${v === mx ? '' : 'low'}" style="width:${v / mx * 100}%"></i></div><span class="k" style="text-align:right">${v}/${mx}</span></div><div class="k3" style="margin:-4px 0 4px 88px">${esc(note)}</div>`).join('')}
      <div style="height:12px"></div><button class="btn btn2" data-a="gotoday" data-d="${iso}">Open this day</button>`);
  }

  // ---------- SETTINGS ----------
  function settingsView() {
    const p = P(), st = S.st, s = p.set, ids = Object.keys(st.profiles);
    const ref = p.reflect;
    return `<header class="top"><button class="ib" data-a="back" aria-label="Back">${I.left}</button><h1>Settings</h1></header><div class="view">
      <div class="card"><div class="prof"><div class="av" style="width:52px;height:52px;font-size:20px">${esc((p.name || 'M')[0].toUpperCase())}</div><div class="sp"><div class="h2">${esc(p.name)}</div><div class="k">${[p.sex === 'F' ? 'Female' : p.sex === 'M' ? 'Male' : '', p.age ? p.age + ' y' : '', p.height ? p.height + ' cm' : ''].filter(Boolean).join(' · ') || 'Profile on this phone'}</div></div><button class="chip" data-a="editprof">Edit</button></div>
        ${ids.length > 1 ? `<div class="grp">SWITCH PROFILE</div><div class="chips">${ids.map(id => `<button class="chip ${id === st.active ? 'on' : ''}" data-a="switch" data-id="${id}">${esc(st.profiles[id].name)}</button>`).join('')}</div>` : ''}
        <div style="height:10px"></div><button class="btn btn2" data-a="addprof">${I.plus}Add profile</button></div>
      <div class="card ref"><div class="row"><div class="sp"><div class="h2" style="font-size:17px">Reflect</div><div class="k3">How the last days went, in a few points</div></div>${I.sparkle}</div>
        <div class="seg" style="margin:12px 0"><button class="${reflectN === 15 ? 'on' : ''}" data-a="refn" data-v="15">15 days</button><button class="${reflectN === 30 ? 'on' : ''}" data-a="refn" data-v="30">30 days</button></div>
        <button class="btn" data-a="reflect" ${busy === 'ref' || !K.aiPick() ? 'disabled' : ''}>${busy === 'ref' ? `<span class="spin"></span>Reading ${reflectN} days…` : 'Run'}</button>
        ${!K.aiPick() ? '<div class="k3" style="text-align:center;margin-top:6px">Add an AI key below to use Reflect</div>' : ''}
        ${ref ? `<div style="margin-top:14px"><div class="k3">${esc(D.nice(ref.d))} · last ${ref.n} days</div><div class="hl">${esc(ref.res.headline || '')}</div>
          <h3 style="color:var(--green)">${I.thumb}Went well</h3><ul>${(ref.res.good || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul>
          <h3 style="color:var(--amber)">${I.alert}Slipped</h3><ul>${(ref.res.bad || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul>
          <h3 style="color:var(--blue)">${I.trend}Next</h3><ul>${(ref.res.improve || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}</div>
      <div class="card"><div class="h2" style="font-size:17px;margin-bottom:10px">Your week</div>
        <div class="set-item"><span class="sp">Gym days</span><div class="seg" style="width:130px"><button class="${s.gymDays === 4 ? 'on' : ''}" data-a="gym" data-v="4">4</button><button class="${s.gymDays === 5 ? 'on' : ''}" data-a="gym" data-v="5">5</button></div></div>
        <div class="set-item"><span class="sp">Badminton</span><div class="chips"><button class="chip ${s.badSat ? 'on' : ''}" data-a="bad" data-v="badSat">Sat</button><button class="chip ${s.badSun ? 'on' : ''}" data-a="bad" data-v="badSun">Sun</button></div></div>
        <div class="set-item"><span class="sp">Rest timer after a tick (90 s)</span><button class="chip ${ui.restOff ? '' : 'on'}" data-a="resttoggle">${ui.restOff ? 'Off' : 'On'}</button></div>
        <div class="set-item"><span class="sp">Outdoor run day</span><select id="runday" style="width:130px">${['None', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((n, i) => `<option value="${i ? i : ''}" ${(s.runDay == null ? 0 : +s.runDay) === i ? 'selected' : ''}>${n}</option>`).join('')}</select></div></div>
      <div class="card"><div class="row" style="margin-bottom:10px"><div class="sp"><div class="h2" style="font-size:17px">AI for food and Reflect</div><div class="k3">Used only when you tap Run. Keys stay on this phone.</div></div>${I.key}</div>
        <div class="field"><label for="k-ds">DeepSeek key</label><input id="k-ds" type="password" autocomplete="off" placeholder="sk-…" value="${esc(st.keys.deepseek)}"></div>
        <div class="field"><label for="k-oa">OpenAI key</label><input id="k-oa" type="password" autocomplete="off" placeholder="sk-…" value="${esc(st.keys.openai)}"></div>
        <label>Use</label><div class="seg"><button class="${K.aiPick() === 'deepseek' ? 'on' : ''}" data-a="aiuse" data-v="deepseek" ${st.keys.deepseek ? '' : 'disabled'}>DeepSeek</button><button class="${K.aiPick() === 'openai' ? 'on' : ''}" data-a="aiuse" data-v="openai" ${st.keys.openai ? '' : 'disabled'}>OpenAI</button></div></div>
      <div class="card"><div class="h2" style="font-size:17px;margin-bottom:4px">Data</div><div class="k3" style="margin-bottom:12px">Everything lives on this phone. Excel is your backup. Keys are never exported.</div>
        <div class="g2"><button class="btn btn2" data-a="export">${I.down}Export</button><label class="btn btn2" style="margin:0;color:var(--ink);font-size:16px">${I.up}Import<input id="imp" type="file" accept=".xlsx" hidden></label></div></div>
      <div class="card"><div class="row">${I.book}<div class="sp"><b>Built on</b><div class="k">NSCA · ACSM · ExRx · ICMR-NIN</div></div></div></div>
      <div style="text-align:center;padding:4px 0 30px"><button class="link danger" data-a="delprof">Delete ${esc(p.name)}'s profile</button><div class="k3">KAYA v1.0</div></div></div>`;
  }
  function profSheet() {
    const p = P();
    const sh = openSheet(`<div class="sh"><div class="h2 sp">Edit profile</div><button class="ib" data-a="close">${I.x}</button></div>${profFields(p)}<button class="btn" data-a="saveprof">Save</button><div class="k3" style="text-align:center;margin-top:8px">New details apply when you lock a new plan on My Body.</div>`);
    sh._d = { sex: p.sex, exp: p.exp || 'mid', inj: (p.inj || []).slice() };
  }
  const profFields = p => `<div class="field"><label for="p-name">Name</label><input id="p-name" value="${esc(p.name || '')}" placeholder="Your name"></div>
    <label>Sex, for the calorie maths</label><div class="seg" id="p-sex" style="margin-bottom:12px"><button class="${p.sex === 'M' ? 'on' : ''}" data-a="psex" data-v="M">Male</button><button class="${p.sex === 'F' ? 'on' : ''}" data-a="psex" data-v="F">Female</button></div>
    <div class="g2"><div class="field"><label for="p-age">Age</label><input id="p-age" type="number" inputmode="numeric" value="${esc(p.age ?? '')}"></div><div class="field"><label for="p-ht">Height (cm)</label><input id="p-ht" type="number" inputmode="decimal" value="${esc(p.height ?? '')}"></div></div>
    <label>Training experience</label><div class="seg" id="p-exp" style="margin-bottom:12px">${[['new', 'New'], ['mid', '1–3 years'], ['pro', '3+ years']].map(([k, n]) => `<button class="${(p.exp || 'mid') === k ? 'on' : ''}" data-a="pexp" data-v="${k}">${n}</button>`).join('')}</div>
    <label>Injuries to work around</label><div class="chips" id="p-inj" style="margin-bottom:12px">${Object.entries(K.INJURIES).map(([k, n]) => `<button class="chip ${(p.inj || []).includes(k) ? 'on' : ''}" data-a="pinj" data-v="${k}">${n}</button>`).join('')}</div>
    <div class="field"><label for="p-goal">Target body fat %</label><input id="p-goal" type="number" inputmode="decimal" value="${esc(p.goalFat ?? '')}" placeholder="e.g. 18"></div>`;

  // ---------- SETUP ----------
  let su = null;
  const SU_STEPS = ['You', 'Body', 'Training', 'Goal', 'Start'];
  function setupView() {
    if (!su) su = { i: 0, p: { sex: null, exp: 'mid', inj: [], set: { gymDays: 4, badSat: true, badSun: false } }, w: {}, seed: true };
    const i = su.i, p = su.p;
    let body = '';
    if (i === 0) body = `<h2>Welcome to KAYA</h2><p class="lead">A few details so the plan fits you. Skip anything you don't know.</p>
      <div class="field"><label for="p-name">Name</label><input id="p-name" value="${esc(p.name || '')}" placeholder="Your name"></div>
      <label>Sex, for the calorie maths</label><div class="seg" id="p-sex" style="margin-bottom:12px"><button class="${p.sex === 'M' ? 'on' : ''}" data-a="psex" data-v="M">Male</button><button class="${p.sex === 'F' ? 'on' : ''}" data-a="psex" data-v="F">Female</button></div>
      <div class="g2"><div class="field"><label for="p-age">Age</label><input id="p-age" type="number" inputmode="numeric" value="${esc(p.age ?? '')}"></div><div class="field"><label for="p-ht">Height (cm)</label><input id="p-ht" type="number" inputmode="decimal" value="${esc(p.height ?? '')}"></div></div>`;
    if (i === 1) body = `<h2>Your body today</h2><p class="lead">Straight from your smart scale and tape.</p>
      <div class="g2">${[['w', 'Weight (kg)'], ['fat', 'Body fat %'], ['mus', 'Muscle %'], ['bmi', 'BMI'], ['bmr', 'BMR (kcal)'], ['visc', 'Visceral fat'], ['rhr', 'Resting heart rate'], ['waist', 'Waist (cm)']].map(([k, n]) => `<div class="field"><label for="w-${k}">${n}</label><input id="w-${k}" type="number" inputmode="decimal" step="any" value="${esc(su.w[k] ?? '')}"></div>`).join('')}</div>
      <details><summary class="k" style="min-height:44px;display:flex;align-items:center">More tape measurements</summary><div class="g2">${[['chest', 'Chest (cm)'], ['arm', 'Arm (cm)'], ['hip', 'Hip (cm)'], ['thigh', 'Thigh (cm)']].map(([k, n]) => `<div class="field"><label for="w-${k}">${n}</label><input id="w-${k}" type="number" inputmode="decimal" step="any" value="${esc(su.w[k] ?? '')}"></div>`).join('')}</div></details>`;
    if (i === 2) body = `<h2>How you train</h2><p class="lead">So KAYA picks the right exercises.</p>
      <label>Experience</label><div class="seg" id="p-exp" style="margin-bottom:16px">${[['new', 'New'], ['mid', '1–3 years'], ['pro', '3+ years']].map(([k, n]) => `<button class="${p.exp === k ? 'on' : ''}" data-a="pexp" data-v="${k}">${n}</button>`).join('')}</div>
      <label>Injuries to work around</label><div class="chips" id="p-inj" style="margin-bottom:16px">${Object.entries(K.INJURIES).map(([k, n]) => `<button class="chip ${p.inj.includes(k) ? 'on' : ''}" data-a="pinj" data-v="${k}">${n}</button>`).join('')}</div>
      <label>Gym days a week</label><div class="seg" style="margin-bottom:16px"><button class="${p.set.gymDays === 4 ? 'on' : ''}" data-a="sugym" data-v="4">4</button><button class="${p.set.gymDays === 5 ? 'on' : ''}" data-a="sugym" data-v="5">5</button></div>
      <label>Badminton</label><div class="chips"><button class="chip ${p.set.badSat ? 'on' : ''}" data-a="subad" data-v="badSat">Saturday</button><button class="chip ${p.set.badSun ? 'on' : ''}" data-a="subad" data-v="badSun">Sunday</button></div>`;
    if (i === 3) {
      const tmp = { days: {}, weigh: [Object.assign({ d: TODAY() }, su.w)] };
      const sugg = su.w.fat ? Math.max(K.fatFloor(p.sex), Math.round(+su.w.fat - 6)) : '';
      if (p.goalFat == null && sugg) p.goalFat = sugg;
      const plan = K.buildPlan(p, tmp, TODAY(), 0); su.plan = plan;
      body = `<h2>Your target</h2><p class="lead">Steady pace: about 0.7% of body weight a week.</p>
        <div class="field"><label for="p-goal">Target body fat %</label><input id="p-goal" type="number" inputmode="decimal" value="${esc(p.goalFat ?? '')}" placeholder="e.g. 18"></div>
        ${plan.missing ? `<div class="card empty" style="margin:0"><b>Plan needs a few numbers</b>Still needed: ${esc(plan.missing.join(', '))}. You can add them later on My Body.</div>` : planCard(plan, K.macros(plan.kcal.training, plan.p))}`;
    }
    if (i === 4) body = `<h2>Start</h2><p class="lead">Begin with last week already logged, or with a clean slate.</p>
      <button class="tile ${su.seed ? 'on' : ''}" style="width:100%;text-align:left;display:block;padding:16px;margin-bottom:10px" data-a="suseed" data-v="1"><b style="font-size:17px">Start with the shared week</b><div class="k">14–21 Dec: chest, shoulders, back, legs, badminton, rest, then biceps and triceps today</div></button>
      <button class="tile ${!su.seed ? 'on' : ''}" style="width:100%;text-align:left;display:block;padding:16px" data-a="suseed" data-v="0"><b style="font-size:17px">Start blank</b><div class="k">Nothing logged yet</div></button>`;
    const lbl = i === 3 ? (su.plan && !su.plan.missing ? 'Lock plan' : 'Next') : i === 4 ? 'Start' : 'Next';
    return `<div class="setup view">${i > 0 ? `<button class="ib" data-a="suback" aria-label="Back">${I.left}</button>` : (Object.keys(S.st.profiles).length ? `<button class="ib" data-a="sucancel" aria-label="Cancel">${I.x}</button>` : '<div class="logo">KAYA</div>')}
      <div class="prog">${SU_STEPS.map((_, j) => `<i class="${j <= i ? 'on' : ''}"></i>`).join('')}</div>${body}
      <div class="foot"><button class="btn" data-a="sunext">${lbl}</button></div></div>`;
  }
  function afterSetup() { const g = $('#p-goal'); if (g) g.addEventListener('change', () => { readSetup(); render(); }); }
  function readSetup() {
    const p = su.p, v = id => { const e = document.getElementById(id); return e ? e.value.trim() : undefined; };
    if (su.i === 0) { p.name = v('p-name'); p.age = num(v('p-age')); p.height = num(v('p-ht')); }
    if (su.i === 1) for (const k of ['w', 'fat', 'mus', 'bmi', 'bmr', 'visc', 'rhr', 'waist', 'chest', 'arm', 'hip', 'thigh']) { const x = num(v('w-' + k)); if (x == null) delete su.w[k]; else su.w[k] = x; }
    if (su.i === 3) p.goalFat = num(v('p-goal'));
  }
  function finishSetup() {
    const p = su.p;
    p.name = p.name || 'Me';
    S.addProfile(p);
    const d = S.data;
    if (Object.keys(su.w).length) d.weigh.push(Object.assign({ d: TODAY() }, su.w));
    if (su.seed) K.seed(d);
    const plan = K.buildPlan(S.P, d, TODAY(), 0);
    if (!plan.missing) { S.P.plan = plan; S.P.start = { d: plan.date, fat: plan.F, w: plan.W }; } else S.P.plan = plan;
    S.persist(); save(); su = null; animNext = true; screen = 'main'; tab = 'ex'; sel = TODAY(); render();
    toast('Welcome, ' + S.P.name + (S.P.plan && !S.P.plan.missing ? '. Plan locked.' : '. Add a weigh-in on My Body for your plan.'));
  }

  // ---------- actions ----------
  const A = {
    tab: el => { animNext = true; tab = el.dataset.t; ui.tab = tab; save(); render(); window.scrollTo(0, 0); },
    day: el => { animNext = true; sel = el.dataset.d; render(); },
    cal: () => openCal(),
    calnav: el => { const sh = stack[stack.length - 1].sh; sh._nav(+el.dataset.v); },
    calpick: el => { const sh = stack[stack.length - 1].sh, pick = sh._pick; closeSheet(); if (pick) pick(el.dataset.d); else { animNext = true; sel = el.dataset.d; render(); } },
    settings: () => { closeAll(); animNext = true; screen = 'settings'; render(); window.scrollTo(0, 0); if (canHist) try { history.pushState({ kaya: 's' }, ''); } catch (e) {} },
    back: () => { if (canHist) { try { history.back(); return; } catch (e) {} } screen = 'main'; render(); },
    close: () => closeSheet(),
    undo: () => { const t = $('#toast'); if (t._undo) { t._undo(); t._undo = null; t.classList.remove('on'); } },
    rec: el => { S.day(sel).rec = el.dataset.v === '1'; save(); render(); if (el.dataset.v === '0') toast('Rest today. The week shifts by a day.'); },
    steps: () => { const d = S.day(sel); d.steps = !d.steps; if (!d.steps) delete d.steps; S.clean(sel); save(); render(); if (d.steps) toast('7,000 steps logged'); },
    refeed: () => { S.day(sel).refeed = true; save(); render(); toast('Refeed day on. Target is maintenance today.'); },
    unrefeed: () => { delete S.day(sel).refeed; S.clean(sel); save(); render(); },
    tick: el => {
      const { id, m } = el.dataset, ex = K.EX[m].find(e => e.id === id);
      if (el.classList.contains('on')) { const r = unlogEx(sel, id); save(); render(); toast(ex.name + ' removed', () => { S.day(sel).ex.splice(r.i, 0, r.e); save(); render(); }); return; }
      logEx(sel, m, id, ex.name); save(); buzz(); if (sel === TODAY()) restTimer();
      const pl = K.planFor(P(), data(), sel), recs = pl.session && pl.session !== 'X' ? K.recommend(P(), data(), sel, pl.session) : [];
      const logged = (S.day(sel).ex || []).map(e => e.id), done = recs.length && recs.filter(r => !r.optional).every(r => logged.includes(r.ex.id));
      el.classList.add('on', 'pop');
      setTimeout(() => { render(); if (done) { burst(document.querySelector('.done-banner') || el); toast('Workout done. Nice work.'); } }, 260);
    },
    mtick: el => {
      const { id, m } = el.dataset, sh = stack[stack.length - 1].sh, iso = sh.dataset.iso, ex = K.EX[m].find(e => e.id === id);
      if (el.classList.contains('on')) unlogEx(iso, id); else logEx(iso, m, id, ex.name);
      const on = !el.classList.contains('on');
      sh.querySelectorAll(`[data-a="mtick"][data-id="${id}"]`).forEach(t => t.classList.toggle('on', on));
      el.classList.add('pop'); setTimeout(() => el.classList.remove('pop'), 320); save(); if (on) buzz();
    },
    bump: el => {
      const day = S.day(sel), e = (day.ex || []).find(x => x.id === el.dataset.id); if (!e) return;
      const f = el.dataset.f, v = +el.dataset.v, min = f === 'kg' ? 0 : 1;
      const base = e[f] == null ? (f === 'kg' ? 0 : f === 'sets' ? 3 : 10) : +e[f];
      e[f] = Math.max(min, Math.round((base + v) * 10) / 10); if (f === 'kg' && e[f] === 0) e[f] = null;
      save(); buzz(6);
      const b = el.parentElement.querySelector('b'); if (b) { b.textContent = e[f] == null ? '–' : f1(e[f]); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); }
    },
    restskip: () => { clearInterval(rt); const el = document.getElementById('rest'); if (el) el.classList.remove('on'); },
    quickact: el => {
      const iso = sel, day = S.day(iso); day.act = day.act || [];
      day.act.push({ a: el.dataset.v, lvl: 1, min: 60, watch: null }); const i = day.act.length - 1; save(); buzz(); render();
      toast(actName(day.act[i]) + ' logged, 60 min', () => { S.day(iso).act.splice(i, 1); S.clean(iso); save(); render(); });
    },
    againact: () => {
      const la = lastAct(sel); if (!la) return;
      const iso = sel, day = S.day(iso); day.act = day.act || [];
      day.act.push({ a: la.a, lvl: la.lvl ?? 1, min: la.min || 60, watch: null }); const i = day.act.length - 1; save(); buzz(); render();
      toast(actName(la) + ' logged again', () => { S.day(iso).act.splice(i, 1); S.clean(iso); save(); render(); });
    },
    foodagain: el => {
      const sh = stack[stack.length - 1].sh, r = sh._rec[+el.dataset.i], slot = sh.dataset.slot, iso = sel;
      const day = S.day(iso); day.food = day.food || [];
      day.food.push({ id: S.uid(), slot, txt: r.txt, time: '', est: r.est ? Object.assign({}, r.est) : null });
      const i = day.food.length - 1; save(); buzz(); closeSheet(); render();
      toast(r.est ? 'Added with its numbers' : 'Added. Tap Run to estimate', () => { S.day(iso).food.splice(i, 1); S.clean(iso); save(); render(); });
    },
    bseg: el => { ui.bodySeg = el.dataset.v; save(); animNext = true; render(); window.scrollTo(0, 0); },
    resttoggle: () => { ui.restOff = !ui.restOff; save(); render(); },
    mdate: el => { const m = el.dataset.m; closeSheet(); openCal(d => openMuscle(m, d)); },
    pick: () => openPicker(),
    pickm: el => { closeSheet(); setTimeout(() => openMuscle(el.dataset.m), 60); },
    sets: el => { const iso = el.dataset.from === 'm' ? stack[stack.length - 1].sh.dataset.iso : sel; openSets(el.dataset.id, el.dataset.m, iso); },
    editex: el => { const e = (data().days[sel].ex || [])[+el.dataset.i]; openSets(e.id, e.m, sel, +el.dataset.i); },
    savesets: () => {
      const sh = stack[stack.length - 1].sh, { id, m, iso } = sh.dataset, idx = sh.dataset.idx === '' ? null : +sh.dataset.idx;
      const vals = { sets: num(sh.querySelector('#s-sets').value), reps: num(sh.querySelector('#s-reps').value), kg: num(sh.querySelector('#s-kg').value) };
      const day = S.day(iso); day.ex = day.ex || [];
      let e = idx != null ? day.ex[idx] : day.ex.find(x => x.id === id);
      if (!e) { const ex = K.EX[m].find(x => x.id === id); e = { id, m, n: ex.name }; day.ex.push(e); }
      Object.assign(e, vals); save();
      const below = stack.length > 1 ? stack[stack.length - 2].sh : null;
      closeSheet();
      if (below && below.querySelector('#mlist')) below.querySelectorAll(`[data-a="mtick"][data-id="${id}"]`).forEach(t => t.classList.add('on'));
      else render();
      toast('Saved');
    },
    delex: () => {
      const sh = stack[stack.length - 1].sh, { id, iso } = sh.dataset, idx = sh.dataset.idx === '' ? null : +sh.dataset.idx;
      const day = S.day(iso), i = idx != null ? idx : (day.ex || []).findIndex(x => x.id === id);
      if (i < 0) { closeSheet(); return; }
      const [e] = day.ex.splice(i, 1); S.clean(iso); save(); closeSheet(); render();
      toast('Removed', () => { const d = S.day(iso); (d.ex = d.ex || []).splice(i, 0, e); save(); render(); });
    },
    act: el => openAct(el.dataset.pre),
    editact: el => openAct(null, sel, +el.dataset.i),
    atile: el => { const sh = stack[stack.length - 1].sh; sh._st.a = el.dataset.v; sh.querySelectorAll('#atiles .tile').forEach(t => t.classList.toggle('on', t === el)); sh._upd(); },
    alvl: el => { const sh = stack[stack.length - 1].sh; sh._st.lvl = +el.dataset.v; sh.querySelectorAll('#alvl button').forEach(t => t.classList.toggle('on', t === el)); sh._upd(); },
    amin: el => { const sh = stack[stack.length - 1].sh; sh._st.min = +el.dataset.v; sh.querySelectorAll('#amin .chip').forEach(t => t.classList.toggle('on', t === el)); sh._upd(); },
    saveact: () => {
      const sh = stack[stack.length - 1].sh, st = sh._st, iso = sh.dataset.iso, idx = sh.dataset.idx === '' ? null : +sh.dataset.idx;
      const a = { a: st.a, lvl: st.lvl, min: st.min, watch: num(st.watch) };
      const day = S.day(iso); day.act = day.act || [];
      if (idx != null) day.act[idx] = a; else day.act.push(a);
      save(); closeSheet(); render(); toast((K.ACTS.find(x => x[0] === a.a) || [, 'Activity'])[1] + ' saved');
    },
    delact: () => {
      const sh = stack[stack.length - 1].sh, iso = sh.dataset.iso, i = +sh.dataset.idx, day = S.day(iso);
      const [a] = day.act.splice(i, 1); S.clean(iso); save(); closeSheet(); render();
      toast('Removed', () => { const d = S.day(iso); (d.act = d.act || []).splice(i, 0, a); save(); render(); });
    },
    food: el => openFood(el.dataset.s),
    editfood: el => openFood(null, +el.dataset.i),
    savefood: () => {
      const sh = stack[stack.length - 1].sh, txt = sh.querySelector('#f-txt').value.trim(), time = sh.querySelector('#f-time').value;
      if (!txt) { sh.querySelector('#f-txt').focus(); toast('Type what you ate first'); return; }
      const day = S.day(sel); day.food = day.food || [];
      const idx = sh.dataset.idx === '' ? null : +sh.dataset.idx;
      if (idx != null) { const e = day.food[idx]; if (e.txt !== txt) e.est = null; e.txt = txt; e.time = time; }
      else day.food.push({ id: S.uid(), slot: sh.dataset.slot, txt, time, est: null });
      save(); closeSheet(); render(); toast(idx != null ? 'Saved' : 'Added. Tap Run when you are ready.');
    },
    delfood: () => {
      const sh = stack[stack.length - 1].sh, i = +sh.dataset.idx, day = S.day(sel);
      const [e] = day.food.splice(i, 1); const iso = sel; S.clean(iso); save(); closeSheet(); render();
      toast('Removed', () => { const d = S.day(iso); (d.food = d.food || []).splice(i, 0, e); save(); render(); });
    },
    run: () => runFood(),
    micro: el => { microWeek = el.dataset.v === '1'; render(); },
    weigh: () => { closeAll(); openWeigh(); },
    saveweigh: () => {
      const sh = stack[stack.length - 1].sh, iso = sh.querySelector('#w-d').value || TODAY(), w = { d: iso };
      let any = false;
      for (const k of sh._keys) { const x = num(sh.querySelector('#w-' + k).value); if (x != null) { w[k] = x; any = true; } }
      if (!any) { toast('Type at least one number'); return; }
      const ws = data().weigh, i = ws.findIndex(x => x.d === iso);
      if (i >= 0) ws[i] = Object.assign(ws[i], w); else ws.push(w);
      save(); closeSheet(); render();
      const p = P();
      if (!p.plan || p.plan.missing) { const pl = K.buildPlan(p, data(), TODAY(), 0); if (!pl.missing) setTimeout(() => planSheet(), 350); else { p.plan = pl; save(); toast('Saved. Still needed for a plan: ' + pl.missing.join(', ')); } }
      else toast('Weigh-in saved');
    },
    planlock: () => planSheet(),
    lockplan: () => { const sh = stack[stack.length - 1].sh; lockPlan(sh._plan); closeSheet(); render(); burst(document.querySelector('.ring') || document.body); toast('Plan locked'); },
    applyreplan: el => {
      const p = P(), delta = +el.dataset.v, adj = (p.plan.adj || 0) + delta;
      const plan = K.buildPlan(p, data(), TODAY(), adj);
      if (plan.missing) { toast('Add a fresh weigh-in first'); return; }
      p.plan = plan; save(); render(); toast(delta ? 'Plan updated: ' + (delta > 0 ? '+' : '') + delta + ' kcal a day' : 'Plan kept for 2 more weeks');
    },
    score: el => scoreSheet(el.dataset.d),
    gotoday: el => { animNext = true; sel = el.dataset.d; tab = 'ex'; closeAll(); render(); },
    editprof: () => { closeAll(); profSheet(); },
    psex: el => { const v = el.dataset.v; if (su && screen === 'setup') { readSetup(); su.p.sex = v; render(); return; } const sh = stack[stack.length - 1].sh; sh._d.sex = v; sh.querySelectorAll('#p-sex button').forEach(b => b.classList.toggle('on', b === el)); },
    pexp: el => { const v = el.dataset.v; if (su && screen === 'setup') { su.p.exp = v; render(); return; } const sh = stack[stack.length - 1].sh; sh._d.exp = v; sh.querySelectorAll('#p-exp button').forEach(b => b.classList.toggle('on', b === el)); },
    pinj: el => {
      const v = el.dataset.v, arr = su && screen === 'setup' ? su.p.inj : stack[stack.length - 1].sh._d.inj;
      const i = arr.indexOf(v); if (i >= 0) arr.splice(i, 1); else arr.push(v); el.classList.toggle('on');
    },
    saveprof: () => {
      const sh = stack[stack.length - 1].sh, p = P(), v = id => sh.querySelector('#' + id).value.trim();
      Object.assign(p, { name: v('p-name') || p.name, age: num(v('p-age')), height: num(v('p-ht')), goalFat: num(v('p-goal')), sex: sh._d.sex, exp: sh._d.exp, inj: sh._d.inj });
      save(); closeSheet(); render(); toast('Profile saved');
    },
    switch: el => { S.st.active = el.dataset.id; save(); sel = TODAY(); render(); toast('Switched to ' + S.P.name); },
    addprof: () => { su = null; screen = 'setup'; render(); window.scrollTo(0, 0); },
    sucancel: () => { su = null; screen = 'settings'; render(); },
    delprof: () => {
      openSheet(`<div class="sh"><div class="h2 sp">Delete ${esc(P().name)}?</div><button class="ib" data-a="close">${I.x}</button></div><div class="k" style="margin-bottom:16px">This removes every workout, meal and weigh-in for this profile from this phone. Export to Excel first if you want a copy.</div>
        <button class="btn btn2" data-a="close">Keep profile</button><div style="text-align:center;margin-top:10px"><button class="link danger" data-a="delprofyes">Delete for good</button></div>`);
    },
    delprofyes: () => { S.removeProfile(S.st.active); save(); closeAll(); su = null; screen = S.P ? 'settings' : 'setup'; render(); },
    refn: el => { reflectN = +el.dataset.v; render(); },
    reflect: async () => {
      if (busy) return; busy = 'ref'; render();
      try {
        const res = await K.reflect(K.reflectData(P(), data(), TODAY(), reflectN));
        P().reflect = { d: TODAY(), n: reflectN, res }; save(); busy = null; render();
      } catch (err) { busy = null; render(); toast(err.message, null, 6000); }
    },
    gym: el => { P().set.gymDays = +el.dataset.v; save(); render(); },
    bad: el => { const s = P().set, k = el.dataset.v; s[k] = !s[k]; save(); render(); },
    aiuse: el => { S.st.ai = el.dataset.v; save(); render(); },
    export: () => {
      if (!window.XLSX) { toast('Excel tools are still loading. Try again in a moment.'); return; }
      try { window.XLSX.writeFile(K.toBook(), 'KAYA-' + (P().name || 'me').replace(/\W+/g, '') + '-' + TODAY() + '.xlsx'); toast('Excel file saved to your downloads'); }
      catch (e) { toast('This viewer blocked the download. It works in the installed app.', null, 5000); }
    },
    sunext: () => {
      readSetup();
      if (su.i < 4) { su.i++; render(); window.scrollTo(0, 0); return; }
      finishSetup();
    },
    suback: () => { readSetup(); su.i--; render(); },
    sugym: el => { su.p.set.gymDays = +el.dataset.v; render(); },
    subad: el => { const k = el.dataset.v; su.p.set[k] = !su.p.set[k]; render(); },
    suseed: el => { su.seed = el.dataset.v === '1'; render(); }
  };

  document.addEventListener('click', e => {
    const m = e.target.closest('.mu');
    if (m && screen === 'main') { openMuscle(m.dataset.m); return; }
    const el = e.target.closest('[data-a]');
    if (!el || el.disabled) return;
    const f = A[el.dataset.a]; if (f) { e.preventDefault(); f(el, e); }
  });
  document.addEventListener('change', e => {
    const t = e.target;
    if (t.id === 'k-ds' || t.id === 'k-oa') { S.st.keys[t.id === 'k-ds' ? 'deepseek' : 'openai'] = t.value.trim(); if (!S.st.keys[S.st.ai]) S.st.ai = K.aiPick() || 'deepseek'; save(); render(); toast('Key saved on this phone'); }
    if (t.id === 'runday') { P().set.runDay = t.value === '' ? null : +t.value; save(); }
    if (t.id === 'imp' && t.files && t.files[0]) {
      const file = t.files[0];
      if (!window.XLSX) { toast('Excel tools are still loading. Try again.'); return; }
      file.arrayBuffer().then(buf => {
        let res; try { res = K.fromBook(window.XLSX.read(buf, { type: 'array' })); } catch (err) { toast(err.message || 'Could not read that file', null, 5000); return; }
        const sh = openSheet(`<div class="sh"><div class="h2 sp">Replace data?</div><button class="ib" data-a="close">${I.x}</button></div>
          <div class="k" style="margin-bottom:16px">${esc(file.name)} holds ${Object.keys(res.data.days).length} days and ${res.data.weigh.length} weigh-ins for ${esc(res.P.name)}. It will replace everything in ${esc(P().name)}'s profile on this phone.</div>
          <button class="btn" data-a="impyes">Replace with this file</button><div style="height:8px"></div><button class="btn btn2" data-a="close">Cancel</button>`);
        sh._res = res;
      });
      t.value = '';
    }
  });
  A.impyes = () => {
    const sh = stack[stack.length - 1].sh, res = sh._res, id = S.st.active;
    res.P.id = id; S.st.profiles[id] = res.P; S.st.data[id] = res.data; save(); closeAll(); sel = TODAY(); render(); toast('Imported ' + res.P.name);
  };

  // swipe left / right on Exercise and Food to change the day
  let tx = null;
  document.addEventListener('touchstart', e => {
    if (screen !== 'main' || tab === 'body' || stack.length || e.target.closest('.strip,.sheet,.tabs,.steps,input,textarea')) { tx = null; return; }
    const t = e.touches[0]; tx = { x: t.clientX, y: t.clientY, t: Date.now() };
  }, { passive: true });
  document.addEventListener('touchend', e => {
    if (!tx) return; const t = e.changedTouches[0], dx = t.clientX - tx.x, dy = t.clientY - tx.y, dt = Date.now() - tx.t; tx = null;
    if (Math.abs(dx) < 70 || Math.abs(dy) > 50 || dt > 600) return;
    const next = D.add(sel, dx < 0 ? 1 : -1);
    if (next > TODAY() || next < D.add(TODAY(), -365)) return;
    sel = next; animNext = true; render(); buzz(6);
  }, { passive: true });

  // re-render at midnight / when coming back to the app
  document.addEventListener('visibilitychange', () => { if (!document.hidden && screen === 'main' && !stack.length) { if (sel > TODAY()) sel = TODAY(); render(); } });

  render();
  if ('serviceWorker' in navigator && location.protocol === 'https:' && canHist) navigator.serviceWorker.register('sw.js').catch(() => {});
  K.app = { render, A, get sel() { return sel; }, set sel(v) { sel = v; } };
})(window.K);
