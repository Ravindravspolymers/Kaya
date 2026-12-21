/* KAYA store: everything lives in this phone's browser storage. No server, no sync. */
(function (K) {
  const KEY = 'kaya:v1';
  let mem = null; // fallback when storage is blocked
  const read = () => { try { const s = localStorage.getItem(KEY); return s ? JSON.parse(s) : null; } catch (e) { return mem; } };
  const write = st => { mem = st; try { localStorage.setItem(KEY, JSON.stringify(st)); return true; } catch (e) { return false; } };
  const blank = () => ({ v: 1, active: null, profiles: {}, data: {}, keys: { deepseek: '', openai: '' }, ai: 'deepseek', ui: {} });

  K.S = {
    st: read() || blank(),
    save() { return write(this.st); },
    get P() { return this.st.profiles[this.st.active] || null; },
    get data() { const id = this.st.active; if (!id) return { days: {}, weigh: [] }; return this.st.data[id] || (this.st.data[id] = { days: {}, weigh: [] }); },
    day(iso) { const d = this.data.days; return d[iso] || (d[iso] = {}); },
    clean(iso) { const d = this.data.days[iso]; if (d && !Object.keys(d).some(k => Array.isArray(d[k]) ? d[k].length : d[k] != null)) delete this.data.days[iso]; },
    uid: () => Math.random().toString(36).slice(2, 10),
    addProfile(p) {
      const id = this.uid();
      p.id = id; p.created = K.date.today();
      p.set = Object.assign({ gymDays: 4, badSat: true, badSun: false, runDay: null }, p.set || {});
      this.st.profiles[id] = p; this.st.data[id] = { days: {}, weigh: [] }; this.st.active = id;
      return id;
    },
    removeProfile(id) { delete this.st.profiles[id]; delete this.st.data[id]; this.st.active = Object.keys(this.st.profiles)[0] || null; },
    persist() { try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (e) {} }
  };

  // Shared week (14-21 Dec 2026), muscles only, set counts as a typical session
  K.seed = data => {
    const S = (m, sets) => ({ id: null, m, n: 'Session (shared week)', sets, seed: 1 });
    const add = (iso, ex, act) => { data.days[iso] = Object.assign(data.days[iso] || {}, ex ? { ex } : {}, act ? { act } : {}); };
    add('2026-12-15', [S('chest', 12)]);
    add('2026-12-16', [S('shoulders', 12)]);
    add('2026-12-17', [S('lats', 7), S('upperback', 5)]);
    add('2026-12-18', [S('quads', 6), S('hamstrings', 4), S('glutes', 3), S('calves', 3)]);
    add('2026-12-19', null, [{ a: 'badminton', lvl: 1, min: 60, seed: 1 }]);
    add('2026-12-21', [S('biceps', 6), S('triceps', 6)]);
  };

  // ---------- Excel export / import (SheetJS) ----------
  const FOOD_K = ['kcal', 'p', 'c', 'f', 'fib', 'fe', 'ca', 'vd', 'b12', 'na'];
  K.toBook = () => {
    const P = K.S.P, data = K.S.data, X = window.XLSX;
    const prof = [['Field', 'Value'], ['name', P.name], ['sex', P.sex || ''], ['age', P.age || ''], ['height', P.height || ''], ['exp', P.exp || ''],
      ['injuries', (P.inj || []).join(',')], ['goalFat', P.goalFat || ''], ['gymDays', P.set.gymDays], ['badSat', P.set.badSat ? 1 : 0],
      ['badSun', P.set.badSun ? 1 : 0], ['runDay', P.set.runDay == null ? '' : P.set.runDay], ['created', P.created], ['plan', P.plan ? JSON.stringify(P.plan) : '']];
    const wi = [['date', 'weight_kg', 'fat_pct', 'bmi', 'bmr', 'visceral', 'muscle_pct', 'resting_hr', 'waist_cm', 'chest_cm', 'arm_cm', 'hip_cm', 'thigh_cm']];
    for (const w of data.weigh) wi.push([w.d, w.w, w.fat, w.bmi, w.bmr, w.visc, w.mus, w.rhr, w.waist, w.chest, w.arm, w.hip, w.thigh].map(v => v == null ? '' : v));
    const ex = [['date', 'muscle', 'exercise_id', 'exercise', 'sets', 'reps', 'kg', 'from_shared_week']];
    const ac = [['date', 'activity', 'intensity_0to2', 'minutes', 'watch_kcal']];
    const fo = [['date', 'slot', 'time', 'text', ...FOOD_K]];
    const dy = [['date', 'steps_7000', 'recovered', 'refeed']];
    for (const iso of Object.keys(data.days).sort()) {
      const d = data.days[iso];
      for (const e of (d.ex || [])) ex.push([iso, e.m, e.id || '', e.n, e.sets ?? '', e.reps ?? '', e.kg ?? '', e.seed ? 1 : '']);
      for (const a of (d.act || [])) ac.push([iso, a.a, a.lvl ?? 1, a.min ?? '', a.watch ?? '']);
      for (const f of (d.food || [])) fo.push([iso, f.slot, f.time || '', f.txt, ...FOOD_K.map(k => f.est ? (f.est[k] ?? '') : '')]);
      if (d.steps || d.rec != null || d.refeed) dy.push([iso, d.steps ? 1 : '', d.rec == null ? '' : d.rec ? 1 : 0, d.refeed ? 1 : '']);
    }
    const wb = X.utils.book_new();
    [['Profile', prof], ['WeighIns', wi], ['Workouts', ex], ['Activities', ac], ['Food', fo], ['Days', dy]].forEach(([n, rows]) => X.utils.book_append_sheet(wb, X.utils.aoa_to_sheet(rows), n));
    return wb;
  };
  K.fromBook = wb => {
    const X = window.XLSX, sh = n => wb.Sheets[n] ? X.utils.sheet_to_json(wb.Sheets[n], { defval: '' }) : null;
    const prof = sh('Profile'); if (!prof) throw new Error('This file has no Profile sheet. Use a file exported from KAYA.');
    const kv = {}; for (const r of prof) kv[r.Field] = r.Value;
    if (!kv.name) throw new Error('The Profile sheet has no name.');
    const v = x => x === '' || x == null ? null : x, n = x => x === '' || x == null ? null : +x, s = x => x == null ? '' : String(x);
    const P = { name: s(kv.name), sex: s(kv.sex) || null, age: n(kv.age), height: n(kv.height), exp: s(kv.exp) || 'mid',
      inj: s(kv.injuries).split(',').filter(Boolean), goalFat: n(kv.goalFat), created: s(kv.created) || K.date.today(),
      set: { gymDays: n(kv.gymDays) || 4, badSat: String(kv.badSat) === '1', badSun: String(kv.badSun) === '1', runDay: kv.runDay === '' ? null : n(kv.runDay) } };
    if (kv.plan) { try { P.plan = JSON.parse(kv.plan); } catch (e) { P.plan = null; } }
    const data = { days: {}, weigh: [] };
    const day = iso => data.days[iso] || (data.days[iso] = {});
    const ds = x => { if (typeof x === 'number') { const d = X.SSF.parse_date_code(x); return d.y + '-' + String(d.m).padStart(2, '0') + '-' + String(d.d).padStart(2, '0'); } return s(x).slice(0, 10); };
    for (const r of (sh('WeighIns') || [])) data.weigh.push({ d: ds(r.date), w: n(r.weight_kg), fat: n(r.fat_pct), bmi: n(r.bmi), bmr: n(r.bmr), visc: n(r.visceral), mus: n(r.muscle_pct), rhr: n(r.resting_hr), waist: n(r.waist_cm), chest: n(r.chest_cm), arm: n(r.arm_cm), hip: n(r.hip_cm), thigh: n(r.thigh_cm) });
    for (const r of (sh('Workouts') || [])) { if (!K.MUSCLES[r.muscle]) continue; const d = day(ds(r.date)); (d.ex = d.ex || []).push({ id: v(s(r.exercise_id)), m: r.muscle, n: s(r.exercise), sets: n(r.sets), reps: n(r.reps), kg: n(r.kg), ...(String(r.from_shared_week) === '1' ? { seed: 1 } : {}) }); }
    for (const r of (sh('Activities') || [])) { const d = day(ds(r.date)); (d.act = d.act || []).push({ a: s(r.activity), lvl: n(r.intensity_0to2) ?? 1, min: n(r.minutes), watch: n(r.watch_kcal) }); }
    for (const r of (sh('Food') || [])) {
      const d = day(ds(r.date)); const has = FOOD_K.some(k => r[k] !== '');
      const est = has ? Object.fromEntries(FOOD_K.map(k => [k, n(r[k]) || 0])) : null;
      (d.food = d.food || []).push({ id: K.S.uid(), slot: s(r.slot) || 'Snacks', time: s(r.time), txt: s(r.text), est });
    }
    for (const r of (sh('Days') || [])) { const d = day(ds(r.date)); if (String(r.steps_7000) === '1') d.steps = true; if (r.recovered !== '') d.rec = String(r.recovered) === '1'; if (String(r.refeed) === '1') d.refeed = true; }
    return { P, data };
  };
})(window.K);
