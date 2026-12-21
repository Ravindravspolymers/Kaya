/* KAYA AI: runs only when the user taps Run. Calls go straight from the phone to DeepSeek or OpenAI
   with the user's own key. Only food text or day numbers are sent, never names. */
(function (K) {
  const EP = {
    deepseek: { url: 'https://api.deepseek.com/chat/completions', model: 'deepseek-chat', name: 'DeepSeek' },
    openai: { url: 'https://api.openai.com/v1/chat/completions', model: 'gpt-4o-mini', name: 'OpenAI' }
  };
  K.aiPick = () => {
    const k = K.S.st.keys, want = K.S.st.ai;
    if (k[want]) return want;
    return k.deepseek ? 'deepseek' : k.openai ? 'openai' : null;
  };
  async function chat(system, user) {
    const p = K.aiPick(); if (!p) throw new Error('Add a DeepSeek or OpenAI key in Settings first.');
    const e = EP[p];
    let res;
    try {
      res = await fetch(e.url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + K.S.st.keys[p] },
        body: JSON.stringify({ model: e.model, temperature: 0.2, response_format: { type: 'json_object' }, messages: [{ role: 'system', content: system }, { role: 'user', content: user }] })
      });
    } catch (err) { throw new Error('Could not reach ' + e.name + '. Check your internet and try again.'); }
    if (res.status === 401) throw new Error(e.name + ' rejected the key. Check it in Settings.');
    if (res.status === 402 || res.status === 429) throw new Error(e.name + ' says the account is out of credit or busy. Try later.');
    if (!res.ok) throw new Error(e.name + ' error ' + res.status + '. Try again.');
    const j = await res.json();
    const txt = j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content;
    try { return JSON.parse(txt); } catch (err) { throw new Error(e.name + ' sent an answer KAYA could not read. Try again.'); }
  }
  K.aiName = () => { const p = K.aiPick(); return p ? EP[p].name : null; };

  K.estimateFood = async items => {
    const sys = 'You estimate nutrition for meals eaten in India. Use ICMR-NIN Indian Food Composition Tables (IFCT 2017) values first, USDA where IFCT has no entry. ' +
      'If a portion is not given, assume a typical Indian home portion (1 chapati 40 g flour, 1 katori 150 ml, 1 cup rice 150 g cooked). Count cooking oil typical for the dish. ' +
      'Return only JSON: {"items":[{"i":<index>,"kcal":n,"p":protein g,"c":carbs g,"f":fat g,"fib":fibre g,"fe":iron mg,"ca":calcium mg,"vd":vitamin D µg,"b12":vitamin B12 µg,"na":sodium mg}]} with one entry per input item, numbers only.';
    const user = JSON.stringify({ items: items.map((x, i) => ({ i, meal: x.slot, food: x.txt })) });
    const out = await chat(sys, user);
    if (!out || !Array.isArray(out.items)) throw new Error('The estimate came back empty. Try again.');
    return out.items;
  };

  K.reflect = async payload => {
    const sys = 'You are a supportive, evidence-based fitness coach (NSCA, ACSM, ICMR-NIN). Read the day-by-day log and write a short reflection. ' +
      'Pyramid principle: one headline verdict first, then points. Encouraging, specific, no filler, each point at most 9 words, numbers where useful. ' +
      'Return only JSON: {"headline":"max 8 words","good":["..."],"bad":["..."],"improve":["..."]} with 2-3 items in each list. "bad" is gentle: what slipped.';
    return chat(sys, JSON.stringify(payload));
  };
})(window.K);
