/* =========================================================
   المرحلة 3 · نهاية السيشن   +   المرحلة 4 · حاجات لازم تركز فيها
   + قاعدة البلاغ (repeated in red on PDF pages 2 & 3)
   Source: PDF pages 2–4
   ========================================================= */
(function () {
  const A = ART, C = A.C, R = REEL, S = A.S;
  const floor = R.floor;

  R.mapScene(2);

  /* ---------- End: attendance has no errors + every student took the exam ---------- */
  R.add({
    id: 'endcheck', phase: 3, bg: 3, dur: 8.6,
    svg: () => {
      const cells = [];
      for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) cells.push([900 - c * 190, 1050 + r * 230]);
      return `${floor(1700)}
        ${A.g(290, 1260, A.clipboard(5), 'cb', 1.25)}
        ${A.g(290, 1560, `<text class="d" text-anchor="middle" font-size="44" fill="#fff">الغياب والحضور</text>`, 'l1')}
        <g class="rowx" transform="translate(${290 + 60 * 1.25},${1260 + (-90 + 2 * 52) * 1.25})"><g class="xin">${A.cross(26)}</g></g>
        ${A.g(420, 1120, A.magnifier(.8), 'mg')}
        ${cells.map(([x, y], i) => A.g(x, y, A.bust(R.kids[i % 5]), 'eb eb' + i, .8) +
          A.g(x - 60, y - 40, A.paper(60, 78, 2), 'ep ep' + i) + A.g(x + 50, y - 120, A.check(26), 'ec ec' + i)).join('')}
        ${A.g(805, 1790, `<text class="d" text-anchor="middle" font-size="44" fill="#fff">كل طالب امتحن</text>`, 'l2')}`;
    },
    cap: { t: 'آخر السيشن: [[راجع كل حاجة]]', size: 78, s: 'اتأكد إن كل الطلاب اتاخد غيابهم وحضورهم ومفيش أي أخطاء… وإن كل طالب امتحن', warn: 'الامتحان مهم… وفيه استبعاد' },
    anim(tl, q) {
      R.capIn(tl, q('.cap')[0], .1, 5.4);
      tl.from(q('.cb'), { x: -500, rotation: -15, duration: .6, ease: 'back.out(1.4)' }, .2);
      tl.from(q('.l1, .l2'), { opacity: 0, y: 20, duration: .4, stagger: 3 }, .7);
      tl.from(q('.mg'), { opacity: 0, scale: .4, duration: .3 }, .8);
      const ticks = q('.cb .rtick');
      tl.to(q('.mg'), { y: 260, duration: 1.8, ease: 'none' }, 1.0);
      ticks.forEach((t, i) => { if (i !== 2) R.draw(tl, t, 1.0 + i * .35, .25); });
      R.pop(tl, q('.xin'), 1.7);
      R.shake(tl, q('.xin'), 2.0, 8);
      tl.to(q('.xin'), { scale: 0, rotation: 180, transformOrigin: '50% 50%', duration: .3 }, 2.8);
      R.draw(tl, ticks[2], 3.0, .3);
      tl.to(q('.mg'), { opacity: 0, duration: .3 }, 3.0);
      tl.from(q('.eb'), { scale: 0, transformOrigin: '50% 100%', stagger: .08, duration: .4, ease: 'back.out(2)' }, 2.6);
      q('.ep').forEach((p, i) => {
        const at = 3.4 + i * .22;
        tl.from(p, { y: -200, opacity: 0, rotation: -30, duration: .4, ease: 'power2.out' }, at);
        R.checkIn(tl, q('.ec' + i), at + .35);
      });
    }
  });

  R.mapScene(3);

  /* ---------- One small mistake = months of effort lost ---------- */
  R.add({
    id: 'months', phase: 4, bg: 4, dur: 9,
    svg: () => `${floor(1700)}
      <g class="tower">
        ${[0, 1, 2, 3, 4].map(i => A.g(560, 1630 - i * 140, A.calendar(.95, [C.pen, C.violet, C.teal, C.orange, C.pen2][i]), 'blk blk' + i)).join('')}
        ${A.g(560, 1015, A.person({ shirt: C.orange, pants: C.pen2, hair: 'short' }), 'kid', .55)}
      </g>
      <g class="crack" opacity="0"><path d="M500,1600 L530,1630 L515,1660 L545,1690" fill="none" stroke="${C.red}" stroke-width="8" stroke-linecap="round"/></g>
      ${A.g(560, 700, A.cross(40), 'mis')}
      ${A.g(200, 1720, A.person({ shirt: C.hl, pants: C.pen2, badge: true }), 'co', .8)}
      ${A.g(860, 1250, A.check(80), 'bigc')}
      ${A.g(860, 1400, `<text class="d" text-anchor="middle" font-size="40" fill="#fff">كل طالب امتحن</text>`, 'bl')}`,
    cap: { t: 'غلطة بسيطة = [[مجهود شهور]]', size: 80, s: 'الطالب بقاله شهور في المبادرة… وأي غلطة ممكن تستبعده. اتأكد إن كل طالب امتحن' },
    anim(tl, q) {
      R.capIn(tl, q('.cap')[0], .1);
      q('.blk').forEach((b, i) => tl.from(b, { y: -900, opacity: 0, duration: .45, ease: 'bounce.out' }, .3 + i * .3));
      tl.from(q('.kid'), { y: -300, opacity: 0, duration: .5, ease: 'back.out(2)' }, 1.9);
      R.wave(tl, q('.kid .armR'), 2.3, 2);
      // the mistake falls
      tl.from(q('.mis'), { scale: 0, duration: .3 }, 3.2);
      tl.to(q('.mis'), { x: -90, y: 930, rotation: 360, duration: .7, ease: 'power2.in' }, 3.4);
      tl.to(q('.mis'), { opacity: 0, duration: .1 }, 4.1);
      tl.to(q('.crack'), { opacity: 1, duration: .1 }, 4.1);
      tl.to(q('.blk0 .cal rect'), { fill: '#FFD6DA', duration: .1 }, 4.1);
      tl.to(q('.tower'), { rotation: -7, svgOrigin: '560 1700', duration: .35, ease: 'power2.out' }, 4.1);
      tl.to(q('.tower'), { rotation: 5, svgOrigin: '560 1700', duration: .3, yoyo: true, repeat: 2, ease: 'sine.inOut' }, 4.45);
      tl.to(q('.kid .eyes'), { scaleY: 1.6, transformOrigin: '50% 50%', duration: .2 }, 4.2);
      // the coordinator makes sure → stable again
      tl.from(q('.co'), { x: -350, duration: .5, ease: 'power3.out' }, 4.4);
      R.raise(tl, q('.co .armL'), 5.0, -110, 1.8);
      R.checkIn(tl, q('.bigc'), 5.2);
      tl.from(q('.bl'), { opacity: 0, y: 20, duration: .3 }, 5.5);
      tl.to(q('.tower'), { rotation: 0, svgOrigin: '560 1700', duration: .6, ease: 'elastic.out(1,.5)' }, 5.4);
      tl.to(q('.crack'), { opacity: 0, duration: .3 }, 5.5);
      tl.to(q('.blk0 .cal rect'), { fill: '#fff', duration: .3 }, 5.5);
      tl.to(q('.kid .eyes'), { scaleY: 1, duration: .2 }, 5.6);
      R.wave(tl, q('.kid .armL'), 6.0, 2);
    }
  });

  /* ---------- Keep the camera feed in front of you ---------- */
  R.add({
    id: 'camwatch', phase: 4, bg: 4, dur: 7.6,
    svg: () => `${floor(1650)}
      ${A.g(900, 1180, A.camera(), 'camg', .85)}
      ${A.g(250, 1690, A.person({ shirt: C.hl, pants: C.pen2, badge: true }), 'co')}
      ${A.g(250, 1150, `<circle r="44" fill="${C.hl}" ${S(6)}/><text class="d" y="26" text-anchor="middle" font-size="72" fill="${C.ink}">!</text>`, 'ex')}
      <rect x="400" y="1620" width="600" height="30" rx="10" fill="#B77B4F" ${S()}/>
      ${A.g(660, 1620, A.laptop(380, `<g class="fd">${R.feed(330, 200)}</g>
        <g class="noise" opacity="0">${[...Array(9)].map((_, i) => `<rect x="-165" y="${-100 + i * 22}" width="330" height="12" fill="${i % 2 ? '#8A93C2' : '#E4E8FF'}"/>`).join('')}
          <rect x="-110" y="-30" width="220" height="60" rx="14" fill="${C.red}"/><text y="14" text-anchor="middle" font-size="34" font-weight="700" fill="#fff">فصلت!</text></g>
        <g class="live"><rect x="80" y="-92" width="80" height="34" rx="8" fill="${C.red}"/><text x="120" y="-68" text-anchor="middle" font-size="20" font-weight="700" fill="#fff" style="direction:ltr">LIVE</text></g>`), 'lp')}
      <path class="eye" d="M320,1330 Q440,1250 520,1380" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="4 16" stroke-linecap="round"/>`,
    cap: { t: 'خلي الكاميرا [[قدامك]] طول السيشن', size: 76, s: 'عشان تعرف على طول لو فصلت… مش لازم حد يبلغك' },
    anim(tl, q) {
      R.capIn(tl, q('.cap')[0], .1);
      tl.from(q('.lp'), { y: 400, duration: .6, ease: 'back.out(1.4)' }, .2);
      tl.from(q('.co'), { x: -350, duration: .6, ease: 'power3.out' }, .3);
      tl.from(q('.camg'), { x: 300, duration: .6, ease: 'power3.out' }, .4);
      R.dashIn(tl, q('.eye'), 1.0, .4, 5.5);
      tl.to(q('.live rect'), { opacity: .3, duration: .3, yoyo: true, repeat: 5, ease: 'steps(1)' }, 1.0);
      // disconnect
      tl.to(q('.noise'), { opacity: 1, duration: .05 }, 2.8);
      tl.to(q('.noise rect'), { x: () => gsap.utils.random(-20, 20), duration: .06, repeat: 10, yoyo: true }, 2.8);
      tl.to(q('.camg .lens'), { fill: '#555', duration: .1 }, 2.8);
      // coordinator notices immediately
      R.pop(tl, q('.ex'), 3.0);
      tl.to(q('.co .eyes'), { scaleY: 1.5, transformOrigin: '50% 50%', duration: .15 }, 3.0);
      R.raise(tl, q('.co .armL'), 3.3, -120, 1);
      tl.to(q('.noise'), { opacity: 0, duration: .2 }, 4.4);
      tl.to(q('.camg .lens'), { fill: '#7FF5D0', duration: .2 }, 4.4);
      tl.to(q('.ex'), { scale: 0, transformOrigin: '50% 50%', duration: .25 }, 4.5);
      tl.to(q('.co .eyes'), { scaleY: 1, duration: .15 }, 4.5);
      tl.to(q('.lp'), { scale: 1.04, transformOrigin: '50% 100%', duration: .2, yoyo: true, repeat: 1 }, 4.5);
    }
  });

  /* ---------- Reporting rule (red, repeated in the PDF) ---------- */
  R.add({
    id: 'emergency', phase: 0, bg: 5, dur: 9.6,
    svg: () => {
      const rows = [
        { y: 960, icon: A.bust({ shirt: C.pen, hair: 'short' }), iy: 60, t1: 'الشخص المسؤول', t2: 'اللي معاك في المكان', lead: 'أولاً' },
        { y: 1250, icon: `<g transform="scale(.55)">${A.phone(`<g transform="translate(0,-10)"><circle r="40" fill="${C.mint}"/><path d="M-16,-12 q3,-10 10,-5 l6,8 q-2,5 -5,8 q5,10 13,13 q3,-3 8,-5 l8,5 q5,8 -5,10 q-26,-3 -36,-34z" fill="#fff"/></g>`)}</g>`, iy: 0, t1: 'السوبرفايزر', t2: 'بالتليفون', lead: 'بعدها' },
        { y: 1540, icon: `<g transform="scale(.62)">${A.chatGroup()}</g>`, iy: 0, t1: 'جروب الواتساب العام', t2: 'اللي بينكم', lead: 'وكمان' }
      ];
      return `
        ${[[90, 800], [990, 790], [540, 1790], [90, 1790]].map(([x, y]) => A.g(x, y, A.asterCloud(.7), 'side')).join('')}
        ${rows.map((r, i) => `
          ${i ? `<path class="arw arw${i}" d="M540,${r.y - 175} V${r.y - 125}" stroke="#fff" stroke-width="10" stroke-linecap="round"/><path class="arh arh${i}" d="M515,${r.y - 142} L540,${r.y - 115} L565,${r.y - 142}" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>` : ''}
          ${A.g(540, r.y, `
            <rect x="-430" y="-105" width="860" height="210" rx="40" fill="#fff" ${S(6)}/>
            <circle cx="365" cy="0" r="46" fill="${C.red}" ${S(5)}/><text class="d" x="365" y="22" text-anchor="middle" font-size="60" fill="#fff">${i + 1}</text>
            <g transform="translate(225,${r.iy})">${r.icon}</g>
            <text x="-90" y="-22" text-anchor="middle" font-size="30" font-weight="600" fill="${C.red}">${r.lead} بلّغ</text>
            <text class="d" x="-90" y="30" text-anchor="middle" font-size="48" fill="${C.ink}">${r.t1}</text>
            <text x="-90" y="76" text-anchor="middle" font-size="32" fill="#56608F">${r.t2}</text>`, 'row row' + i)}`).join('')}`;
    },
    cap: { t: 'لو حصلت [[أي حاجة]]', size: 90, s: 'من اللي بنقول عليه ده… بلّغ بالترتيب ده:' },
    anim(tl, q) {
      R.capIn(tl, q('.cap')[0], .15);
      R.pop(tl, q('.side'), .2, { rot: -180, stagger: .1 });
      tl.to(q('.side .aster'), { rotation: 360, transformOrigin: '50% 50%', duration: 6, ease: 'none' }, .6);
      tl.to(q('.side'), { scale: 1.12, transformOrigin: '50% 50%', duration: .5, yoyo: true, repeat: 9, ease: 'sine.inOut', stagger: .15 }, .8);
      [0, 1, 2].forEach(i => {
        const at = 1.4 + i * 1.3;
        if (i) { R.draw(tl, q('.arw' + i), at - .35, .25); R.draw(tl, q('.arh' + i), at - .12, .15); }
        tl.from(q('.row' + i), { x: -1100, rotation: -4, duration: .6, ease: 'power4.out' }, at);
        tl.from(q(`.row${i} circle`), { scale: 0, transformOrigin: '50% 50%', duration: .4, ease: 'back.out(3)' }, at + .35);
        tl.to(q('.row' + i), { scale: 1.04, transformOrigin: '50% 50%', duration: .18, yoyo: true, repeat: 1 }, at + .6);
      });
      tl.to(q('.row1 .phone'), { rotation: 8, transformOrigin: '50% 50%', duration: .06, yoyo: true, repeat: 13 }, 3.0);
    }
  });
})();
