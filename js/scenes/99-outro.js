/* Outro: the four phases, all checked */
(function () {
  const A = ART, C = A.C, R = REEL, S = A.S;
  const names = ['قبل السيشن', 'خلال السيشن', 'نهاية السيشن', 'ركّز طول اليوم'];
  const pos = [[850, 1060], [630, 960], [410, 960], [190, 1060]]; // RTL order: right → left

  R.add({
    id: 'outro', phase: 0, bg: 0, dur: 7,
    svg: () => `
      <g class="rays" transform="translate(540,1400)">${[...Array(18)].map((_, i) => `<path d="M0,0 L${(Math.sin(i * Math.PI / 9) * 1500).toFixed(0)},${(-Math.cos(i * Math.PI / 9) * 1500).toFixed(0)}" stroke="#fff" stroke-width="60" opacity=".05"/>`).join('')}</g>
      <path class="arcp" d="M850,1060 Q520,860 190,1060" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="4 18" stroke-linecap="round" opacity=".7"/>
      ${pos.map(([x, y], i) => A.g(x, y, `<circle r="70" fill="#fff" ${S(7)}/><text class="d" y="24" text-anchor="middle" font-size="70" fill="${C.pen2}">${i + 1}</text>
        <g transform="translate(50,-50)">${A.check(28)}</g>
        <text class="d" y="${i === 1 || i === 2 ? -100 : 128}" text-anchor="middle" font-size="32" fill="#fff">${names[i]}</text>`, 'md md' + i)).join('')}
      <ellipse cx="540" cy="1720" rx="300" ry="42" fill="${C.ink}" opacity=".25"/>
      ${A.g(540, 1720, A.person({ shirt: C.hl, pants: C.pen2, badge: true, hold: `<g transform="translate(64,-150) scale(.55)">${A.clipboard(4)}</g>`, holdArm: 'armL' }), 'hero', 1.2)}
      ${[...Array(26)].map((_, i) => { const col = [C.hl, '#fff', C.mint, C.pink, C.red][i % 5]; return `<rect class="cf" x="${540 + ((i * 97) % 600) - 300}" y="1250" width="18" height="30" rx="4" fill="${col}"/>`; }).join('')}
      <path class="tcloud" d="${R.cloudRect(84, 320, 996, 600, 57)}" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round"/>`,
    cap: { t: 'يوم [[منظّم]]… سيشن [[ناجحة]]', s: 'ده دورك يا منسق السيشن', top: 372, size: 66 },
    anim(tl, q) {
      tl.from(q('.rays'), { opacity: 0, scale: .6, svgOrigin: '0 0', duration: 1, ease: 'power3.out' }, 0);
      tl.to(q('.rays'), { rotation: -30, svgOrigin: '0 0', duration: 7, ease: 'none' }, 0);
      R.draw(tl, q('.tcloud'), .1, 1.1);
      R.capIn(tl, q('.cap')[0], .3);
      tl.from(q('.hero'), { y: 800, duration: .9, ease: 'back.out(1.3)' }, .2);
      R.dashIn(tl, q('.arcp'), .8, .6);
      q('.md').forEach((m, i) => {
        const at = 1.1 + i * .3;
        tl.from(m, { scale: 0, rotation: -120, transformOrigin: '50% 50%', duration: .5, ease: 'back.out(2)' }, at);
        R.checkIn(tl, m.querySelector('.chk'), at + .35);
      });
      R.raise(tl, q('.hero .armL'), 1.2, -40, 3);
      R.wave(tl, q('.hero .armR'), 2.4, 3);
      q('.cf').forEach((c, i) => {
        tl.fromTo(c, { y: 0, x: 0, opacity: 0, rotation: 0 },
          { keyframes: [{ opacity: 1, y: -gsap.utils.random(380, 700), x: gsap.utils.random(-260, 260), rotation: gsap.utils.random(-360, 360), duration: .7, ease: 'power2.out' },
            { y: gsap.utils.random(100, 400), opacity: 0, duration: 1.8, ease: 'power1.in' }], transformOrigin: '50% 50%' }, 2.3 + (i % 6) * .05);
      });
      R.float(tl, q('.md'), 3.2, 3.6, 12, 1.5);
      R.blink(tl, q('.hero .eyes'), 4.4);
    }
  });
})();
