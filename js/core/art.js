/* =========================================================
   art.js — inline SVG illustration kit.
   Every function returns an SVG markup string drawn around
   a local origin, so scenes can place and animate groups.
   Style: flat colour + ink outline ("sticker in a notebook").
   ========================================================= */
(function () {
  const INK = '#0B1033';
  const C = {
    ink: INK, pen: '#2F57E6', pen2: '#1B35B8', hl: '#FFD12E', red: '#FF4D5A', mint: '#25D79B',
    paper: '#EEF2FF', sky: '#BFD0FF', skin: '#F2B48C', skin2: '#C98B62', skin3: '#8D5A3C',
    orange: '#FF8A3D', violet: '#8A6BFF', teal: '#1FC1C9', pink: '#FF7AA8', grey: '#C9D3F5', dark: '#1E2A5E'
  };
  const S = (w = 6) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

  /** place: translate/scale wrapper + inner animatable group */
  const g = (x, y, inner, cls = '', s = 1, extra = '') =>
    `<g transform="translate(${x},${y})${s !== 1 ? ` scale(${s})` : ''}"><g class="${cls}" ${extra}>${inner}</g></g>`;

  /* ---------- Characters ---------- */
  function head(o) {
    const skin = o.skin || C.skin;
    let hair = '';
    if (o.hair === 'hijab') {
      hair = `<path d="M-72,-330 C-78,-420 78,-420 72,-330 L80,-270 C40,-250 -40,-250 -80,-270 Z" fill="${o.hijab || C.violet}" ${S()}/>`;
    } else if (o.hair === 'curly') {
      hair = `<path d="M-60,-360 C-80,-420 -20,-430 0,-418 C30,-440 80,-410 64,-356 C70,-380 40,-392 20,-384 C0,-396 -40,-392 -60,-360Z" fill="${o.hairC || INK}" ${S()}/>`;
    } else if (o.hair === 'bald') {
      hair = '';
    } else {
      hair = `<path d="M-60,-352 C-66,-420 64,-424 60,-356 C44,-378 -20,-392 -60,-352Z" fill="${o.hairC || INK}" ${S()}/>`;
    }
    const face = o.hair === 'hijab'
      ? `<ellipse cx="0" cy="-340" rx="46" ry="52" fill="${skin}" ${S(5)}/>`
      : `<circle cx="0" cy="-345" r="56" fill="${skin}" ${S()}/>`;
    return `<g class="head">
      ${o.hair === 'hijab' ? hair : ''}
      ${face}
      ${o.hair !== 'hijab' ? hair : ''}
      <g class="eyes"><ellipse cx="-19" cy="-345" rx="6" ry="7.5" fill="${INK}"/><ellipse cx="19" cy="-345" rx="6" ry="7.5" fill="${INK}"/></g>
      <path class="mouth" d="M-16,-318 Q0,-304 16,-318" fill="none" ${S(5)}/>
      <circle cx="-34" cy="-324" r="8" fill="${C.pink}" opacity=".45"/><circle cx="34" cy="-324" r="8" fill="${C.pink}" opacity=".45"/>
    </g>`;
  }

  /** Full-body person, feet at (0,0), ~420px tall. Groups: .legL .legR .armL .armR .head .body */
  function person(o = {}) {
    const shirt = o.shirt || C.pen, pants = o.pants || C.dark, skin = o.skin || C.skin;
    const badge = o.badge ? `<g class="badge"><path d="M-22,-292 L0,-222 L22,-292" fill="none" stroke="${C.hl}" stroke-width="7"/>
        <rect x="-28" y="-228" width="56" height="44" rx="8" fill="#fff" ${S(5)}/><rect x="-28" y="-228" width="56" height="13" rx="6" fill="${C.hl}"/>
        <path d="M-14,-196 H14" ${S(4)}/></g>` : '';
    const arm = (side, cls) => {
      const sx = side * 64;
      return `<g class="${cls}" data-ox="${sx}" data-oy="-282">
        <rect x="${sx - 14}" y="-290" width="28" height="140" rx="14" fill="${shirt}" ${S()}/>
        <circle cx="${sx}" cy="-146" r="17" fill="${skin}" ${S(5)}/>
        ${o.hold && cls === o.holdArm ? o.hold : ''}
      </g>`;
    };
    return `<g class="person">
      <ellipse class="shadow" cx="0" cy="4" rx="80" ry="14" fill="${INK}" opacity=".18"/>
      <g class="legL" data-ox="-26" data-oy="-150"><rect x="-46" y="-155" width="38" height="148" rx="16" fill="${pants}" ${S()}/><ellipse cx="-30" cy="-6" rx="30" ry="14" fill="${INK}"/></g>
      <g class="legR" data-ox="26" data-oy="-150"><rect x="8" y="-155" width="38" height="148" rx="16" fill="${pants}" ${S()}/><ellipse cx="30" cy="-6" rx="30" ry="14" fill="${INK}"/></g>
      ${arm(1, 'armL')}
      <g class="body"><path d="M-72,-140 L-64,-272 Q-60,-300 -32,-302 L32,-302 Q60,-300 64,-272 L72,-140 Z" fill="${shirt}" ${S()}/>
        <rect x="-16" y="-312" width="32" height="20" fill="${skin}" ${S(4)}/>${badge}</g>
      ${arm(-1, 'armR')}
      ${head(o)}
    </g>`;
  }

  /** Head-and-shoulders student, base at (0,0), ~190px tall */
  function bust(o = {}) {
    const shirt = o.shirt || C.orange, skin = o.skin || C.skin;
    let hair = '';
    if (o.hair === 'hijab') hair = `<path d="M-50,-120 C-56,-200 56,-200 50,-120 L58,-70 C30,-55 -30,-55 -58,-70Z" fill="${o.hijab || C.teal}" ${S(5)}/>`;
    else if (o.hair === 'curly') hair = `<path d="M-44,-140 C-60,-190 -10,-196 0,-186 C24,-200 60,-180 46,-138 C40,-156 16,-160 0,-154 C-18,-162 -36,-158 -44,-140Z" fill="${INK}" ${S(5)}/>`;
    else hair = `<path d="M-44,-134 C-48,-186 46,-190 44,-136 C30,-152 -14,-160 -44,-134Z" fill="${o.hairC || INK}" ${S(5)}/>`;
    const face = `<circle cx="0" cy="-122" r="${o.hair === 'hijab' ? 36 : 42}" fill="${skin}" ${S(5)}/>`;
    return `<g class="bust">
      <path d="M-70,0 C-70,-50 -44,-66 0,-66 C44,-66 70,-50 70,0Z" fill="${shirt}" ${S(5)}/>
      ${o.hair === 'hijab' ? hair + face : face + hair}
      <circle cx="-14" cy="-124" r="5" fill="${INK}"/><circle cx="14" cy="-124" r="5" fill="${INK}"/>
      <path d="M-11,-104 Q0,-95 11,-104" fill="none" ${S(4)}/>
    </g>`;
  }

  /* ---------- Objects ---------- */
  function laptop(w = 220, screen = '') {
    const h = w * 0.64;
    return `<g class="laptop">
      <rect x="${-w / 2}" y="${-h - 6}" width="${w}" height="${h}" rx="12" fill="${C.dark}" ${S()}/>
      <rect class="scr" x="${-w / 2 + 13}" y="${-h + 7}" width="${w - 26}" height="${h - 26}" rx="6" fill="#DCE5FF"/>
      <g class="scr-c" transform="translate(0,${-h / 2 - 6})">${screen}</g>
      <path d="M${-w / 2 - 24},-6 H${w / 2 + 24} L${w / 2 + 38},18 H${-w / 2 - 38} Z" fill="${C.grey}" ${S()}/>
    </g>`;
  }

  function gauge(r = 46) {
    return `<g class="gauge">
      <path d="M${-r},12 A${r},${r} 0 0 1 ${r},12" fill="none" stroke="#B7C4F0" stroke-width="12" stroke-linecap="round"/>
      <path class="g-arc" d="M${-r},12 A${r},${r} 0 0 1 ${r},12" fill="none" stroke="${C.mint}" stroke-width="12" stroke-linecap="round"/>
      <g class="needle"><path d="M0,12 L0,${12 - r + 6}" ${S(6)}/></g><circle cx="0" cy="12" r="8" fill="${INK}"/>
    </g>`;
  }

  function wifi(s = 1) {
    return `<g class="wifi" transform="scale(${s})">
      <path class="w3" d="M-110,-40 Q0,-140 110,-40" fill="none" stroke="#fff" stroke-width="20" stroke-linecap="round"/>
      <path class="w2" d="M-70,0 Q0,-70 70,0" fill="none" stroke="#fff" stroke-width="20" stroke-linecap="round"/>
      <path class="w1" d="M-32,38 Q0,8 32,38" fill="none" stroke="#fff" stroke-width="20" stroke-linecap="round"/>
      <circle class="w0" cx="0" cy="70" r="16" fill="#fff"/></g>`;
  }

  function clock(r = 150, arcD = '') {
    let ticks = '';
    for (let i = 0; i < 12; i++) {
      const a = i * 30 * Math.PI / 180, r1 = r - 18, r2 = r - (i % 3 ? 30 : 40);
      ticks += `<path d="M${(Math.sin(a) * r1).toFixed(1)},${(-Math.cos(a) * r1).toFixed(1)} L${(Math.sin(a) * r2).toFixed(1)},${(-Math.cos(a) * r2).toFixed(1)}" ${S(i % 3 ? 5 : 8)}/>`;
    }
    return `<g class="clock">
      <path d="M${-r * .7},${-r * .78} l-40,-40 M${r * .7},${-r * .78} l40,-40" ${S(14)}/>
      <circle cx="${-r * .62}" cy="${-r * .9}" r="${r * .26}" fill="${C.hl}" ${S()}/><circle cx="${r * .62}" cy="${-r * .9}" r="${r * .26}" fill="${C.hl}" ${S()}/>
      <circle cx="0" cy="0" r="${r}" fill="#fff" ${S(10)}/>
      ${arcD ? `<path class="arc" d="${arcD}" fill="none" stroke="${C.hl}" stroke-width="${r * .34}" opacity=".9"/>` : ''}
      ${ticks}
      <g class="hh"><path d="M0,0 L0,${-r * .45}" ${S(12)}/></g>
      <g class="mm"><path d="M0,0 L0,${-r * .72}" ${S(9)}/></g>
      <circle cx="0" cy="0" r="12" fill="${C.red}" ${S(4)}/></g>`;
  }
  /** Counter-clockwise arc from 12 o'clock covering `min` minutes (for "before" clocks) */
  const arcBefore = (r, min) => {
    const a = min / 60 * 2 * Math.PI, rr = r * .6;
    const x = -Math.sin(a) * rr, y = -Math.cos(a) * rr;
    return `M0,${-rr} A${rr},${rr} 0 ${min > 30 ? 1 : 0} 0 ${x.toFixed(1)},${y.toFixed(1)}`;
  };

  function phone(inner = '', w = 150, h = 280) {
    return `<g class="phone"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="24" fill="${C.dark}" ${S()}/>
      <rect class="pscr" x="${-w / 2 + 11}" y="${-h / 2 + 16}" width="${w - 22}" height="${h - 32}" rx="14" fill="#fff"/>
      <g class="pscr-c">${inner}</g></g>`;
  }

  function check(r = 40, fill = C.mint) {
    return `<g class="chk"><circle cx="0" cy="0" r="${r}" fill="${fill}" ${S(5)}/>
      <path class="tick" d="M${-r * .45},${r * .02} L${-r * .12},${r * .34} L${r * .5},${-r * .34}" fill="none" stroke="#fff" stroke-width="${Math.max(6, r * .2)}" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  }
  function cross(r = 40) {
    return `<g class="xx"><circle cx="0" cy="0" r="${r}" fill="${C.red}" ${S(5)}/>
      <path d="M${-r * .35},${-r * .35} L${r * .35},${r * .35} M${r * .35},${-r * .35} L${-r * .35},${r * .35}" stroke="#fff" stroke-width="${r * .2}" stroke-linecap="round"/></g>`;
  }

  /** The PDF's red "asterisk inside a cloud" warning mark */
  function asterCloud(s = 1, col = C.red) {
    return `<g class="aster" transform="scale(${s})">
      <path d="M-58,10 C-80,8 -78,-30 -52,-28 C-50,-54 -12,-58 -4,-36 C8,-60 48,-52 44,-26 C74,-30 78,10 54,14 C62,40 24,50 14,32 C2,52 -36,48 -34,28 C-60,40 -76,16 -58,10Z" fill="#fff" stroke="${col}" stroke-width="7" stroke-linejoin="round"/>
      <path d="M0,-22 V22 M-19,-11 L19,11 M19,-11 L-19,11" stroke="${col}" stroke-width="7" stroke-linecap="round"/></g>`;
  }

  function snack(s = 1) {
    return `<g class="snack" transform="scale(${s})">
      <path d="M-70,-40 L70,-40 L60,60 L-60,60Z" fill="${C.orange}" ${S()}/>
      <path d="M-78,-58 H78 V-36 H-78Z" fill="#FFB27A" ${S()}/>
      <rect class="exp" x="-44" y="-2" width="88" height="36" rx="8" fill="#fff" ${S(4)}/>
      <text x="0" y="24" text-anchor="middle" font-size="20" font-weight="700" fill="${INK}" style="direction:ltr">EXP 12/26</text>
      <circle cx="-40" cy="-16" r="6" fill="#fff" opacity=".7"/></g>`;
  }
  function magnifier(s = 1) {
    return `<g class="mag" transform="scale(${s})"><path d="M44,44 L110,110" ${S(22)}/><path d="M44,44 L110,110" stroke="${C.hl}" stroke-width="10" stroke-linecap="round"/>
      <circle cx="0" cy="0" r="62" fill="rgba(255,255,255,.35)" ${S(12)}/><path d="M-30,-26 Q-18,-40 0,-42" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/></g>`;
  }

  function bulb() {
    return `<g class="bulb"><path d="M0,-80 V-30" ${S(5)}/>
      <circle class="glow" cx="0" cy="20" r="110" fill="${C.hl}" opacity="0"/>
      <path class="glass" d="M-34,20 C-34,-20 34,-20 34,20 C34,44 16,50 14,70 H-14 C-16,50 -34,44 -34,20Z" fill="#7C86B8" ${S(5)}/>
      <rect x="-16" y="68" width="32" height="18" rx="4" fill="${C.grey}" ${S(4)}/></g>`;
  }

  function screenTV(w = 420, h = 250, inner = '') {
    return `<g class="tv"><path d="M-12,${h / 2} L-40,${h / 2 + 90} M12,${h / 2} L40,${h / 2 + 90}" ${S(10)}/>
      <rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="16" fill="${C.dark}" ${S()}/>
      <rect class="tvs" x="${-w / 2 + 16}" y="${-h / 2 + 16}" width="${w - 32}" height="${h - 32}" rx="8" fill="#2B3670"/>
      <g class="tv-c">${inner}</g></g>`;
  }

  function desk(w = 360) {
    return `<g class="desk"><rect x="${-w / 2}" y="-24" width="${w}" height="30" rx="8" fill="#B77B4F" ${S()}/>
      <path d="M${-w / 2 + 26},6 V120 M${w / 2 - 26},6 V120" ${S(14)}/><rect x="${-w / 2 + 40}" y="6" width="${w * .42}" height="80" rx="6" fill="#9A6440" ${S(5)}/></g>`;
  }

  function acUnit() {
    return `<g class="ac"><rect x="-150" y="-50" width="300" height="100" rx="24" fill="#fff" ${S()}/>
      <path d="M-120,26 H120" ${S(5)}/><circle cx="110" cy="-18" r="7" fill="${C.mint}"/>
      <g class="air" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".85">
        <path d="M-100,70 q20,30 0,60 q-20,30 0,60"/><path d="M0,70 q20,30 0,60 q-20,30 0,60"/><path d="M100,70 q20,30 0,60 q-20,30 0,60"/></g></g>`;
  }

  function door(sign = 'm') {
    const icon = sign === 'm'
      ? `<circle cx="0" cy="-18" r="9" fill="#fff"/><rect x="-10" y="-6" width="20" height="30" rx="6" fill="#fff"/>`
      : `<circle cx="0" cy="-18" r="9" fill="#fff"/><path d="M-16,24 L0,-8 L16,24Z" fill="#fff"/>`;
    return `<g class="door"><rect x="-80" y="-300" width="160" height="300" rx="10" fill="#7B5CFF" ${S()}/>
      <circle cx="-54" cy="-150" r="9" fill="${C.hl}" ${S(4)}/>
      <g transform="translate(0,-230)"><circle r="36" fill="${sign === 'm' ? C.pen : C.pink}" ${S(5)}/>${icon}</g></g>`;
  }

  function sparkle(s = 1, col = '#fff') {
    return `<g class="spk" transform="scale(${s})"><path d="M0,-30 C4,-6 6,-4 30,0 C6,4 4,6 0,30 C-4,6 -6,4 -30,0 C-6,-4 -4,-6 0,-30Z" fill="${col}"/></g>`;
  }

  function camera() {
    return `<g class="cam">
      <path d="M0,40 L-70,200 M0,40 L70,200 M0,40 L0,210" ${S(10)}/>
      <rect x="-110" y="-70" width="190" height="120" rx="20" fill="${C.dark}" ${S()}/>
      <path d="M80,-30 L140,-60 V40 L80,10Z" fill="${C.dark}" ${S()}/>
      <circle cx="-15" cy="-10" r="42" fill="#3C4A8C" ${S(6)}/><circle class="lens" cx="-15" cy="-10" r="22" fill="${C.sky}"/>
      <circle cx="-5" cy="-20" r="7" fill="#fff"/>
      <circle class="rec" cx="-80" cy="-44" r="11" fill="${C.red}" opacity=".25"/></g>`;
  }

  /** Deterministic decorative QR-like pattern */
  function qr(size = 300) {
    const n = 21, m = size / n; let out = `<rect x="${-size / 2 - 18}" y="${-size / 2 - 18}" width="${size + 36}" height="${size + 36}" rx="18" fill="#fff" ${S()}/>`;
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const finder = (fx, fy) => (fx <= 6 && fy <= 6) ;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const inF = finder(x, y) || finder(n - 1 - x, y) || finder(x, n - 1 - y);
      if (inF) continue;
      if (rnd() > .52) out += `<rect x="${(-size / 2 + x * m).toFixed(1)}" y="${(-size / 2 + y * m).toFixed(1)}" width="${(m + .6).toFixed(1)}" height="${(m + .6).toFixed(1)}" fill="${INK}"/>`;
    }
    const F = (x, y) => `<rect x="${x}" y="${y}" width="${m * 7}" height="${m * 7}" fill="${INK}"/><rect x="${x + m}" y="${y + m}" width="${m * 5}" height="${m * 5}" fill="#fff"/><rect x="${x + m * 2}" y="${y + m * 2}" width="${m * 3}" height="${m * 3}" fill="${INK}"/>`;
    out += F(-size / 2, -size / 2) + F(size / 2 - m * 7, -size / 2) + F(-size / 2, size / 2 - m * 7);
    return `<g class="qr">${out}</g>`;
  }

  function paper(w = 220, h = 290, lines = 5, fill = '#fff') {
    let l = ''; for (let i = 0; i < lines; i++) l += `<path class="ln" d="M${w / 2 - 34},${-h / 2 + 70 + i * 42} H${-w / 2 + 34 + (i % 2) * 30}" stroke="#B7C4F0" stroke-width="10" stroke-linecap="round"/>`;
    return `<g class="paper"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="14" fill="${fill}" ${S()}/>${l}</g>`;
  }
  function clipboard(rows = 5) {
    let r = '';
    for (let i = 0; i < rows; i++) {
      const y = -90 + i * 52;
      r += `<g class="row"><rect x="46" y="${y - 16}" width="32" height="32" rx="6" fill="#fff" ${S(4)}/>
        <path class="rtick" d="M52,${y} L60,${y + 9} L74,${y - 9}" fill="none" stroke="${C.mint}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M30,${y} H${-70 + (i % 2) * 24}" stroke="#B7C4F0" stroke-width="10" stroke-linecap="round"/></g>`;
    }
    return `<g class="clip"><rect x="-110" y="-150" width="220" height="300" rx="16" fill="#D9A06B" ${S()}/>
      <rect x="-92" y="-128" width="184" height="262" rx="8" fill="#fff" ${S(4)}/>
      <rect x="-40" y="-166" width="80" height="34" rx="10" fill="${C.grey}" ${S(5)}/>${r}</g>`;
  }
  function lock() {
    return `<g class="lock"><g class="shackle"><path d="M-42,-10 V-58 C-42,-112 42,-112 42,-58 V-10" fill="none" ${S(20)}/><path d="M-42,-10 V-58 C-42,-112 42,-112 42,-58 V-10" fill="none" stroke="${C.grey}" stroke-width="8"/></g>
      <rect x="-70" y="-20" width="140" height="120" rx="20" fill="${C.hl}" ${S()}/><circle cx="0" cy="30" r="14" fill="${INK}"/><path d="M0,34 V66" ${S(12)}/></g>`;
  }
  function key() {
    return `<g class="key"><circle cx="-60" cy="0" r="36" fill="${C.hl}" ${S()}/><circle cx="-60" cy="0" r="12" fill="${C.pen2}" ${S(4)}/>
      <path d="M-24,0 H80 M50,0 V26 M72,0 V20" ${S(16)}/><path d="M-24,0 H80 M50,0 V26 M72,0 V20" stroke="${C.hl}" stroke-width="6" stroke-linecap="round"/></g>`;
  }
  function chatGroup() {
    return `<g class="chat"><path d="M-110,-70 H90 Q120,-70 120,-40 V40 Q120,70 90,70 H-40 L-90,110 L-80,70 H-110 Q-140,70 -140,40 V-40 Q-140,-70 -110,-70Z" fill="${C.mint}" ${S()}/>
      <circle cx="-60" cy="-2" r="20" fill="#fff" ${S(4)}/><circle cx="-10" cy="-12" r="24" fill="#fff" ${S(4)}/><circle cx="46" cy="-2" r="20" fill="#fff" ${S(4)}/>
      <path d="M-86,44 Q-60,20 -34,44 M-42,40 Q-10,6 22,40 M20,44 Q46,20 72,44" fill="none" ${S(5)}/></g>`;
  }
  function bubble(w = 320, h = 110, tail = 'r', fill = '#fff') {
    const t = tail === 'r' ? `M${w / 2 - 70},${h / 2 - 4} L${w / 2 - 20},${h / 2 + 40} L${w / 2 - 30},${h / 2 - 4}` : `M${-w / 2 + 70},${h / 2 - 4} L${-w / 2 + 20},${h / 2 + 40} L${-w / 2 + 30},${h / 2 - 4}`;
    return `<g class="bub"><path d="${t}" fill="${fill}" ${S(5)}/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}" ${S(5)}/><path d="${t}" fill="${fill}"/></g>`;
  }
  function calendar(s = 1, col = C.pen) {
    return `<g class="cal" transform="scale(${s})"><rect x="-80" y="-70" width="160" height="140" rx="14" fill="#fff" ${S()}/>
      <path d="M-80,-30 V-56 Q-80,-70 -66,-70 H66 Q80,-70 80,-56 V-30Z" fill="${col}" ${S()}/>
      <path d="M-44,-86 V-54 M44,-86 V-54" ${S(10)}/>
      ${[0, 1, 2].map(r => [0, 1, 2, 3].map(c => `<rect x="${-58 + c * 32}" y="${-16 + r * 26}" width="20" height="16" rx="4" fill="#C9D3F5"/>`).join('')).join('')}</g>`;
  }
  function chair(col = C.pen) {
    return `<g class="chair"><rect x="-44" y="-120" width="88" height="80" rx="16" fill="${col}" ${S(5)}/><rect x="-54" y="-44" width="108" height="26" rx="10" fill="${col}" ${S(5)}/>
      <path d="M-40,-18 V30 M40,-18 V30" ${S(8)}/></g>`;
  }
  function building() {
    let win = ''; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) win += `<rect class="win" x="${-150 + c * 110}" y="${-470 + r * 110}" width="80" height="70" rx="8" fill="#9FB4FF" ${S(5)}/>`;
    return `<g class="bld"><rect x="-190" y="-560" width="380" height="560" rx="18" fill="#fff" ${S()}/>
      <path d="M-210,-560 H210 L190,-610 H-190Z" fill="${C.hl}" ${S()}/>${win}
      <rect x="-60" y="-150" width="120" height="150" rx="10" fill="${C.pen2}" ${S()}/><circle cx="36" cy="-76" r="7" fill="${C.hl}"/></g>`;
  }
  function lmsWindow(rows = 4) {
    let r = ''; for (let i = 0; i < rows; i++) r += `<g class="lrow"><rect x="-190" y="${-50 + i * 58}" width="380" height="42" rx="10" fill="#EEF2FF"/><circle cx="160" cy="${-29 + i * 58}" r="11" fill="${C.pen}"/><path d="M130,${-29 + i * 58} H${-150 + i * 30}" stroke="#B7C4F0" stroke-width="10" stroke-linecap="round"/></g>`;
    return `<g class="lms"><rect x="-220" y="-150" width="440" height="${150 + rows * 58 + 40}" rx="22" fill="#fff" ${S()}/>
      <path d="M-220,-90 V-128 Q-220,-150 -198,-150 H198 Q220,-150 220,-128 V-90Z" fill="${C.pen}" ${S()}/>
      <circle cx="180" cy="-120" r="9" fill="#fff"/><circle cx="150" cy="-120" r="9" fill="#fff" opacity=".6"/>
      <text x="-190" y="-106" font-size="34" font-weight="700" fill="#fff" style="direction:ltr" text-anchor="start">LMS</text>${r}</g>`;
  }
  function plane() {
    return `<g class="plane"><path d="M-60,0 L70,-50 L20,50 L4,14 Z" fill="#fff" ${S(5)}/><path d="M4,14 L70,-50" ${S(4)}/></g>`;
  }

  window.ART = { C, INK, S, g, person, bust, laptop, gauge, wifi, clock, arcBefore, phone, check, cross, asterCloud, snack, magnifier, bulb, screenTV, desk, acUnit, door, sparkle, camera, qr, paper, clipboard, lock, key, chatGroup, bubble, calendar, chair, building, lmsWindow, plane };
})();
