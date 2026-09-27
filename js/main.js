/* =========================================================
   main.js — builds every registered scene, stitches them into
   one seekable GSAP master timeline, and wires the preview UI.
   URL options:  ?clean=1 (hide controls)  ?autoplay=0  ?t=12.5  ?scene=qr
   ========================================================= */
(function () {
  const $ = s => document.querySelector(s);
  const stage = $('#stage'), host = $('#scenes');
  const params = new URLSearchParams(location.search);
  const PHASES = ['', 'المرحلة 1 · قبل السيشن', 'المرحلة 2 · خلال السيشن', 'المرحلة 3 · نهاية السيشن', 'المرحلة 4 · لازم تركز فيها'];
  const OVERLAP = 0.35;

  /* ---------- Fit 1080×1920 stage into the window ---------- */
  function fit() {
    const s = Math.min(innerWidth / 1080, innerHeight / 1920);
    stage.style.transform = `scale(${s}) translate(-540px,-960px)`;
  }
  addEventListener('resize', fit); fit();

  /* ---------- Background doodles (notebook asterisks & circles) ---------- */
  const doodles = $('#doodles');
  const DOOD = [[90, 250, 70], [960, 520, 50], [60, 1260, 60], [1000, 1480, 80], [160, 1850, 50], [900, 1840, 60], [520, 140, 40]];
  DOOD.forEach(([x, y, s], i) => {
    const d = document.createElement('div');
    d.innerHTML = i % 2
      ? `<svg width="${s}" height="${s}" viewBox="-40 -40 80 80" style="left:${x - s / 2}px;top:${y - s / 2}px"><path d="M0,-30 V30 M-26,-15 L26,15 M26,-15 L-26,15" stroke="#fff" stroke-width="7" stroke-linecap="round"/></svg>`
      : `<svg width="${s}" height="${s}" viewBox="-40 -40 80 80" style="left:${x - s / 2}px;top:${y - s / 2}px"><circle r="30" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="6 10"/></svg>`;
    doodles.appendChild(d.firstChild);
  });

  /* ---------- HUD chip labels ---------- */
  const chipLabels = $('.chip-labels');
  PHASES.forEach((p, i) => { const s = document.createElement('span'); s.textContent = p; if (!i) s.textContent = ''; chipLabels.appendChild(s); });
  const labelEls = chipLabels.children, segs = document.querySelectorAll('#hud .segs i'), hud = $('#hud');
  const bgs = document.querySelectorAll('.bgl');

  /* ---------- Build scenes + master timeline ---------- */
  const master = gsap.timeline({ paused: true, onComplete: () => setPlaying(false) });
  const built = [];
  REEL.scenes.forEach(s => {
    const el = document.createElement('div');
    el.className = 'scene'; el.dataset.id = s.id;
    const cam = document.createElement('div'); cam.className = 'cam';
    cam.innerHTML = `<svg class="art" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg">${s.svg()}</svg>`;
    el.appendChild(cam);
    REEL.caption(cam, s.cap);
    host.appendChild(el);
    built.push({ s, el, cam });
  });

  let cursor = 0, prevBg = 0, prevPhase = -1;
  const starts = [];
  const phaseSpan = {};
  built.forEach(({ s, el, cam }, i) => {
    const q = gsap.utils.selector(el);
    const tl = gsap.timeline();
    s.anim(tl, q, el);
    tl.to({}, { duration: 0 }, s.dur);          // pad to exact scene length
    const start = cursor;
    starts.push({ id: s.id, t: start });
    const prev = built[i - 1], next = built[i + 1];
    const cutIn = prev && prev.s.isMap;          // coming out of a map flash → hard cut
    const cutOut = next && next.s.isMap || s.isMap;

    master.add(tl, start);
    if (cutIn || i === 0) master.set(el, { autoAlpha: 1 }, start);
    else master.fromTo(el, { autoAlpha: 0, x: -140 }, { autoAlpha: 1, x: 0, duration: .5, ease: 'power3.out', immediateRender: false }, start);
    if (next) {
      if (s.isMap) master.set(el, { autoAlpha: 0 }, start + s.dur);
      else master.to(el, { autoAlpha: 0, x: 160, duration: .45, ease: 'power2.in' }, start + s.dur - (cutOut ? .45 : OVERLAP + .1));
    }
    master.fromTo(cam, { scale: 1 }, { scale: 1.035, duration: s.dur, ease: 'none', immediateRender: false }, start);

    // background colour per phase
    if (s.bg !== prevBg) {
      bgs.forEach((b, j) => master.to(b, { opacity: j === s.bg ? 1 : 0, duration: cutIn ? .01 : .6, ease: 'none' }, start));
      prevBg = s.bg;
    }
    // HUD visibility + phase label
    if (s.phase !== prevPhase) {
      master.to(hud, { opacity: s.phase ? 1 : 0, duration: .35 }, start);
      [...labelEls].forEach((l, j) => master.to(l, { opacity: j === s.phase ? 1 : 0, y: j === s.phase ? 0 : -10, duration: .35 }, start));
      prevPhase = s.phase;
    }
    if (s.phase) {
      const ps = phaseSpan[s.phase] || (phaseSpan[s.phase] = { a: start, b: 0 });
      ps.b = start + s.dur;
    }
    cursor = start + s.dur - (cutOut ? 0 : OVERLAP);
  });
  Object.entries(phaseSpan).forEach(([p, { a, b }]) =>
    master.fromTo(segs[p - 1], { '--p': 0 }, { '--p': 1, duration: b - a, ease: 'none', immediateRender: false }, a));
  master.set(segs, { '--p': 0 }, 0);

  const TOTAL = master.duration();
  master.to('#ruled', { y: 64 * 6, duration: TOTAL, ease: 'none' }, 0);
  master.to('#doodles svg', { rotation: 90, y: -60, duration: TOTAL, ease: 'none', stagger: 0 }, 0);

  /* ---------- Preview controls ---------- */
  const seek = $('#seek'), time = $('#time'), marks = $('#marks');
  const fmt = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
  starts.forEach(({ t }) => { const m = document.createElement('i'); m.style.left = (t / TOTAL * 100) + '%'; marks.appendChild(m); });
  master.eventCallback('onUpdate', () => {
    seek.value = Math.round(master.progress() * 1000);
    time.textContent = `${fmt(master.time())} / ${fmt(TOTAL)}`;
  });
  function setPlaying(p) { document.body.classList.toggle('playing', p); }
  function toggle() {
    if (master.paused() || !master.isActive()) {
      if (master.progress() >= 1) master.restart(); else master.play();
      setPlaying(true);
    } else { master.pause(); setPlaying(false); }
  }
  function restart() { master.restart(); setPlaying(true); }
  function fullscreen() {
    const d = document;
    if (!d.fullscreenElement && !d.webkitFullscreenElement) (d.documentElement.requestFullscreen || d.documentElement.webkitRequestFullscreen).call(d.documentElement);
    else (d.exitFullscreen || d.webkitExitFullscreen).call(d);
  }
  let hintT;
  function hideControls(force) {
    const on = typeof force === 'boolean' ? force : !document.body.classList.contains('clean');
    document.body.classList.toggle('clean', on);
    if (on) { document.body.classList.add('hinting'); clearTimeout(hintT); hintT = setTimeout(() => document.body.classList.remove('hinting'), 1800); }
  }
  $('#btnPlay').onclick = toggle;
  $('#btnRestart').onclick = restart;
  $('#btnFull').onclick = fullscreen;
  $('#btnHide').onclick = () => hideControls(true);
  $('#speed').onchange = e => master.timeScale(+e.target.value);
  seek.addEventListener('input', () => { master.progress(seek.value / 1000); });
  addEventListener('keydown', e => {
    if (e.target.tagName === 'SELECT') return;
    const k = e.key.toLowerCase();
    if (k === ' ' || k === 'k') { e.preventDefault(); toggle(); }
    else if (k === 'r') restart();
    else if (k === 'f') fullscreen();
    else if (k === 'h') hideControls();
    else if (k === 'arrowleft') master.time(Math.max(0, master.time() - 5));
    else if (k === 'arrowright') master.time(Math.min(TOTAL, master.time() + 5));
    else if (k === 'home') master.time(0);
  });

  /* ---------- Start once fonts are ready (so Arabic shapes correctly) ---------- */
  const ready = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  Promise.race([ready, new Promise(r => setTimeout(r, 3000))]).then(() => {
    $('#loading').remove();
    if (params.get('clean') === '1') hideControls(true);
    let t0 = parseFloat(params.get('t')) || 0;
    const sc = params.get('scene'); if (sc) { const f = starts.find(x => x.id === sc); if (f) t0 = f.t; }
    master.time(t0);
    if (params.get('autoplay') !== '0') setTimeout(() => { master.play(); setPlaying(true); }, 400);
    else { master.pause(); setPlaying(false); }
  });

  window.__reel = { master, starts, total: TOTAL };
})();
