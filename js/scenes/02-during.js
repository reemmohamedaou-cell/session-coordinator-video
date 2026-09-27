/* =========================================================
   المرحلة 2 · خلال السيشن (وبداية السيشن)
   Source: PDF page 3
   ========================================================= */
(function () {
  const A = ART, C = A.C, R = REEL, S = A.S;
  const floor = R.floor;
  const feed = (w, h) => `<g class="feed"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="6" fill="#20306E"/>
    <circle cx="0" cy="${-h * .08}" r="${h * .18}" fill="${C.sky}"/><path d="M${-w * .28},${h / 2} C${-w * .28},${h * .08} ${w * .28},${h * .08} ${w * .28},${h / 2}Z" fill="${C.sky}"/>
    <circle class="fr" cx="${w / 2 - 12}" cy="${-h / 2 + 12}" r="6" fill="${C.red}"/></g>`;
  R.feed = feed;

  R.mapScene(1);

  /* ---------- Attendance unlocks the exam ---------- */
  R.add({
    id: 'unlock', phase: 2, bg: 2, dur: 8.4,
    svg: () => `
      ${A.g(270, 1250, A.clipboard(5), 'cb', 1.1)}
      ${A.g(270, 1500, `<text class="d" y="0" text-anchor="middle" font-size="50" fill="#fff">1 · الغياب</text>`, 'l1')}
      ${A.g(790, 1250, A.paper(280, 360, 5) + `<text class="d" y="-120" text-anchor="middle" font-size="44" fill="${C.pen}">الامتحان</text>`, 'ex')}
      ${A.g(790, 1300, A.lock(), 'lk')}
      ${A.g(790, 1500, `<text class="d" y="0" text-anchor="middle" font-size="50" fill="#fff">2 · الامتحان</text>`, 'l2')}
      ${A.g(330, 1150, A.key(), 'ky', .9)}
      <circle class="burst" cx="790" cy="1250" r="60" fill="none" stroke="${C.hl}" stroke-width="14" opacity="0"/>
      ${A.g(790, 1250, A.plane(), 'pl', 1.1)}
      ${floor(1640)}
      <g class="bar"><rect x="140" y="1700" width="800" height="22" rx="11" fill="#fff" opacity=".25"/>
      <rect class="barf" x="540" y="1700" width="400" height="22" rx="11" fill="${C.hl}"/>
      <circle cx="540" cy="1711" r="22" fill="${C.hl}" ${S(5)}/>
      <text x="900" y="1780" text-anchor="middle" font-size="32" fill="#fff" font-weight="600">البداية</text>
      <text x="540" y="1780" text-anchor="middle" font-size="32" fill="#fff" font-weight="700">نص السيشن</text>
      <text x="180" y="1780" text-anchor="middle" font-size="32" fill="#fff" font-weight="600">الآخر</text></g>`,
    cap: { t: 'الغياب [[بيفتح الامتحان]]', s: 'اتأكد إن المدرب أخد الغياب الأول، والامتحان يتبعت في نص السيشن، أو في أوله لو مفيش مدربين، عشان منضيعش وقت السيشن' },
    anim(tl, q) {
      R.capIn(tl, q('.cap')[0], .1);
      tl.from(q('.cb'), { x: -500, rotation: -20, duration: .7, ease: 'back.out(1.4)' }, .2);
      tl.from(q('.ex'), { x: 500, rotation: 20, duration: .7, ease: 'back.out(1.4)' }, .3);
      tl.from(q('.lk'), { y: -300, opacity: 0, duration: .6, ease: 'bounce.out' }, .8);
      tl.from(q('.l1, .l2'), { opacity: 0, y: 30, stagger: .2, duration: .4 }, 1.0);
      q('.cb .rtick').forEach((t, i) => R.draw(tl, t, 1.3 + i * .22, .25));
      // attendance turns into the key
      tl.from(q('.ky'), { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: .4, ease: 'back.out(2)' }, 2.5);
      tl.to(q('.ky'), { motionPath: { path: [{ x: 0, y: 0 }, { x: 250, y: -220 }, { x: 440, y: 120 }], curviness: 1.4 }, rotation: 20, duration: 1, ease: 'power2.inOut' }, 2.9);
      tl.to(q('.ky'), { rotation: 110, transformOrigin: '20% 50%', duration: .3, ease: 'back.out(2)' }, 3.9);
      tl.to(q('.lk .shackle'), { y: -40, duration: .3, ease: 'back.out(3)' }, 4.1);
      tl.fromTo(q('.burst'), { opacity: 1, scale: .5, transformOrigin: '50% 50%' }, { opacity: 0, scale: 3.5, duration: .7 }, 4.2);
      tl.to(q('.lk, .ky'), { y: '+=500', rotation: 40, opacity: 0, duration: .7, ease: 'power2.in' }, 4.5);
      tl.to(q('.ex .paper rect'), { fill: '#FFF6C9', duration: .3 }, 4.3);
      tl.to(q('.ex'), { scale: 1.08, transformOrigin: '50% 50%', duration: .25, yoyo: true, repeat: 1 }, 4.3);
      // exam is sent in the middle of the session
      tl.from(q('.bar'), { opacity: 0, y: 60, duration: .5 }, 4.8);
      tl.from(q('.barf'), { attr: { width: 0, x: 940 }, duration: .8, ease: 'power2.inOut' }, 5.1);
      tl.from(q('.pl'), { scale: 0, opacity: 0, duration: .3 }, 5.5);
      tl.to(q('.pl'), { motionPath: { path: [{ x: 0, y: 0 }, { x: -120, y: 120 }, { x: -250, y: 440 }], curviness: 1.2 }, rotation: 60, scale: .6, duration: 1, ease: 'power2.in' }, 5.8);
      tl.to(q('.pl'), { opacity: 0, duration: .15 }, 6.8);
      tl.to(q('.bar circle'), { scale: 1.6, transformOrigin: '50% 50%', duration: .25, yoyo: true, repeat: 3 }, 6.8);
    }
  });

  /* ---------- Attendance is taken 3 times ---------- */
  R.add({
    id: 'three', phase: 2, bg: 2, dur: 8,
    svg: () => {
      const M = [{ x: 740, who: 'tr', lab: 'المدرب', sub: 'خلال السيشن' }, { x: 540, who: 'co', lab: 'انت', sub: 'نص السيشن' }, { x: 220, who: 'co', lab: 'انت', sub: 'آخر السيشن' }];
      return `
        <rect x="140" y="1330" width="820" height="30" rx="15" fill="#fff" opacity=".22"/>
        <rect class="pf" x="140" y="1330" width="820" height="30" rx="15" fill="${C.hl}"/>
        <text x="945" y="1430" text-anchor="middle" font-size="32" fill="#fff" font-weight="600">البداية</text>
        <text x="160" y="1430" text-anchor="middle" font-size="32" fill="#fff" font-weight="600">النهاية</text>
        ${A.g(960, 1345, `<circle r="30" fill="${C.hl}" ${S(6)}/>`, 'ph')}
        ${M.map((m, i) => `${A.g(m.x, 1345, `<circle r="46" fill="#fff" ${S(6)}/><text class="d" y="20" text-anchor="middle" font-size="56" fill="${C.ink}">${i + 1}</text>`, 'mk mk' + i)}
          ${A.g(m.x, 1260, A.bust(m.who === 'tr' ? { shirt: C.teal, hair: 'curly', skin: C.skin2 } : { shirt: C.hl, hair: 'short' }), 'wb wb' + i, .95)}
          ${m.who === 'co' ? A.g(m.x + 80, 1110, A.qr(80), 'mq mq' + i) : A.g(m.x + 84, 1110, A.clipboard(3), 'mq mq' + i, .36)}
          ${A.g(m.x, 1500, `<text class="d" y="0" text-anchor="middle" font-size="42" fill="#fff">${m.lab}</text><text y="46" text-anchor="middle" font-size="30" fill="#DCE3FF">${m.sub}</text>`, 'ml ml' + i)}
          ${A.g(m.x - 44, 1305, A.check(24), 'mc mc' + i)}`).join('')}
        ${A.g(540, 1720, `<rect x="-230" y="-60" width="460" height="120" rx="60" fill="#fff" ${S(6)}/><text class="d" y="22" text-anchor="middle" font-size="64" fill="${C.pen2}"><tspan class="n3" style="direction:ltr">0</tspan> مرات</text>`, 'tot')}`;
    },
    cap: { t: 'الغياب بيتاخد [[3 مرات]]', s: 'مرة من المدرب خلال السيشن، ومرتين منك: في نص السيشن وفي آخره بالـ <b>QR</b>' },
    anim(tl, q) {
      R.capIn(tl, q('.cap')[0], .1);
      tl.from(q('.mk'), { scale: 0, transformOrigin: '50% 50%', stagger: .12, duration: .4, ease: 'back.out(2)' }, .4);
      tl.from(q('.ph'), { scale: 0, transformOrigin: '50% 50%', duration: .3 }, .8);
      const xs = [740, 540, 220], T0 = 1.1, T = 4.2;
      tl.fromTo(q('.pf'), { attr: { x: 960, width: 0 } }, { attr: { x: 140, width: 820 }, duration: T, ease: 'none' }, T0);
      tl.to(q('.ph'), { x: -820, duration: T, ease: 'none' }, T0);
      R.pop(tl, q('.tot'), .9);
      xs.forEach((x, i) => {
        const at = T0 + (960 - x) / 820 * T;
        tl.to(q('.mk' + i + ' circle'), { fill: C.hl, duration: .15 }, at);
        tl.to(q('.mk' + i), { scale: 1.25, transformOrigin: '50% 50%', duration: .2, yoyo: true, repeat: 1 }, at);
        tl.from(q('.wb' + i), { y: 120, opacity: 0, duration: .45, ease: 'back.out(1.8)' }, at);
        R.pop(tl, q('.mq' + i), at + .2, { rot: -20 });
        tl.from(q('.ml' + i), { opacity: 0, y: 30, duration: .35 }, at + .1);
        R.checkIn(tl, q('.mc' + i), at + .4);
        tl.set(q('.n3'), { textContent: String(i + 1) }, at + .4);
      });
      tl.set(q('.n3'), { textContent: '0' }, 0);
      tl.to(q('.tot'), { scale: 1.15, transformOrigin: '50% 50%', duration: .25, yoyo: true, repeat: 1 }, T0 + T + .3);
    }
  });

  /* ---------- Every student registers with the QR ---------- */
  R.add({
    id: 'qr', phase: 2, bg: 2, dur: 8.4,
    svg: () => {
      const xs = [170, 400, 680, 910];
      return `${floor(1700)}
        ${A.g(540, 1000, A.screenTV(430, 300, `<g transform="scale(.72)">${A.qr(300)}</g>`), 'tv')}
        <rect class="scanTV" x="370" y="890" width="340" height="8" rx="4" fill="${C.mint}" opacity="0"/>
        ${xs.map((x, i) => A.g(x, 1730, A.bust(R.kids[i]), 'sb sb' + i) +
          A.g(x + (i < 2 ? 70 : -70), 1500, A.phone(`<g transform="scale(.26)">${A.qr(300)}</g><rect class="sl" x="-50" y="-50" width="100" height="6" rx="3" fill="${C.mint}"/>`, 110, 200), 'sp sp' + i) +
          A.g(x, 1520, A.check(34), 'sc sc' + i)).join('')}
        ${A.g(680, 1360, `<circle r="34" fill="${C.red}" ${S(5)}/><text class="d" y="20" text-anchor="middle" font-size="56" fill="#fff">!</text>`, 'miss')}
        ${A.g(-200, 1740, A.person({ shirt: C.hl, pants: C.pen2, badge: true, hold: `<g transform="translate(64,-190) scale(.3)">${A.qr(300)}</g>`, holdArm: 'armL' }), 'co', .78)}`;
    },
    cap: { t: 'كل طالب [[يسجّل بالـ QR]]', s: 'الـ QR يكون على شاشة العرض أو على ورقة، وانت بتعدّي عليهم يعملوا scan', warn: 'الحضور والغياب مهم… ممكن يتسبب في استبعاد الطالب' },
    anim(tl, q) {
      R.capIn(tl, q('.cap')[0], .1, 5.6);
      tl.from(q('.tv'), { y: -200, opacity: 0, duration: .6, ease: 'back.out(1.4)' }, .2);
      tl.from(q('.tv .tv-c'), { scale: 0, transformOrigin: '50% 50%', duration: .5, ease: 'back.out(2)' }, .6);
      tl.from(q('.sb'), { y: 260, stagger: .1, duration: .5, ease: 'back.out(1.5)' }, .5);
      [0, 1, 3].forEach((i, k) => {
        const at = 1.3 + k * .45;
        tl.from(q('.sp' + i), { y: 120, rotation: i < 2 ? 20 : -20, opacity: 0, duration: .4, ease: 'back.out(2)' }, at);
        tl.fromTo(q('.sp' + i + ' .sl'), { y: 0 }, { y: 94, duration: .35, yoyo: true, repeat: 1, ease: 'sine.inOut' }, at + .35);
        tl.to(q('.sp' + i), { opacity: 0, y: 40, duration: .25 }, at + 1.1);
        R.checkIn(tl, q('.sc' + i), at + 1.1);
      });
      // student #3 hasn't registered yet
      R.pop(tl, q('.miss'), 2.9);
      tl.to(q('.miss'), { scale: 1.2, transformOrigin: '50% 50%', duration: .2, yoyo: true, repeat: 5 }, 3.3);
      // coordinator walks over with the paper QR
      tl.to(q('.co'), { x: 960, duration: 1.4, ease: 'power1.out' }, 3.3);
      R.walk(tl, q('.co')[0], 3.3, 1.3);
      R.raise(tl, q('.co .armL'), 4.7, -40, 1.6);
      tl.from(q('.sp2'), { y: 120, rotation: -20, opacity: 0, duration: .4, ease: 'back.out(2)' }, 4.9);
      tl.fromTo(q('.sp2 .sl'), { y: 0 }, { y: 94, duration: .35, yoyo: true, repeat: 1 }, 5.2);
      tl.to(q('.miss'), { scale: 0, duration: .25 }, 5.6);
      tl.to(q('.sp2'), { opacity: 0, y: 40, duration: .25 }, 5.9);
      R.checkIn(tl, q('.sc2'), 5.9);
    }
  });

  /* ---------- Test that the camera works ---------- */
  R.add({
    id: 'camtest', phase: 2, bg: 2, dur: 7,
    svg: () => {
      const D = [
        { x: 870, lab: 'شاشة العرض', art: A.screenTV(200, 130, `<g class="fd">${feed(160, 96)}</g>`), y: 1420 },
        { x: 640, lab: 'موبايل حد', art: A.phone(`<g class="fd">${feed(90, 150)}</g>`, 120, 220), y: 1450 },
        { x: 420, lab: 'جهاز في المكان', art: A.laptop(170, `<g class="fd">${feed(126, 76)}</g>`), y: 1520 },
        { x: 190, lab: 'موبايلك', art: A.phone(`<g class="fd">${feed(90, 150)}</g>`, 120, 220), y: 1450 }
      ];
      return `${floor(1700)}
        ${A.g(540, 980, A.camera(), 'camg', 1.1)}
        ${D.map((d, i) => `<path class="ln ln${i}" d="M540,1060 Q${(540 + d.x) / 2},${1180} ${d.x},${d.y - 150}" fill="none" stroke="${C.hl}" stroke-width="7" stroke-dasharray="3 18" stroke-linecap="round"/>
          ${A.g(d.x, d.y, d.art, 'dv dv' + i)}
          ${A.g(d.x, 1680, `<text class="d" text-anchor="middle" font-size="${i === 2 ? 30 : 34}" fill="#fff">${d.lab}</text>`, 'dl dl' + i)}
          ${A.g(d.x + 60, d.y - 160, A.check(24), 'dc dc' + i)}`).join('')}
        <text class="orw" x="540" y="1800" text-anchor="middle" font-size="36" font-weight="700" fill="${C.hl}">أي واحد فيهم ✓</text>`;
    },
    cap: { t: 'اتأكد إن [[الكاميرا شغالة]]', s: 'جرّبها بإنك تعرض جزء منها على شاشة العرض، أو موبايل حد، أو جهاز في المكان، أو موبايلك' },
    anim(tl, q) {
      R.capIn(tl, q('.cap')[0], .1);
      tl.from(q('.camg'), { y: -300, opacity: 0, duration: .6, ease: 'back.out(1.5)' }, .2);
      tl.to(q('.camg .rec'), { opacity: 1, duration: .1, repeat: 9, yoyo: true, ease: 'steps(1)' }, .9);
      tl.from(q('.dv'), { y: 200, opacity: 0, stagger: .12, duration: .5, ease: 'back.out(1.6)' }, .6);
      tl.from(q('.dl'), { opacity: 0, stagger: .12, duration: .4 }, 1.0);
      [0, 1, 2, 3].forEach(i => {
        const at = 1.6 + i * .55;
        R.dashIn(tl, q('.ln' + i), at, .35);
        tl.from(q('.dv' + i + ' .fd'), { scaleY: 0, opacity: 0, transformOrigin: '50% 50%', duration: .3, ease: 'expo.out' }, at + .4);
        R.checkIn(tl, q('.dc' + i), at + .55);
      });
      tl.fromTo(q('.ln'), { strokeDashoffset: 0 }, { strokeDashoffset: -84, duration: 4, ease: 'none', immediateRender: false }, 1.8);
      tl.from(q('.orw'), { opacity: 0, y: 20, duration: .4 }, 4.3);
    }
  });

  /* ---------- After half the time: distribute the break ---------- */
  R.add({
    id: 'halfbreak', phase: 2, bg: 2, dur: 6.8,
    svg: () => `${floor(1700)}
      ${A.g(540, 1060, `<circle r="190" fill="#fff" fill-opacity=".12" stroke="#fff" stroke-opacity=".3" stroke-width="34"/>
        <circle class="pr" r="190" fill="none" stroke="${C.hl}" stroke-width="34" transform="rotate(-90)" stroke-linecap="round"/>
        <text class="d pct" y="30" text-anchor="middle" font-size="100" fill="#fff" style="direction:ltr">0%</text>
        <text class="d" y="100" text-anchor="middle" font-size="36" fill="#DCE3FF">من وقت السيشن</text>`, 'ring')}
      ${R.kids.map((k, i) => A.g(160 + i * 190, 1740, A.bust(k), 'kid') + A.g(160 + i * 190, 1470, A.snack(.55), 'ks ks' + i) + A.g(160 + i * 190 + 56, 1600, A.check(24), 'kc')).join('')}
      ${A.g(540, 1060, A.snack(1.1), 'mid')}`,
    cap: { t: 'بعد [[نص الوقت]] وزّع البريك', s: 'واتأكد من تاريخ الصلاحية، وإن كل طالب خد البريك بتاعه' },
    anim(tl, q) {
      R.capIn(tl, q('.cap')[0], .1);
      R.pop(tl, q('.ring'), .2);
      tl.from(q('.kid'), { y: 260, stagger: .08, duration: .5, ease: 'back.out(1.6)' }, .5);
      R.draw(tl, q('.ring .pr'), .8, 1.6, { to: '50%', ease: 'power1.inOut' });
      R.count(tl, q('.pct')[0], 0, 50, .8, 1.6, v => Math.round(v) + '%');
      tl.to(q('.ring'), { scale: 1.08, transformOrigin: '50% 50%', duration: .2, yoyo: true, repeat: 1 }, 2.4);
      tl.to(q('.ring .pct, .ring text'), { opacity: 0, duration: .2 }, 2.6);
      R.pop(tl, q('.mid'), 2.6, { rot: -40 });
      q('.ks').forEach((s, i) => tl.from(s, { x: 540 - (160 + i * 190), y: -410, scale: .3, rotation: 200, opacity: 0, transformOrigin: '50% 50%', duration: .6, ease: 'power2.out' }, 3.3 + i * .12));
      tl.to(q('.mid'), { scale: 0, duration: .3 }, 3.3);
      R.checkIn(tl, q('.kc'), 4.1, .12);
      tl.to(q('.ring .pr'), { stroke: C.mint, duration: .3 }, 4.3);
    }
  });
})();
