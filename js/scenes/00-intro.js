/* Intro + the "road of the day" map that links the four phases */
(function () {
  const A = ART, C = A.C, R = REEL;

  /** Hand-drawn cloud outline around a rectangle (motif from the PDF headings) */
  function cloudRect(x0, y0, x1, y1, step = 60) {
    const nx = Math.max(2, Math.round((x1 - x0) / step)), ny = Math.max(1, Math.round((y1 - y0) / step));
    const sx = (x1 - x0) / nx, sy = (y1 - y0) / ny, r = v => (v * .62).toFixed(1);
    let d = `M${x0},${y0}`;
    for (let i = 0; i < nx; i++) d += ` a${r(sx)},${r(sx)} 0 0 1 ${sx.toFixed(1)},0`;
    for (let i = 0; i < ny; i++) d += ` a${r(sy)},${r(sy)} 0 0 1 0,${sy.toFixed(1)}`;
    for (let i = 0; i < nx; i++) d += ` a${r(sx)},${r(sx)} 0 0 1 ${(-sx).toFixed(1)},0`;
    for (let i = 0; i < ny; i++) d += ` a${r(sy)},${r(sy)} 0 0 1 0,${(-sy).toFixed(1)}`;
    return d + 'Z';
  }
  R.cloudRect = cloudRect;

  /* ---------------- 01 · Intro ---------------- */
  R.add({
    id: 'intro', phase: 0, bg: 0, dur: 6.2,
    svg: () => `
      <g class="rays" transform="translate(540,1330)">${[...Array(16)].map((_, i) => `<path d="M0,0 L${(Math.sin(i * Math.PI / 8) * 1400).toFixed(0)},${(-Math.cos(i * Math.PI / 8) * 1400).toFixed(0)}" stroke="#fff" stroke-width="70" opacity=".05"/>`).join('')}</g>
      <circle class="ring" cx="540" cy="1250" r="330" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="4 22" opacity=".45"/>
      <ellipse cx="540" cy="1640" rx="330" ry="46" fill="${C.ink}" opacity=".25"/>
      ${A.g(540, 1640, A.person({ shirt: C.hl, pants: C.pen2, badge: true, hair: 'short' }), 'hero', 1.45)}
      ${A.g(200, 1060, A.laptop(170, A.gauge(34)), 'ic ic1', 1)}
      ${A.g(880, 1030, A.qr(120), 'ic ic2', 1)}
      ${A.g(180, 1400, A.snack(.8), 'ic ic3', 1)}
      ${A.g(900, 1380, A.clock(70), 'ic ic4', 1)}
      ${A.g(250, 760, A.check(44), 'ic ic5', 1)}
      ${A.g(840, 760, A.asterCloud(.9), 'ic ic6', 1)}
      <path class="tcloud" d="${cloudRect(76, 330, 1004, 590, 58)}" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round"/>
      ${A.g(540, 318, A.asterCloud(.55, C.pen2), 'tast', 1)}
      <path class="under" d="M300,640 C420,672 660,610 780,650" fill="none" stroke="${C.hl}" stroke-width="12" stroke-linecap="round"/>`,
    cap: { t: 'دور [[منسق السيشن]]', s: 'يومك كله… خطوة بخطوة', top: 370, size: 86 },
    anim(tl, q) {
      tl.from(q('.rays'), { rotation: -40, opacity: 0, scale: .6, svgOrigin: '0 0', duration: 1.4, ease: 'power3.out' }, 0);
      tl.to(q('.rays'), { rotation: 25, duration: 6, ease: 'none', svgOrigin: '0 0' }, .2);
      tl.from(q('.ring'), { scale: 0, transformOrigin: '50% 50%', duration: 1, ease: 'expo.out' }, .1);
      tl.to(q('.ring'), { rotation: 90, transformOrigin: '50% 50%', duration: 6, ease: 'none' }, .2);
      tl.from(q('.hero'), { y: 900, duration: 1, ease: 'back.out(1.3)' }, .15);
      R.draw(tl, q('.tcloud'), .5, 1.1);
      R.capIn(tl, q('.cap')[0], .7);
      R.pop(tl, q('.tast'), 1.0, { rot: -180, stagger: .15 });
      R.draw(tl, q('.under'), 2.0, .5);
      R.pop(tl, q('.ic'), 1.4, { stagger: .12, rot: 30 });
      R.wave(tl, q('.hero .armR'), 1.3, 3);
      R.float(tl, q('.ic'), 2.4, 3.6, 18, 1.6);
      R.blink(tl, q('.hero .eyes'), 3.6);
      tl.to(q('.hero .badge'), { rotation: 8, transformOrigin: '50% 0%', duration: .4, yoyo: true, repeat: 5, ease: 'sine.inOut' }, 1.2);
    }
  });

  /* ---------------- Road map (reused for each phase) ---------------- */
  const ST = [[800, 1640], [300, 1370], [790, 1090], [310, 810]];
  const NAMES = ['قبل السيشن', 'خلال السيشن', 'نهاية السيشن', 'حاجات لازم تركز فيها'];
  const LBL = [[500, 1735], [610, 1390], [480, 1110], [640, 826]];
  const SEG = [
    'M980,1960 C900,1800 800,1760 800,1640',
    'C800,1470 300,1540 300,1370',
    'C300,1200 790,1260 790,1090',
    'C790,920 310,980 310,810',
    'C310,720 420,690 540,660'
  ];
  const ROAD = SEG.join(' ');
  const FLASH = ['#2350DE', '#4B36D0', '#0E7F95', '#B82B58'];

  function mapScene(idx) {
    const first = idx === 0;
    const heads = ['', 'المرحلة التانية', 'المرحلة التالتة', 'المرحلة الأخيرة'];
    R.add({
      id: 'map' + (idx + 1), phase: 0, bg: 0, dur: first ? 6.4 : 3.6, isMap: true,
      svg: () => `<g class="world">
        <path class="rd rd0" d="${ROAD}" fill="none" stroke="${C.ink}" stroke-width="84" stroke-linecap="round" opacity=".9"/>
        <path class="rd rd1" d="${ROAD}" fill="none" stroke="#DCE5FF" stroke-width="64" stroke-linecap="round"/>
        <path class="rd rd2" d="${ROAD}" fill="none" stroke="${C.hl}" stroke-width="8" stroke-dasharray="26 24" stroke-linecap="round"/>
        ${ST.map(([x, y], i) => `
          <g class="st st${i}" transform="translate(${x},${y})"><g class="st-in">
            <circle class="pulse" r="70" fill="none" stroke="#fff" stroke-width="6" opacity="0"/>
            <circle r="62" fill="${i === idx ? C.hl : '#fff'}" stroke="${C.ink}" stroke-width="7"/>
            <text class="d" y="22" text-anchor="middle" font-size="64" fill="${C.ink}">${i + 1}</text>
            ${i < idx ? `<g transform="translate(46,-46)">${A.check(26)}</g>` : ''}
          </g></g>
          <text class="d stl stl${i}" x="${LBL[i][0]}" y="${LBL[i][1]}" text-anchor="middle" font-size="${i === 3 ? 44 : 54}" fill="#fff" opacity="${i === idx ? 1 : .7}">${NAMES[i]}</text>`).join('')}
        <g class="pin"><g class="pin-in">
          <path d="M0,0 C-20,-40 -62,-70 -62,-120 C-62,-160 -30,-186 0,-186 C30,-186 62,-160 62,-120 C62,-70 20,-40 0,0Z" fill="${C.red}" stroke="${C.ink}" stroke-width="7"/>
          <circle cx="0" cy="-122" r="40" fill="${C.skin}" stroke="${C.ink}" stroke-width="5"/>
          <path d="M-40,-128 C-44,-176 42,-178 40,-130 C30,-146 -12,-154 -40,-128Z" fill="${C.ink}"/>
          <circle cx="-13" cy="-122" r="5" fill="${C.ink}"/><circle cx="13" cy="-122" r="5" fill="${C.ink}"/>
        </g></g>
      </g>
      <rect class="flash" x="0" y="0" width="1080" height="1920" fill="${FLASH[idx]}" opacity="0"/>`,
      cap: first ? { t: 'اليوم بيتقسم لـ [[4 مراحل]]', top: 300 } : { t: heads[idx], top: 300, size: 76 },
      anim(tl, q, el) {
        const road = q('.rd1')[0];
        const L = road.getTotalLength();
        // cumulative fraction of the road at each station
        const tmp = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        road.parentNode.appendChild(tmp);
        const frac = ST.map((_, i) => { tmp.setAttribute('d', SEG.slice(0, i + 1).join(' ')); return tmp.getTotalLength() / L; });
        tmp.remove();

        R.capIn(tl, q('.cap')[0], first ? .3 : .15);
        if (first) {
          R.draw(tl, q('.rd0, .rd1'), .1, 1.6, { ease: 'power2.inOut' });
          R.dashIn(tl, q('.rd2'), 1.4, .5);
          R.pop(tl, q('.st-in'), .5, { stagger: .25 });
          tl.from(q('.stl'), { opacity: 0, y: 30, stagger: .25, duration: .5 }, .7);
        } else {
          tl.from(q('.world'), { scale: 1.25, svgOrigin: `${ST[idx - 1][0]} ${ST[idx - 1][1]}`, duration: .8, ease: 'power3.out' }, 0);
        }
        const s0 = first ? 0 : frac[idx - 1], s1 = frac[idx];
        const tA = first ? 1.9 : .3, tD = first ? 1.7 : 1.3;
        tl.fromTo(q('.pin'), { opacity: first ? 0 : 1 }, { opacity: 1, duration: .2 }, tA);
        tl.to(q('.pin'), { duration: tD, ease: 'power2.inOut', motionPath: { path: road, align: road, alignOrigin: [0.5, 0.5], start: s0, end: s1 } }, tA);
        tl.set(q('.pin'), { rotation: 0 }, tA + tD);
        // bounce the pin while travelling
        tl.fromTo(q('.pin-in'), { y: 0 }, { y: -30, duration: tD / 6, yoyo: true, repeat: 5, ease: 'sine.inOut' }, tA);
        const cur = q('.st' + idx + ' .st-in');
        tl.to(cur, { scale: 1.25, transformOrigin: '50% 50%', duration: .3, yoyo: true, repeat: 1, ease: 'power2.out' }, tA + tD - .05);
        tl.fromTo(q('.st' + idx + ' .pulse'), { opacity: .9, scale: 1, transformOrigin: '50% 50%' }, { opacity: 0, scale: 2.4, duration: .9, ease: 'power2.out', repeat: 1 }, tA + tD);
        tl.to(q('.stl' + idx), { scale: 1.12, transformOrigin: '50% 50%', duration: .3, yoyo: true, repeat: 1 }, tA + tD);
        // camera dive into the station
        const [sx, sy] = ST[idx];
        const zAt = tA + tD + .55;
        tl.to(q('.world'), { scale: 3.2, x: 540 - sx, y: 1100 - sy, svgOrigin: `${sx} ${sy}`, duration: .9, ease: 'power3.in' }, zAt);
        tl.to(q('.flash'), { opacity: 1, duration: .25 }, zAt + .7);
        tl.to(q('.cap'), { opacity: 0, y: -40, duration: .3 }, zAt - .1);
      }
    });
  }
  R.mapScene = mapScene;
  mapScene(0);
})();
