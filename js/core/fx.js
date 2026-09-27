/* =========================================================
   fx.js — scene registry + reusable motion helpers.
   Scenes register themselves with REEL.add({...}); main.js
   stitches them into one seekable master timeline.
   ========================================================= */
(function () {
  gsap.registerPlugin(DrawSVGPlugin, MotionPathPlugin);
  const A = window.ART;

  const REEL = { scenes: [] };

  /**
   * Register a scene.
   * @param {object} s  { id, phase:0-4 (0 = no HUD), bg:0-5, dur:seconds, svg:(A)=>string, cap:{t,s,warn}, anim:(tl,q,el)=>void }
   */
  REEL.add = s => REEL.scenes.push(s);

  /* ---------- Caption: title (word-by-word), subline, warning chip ----------
     Title syntax: words separated by spaces, [[phrase]] = highlighter mark (as in the PDF). */
  REEL.caption = function (host, o) {
    if (!o) return null;
    const words = t => t.split(/(\[\[.*?\]\])/).filter(Boolean).map(part => {
      const m = part.match(/^\[\[(.*)\]\]$/);
      if (m) return `<span class="w hl">${m[1]}</span>`;
      return part.trim().split(/\s+/).map(w => `<span class="w">${w}</span>`).join(' ');
    }).join(' ');
    const c = document.createElement('div');
    c.className = 'cap';
    if (o.top) c.style.top = o.top + 'px';
    c.innerHTML = `<h2 class="t" ${o.size ? `style="font-size:${o.size}px"` : ''}>${words(o.t)}</h2>` +
      (o.s ? `<p class="s">${o.s}</p>` : '') +
      (o.warn ? `<div class="warn"><svg viewBox="-85 -65 170 130">${A.asterCloud(1)}</svg><span>${o.warn}</span></div>` : '');
    host.appendChild(c);
    return c;
  };

  REEL.capIn = function (tl, c, at = 0.2, warnAt) {
    if (!c) return;
    const w = c.querySelectorAll('.t .w');
    tl.from(w, { y: 70, opacity: 0, rotation: () => gsap.utils.random(-6, 6), duration: .6, ease: 'back.out(2.2)', stagger: .07 }, at);
    const hl = c.querySelectorAll('.hl');
    if (hl.length) tl.to(hl, { backgroundSize: '100% 100%', duration: .55, ease: 'power2.inOut', stagger: .2 }, at + .25 + w.length * .07);
    const s = c.querySelector('.s');
    if (s) tl.from(s, { y: 30, opacity: 0, duration: .6, ease: 'power3.out' }, at + .35 + w.length * .05);
    const wn = c.querySelector('.warn');
    if (wn) {
      tl.from(wn, { scale: 0, opacity: 0, duration: .55, ease: 'back.out(2.5)' }, warnAt ?? at + 1.2);
      tl.to(wn.querySelector('svg'), { rotation: 360, duration: 1.2, ease: 'power2.inOut', transformOrigin: '50% 50%' }, (warnAt ?? at + 1.2) + .1);
    }
  };

  /* ---------- Motion primitives ---------- */
  REEL.pop = (tl, t, at, o = {}) =>
    tl.from(t, { scale: 0, opacity: 0, transformOrigin: o.origin || '50% 50%', duration: o.dur || .55, ease: o.ease || 'back.out(2)', stagger: o.stagger || 0, rotation: o.rot || 0 }, at);

  REEL.draw = (tl, t, at, dur = .8, o = {}) =>
    tl.fromTo(t, { drawSVG: o.from || '0%' }, { drawSVG: o.to || '100%', duration: dur, ease: o.ease || 'power2.inOut', stagger: o.stagger || 0 }, at);

  REEL.checkIn = (tl, t, at, stagger = 0) => {
    const els = gsap.utils.toArray(t);
    els.forEach((el, i) => {
      const a = at + i * stagger;
      tl.from(el, { scale: 0, rotation: -90, transformOrigin: '50% 50%', duration: .45, ease: 'back.out(3)' }, a);
      const tick = el.querySelector('.tick');
      if (tick) REEL.draw(tl, tick, a + .12, .35, { ease: 'power2.out' });
    });
  };

  /** Dotted/dashed lines: DrawSVG would overwrite their dash pattern, so fade + flow instead */
  REEL.dashIn = (tl, t, at, dur = .5, flow = 0) => {
    tl.from(t, { opacity: 0, duration: dur, ease: 'power1.out' }, at);
    if (flow) tl.fromTo(t, { strokeDashoffset: 0 }, { strokeDashoffset: -22 * 4, duration: flow, ease: 'none', immediateRender: false }, at);
  };

  /** Number counter, fully seekable */
  REEL.count = (tl, el, from, to, at, dur, fmt = v => Math.round(v)) => {
    const o = { v: from };
    tl.fromTo(o, { v: from }, { v: to, duration: dur, ease: 'power1.inOut', onUpdate: () => (el.textContent = fmt(o.v)) }, at);
  };

  /** Walk cycle for an ART.person group (legs, arms, bob) */
  REEL.walk = (tl, root, at, dur, speed = .28) => {
    const q = gsap.utils.selector(root);
    const n = Math.max(1, Math.round(dur / speed));
    tl.fromTo(q('.legL'), { rotation: -16 }, { rotation: 16, duration: speed, ease: 'sine.inOut', repeat: n - 1, yoyo: true, transformOrigin: '50% 3%' }, at);
    tl.fromTo(q('.legR'), { rotation: 16 }, { rotation: -16, duration: speed, ease: 'sine.inOut', repeat: n - 1, yoyo: true, transformOrigin: '50% 3%' }, at);
    tl.fromTo(q('.armL'), { rotation: 14 }, { rotation: -14, duration: speed, ease: 'sine.inOut', repeat: n - 1, yoyo: true, transformOrigin: '50% 6%' }, at);
    tl.fromTo(q('.armR'), { rotation: -14 }, { rotation: 14, duration: speed, ease: 'sine.inOut', repeat: n - 1, yoyo: true, transformOrigin: '50% 6%' }, at);
    tl.fromTo(q('.body, .head'), { y: 0 }, { y: -8, duration: speed / 2, ease: 'sine.inOut', repeat: n * 2 - 1, yoyo: true }, at);
    tl.to(q('.legL, .legR, .armL, .armR'), { rotation: 0, duration: .2 }, at + n * speed);
  };

  /** Wave the given arm a few times */
  REEL.wave = (tl, arm, at, times = 3) => {
    // armR sits on screen-left, armL on screen-right: rotate outward, never across the face
    const el = arm && (arm.length !== undefined ? arm[0] : arm);
    const k = el && el.classList && el.classList.contains('armR') ? -1 : 1;
    tl.to(arm, { rotation: -150 * k, duration: .3, ease: 'power2.out', transformOrigin: '50% 6%' }, at);
    tl.to(arm, { rotation: -120 * k, duration: .18, repeat: times * 2 - 1, yoyo: true, ease: 'sine.inOut' }, at + .3);
    tl.to(arm, { rotation: 0, duration: .3, ease: 'power2.inOut' }, at + .3 + times * .36);
  };

  /** Raise arm and hold (e.g. showing a phone) */
  REEL.raise = (tl, arm, at, deg = -60, hold = 1.5) => {
    tl.to(arm, { rotation: deg, duration: .35, ease: 'back.out(2)', transformOrigin: '50% 6%' }, at);
    if (hold > 0) tl.to(arm, { rotation: 0, duration: .35, ease: 'power2.inOut' }, at + .35 + hold);
  };

  /** Blink eyes */
  REEL.blink = (tl, eyes, at) => tl.to(eyes, { scaleY: .1, transformOrigin: '50% 50%', duration: .07, yoyo: true, repeat: 1 }, at);

  /** Gentle idle float for any targets across a duration */
  REEL.float = (tl, t, at, dur, amp = 14, per = 1.4) => {
    const n = Math.max(1, Math.floor(dur / per));
    tl.to(t, { y: `-=${amp}`, duration: per / 2, ease: 'sine.inOut', yoyo: true, repeat: n * 2 - 1, stagger: .2 }, at);
  };

  /** Shake (warnings) */
  REEL.shake = (tl, t, at, amt = 12, times = 6) =>
    tl.to(t, { keyframes: [...Array(times)].map((_, i) => ({ x: i % 2 ? -amt : amt, duration: .05 })).concat([{ x: 0, duration: .05 }]) }, at);

  window.REEL = REEL;
})();
