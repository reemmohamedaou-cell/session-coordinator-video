# دور منسق السيشن · Motion-graphics explainer (9:16)

فيديو موشن جرافيك رأسي (1080×1920) بالعربي، متبني بالكامل بالكود (HTML + SVG + GSAP) ويشتغل مباشرة على GitHub Pages.
A vertical Arabic (RTL) animated explainer built entirely in code. No build step, no backend, no API keys, no CDN.

## التشغيل · Run
- **GitHub Pages:** ارفع محتوى الفولدر ده في الريبو → Settings → Pages → Deploy from branch → `main` / root. بعدها افتح الرابط.
- **Locally:** افتح `index.html` مباشرة، أو شغّل `python3 -m http.server` وافتح `http://localhost:8000`.

## التحكم · Preview controls
| Key | Action |
|---|---|
| `Space` / `K` | تشغيل / إيقاف |
| `R` | إعادة من الأول |
| `F` | ملء الشاشة |
| `H` | إخفاء / إظهار الأزرار |
| `← / →` | رجوع / تقديم 5 ثواني |

The progress bar is draggable, and the tick marks on it show where each scene starts.

URL options: `?clean=1` (start with controls hidden) · `?autoplay=0` · `?t=42` (start at a second) · `?scene=qr` (start at a scene id).

## تسجيل الفيديو · Recording a clean MP4
1. Open `index.html?clean=1&autoplay=0` in Chrome, press `F` for fullscreen (on a vertical monitor, or use the window at a 9:16 size).
2. Start your screen recorder (OBS: add a *Browser Source* 1080×1920 pointed at the page URL with `?clean=1` for a pixel-perfect capture).
3. Press `Space`. Total length ≈ **2:57**.
Add music / voice-over in your editor. The video is designed to be readable with sound off.

## البنية · Structure
```
index.html              stage + controls
css/fonts.css           self-hosted Marhey + Readex Pro (OFL)
css/style.css           tokens, stage scaling, captions, HUD, controls
js/vendor/              GSAP 3.15 + DrawSVG + MotionPath (free, vendored)
js/core/art.js          SVG illustration kit (characters, devices, icons)
js/core/fx.js           scene registry + motion helpers (captions, walk, wave, checks…)
js/scenes/00-intro.js   intro + reusable 4-station road map
js/scenes/01-before.js  المرحلة 1 · قبل السيشن
js/scenes/02-during.js  المرحلة 2 · خلال السيشن
js/scenes/03-end-focus.js المرحلة 3 + 4 + قاعدة البلاغ
js/scenes/99-outro.js   outro
js/main.js              master timeline, transitions, HUD, controls
```
Each scene is one `REEL.add({ id, phase, bg, dur, svg, cap, anim })` call. To edit copy, change `cap.t` (title, `[[…]]` = yellow highlighter) and `cap.s` (subline). To add a scene, add another `REEL.add` in playback order. `main.js` handles transitions, background colour and the phase HUD automatically.

## خريطة المحتوى · Scene ↔ PDF
| # | Scene | PDF |
|---|---|---|
| 1–2 | Intro, 4-phase road map | p.1 header |
| 3 | Arrive 30 min early + Check list confirms arrival | p.1 ①, p.2 ⑦ |
| 4 | Speed test on every device | p.1 |
| 5 | 20–23 devices or = students, else tell supervisor (highlighted) | p.1 |
| 6 | Clean venue, separate clean restrooms, ventilation/AC | p.1 |
| 7 | Lighting, trainer desk, display screen | p.1 |
| 8–9 | Break: expiry date, every student gets one, break area fits all | p.1 |
| 10 | Camera on 15 min before, same for the rest | p.2 ⑥ |
| 11 | Confirm trainer by phone + backup trainer, data on LMS | p.2 ⑨ |
| 12 | Welcome students & parents, handle violations, tell supervisor, don't abandon them | p.2 ⑧ |
| 13 | Late student → report | p.2 ⑩ |
| 14–15 | Attendance opens the exam; exam mid-session / at start if no trainers | p.3 |
| 16 | Attendance 3 times (trainer + you twice by QR) | p.3 |
| 17 | QR on screen or paper, every student registers; exclusion risk | p.3 |
| 18 | Camera test via screen / someone's phone / device / your phone | p.3 |
| 19 | After half time distribute break | p.3 |
| 20–21 | End: attendance without errors, every student took the exam | p.4 |
| 22–24 | Focus: small mistake = months of effort; keep camera feed in front of you | p.4 |
| 25 | Red rule: responsible person → supervisor by phone → general WhatsApp group | p.2, p.3 |
| 26 | Outro | — |

## Credits
GSAP © GreenSock (free license, standard "no-charge" terms). Fonts: Marhey, Readex Pro via Fontsource (SIL Open Font License 1.1).
