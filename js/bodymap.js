/* KAYA body map v2: gender-neutral, anatomical shapes on one continuous silhouette.
   Paths are drawn for the figure's right side (viewer's left) and mirrored. */
(function (K) {
  const W = 180;
  // mirror absolute M/L/C/Z paths across the centre line
  const mir = d => d.replace(/(-?\d+(?:\.\d+)?)[ ,](-?\d+(?:\.\d+)?)/g, (_, x, y) => (W - +x) + ' ' + y);
  const P = (m, d) => `<path class="mu" data-m="${m}" d="${d}"/><path class="mu" data-m="${m}" d="${mir(d)}"/>`;
  const B = d => `<path d="${d}"/><path d="${mir(d)}"/>`;
  // shared silhouette: head, neck, torso, arms, hands, legs, feet
  const base = `<g class="base">
    <ellipse cx="90" cy="26" rx="15" ry="19"/><path d="M83 42 L97 42 L99 60 L81 60 Z"/>
    <path d="M90 58 C78 58 66 60 56 66 C46 70 40 80 40 92 L44 104 C50 124 58 144 64 172 C62 184 62 194 64 202 L116 202 C118 194 118 184 116 172 C122 144 130 124 136 104 L140 92 C140 80 134 70 124 66 C114 60 102 58 90 58 Z"/>
    ${B('M42 90 C34 110 32 134 34 156 C30 176 28 194 30 210 L42 212 C46 196 50 178 52 158 C56 136 56 112 54 98 Z')}
    ${B('M34 208 C28 212 28 226 34 230 C40 232 44 224 42 210 Z')}
    ${B('M64 198 C56 238 56 274 62 300 C60 330 62 360 66 392 L82 392 C82 360 84 330 84 302 C90 272 92 236 90 204 Z')}
    ${B('M64 390 C58 394 58 402 64 404 L84 404 C86 398 84 392 82 390 Z')}</g>`;
  const front = base
    + P('shoulders', 'M58 68 C48 70 41 80 41 94 C41 104 44 112 48 118 C51 106 57 94 66 86 C70 80 66 70 58 68 Z')
    + P('chest', 'M88 72 L88 112 C78 117 67 115 60 107 C55 98 57 86 64 79 C71 73 80 71 88 72 Z')
    + P('biceps', 'M47 118 C41 128 39 142 41 155 C44 160 50 159 53 151 C57 139 57 127 55 118 C53 113 49 113 47 118 Z')
    + P('forearms', 'M40 160 C34 172 32 188 34 202 C37 206 42 205 44 199 C48 187 50 173 50 162 C47 157 43 156 40 160 Z')
    + [0, 1, 2].map(i => P('abs', `M89 ${116 + i * 19} L89 ${131 + i * 19} C84 ${132 + i * 19} 80 ${131 + i * 19} 79 ${128 + i * 19} L79 ${119 + i * 19} C80 ${116 + i * 19} 84 ${115 + i * 19} 89 ${116 + i * 19} Z`)).join('')
    + P('abs', 'M89 173 L89 192 C84 192 80 186 79 178 L79 175 C82 173 86 172 89 173 Z')
    + P('obliques', 'M64 116 C60 134 61 154 67 174 L76 172 C74 154 74 134 77 118 C72 116 68 115 64 116 Z')
    + P('quads', 'M67 204 C60 230 59 262 64 288 C68 297 77 299 83 294 C88 280 90 254 88 228 C88 214 86 205 84 202 C78 200 72 200 67 204 Z')
    + P('calves', 'M68 308 C63 322 63 344 67 362 C69 372 73 380 75 384 C79 370 81 352 81 334 C81 320 79 310 75 306 C72 305 70 306 68 308 Z');
  const back = base
    + `<path class="mu" data-m="upperback" d="M90 58 C100 61 112 65 123 73 C117 86 107 99 98 108 L90 113 L82 108 C73 99 63 86 57 73 C68 65 80 61 90 58 Z"/>`
    + P('shoulders', 'M58 68 C48 70 41 80 41 94 C41 104 44 112 48 118 C51 106 57 94 66 86 C70 80 66 70 58 68 Z')
    + P('lats', 'M61 90 C59 110 63 132 74 156 L87 150 C87 136 87 122 85 112 C77 105 69 98 61 90 Z')
    + P('lowerback', 'M88 150 L88 177 L76 177 C77 168 78 160 80 152 Z')
    + P('triceps', 'M47 116 C41 128 39 142 41 156 C44 160 50 159 53 152 C55 140 57 128 55 118 C53 113 49 112 47 116 Z')
    + P('forearms', 'M40 160 C34 172 32 188 34 202 C37 206 42 205 44 199 C48 187 50 173 50 162 C47 157 43 156 40 160 Z')
    + P('glutes', 'M89 180 L89 211 C79 217 68 215 64 205 C60 193 64 183 72 179 C78 177 84 177 89 180 Z')
    + P('hamstrings', 'M66 216 C60 242 60 268 66 292 L84 292 C88 268 89 242 87 218 C80 215 72 214 66 216 Z')
    + P('calves', 'M66 304 C60 318 62 340 70 360 C72 366 76 368 78 364 C84 346 86 326 82 310 C78 302 70 300 66 304 Z');
  K.bodySVG = (side, st) => {
    const svg = `<svg viewBox="0 0 180 410" class="body" aria-label="${side} of body">${side === 'front' ? front : back}</svg>`;
    return svg.replace(/class="mu" data-m="(\w+)"/g, (_, m) => `class="mu ${st[m] || ''}" data-m="${m}" role="button" aria-label="${K.MUSCLES[m]}"`);
  };
})(window.K);
