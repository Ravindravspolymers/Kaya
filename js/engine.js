/* KAYA engine: all maths and rules run on the phone, no AI.
   Formula sheet (agreed 21 Dec 2026): Mifflin-St Jeor BMR (or the scale's BMR), 0.7% body weight a week,
   deficit <= 25% of TDEE, intake >= BMR, protein 2 g/kg, fat >= 25% of kcal, fibre 14 g / 1000 kcal,
   calorie cycling (rest days lower), re-plan every 2 weeks, 10-20 sets per muscle a week, 6-12 reps, RIR 1-3,
   watch / activity calories counted at 60%. */
(function (K) {
  // ---------- dates (local, never UTC) ----------
  const pad = n => String(n).padStart(2, '0');
  const D = K.date = {
    iso: d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()),
    parse: s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); },
    today: () => D.iso(new Date()),
    add: (s, n) => { const d = D.parse(s); d.setDate(d.getDate() + n); return D.iso(d); },
    dow: s => D.parse(s).getDay(), // 0 Sun .. 6 Sat
    diff: (a, b) => Math.round((D.parse(a) - D.parse(b)) / 864e5),
    weekStart: s => { const w = D.dow(s); return D.add(s, w === 0 ? -6 : 1 - w); },
    range: (end, n) => Array.from({ length: n }, (_, i) => D.add(end, i - n + 1)),
    WD: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    MO: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    nice: s => { const d = D.parse(s); return d.getDate() + ' ' + D.MO[d.getMonth()] + ' ' + d.getFullYear(); },
    short: s => { const d = D.parse(s); return D.WD[d.getDay()] + ' ' + d.getDate() + ' ' + D.MO[d.getMonth()]; }
  };
  const r0 = x => Math.round(x), r1 = x => Math.round(x * 10) / 10;
  const num = v => (v === '' || v == null || isNaN(+v)) ? null : +v;

  // ---------- body ----------
  K.bmr = (sex, w, h, age) => (w && h && age && sex) ? 10 * w + 6.25 * h - 5 * age + (sex === 'F' ? -161 : 5) : null;
  K.fatFloor = sex => sex === 'F' ? 20 : 12;
  // latest weigh-in value for a field on or before a date
  K.latest = (data, field, iso) => {
    const w = (data.weigh || []).filter(x => (!iso || x.d <= iso) && num(x[field]) != null).sort((a, b) => a.d < b.d ? 1 : -1)[0];
    return w ? +w[field] : null;
  };
  // 7-day average of a field ending on date (falls back to latest)
  K.avg7 = (data, field, iso) => {
    const xs = (data.weigh || []).filter(x => x.d <= iso && x.d > D.add(iso, -7) && num(x[field]) != null).map(x => +x[field]);
    return xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : K.latest(data, field, iso);
  };

  // ---------- plan ----------
  const LEAN_CAP = { new: 0.15, mid: 0.08, pro: 0.04 }; // kg lean gain / week in a deficit (ACSM / NSCA ranges)
  K.buildPlan = (P, data, iso, adj) => {
    adj = adj || 0;
    const W = K.latest(data, 'w', iso), F = K.avg7(data, 'fat', iso), H = num(P.height), A = num(P.age);
    const miss = [];
    if (!W) miss.push('weight'); if (!F) miss.push('body fat %'); if (!H) miss.push('height');
    if (!A) miss.push('age'); if (!P.sex) miss.push('sex');
    if (miss.length) return { missing: miss };
    const scaleBmr = K.latest(data, 'bmr', iso);
    const bmr = scaleBmr || K.bmr(P.sex, W, H, A);
    const gym = (P.set && P.set.gymDays) || 4;
    const factor = gym >= 5 ? 1.55 : 1.5; // moderately active: 4-5 gym days + badminton
    const tdee = bmr * factor;
    const floor = K.fatFloor(P.sex);
    let target = num(P.goalFat) || floor + 6; const notes = [];
    if (target < floor) { notes.push('Target raised to the safe floor of ' + floor + '%'); target = floor; }
    let dailyDef = 0.007 * W * 7700 / 7;
    if (dailyDef > 0.25 * tdee) { dailyDef = 0.25 * tdee; notes.push('Deficit capped at 25% of maintenance'); }
    let avg = tdee - dailyDef + adj;
    if (avg < bmr) { avg = bmr; notes.push('Calories held at your BMR'); }
    const def = tdee - avg;
    // calorie cycling: rest days 10% lower than average, training days carry the balance
    const bad = ((P.set && P.set.badSat) ? 1 : 0) + ((P.set && P.set.badSun) ? 1 : 0);
    const nt = Math.min(6, gym + bad), nr = 7 - nt;
    let restCut = 0.10 * avg;
    if (avg - restCut < bmr) restCut = Math.max(0, avg - bmr);
    const kTrain = avg + (nr * restCut) / nt, kRest = avg - restCut;
    // protein 2 g/kg; above 30% fat use the weight at 25% fat so the number stays realistic
    const lbm = W * (1 - F / 100);
    const pBase = F > 30 ? lbm / 0.75 : W;
    const protein = r0(2 * pBase);
    // target date: week by week, fat loss at the planned rate, lean gain 30/70 of it, capped by experience
    let fm = W * F / 100, lm = lbm, w = W, weeks = 0;
    const cap = LEAN_CAP[P.exp || 'mid'];
    if (F <= target) { weeks = 0; }
    else {
      while (weeks < 156 && fm / (fm + lm) * 100 > target) {
        const loss = Math.min(def * 7 / 7700, 0.0105 * w);
        const gain = Math.min(loss * 3 / 7, cap);
        fm -= loss; lm += gain; w = fm + lm; weeks++;
      }
    }
    return {
      date: iso, W, F: r1(F), H, age: A, sex: P.sex, bmr: r0(bmr), bmrFrom: scaleBmr ? 'scale' : 'formula',
      tdee: r0(tdee), avg: r0(avg), adj, kcal: { training: r0(kTrain), rest: r0(kRest), refeed: r0(tdee) },
      p: protein, weekly: r1(def * 7 / 7700), targetFat: target, weeks,
      targetDate: weeks ? D.add(iso, weeks * 7) : iso, endWeight: r1(w), notes
    };
  };
  K.expectedFat = (plan, iso) => {
    if (!plan || !plan.weeks) return plan ? plan.F : null;
    const t = Math.min(1, Math.max(0, D.diff(iso, plan.date) / (plan.weeks * 7)));
    return plan.F + (plan.targetFat - plan.F) * t;
  };
  K.macros = (kcal, p) => {
    const f = r0(kcal * 0.25 / 9), fib = r0(kcal * 14 / 1000), c = Math.max(0, r0((kcal - p * 4 - f * 9) / 4));
    return { kcal: r0(kcal), p, f, fib, c };
  };

  // ---------- training ----------
  const dayOf = (data, iso) => (data.days && data.days[iso]) || {};
  K.dayMuscles = (data, iso) => [...new Set((dayOf(data, iso).ex || []).map(e => e.m))];
  K.matchSession = (data, iso) => {
    const ms = K.dayMuscles(data, iso); if (!ms.length) return null;
    for (const k of ['C', 'B', 'A', 'D', 'E']) if (K.SESSIONS[k].primary.some(m => ms.includes(m))) return k;
    return 'X'; // something else (e.g. only abs)
  };
  K.setsOf = e => num(e.sets) || 3;
  K.setsByMuscle = (data, endIso, n) => {
    const out = {}; for (const m in K.MUSCLES) out[m] = 0;
    for (const iso of D.range(endIso, n || 7)) for (const e of (dayOf(data, iso).ex || [])) out[e.m] = (out[e.m] || 0) + K.setsOf(e);
    return out;
  };
  const isBadDay = (P, iso) => { const w = D.dow(iso), s = P.set || {}; return (w === 6 && s.badSat) || (w === 0 && s.badSun); };
  K.planFor = (P, data, iso) => {
    const s = P.set || {}, w = D.dow(iso), day = dayOf(data, iso);
    const logged = K.matchSession(data, iso);
    if (logged) return { kind: 'gym', session: logged, done: true };
    if (isBadDay(P, iso)) return { kind: 'badminton' };
    if (w === 0) return { kind: 'rest', why: 'Sunday rest' };
    if (w === 6) return { kind: 'rest', why: 'Saturday off' };
    if (w === 1 && day.rec === false) return { kind: 'rest', why: 'Not recovered. Rest today, the week shifts by a day' };
    const ws = D.weekStart(iso);
    const before = D.range(D.add(iso, -1), D.diff(iso, ws)).filter(x => x >= ws);
    const done = new Set(before.map(x => K.matchSession(data, x)).filter(Boolean));
    const gymCount = before.filter(x => (dayOf(data, x).ex || []).length).length;
    const gymDays = s.gymDays || 4;
    if (gymCount >= gymDays) return { kind: 'rest', why: gymDays + ' gym days done this week' };
    const yest = K.dayMuscles(data, D.add(iso, -1));
    for (const k of K.ORDER) {
      if (done.has(k)) continue;
      if (k === 'C' && w === 5) continue; // legs never on Friday, before Saturday badminton
      if (K.SESSIONS[k].primary.some(m => yest.includes(m))) continue; // 48 h recovery for the main muscle
      const optional = k === 'E' && gymDays < 5;
      return { kind: 'gym', session: k, optional, light: w === 5 };
    }
    return { kind: 'rest', why: 'This week\'s sessions are done' };
  };
  K.allowed = (P, ex) => !(ex.inj.some(f => (P.inj || []).includes(f))) && !(ex.adv && P.exp === 'new');
  K.lastLog = (data, exId, iso) => {
    const ds = Object.keys(data.days || {}).filter(x => x < iso).sort().reverse();
    for (const x of ds) for (const e of (data.days[x].ex || [])) if (e.id === exId) return Object.assign({ d: x }, e);
    return null;
  };
  K.cue = (ex, last) => {
    if (!last || num(last.kg) == null) return '';
    if (num(last.reps) != null && +last.reps >= 12) return 'Go heavier: try ' + r1(+last.kg + (ex.comp ? 2.5 : 1)) + ' kg';
    if (num(last.reps) != null) return 'Same weight, aim for ' + (+last.reps + 1) + ' reps';
    return '';
  };
  K.recommend = (P, data, iso, key) => {
    const S = K.SESSIONS[key]; if (!S) return [];
    const since = D.add(iso, -20), counts = {};
    for (const x in (data.days || {})) if (x >= since && x < iso) for (const e of (data.days[x].ex || [])) if (e.id) counts[e.id] = (counts[e.id] || 0) + 1;
    const chosen = [];
    return S.slots.map(([m, kind, opt]) => {
      const pool = K.EX[m].filter(e => K.allowed(P, e) && !chosen.includes(e.id));
      const fit = pool.filter(e => kind === 'any' || (kind === 'c') === e.comp);
      const list = fit.length ? fit : pool;
      const score = e => { const i = K.STAPLES[m].indexOf(e.name); return (i < 0 ? 0 : 6 - i) + 3 * (counts[e.id] || 0); };
      const ex = list.slice().sort((a, b) => score(b) - score(a))[0];
      if (!ex) return null;
      chosen.push(ex.id);
      const last = K.lastLog(data, ex.id, iso);
      const light = (key === 'D' && m !== 'shoulders') || key === 'E';
      return { m, ex, optional: !!opt, light, sets: light ? 2 : 3, reps: '6–12', last, cue: K.cue(ex, last) };
    }).filter(Boolean);
  };
  K.mapState = (P, data, iso) => {
    const sets = K.setsByMuscle(data, iso, 7), st = {};
    for (const m in K.MUSCLES) st[m] = sets[m] >= 10 ? 'done' : sets[m] > 0 ? 'part' : '';
    const pl = K.planFor(P, data, iso);
    if (pl.kind === 'gym' && pl.session !== 'X') {
      const today = K.dayMuscles(data, iso);
      for (const r of K.recommend(P, data, iso, pl.session)) if (!r.optional && !today.includes(r.m)) st[r.m] = 'today';
    }
    return { st, sets, plan: pl };
  };

  // ---------- activity & calories ----------
  K.actKcal = (a, W) => {
    if (num(a.watch) != null) return r0(+a.watch * 0.6);
    const def = K.ACTS.find(x => x[0] === a.a); if (!def || !W) return 0;
    return r0(def[2][a.lvl || 1] * W * (num(a.min) || 60) / 60 * 0.6);
  };
  K.dayTarget = (P, data, iso) => {
    const plan = P.plan; if (!plan || plan.missing) return null;
    const day = dayOf(data, iso), pl = K.planFor(P, data, iso);
    const lifted = (day.ex || []).length; // activities alone keep the planned day type; their calories are added below
    const type = day.refeed ? 'refeed' : (pl.kind === 'gym' || pl.kind === 'badminton' || lifted) ? 'training' : 'rest';
    const W = K.latest(data, 'w', iso) || plan.W;
    let extra = 0;
    for (const a of (day.act || [])) { if (a.a === 'badminton' && isBadDay(P, iso)) continue; extra += K.actKcal(a, W); }
    const kcal = plan.kcal[type] + (type === 'refeed' ? 0 : extra);
    return Object.assign(K.macros(kcal, plan.p), { type, extra });
  };
  K.dayFood = (data, iso) => {
    const t = { kcal: 0, p: 0, c: 0, f: 0, fib: 0, fe: 0, ca: 0, vd: 0, b12: 0, na: 0, n: 0, pending: 0 };
    for (const e of (dayOf(data, iso).food || [])) {
      if (!e.est) { t.pending++; continue; }
      t.n++; for (const k in t) if (k !== 'n' && k !== 'pending' && e.est[k] != null) t[k] += +e.est[k] || 0;
    }
    return t;
  };

  // ---------- scores & nudges ----------
  K.score = (P, data, iso) => {
    const day = dayOf(data, iso), pl = K.planFor(P, data, iso), tg = K.dayTarget(P, data, iso), fd = K.dayFood(data, iso);
    const any = (day.ex || []).length || (day.act || []).length || fd.n || day.steps;
    if (!any) return null;
    const trained = (day.ex || []).length || (day.act || []).length;
    let wk = 0;
    if (pl.kind === 'gym' || pl.kind === 'badminton') wk = trained ? 40 : 0; else wk = 40; // rest honoured
    let pr = 0, ca = 0;
    if (tg && fd.n) {
      const pp = fd.p / tg.p; pr = pp >= 0.9 ? 30 : pp >= 0.7 ? 15 : 0;
      const cc = Math.abs(fd.kcal - tg.kcal) / tg.kcal; ca = cc <= 0.1 ? 20 : cc <= 0.2 ? 10 : 0;
    }
    const stp = day.steps ? 10 : 0;
    return { total: wk + pr + ca + stp, wk, pr, ca, stp, food: fd, tg };
  };
  K.signals = (P, data, iso) => {
    const days = D.range(D.add(iso, -1), 14);
    const gymDays = (P.set && P.set.gymDays) || 4;
    const trainedDays = days.filter(x => (dayOf(data, x).ex || []).length).length;
    const trainPct = Math.min(100, r0(trainedDays / (gymDays * 2) * 100));
    let foodDays = 0, inRange = 0;
    for (const x of days) {
      const fd = K.dayFood(data, x), tg = K.dayTarget(P, data, x);
      if (fd.n) { foodDays++; if (tg && Math.abs(fd.kcal - tg.kcal) / tg.kcal <= 0.1) inRange++; }
    }
    const foodPct = foodDays ? r0(inRange / foodDays * 100) : 0;
    const fatNow = K.avg7(data, 'fat', iso), exp = K.expectedFat(P.plan, iso);
    const fatGap = (fatNow != null && exp != null) ? r1(fatNow - exp) : null;
    return { trainedDays, trainPct, foodDays, inRange, foodPct, fatNow, fatExp: exp, fatGap };
  };
  K.nudge = (P, data, iso) => {
    const sig = K.signals(P, data, iso), day = dayOf(data, iso);
    const last7 = D.range(D.add(iso, -1), 7), sets = K.setsByMuscle(data, D.add(iso, -1), 7);
    const over = Object.keys(sets).filter(m => sets[m] > 20);
    const trainDays7 = last7.filter(x => (dayOf(data, x).ex || []).length || (dayOf(data, x).act || []).length).length;
    const lowCal = last7.filter(x => { const fd = K.dayFood(data, x); return fd.n && P.plan && P.plan.bmr && fd.kcal < P.plan.bmr * 0.9; }).length;
    if (over.length || trainDays7 >= 7 || lowCal >= 3) {
      return { kind: 'easeoff', title: 'Ease off', text: over.length ? K.MUSCLES[over[0]] + ' had ' + sets[over[0]] + ' sets this week. Above 20 adds little.' : lowCal >= 3 ? 'Eating under your BMR on ' + lowCal + ' days. Eat up to target.' : 'No rest day in 7 days. Take one.', sig };
    }
    const streak = [1, 2, 3].every(i => (dayOf(data, D.add(iso, -i)).ex || []).length || (dayOf(data, D.add(iso, -i)).act || []).length);
    if (streak || (D.dow(iso) === 1 && day.rec === false)) return { kind: 'easy', title: 'Easy day', text: streak ? '3 hard days in a row. Keep today light.' : 'Not recovered. Walk, stretch, eat well.', sig };
    const enough = sig.foodDays >= 8;
    if ((sig.trainedDays >= 3 && sig.trainPct < 50) || (enough && sig.foodPct < 40) || (sig.fatGap != null && sig.fatGap > 1)) {
      const why = sig.trainPct < 50 ? 'Trained ' + sig.trainedDays + ' of ' + ((P.set && P.set.gymDays) || 4) * 2 + ' planned days' : enough && sig.foodPct < 40 ? 'Calories in range on ' + sig.inRange + ' of ' + sig.foodDays + ' days' : 'Body fat ' + sig.fatGap + '% behind plan';
      return { kind: 'off', title: 'Off track', text: why + '. Back on plan today.', sig };
    }
    const lastRefeed = Object.keys(data.days || {}).filter(x => x < iso && x >= D.add(iso, -7) && data.days[x].refeed).length;
    const pl = K.planFor(P, data, iso);
    if (!day.refeed && enough && sig.trainPct >= 80 && sig.foodPct >= 70 && (sig.fatGap == null || sig.fatGap <= 0.5) && !lastRefeed && pl.kind !== 'rest') {
      return { kind: 'refeed', title: 'Refeed day earned', text: 'Eat at maintenance today, extra carbs.', sig };
    }
    if (day.refeed) return { kind: 'refeedon', title: 'Refeed day', text: 'Maintenance calories today. Back to plan tomorrow.', sig };
    return null;
  };

  // ---------- re-plan every 2 weeks ----------
  K.replan = (P, data, iso) => {
    const plan = P.plan; if (!plan || plan.missing) return null;
    const due = D.add(plan.date, 14);
    if (iso < due) return { due: false, dueDate: due };
    const now = K.avg7(data, 'w', iso);
    const ws = (data.weigh || []).filter(x => num(x.w) != null && x.d <= D.add(iso, -10) && x.d >= D.add(iso, -21)).sort((a, b) => a.d < b.d ? 1 : -1);
    if (!now || !ws.length) return { due: true, dueDate: due, enough: false, text: 'Add a weigh-in today and one from 2 weeks ago to re-plan.' };
    const wk = D.diff(iso, ws[0].d) / 7, rate = (+ws[0].w - now) / +ws[0].w * 100 / wk;
    const waistThen = num(ws[0].waist), waistNow = K.latest(data, 'waist', iso);
    let delta = 0, text;
    if (rate < 0.25) {
      if (waistThen && waistNow && waistThen - waistNow >= 1) text = 'Weight steady but waist down ' + r1(waistThen - waistNow) + ' cm. Keep calories.';
      else { delta = -150; text = 'Loss ' + r1(rate) + '% a week, below 0.25%. Cut 150 kcal a day.'; }
    } else if (rate > 1) { delta = 100; text = 'Loss ' + r1(rate) + '% a week, above 1%. Add 100 kcal a day.'; }
    else text = 'Loss ' + r1(rate) + '% a week. On pace, keep the plan.';
    return { due: true, dueDate: due, enough: true, rate: r1(rate), delta, text };
  };

  // ---------- reflect payload (numbers only, no names) ----------
  K.reflectData = (P, data, iso, n) => {
    const days = D.range(D.add(iso, -1), n).map(x => {
      const sc = K.score(P, data, x), fd = K.dayFood(data, x), tg = K.dayTarget(P, data, x), pl = K.planFor(P, data, x);
      return { d: x, plan: pl.kind + (pl.session ? ' ' + K.SESSIONS[pl.session].name : ''), muscles: K.dayMuscles(data, x).map(m => K.MUSCLES[m]),
        acts: (dayOf(data, x).act || []).map(a => a.a), kcal: fd.n ? r0(fd.kcal) : null, kcalTarget: tg ? tg.kcal : null,
        protein: fd.n ? r0(fd.p) : null, proteinTarget: tg ? tg.p : null, steps: !!dayOf(data, x).steps, score: sc ? sc.total : null };
    });
    const w = (data.weigh || []).filter(x => x.d >= D.add(iso, -n)).map(x => ({ d: x.d, w: x.w, fat: x.fat, waist: x.waist }));
    return { goal: P.plan && !P.plan.missing ? { fatNow: P.plan.F, fatTarget: P.plan.targetFat, by: P.plan.targetDate } : null, days, weighIns: w, sets7: K.setsByMuscle(data, D.add(iso, -1), 7) };
  };
})(window.K);
