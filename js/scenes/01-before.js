/* =========================================================
   المرحلة 1 · قبل السيشن
   Source: PDF pages 1–2
   ========================================================= */
(function () {
  const A = ART, C = A.C, R = REEL, S = A.S;
  const floor = (y = 1600) => `<rect x="-60" y="${y}" width="1200" height="420" fill="${C.ink}" opacity=".2"/><path d="M-60,${y} H1140" stroke="#fff" stroke-width="4" opacity=".22"/>`;
  /** Label chip with a check, RTL (check on the right) */
  const chip = (x, y, text, cls = '', fs = 38) => {
    const w = Math.round(text.length * fs * .6 + 120);
    return A.g(x, y, `<rect x="${-w / 2}" y="-38" width="${w}" height="76" rx="38" fill="#fff" ${S(5)}/>
      <g transform="translate(${w / 2 - 38},0)">${A.check(24)}</g>
      <text x="${-24}" y="${fs * .36}" text-anchor="middle" font-size="${fs}" font-weight="700" fill="${C.ink}">${text}</text>`, 'chipg ' + cls);
  };
  R.chip = chip; R.floor = floor;
  const coord = (o = {}) => A.person(Object.assign({ shirt: C.hl, pants: C.pen2, badge: true }, o));


  /* ---------- Arrive 30 min early + check list ---------- */
  R.add({
    id: 'arrive', phase: 1, bg: 1, dur: 7,
    svg: () => `${floor(1640)}
      ${A.g(760, 1640, A.building(), 'bld', 1.05)}
      ${A.g(255, 960, A.clock(135, A.arcBefore(135, 30)), 'clk')}
      ${A.g(255, 1165, `<rect x="-120" y="-38" width="240" height="76" rx="38" fill="${C.ink}"/><text class="d" y="16" text-anchor="middle" font-size="44" fill="${C.hl}">- 30 دقيقة</text>`, 'clkl')}
      ${A.g(0, 1680, coord(), 'who', 1.05)}
      ${A.g(560, 1160, A.phone(`
          <rect x="-64" y="-124" width="128" height="44" rx="10" fill="${C.pen}"/>
          <text x="0" y="-93" text-anchor="middle" font-size="22" font-weight="700" fill="#fff" style="direction:ltr">Check list</text>
          ${[0, 1, 2, 3].map(i => `<g class="pr"><rect x="22" y="${-60 + i * 44}" width="28" height="28" rx="6" fill="#fff" ${S(4)}/>
            <path class="rtick" d="M27,${-46 + i * 44} L34,${-38 + i * 44} L46,${-54 + i * 44}" fill="none" stroke="${C.mint}" stroke-width="6" stroke-linecap="round"/>
            <path d="M10,${-46 + i * 44} H-48" stroke="#B7C4F0" stroke-width="9" stroke-linecap="round"/></g>`).join('')}
          <g class="sent" transform="translate(0,110)"><rect x="-54" y="-20" width="108" height="40" rx="20" fill="${C.mint}"/><text y="10" text-anchor="middle" font-size="22" font-weight="700" fill="#fff">اتبعت</text></g>`), 'ph', 1.3)}`,
    cap: { t: 'اتواجد قبل السيشن [[بنص ساعة]]', s: 'وأول ما توصل املا الـ <b>Check list</b> الأول… ده اللي بيأكد وصولك' },
    anim(tl, q) {
      R.capIn(tl, q('.cap')[0], .15);
      tl.from(q('.bld'), { y: 700, duration: .9, ease: 'back.out(1.2)' }, 0);
      tl.from(q('.bld .win'), { fill: '#5E6CA8', stagger: .06, duration: .2 }, .8);
      R.pop(tl, q('.clk'), .3, { rot: -30 });
      R.draw(tl, q('.clk .arc'), .9, 1.5, { ease: 'power1.inOut' });
      tl.fromTo(q('.clk .mm'), { rotation: 0 }, { rotation: -180, svgOrigin: '0 0', duration: 1.5, ease: 'power1.inOut' }, .9);
      tl.fromTo(q('.clk .hh'), { rotation: 0 }, { rotation: -15, svgOrigin: '0 0', duration: 1.5, ease: 'power1.inOut' }, .9);
      R.pop(tl, q('.clkl'), 2.2);
      tl.fromTo(q('.who'), { x: 1250 }, { x: 440, duration: 2.3, ease: 'none' }, .3);
      R.walk(tl, q('.who')[0], .3, 2.3);
      R.raise(tl, q('.who .armL'), 2.8, -50, 3.2);
      tl.from(q('.ph'), { scale: 0, rotation: -25, x: 60, y: 200, transformOrigin: '50% 100%', duration: .6, ease: 'back.out(1.8)' }, 2.9);
      q('.ph .pr').forEach((r, i) => R.draw(tl, r.querySelector('.rtick'), 3.5 + i * .35, .3));
      R.pop(tl, q('.ph .sent'), 5.1);
      tl.to(q('.ph'), { rotation: 5, duration: .25, yoyo: true, repeat: 1, transformOrigin: '50% 100%' }, 5.2);
      R.blink(tl, q('.who .eyes'), 5.6);
    }
  });

  /* ---------- Internet: speed test on every device ---------- */
  R.add({
    id: 'internet', phase: 1, bg: 1, dur: 6.6,
    svg: () => `${floor(1520)}
      <rect x="60" y="1500" width="960" height="34" rx="12" fill="#B77B4F" ${S()}/>
      <path d="M130,1534 V1700 M950,1534 V1700" ${S(16)}/>
      ${A.g(540, 900, A.wifi(1.25), 'wf')}
      ${[230, 540, 850].map((x, i) => A.g(x, 1500, A.laptop(250, `${A.gauge(44)}<text y="54" text-anchor="middle" font-size="19" font-weight="700" fill="${C.ink}" style="direction:ltr">SPEED TEST</text>`), 'lp lp' + i)
        + A.g(x, 1200, A.check(40), 'lc lc' + i)).join('')}
      <path class="sig sig0" d="M540,1010 Q380,1080 230,1300" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="4 18" stroke-linecap="round"/>
      <path class="sig sig1" d="M540,1010 L540,1320" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="4 18" stroke-linecap="round"/>
      <path class="sig sig2" d="M540,1010 Q700,1080 850,1300" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="4 18" stroke-linecap="round"/>`,
    cap: { t: 'النت شغال على [[كل جهاز]]؟', s: 'اعمل <b>Speed Test</b> على كل جهاز في المكان' },
    anim(tl, q) {
      R.capIn(tl, q('.cap')[0], .1);
      R.pop(tl, q('.wf'), .2);
      tl.fromTo(q('.wf .w0, .wf .w1, .wf .w2, .wf .w3'), { opacity: .15 }, { opacity: 1, duration: .25, stagger: .12, repeat: 4, yoyo: true }, .5);
      tl.from(q('.lp'), { y: 300, opacity: 0, stagger: .12, duration: .6, ease: 'back.out(1.6)' }, .3);
      R.dashIn(tl, q('.sig'), 1.1, .5, 4.5);
      [0, 1, 2].forEach(i => {
        const at = 1.4 + i * .7;
        tl.from(q(`.lp${i} .scr`), { fill: '#3A4680', duration: .2 }, at - .2);
        tl.fromTo(q(`.lp${i} .needle`), { rotation: -90 }, { rotation: 58, svgOrigin: '0 12', duration: .9, ease: 'elastic.out(1,.45)' }, at);
        R.draw(tl, q(`.lp${i} .g-arc`), at, .8, { to: '82%' });
        R.checkIn(tl, q(`.lc${i}`), at + .8);
      });
    }
  });

  /* ---------- Devices: 20–23 or = number of students ---------- */
  R.add({
    id: 'devices', phase: 1, bg: 1, dur: 8.6,
    svg: () => {
      let grid = '', k = 0;
      for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) {
        if (k++ >= 23) break;
        const x = 880 - c * 170, y = 900 + r * 138;
        grid += A.g(x, y, A.laptop(104), 'ml ml' + (k - 1));
      }
      return `${grid}
        ${A.g(540, 1640, `<rect x="-260" y="-78" width="520" height="156" rx="40" fill="#fff" ${S(6)}/>
          <text class="d cnt" x="70" y="34" text-anchor="middle" font-size="110" fill="${C.ink}" style="direction:ltr">0</text>
          <text class="d" x="-120" y="22" text-anchor="middle" font-size="54" fill="${C.pen}">جهاز</text>`, 'counter')}
        ${A.g(540, 1500, `<rect x="-190" y="-34" width="380" height="68" rx="34" fill="${C.mint}" ${S(5)}/><text class="d" y="14" text-anchor="middle" font-size="40" fill="#fff">من 20 لـ 23 ✓</text>`, 'range')}
        <rect class="dim" x="0" y="700" width="1080" height="1100" fill="${C.ink}" opacity="0"/>
        ${A.g(540, 1180, `<g class="rings"><circle r="200" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/><circle r="260" fill="none" stroke="#fff" stroke-width="5" opacity=".3"/></g>` +
          A.phone(`<circle cx="0" cy="-60" r="40" fill="${C.hl}" ${S(4)}/><circle cx="0" cy="-70" r="14" fill="${C.ink}"/><path d="M-24,-36 Q0,-58 24,-36" fill="${C.ink}"/>
            <text class="d" y="16" text-anchor="middle" font-size="24" fill="${C.ink}">السوبرفايزر</text>
            <text y="46" text-anchor="middle" font-size="16" fill="#6B76A8">بيتصل…</text>
            <g transform="translate(0,95)"><circle r="26" fill="${C.mint}"/><path d="M-10,-8 q2,-8 8,-4 l4,6 q-2,4 -4,6 q4,8 10,10 q2,-2 6,-4 l6,4 q4,6 -4,8 q-20,-2 -28,-24z" fill="#fff"/></g>`), 'call', 1.45)}`;
    },
    cap: { t: 'من [[20 لـ 23]] جهاز', s: 'أو على قد عدد طلاب كل مجموعة. العدد أقل؟ <b>بلّغ السوبرفايزر</b> إنه مش مناسب' },
    anim(tl, q) {
      R.capIn(tl, q('.cap')[0], .1);
      R.pop(tl, q('.counter'), .2);
      R.pop(tl, q('.ml'), .4, { stagger: .075, dur: .35 });
      R.count(tl, q('.cnt')[0], 0, 23, .4, 23 * .075 + .2);
      R.pop(tl, q('.range'), 2.5);
      // Beat 2 — not enough devices
      const off = [22, 21, 20, 19, 18, 17].map(i => q('.ml' + i)[0]);
      tl.to(off, { opacity: .15, scale: .8, transformOrigin: '50% 50%', stagger: .08, duration: .3 }, 3.7);
      R.count(tl, q('.cnt')[0], 23, 17, 3.7, .6);
      tl.to(q('.cnt'), { fill: C.red, duration: .2 }, 3.8);
      tl.to(q('.range'), { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: .3 }, 3.8);
      R.shake(tl, q('.counter'), 4.3, 14);
      tl.to(q('.dim'), { opacity: .55, duration: .4 }, 4.7);
      tl.from(q('.call'), { y: 700, rotation: 12, duration: .7, ease: 'back.out(1.5)' }, 4.8);
      tl.fromTo(q('.call .rings circle'), { scale: .6, opacity: .7, transformOrigin: '50% 50%' }, { scale: 1.3, opacity: 0, duration: .9, stagger: .25, repeat: 2, ease: 'power1.out' }, 5.3);
      tl.to(q('.call .phone'), { rotation: 6, transformOrigin: '50% 50%', duration: .06, yoyo: true, repeat: 17 }, 5.4);
    }
  });

  /* ---------- Venue: clean, restrooms separate, ventilation / AC ---------- */
  R.add({
    id: 'venue', phase: 1, bg: 1, dur: 7,
    svg: () => `<rect x="40" y="690" width="1000" height="920" rx="30" fill="#fff" opacity=".1"/>${floor(1610)}
      ${A.g(300, 820, A.acUnit(), 'ac')}
      ${A.g(300, 1260, `<rect x="-140" y="-130" width="280" height="260" rx="14" fill="${C.sky}" ${S()}/><path d="M0,-130 V130 M-140,0 H140" ${S(6)}/>
        <path class="cur curL" d="M-150,-140 Q-90,-40 -150,140 L-110,140 Q-60,0 -110,-140Z" fill="${C.pink}" ${S(5)}/>
        <path class="cur curR" d="M150,-140 Q90,-40 150,140 L110,140 Q60,0 110,-140Z" fill="${C.pink}" ${S(5)}/>
        <g class="wind" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"><path d="M-60,-40 q30,-20 60,0 t60,0"/><path d="M-80,40 q30,-20 60,0 t60,0"/></g>`, 'win')}
      ${A.g(710, 1610, A.door('m'), 'dr dr1')}${A.g(900, 1610, A.door('f'), 'dr dr2')}
      <path class="split" d="M805,1300 V1610" stroke="#fff" stroke-width="8" stroke-dasharray="6 16" stroke-linecap="round"/>
      ${[[130, 1690, 1.2], [300, 1740, .8], [470, 1680, 1], [620, 1760, .9], [860, 1700, 1.1]].map(([x, y, s]) => A.g(x, y, A.sparkle(s, C.hl), 'sp')).join('')}
      ${chip(300, 1000, 'تهوية / تكييف', 'c1')}
      ${chip(775, 1240, 'حمّام نضيف ومنفصل', 'c2', 34)}
      ${chip(430, 1800, 'المكان نضيف', 'c3')}`,
    cap: { t: 'المكان [[نضيف ومتهوّي]]', s: 'والحمّامات نضيفة ومنفصلة، والتهوية أو التكييف شغالين كويس' },
    anim(tl, q) {
      R.capIn(tl, q('.cap')[0], .1);
      R.pop(tl, q('.ac'), .2);
      tl.from(q('.win'), { scaleY: 0, transformOrigin: '50% 100%', duration: .6, ease: 'back.out(1.6)' }, .4);
      tl.from(q('.dr'), { y: 400, stagger: .15, duration: .6, ease: 'back.out(1.4)' }, .5);
      tl.from(q('.ac .air path'), { drawSVG: '0%', duration: .8, stagger: .12 }, 1.0);
      tl.to(q('.ac .air'), { y: 30, opacity: .3, duration: .8, yoyo: true, repeat: 5, ease: 'sine.inOut' }, 1.8);
      tl.to(q('.curL'), { skewY: 6, x: -8, duration: .7, yoyo: true, repeat: 7, ease: 'sine.inOut' }, 1.0);
      tl.to(q('.curR'), { skewY: -6, x: 8, duration: .7, yoyo: true, repeat: 7, ease: 'sine.inOut' }, 1.1);
      tl.from(q('.wind path'), { drawSVG: '0%', duration: .7, stagger: .2, repeat: 3, repeatDelay: .3 }, 1.2);
      R.dashIn(tl, q('.split'), 1.4, .5);
      R.pop(tl, q('.sp'), 1.8, { stagger: .12, rot: 90 });
      tl.to(q('.sp'), { rotation: 180, scale: .6, transformOrigin: '50% 50%', duration: .6, yoyo: true, repeat: 5, stagger: .1 }, 2.4);
      [['.c1', 2.2], ['.c2', 2.8], ['.c3', 3.4]].forEach(([c, t]) => { R.pop(tl, q(c), t); R.checkIn(tl, q(c + ' .chk'), t + .25); });
    }
  });

  /* ---------- Lights + trainer desk + display screen ---------- */
  R.add({
    id: 'lights', phase: 1, bg: 1, dur: 6.6,
    svg: () => `${floor(1640)}
      ${[[250, 800], [540, 760], [830, 800]].map(([x, y], i) => `<path d="M${x},650 V${y - 80}" ${S(5)}/>` + A.g(x, y, A.bulb(), 'bb bb' + i)).join('')}
      ${A.g(540, 1180, A.screenTV(560, 320, `<g class="tvc"><path d="M-40,-50 L50,0 L-40,50Z" fill="${C.pen}"/><rect x="-220" y="90" width="440" height="12" rx="6" fill="#C9D3F5"/><rect class="tvbar" x="-220" y="90" width="180" height="12" rx="6" fill="${C.pen}"/></g>`), 'tv')}
      ${A.g(540, 1600, A.desk(480), 'dk')}
      ${A.g(400, 1576, A.laptop(150), 'dl')}
      ${A.g(660, 1540, A.paper(90, 60, 1), 'dp')}
      ${R.chip(540, 1780, 'مكتب المدرب', 'c1')}
      ${R.chip(830, 980, 'الشاشة شغالة', 'c2', 34)}
      <rect class="dark" x="0" y="640" width="1080" height="1300" fill="#070A24" opacity=".78"/>`,
    cap: { t: 'إضاءة كويسة… [[وشاشة شغالة]]', s: 'ومكتب المدرب وشاشة العرض موجودين وشغالين كويس' },
    anim(tl, q) {
      R.capIn(tl, q('.cap')[0], .1);
      tl.from(q('.bb'), { y: -60, rotation: 12, transformOrigin: '50% 0%', duration: 1, ease: 'elastic.out(1,.4)', stagger: .12 }, 0);
      [0, 1, 2].forEach(i => {
        const at = .7 + i * .4;
        tl.to(q(`.bb${i} .glass`), { fill: C.hl, duration: .08, repeat: 3, yoyo: true }, at);
        tl.set(q(`.bb${i} .glass`), { fill: C.hl }, at + .35);
        tl.to(q(`.bb${i} .glow`), { opacity: .3, duration: .3 }, at + .35);
        tl.to(q('.dark'), { opacity: .78 - (i + 1) * .26, duration: .3 }, at + .35);
      });
      tl.fromTo(q('.tv .tvs'), { scaleY: .03, fill: '#fff', transformOrigin: '50% 50%' }, { scaleY: 1, duration: .4, ease: 'expo.out' }, 2.3);
      tl.to(q('.tv .tvs'), { fill: '#F4F6FF', duration: .2 }, 2.5);
      R.pop(tl, q('.tvc'), 2.6);
      tl.from(q('.tvbar'), { attr: { width: 0 }, duration: 3, ease: 'none' }, 2.8);
      tl.to(q('.glow'), { scale: 1.12, transformOrigin: '50% 50%', duration: .8, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 2.2);
      R.pop(tl, q('.c2'), 3.0); R.checkIn(tl, q('.c2 .chk'), 3.25);
      R.pop(tl, q('.c1'), 3.6); R.checkIn(tl, q('.c1 .chk'), 3.85);
    }
  });

  /* ---------- Break snacks: expiry + everyone gets one ---------- */
  const kids = [
    { shirt: C.orange, hair: 'short' }, { shirt: C.teal, hair: 'hijab', hijab: C.pink }, { shirt: C.violet, hair: 'curly', skin: C.skin2 },
    { shirt: C.mint, hair: 'short', skin: C.skin3 }, { shirt: C.pink, hair: 'hijab', hijab: C.pen2 }
  ];
  R.kids = kids;
  R.add({
    id: 'snacks', phase: 1, bg: 1, dur: 8,
    svg: () => `${floor(1640)}
      ${A.g(540, 1080, A.snack(1.8), 'big')}
      ${A.g(760, 1000, A.magnifier(1.2), 'mg')}
      ${A.g(760, 1220, A.check(46), 'bc')}
      ${kids.map((k, i) => A.g(160 + i * 190, 1660, A.bust(k), 'kid kid' + i) + A.g(160 + i * 190, 1400, A.snack(.55), 'ks ks' + i) + A.g(160 + i * 190 + 56, 1530, A.check(24), 'kc kc' + i)).join('')}`,
    cap: { t: 'البريك: راجع [[تاريخ الصلاحية]]', s: 'وخلي بالك إن <b>كل طالب</b> ياخد البريك بتاعه' },
    anim(tl, q) {
      R.capIn(tl, q('.cap')[0], .1);
      R.pop(tl, q('.big'), .2, { rot: -15 });
      tl.from(q('.mg'), { x: 300, y: 300, rotation: 40, opacity: 0, duration: .7, ease: 'power3.out' }, .8);
      tl.to(q('.mg'), { x: -240, y: 30, duration: .8, ease: 'power2.inOut' }, 1.5);
      tl.to(q('.mg'), { x: -200, duration: .25, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 2.3);
      tl.to(q('.big .exp'), { fill: C.hl, duration: .2 }, 2.4);
      R.checkIn(tl, q('.bc'), 3.0);
      tl.to(q('.mg'), { opacity: 0, scale: .5, duration: .3 }, 3.2);
      tl.from(q('.kid'), { y: 260, stagger: .08, duration: .5, ease: 'back.out(1.6)' }, 2.8);
      tl.to(q('.big'), { scale: .6, y: -60, duration: .4, ease: 'power2.in' }, 3.6);
      q('.ks').forEach((s, i) => {
        const dx = 540 - (160 + i * 190);
        tl.from(s, { x: dx, y: -320, scale: .3, rotation: -180, opacity: 0, transformOrigin: '50% 50%', duration: .6, ease: 'power2.out' }, 3.9 + i * .14);
        tl.to(q('.kid' + i + ' .bust'), { y: -18, duration: .15, yoyo: true, repeat: 1 }, 4.4 + i * .14);
      });
      R.checkIn(tl, q('.kc'), 4.7, .12);
      tl.to(q('.big'), { opacity: 0, duration: .3 }, 4.0);
      tl.to(q('.bc'), { opacity: 0, duration: .3 }, 4.0);
    }
  });

  /* ---------- Break area fits all students ---------- */
  R.add({
    id: 'breakarea', phase: 1, bg: 1, dur: 5.6,
    svg: () => {
      const seats = [];
      for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) seats.push([840 - c * 200, 1180 + r * 330]);
      return `${floor(1700)}
      <rect class="zone" x="90" y="870" width="900" height="820" rx="50" fill="#fff" fill-opacity=".08" stroke="#fff" stroke-width="7" stroke-dasharray="24 18"/>
      ${A.g(540, 870, `<rect x="-150" y="-36" width="300" height="72" rx="36" fill="${C.hl}" ${S(5)}/><text class="d" y="16" text-anchor="middle" font-size="42" fill="${C.ink}" style="direction:ltr">Break area</text>`, 'ztag')}
      ${seats.map(([x, y], i) => A.g(x, y, A.chair(i % 2 ? C.pen : C.pen2), 'ch') + A.g(x, y - 40, A.bust(R.kids[i % 5]), 'sk sk' + i, .85)).join('')}
      ${R.chip(540, 1790, 'مكفّي كل الطلاب', 'c1')}`;
    },
    cap: { t: 'مكان البريك [[يكفي الطلاب]]', s: 'اتأكد إن الـ <b>Break area</b> مكفّي عدد الطلاب كلهم' },
    anim(tl, q) {
      R.capIn(tl, q('.cap')[0], .1);
      R.draw(tl, q('.zone'), .1, .9);
      R.pop(tl, q('.ztag'), .6);
      R.pop(tl, q('.ch'), .7, { stagger: .07 });
      q('.sk').forEach((s, i) => tl.from(s, { x: 700, opacity: 0, duration: .5, ease: 'power3.out' }, 1.4 + i * .14));
      tl.to(q('.sk .bust'), { y: -10, duration: .25, yoyo: true, repeat: 1, stagger: .14 }, 1.8);
      R.pop(tl, q('.c1'), 3.0); R.checkIn(tl, q('.c1 .chk'), 3.25);
    }
  });

  /* ---------- Camera on 15 minutes before ---------- */
  R.add({
    id: 'cam15', phase: 1, bg: 1, dur: 6.2,
    svg: () => `${floor(1600)}
      ${A.g(270, 930, A.clock(120, A.arcBefore(120, 15)), 'clk')}
      ${A.g(270, 1110, `<rect x="-120" y="-36" width="240" height="72" rx="36" fill="${C.ink}"/><text class="d" y="15" text-anchor="middle" font-size="42" fill="${C.hl}">- 15 دقيقة</text>`, 'clkl')}
      <g class="beam" opacity="0"><path d="M660,1180 L240,1330 L240,1560 Z" fill="${C.hl}" opacity=".18"/></g>
      ${A.g(740, 1250, A.camera(), 'camg', 1.35)}
      ${A.g(760, 930, `<rect x="-110" y="-40" width="220" height="80" rx="40" fill="#fff" ${S(5)}/><circle class="rd" cx="60" cy="0" r="16" fill="${C.red}"/><text x="-18" y="15" text-anchor="middle" font-size="40" font-weight="700" fill="${C.ink}" style="direction:ltr">REC</text>`, 'recg')}
      ${[0, 1, 2].map(i => A.g(740 - i * 250, 1760, `<rect x="-105" y="-50" width="210" height="100" rx="24" fill="#fff" fill-opacity=".14" stroke="#fff" stroke-width="4"/>
        <g transform="translate(58,0) scale(.24)"><rect x="-110" y="-70" width="190" height="120" rx="20" fill="#fff"/><path d="M80,-30 L140,-60 V40 L80,10Z" fill="#fff"/></g>
        <text x="-26" y="13" text-anchor="middle" font-size="32" font-weight="700" fill="#fff">سيشن</text>
        <g transform="translate(-100,-46)">${A.check(22)}</g>`, 'ses ses' + i)).join('')}`,
    cap: { t: 'شغّل الكاميرا [[قبلها بربع ساعة]]', s: 'قبل بداية السيشن بـ 15 دقيقة… وهكذا في باقي السيشنات' },
    anim(tl, q) {
      R.capIn(tl, q('.cap')[0], .1);
      R.pop(tl, q('.clk'), .2, { rot: -20 });
      R.draw(tl, q('.clk .arc'), .6, 1, { ease: 'power1.inOut' });
      tl.fromTo(q('.clk .mm'), { rotation: 0 }, { rotation: -90, svgOrigin: '0 0', duration: 1, ease: 'power1.inOut' }, .6);
      R.pop(tl, q('.clkl'), 1.5);
      tl.from(q('.camg'), { y: 500, duration: .7, ease: 'back.out(1.4)' }, .3);
      tl.to(q('.camg .rec'), { opacity: 1, duration: .1 }, 1.9);
      tl.to(q('.camg .lens'), { fill: '#7FF5D0', duration: .2 }, 1.9);
      tl.to(q('.beam'), { opacity: 1, duration: .3 }, 2.0);
      R.pop(tl, q('.recg'), 2.1);
      tl.to(q('.recg .rd, .camg .rec'), { opacity: .2, duration: .4, yoyo: true, repeat: 7, ease: 'steps(1)' }, 2.4);
      tl.from(q('.ses'), { y: 200, opacity: 0, stagger: .2, duration: .5, ease: 'back.out(1.6)' }, 2.9);
      q('.ses').forEach((s, i) => R.checkIn(tl, s.querySelector('.chk'), 3.5 + i * .3));
    }
  });

  /* ---------- Confirm with trainer by phone + backup trainer + LMS ---------- */
  R.add({
    id: 'trainer', phase: 1, bg: 1, dur: 8.2,
    svg: () => `${floor(1660)}
      ${A.g(270, 1690, A.person({ shirt: C.hl, pants: C.pen2, badge: true, hold: `<g transform="translate(64,-150) rotate(90) scale(.35)">${A.phone()}</g>`, holdArm: 'armL' }), 'co')}
      ${A.g(800, 1690, A.person({ shirt: C.teal, pants: C.ink, hair: 'curly', skin: C.skin2, hold: `<g transform="translate(-64,-150) rotate(-90) scale(.35)">${A.phone()}</g>`, holdArm: 'armR' }), 'tr')}
      <path class="link" d="M340,1120 Q540,960 730,1120" fill="none" stroke="#fff" stroke-width="7" stroke-dasharray="4 20" stroke-linecap="round"/>
      ${A.g(330, 880, A.bubble(340, 100, 'r') + `<text class="d" y="14" text-anchor="middle" font-size="40" fill="${C.ink}">جاي المركز؟</text>`, 'b1')}
      ${A.g(760, 990, A.bubble(340, 100, 'l', C.mint) + `<text class="d" y="14" text-anchor="middle" font-size="40" fill="#fff">أيوه، جاي ✓</text>`, 'b2')}
      ${A.g(540, 1690, A.person({ shirt: C.violet, pants: C.ink, hair: 'short', skin: C.skin3 }), 'bk', .72)}
      ${A.g(540, 1330, `<rect x="-120" y="-34" width="240" height="68" rx="34" fill="#fff" ${S(5)}/><text class="d" x="-16" y="14" text-anchor="middle" font-size="36" fill="${C.ink}">احتياطي</text><g transform="translate(88,0)">${A.check(22)}</g>`, 'bkc')}
      <rect class="dim" x="0" y="640" width="1080" height="1300" fill="${C.ink}" opacity="0"/>
      ${A.g(540, 1160, A.lmsWindow(4) , 'lms', 1.35)}`,
    cap: { t: 'اتأكد مع [[المدرب]] إنه جاي', s: 'بالتليفون… وإن المدرب الاحتياطي موجود. وكل البيانات دي هتلاقيها على <b>LMS</b>' },
    anim(tl, q) {
      R.capIn(tl, q('.cap')[0], .1);
      tl.from(q('.co'), { x: -400, duration: .6, ease: 'power3.out' }, .1);
      tl.from(q('.tr'), { x: 400, duration: .6, ease: 'power3.out' }, .2);
      R.raise(tl, q('.co .armL'), .6, -125, 2.4);
      R.raise(tl, q('.tr .armR'), 1.4, 125, 1.8);
      R.dashIn(tl, q('.link'), .9, .4, 3.5);
      R.pop(tl, q('.b1'), 1.0, { origin: '80% 100%' });
      R.pop(tl, q('.b2'), 1.9, { origin: '20% 100%' });
      tl.from(q('.bk'), { y: 300, opacity: 0, duration: .6, ease: 'back.out(1.5)' }, 2.7);
      R.pop(tl, q('.bkc'), 3.1); R.checkIn(tl, q('.bkc .chk'), 3.35);
      R.wave(tl, q('.bk .armL'), 3.2, 2);
      tl.to(q('.dim'), { opacity: .6, duration: .4 }, 4.6);
      tl.from(q('.lms'), { y: 800, rotation: -6, duration: .7, ease: 'back.out(1.3)' }, 4.6);
      tl.from(q('.lms .lrow'), { x: 80, opacity: 0, stagger: .15, duration: .4 }, 5.2);
      tl.to(q('.lms .lrow circle'), { fill: C.mint, scale: 1.4, transformOrigin: '50% 50%', stagger: .15, duration: .3 }, 5.6);
    }
  });

  /* ---------- Welcome students & parents; violations → handle + report ---------- */
  R.add({
    id: 'welcome', phase: 1, bg: 1, dur: 8.4,
    svg: () => `${floor(1680)}
      <rect x="930" y="1170" width="200" height="510" fill="${C.pen2}" ${S()}/>
      ${A.g(250, 1710, A.person({ shirt: C.hl, pants: C.pen2, badge: true }), 'co')}
      ${A.g(700, 1710, A.person({ shirt: C.violet, pants: C.ink, hair: 'hijab', hijab: C.teal }), 'pa')}
      ${A.g(880, 1710, A.person({ shirt: C.orange, pants: C.pen2, hair: 'short' }), 'st', .78)}
      ${A.g(330, 1120, A.bubble(330, 100, 'r') + `<text class="d" y="14" text-anchor="middle" font-size="42" fill="${C.ink}">أهلاً بيكم!</text>`, 'b1')}
      ${[0, 1, 2].map(i => A.g(480 + i * 90, 1050 - i * 40, `<path d="M0,12 C-26,-14 -18,-36 0,-22 C18,-36 26,-14 0,12Z" fill="${C.pink}" ${S(4)}/>`, 'ht')).join('')}
      <rect class="dim" x="0" y="640" width="1080" height="1300" fill="${C.ink}" opacity="0"/>
      ${A.g(540, 1060, A.asterCloud(2.1), 'al')}
      ${A.g(540, 1330, `<rect x="-260" y="-44" width="520" height="88" rx="44" fill="#fff" ${S(5)}/><text class="d" x="-20" y="16" text-anchor="middle" font-size="40" fill="${C.ink}">بلّغ السوبرفايزر</text>
        <g transform="translate(206,0)"><circle r="30" fill="${C.mint}" ${S(4)}/><path d="M-12,-10 q2,-8 8,-4 l4,6 q-2,4 -4,6 q4,8 10,10 q2,-2 6,-4 l6,4 q4,6 -4,8 q-20,-2 -26,-26z" fill="#fff"/></g>`, 'rep')}`,
    cap: { t: 'استقبل الطلاب وأولياء الأمور [[كويس]]', size: 74, s: 'وأي تجاوز منهم أو من المكان: اتعامل بشكل كويس وبلّغ السوبرفايزر', warn: 'متتخلاش عنهم… حتى لو معرفتش تحل المشكلة' },
    anim(tl, q) {
      R.capIn(tl, q('.cap')[0], .1, 4.8);
      tl.from(q('.co'), { x: -350, duration: .6, ease: 'power3.out' }, .1);
      tl.fromTo(q('.pa'), { x: 600 }, { x: 0, duration: 2, ease: 'power1.out' }, .3);
      R.walk(tl, q('.pa')[0], .3, 1.9);
      tl.fromTo(q('.st'), { x: 500 }, { x: 0, duration: 2.1, ease: 'power1.out' }, .5);
      R.walk(tl, q('.st')[0], .5, 2);
      R.wave(tl, q('.co .armR'), 1.0, 3);
      R.pop(tl, q('.b1'), 1.2, { origin: '80% 100%' });
      R.pop(tl, q('.ht'), 2.2, { stagger: .15 });
      tl.to(q('.ht'), { y: -60, opacity: 0, duration: 1.2, stagger: .15 }, 2.8);
      R.wave(tl, q('.st .armL'), 2.6, 2);
      // Beat 2: something goes wrong
      tl.to(q('.dim'), { opacity: .55, duration: .3 }, 3.9);
      tl.from(q('.al'), { scale: 0, rotation: -200, transformOrigin: '50% 50%', duration: .6, ease: 'back.out(2)' }, 3.9);
      R.shake(tl, q('.al'), 4.5, 16);
      tl.from(q('.rep'), { y: 300, opacity: 0, duration: .6, ease: 'back.out(1.6)' }, 4.6);
      tl.to(q('.rep g circle'), { scale: 1.2, transformOrigin: '50% 50%', duration: .3, yoyo: true, repeat: 5 }, 5.2);
    }
  });

  /* ---------- Late student → report it ---------- */
  R.add({
    id: 'late', phase: 1, bg: 1, dur: 5.6,
    svg: () => `${floor(1680)}
      <g class="spd" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".6"><path d="M780,1380 H940"/><path d="M800,1460 H1000"/><path d="M760,1540 H900"/></g>
      ${A.g(620, 1720, A.person({ shirt: C.pink, pants: C.ink, hair: 'short', skin: C.skin2 }), 'st', .9)}
      ${A.g(620, 1080, A.clock(90), 'clk')}
      ${A.g(240, 1720, A.person({ shirt: C.hl, pants: C.pen2, badge: true, hold: `<g transform="translate(64,-150) scale(.35)">${A.phone()}</g>`, holdArm: 'armL' }), 'co')}
      ${A.g(300, 1000, A.bubble(380, 100, 'r') + `<text class="d" y="14" text-anchor="middle" font-size="38" fill="${C.ink}">طالب وصل متأخر</text>`, 'b1')}
      ${A.g(300, 820, A.plane(), 'pl', .9)}`,
    cap: { t: 'طالب [[جه متأخر]]؟', s: 'بلّغ على طول إن الطالب وصل متأخر عن السيشن' },
    anim(tl, q) {
      R.capIn(tl, q('.cap')[0], .1);
      tl.fromTo(q('.st'), { x: 600 }, { x: 0, duration: 1.3, ease: 'power2.out' }, .2);
      R.walk(tl, q('.st')[0], .2, 1.3, .14);
      tl.from(q('.spd path'), { drawSVG: '0%', duration: .3, stagger: .1, repeat: 2, yoyo: true }, .3);
      R.pop(tl, q('.clk'), .9, { rot: 30 });
      tl.fromTo(q('.clk .mm'), { rotation: 0 }, { rotation: 400, svgOrigin: '0 0', duration: 1.6, ease: 'power2.out' }, 1.0);
      R.shake(tl, q('.clk'), 2.4, 10);
      tl.from(q('.co'), { x: -350, duration: .5, ease: 'power3.out' }, .5);
      R.raise(tl, q('.co .armL'), 1.6, -120, 2.4);
      R.pop(tl, q('.b1'), 2.0, { origin: '80% 100%' });
      tl.from(q('.pl'), { opacity: 0, scale: 0, duration: .3 }, 3.0);
      tl.to(q('.pl'), { x: 900, y: -220, rotation: -20, duration: 1, ease: 'power2.in' }, 3.3);
    }
  });
})();
