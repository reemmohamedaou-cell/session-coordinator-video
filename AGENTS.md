# Agent guide

## Run the preview

This repository is a static Arabic, right-to-left motion-graphics explainer. From the repository root, run `python3 -m http.server 8000` and open `http://localhost:8000`. It uses self-hosted fonts and vendored GSAP scripts, with no build step. Keep asset URLs relative so the preview also works under a GitHub Pages project path.

## Edit the video

- `index.html` loads the stage, controls, and scripts in playback order.
- `js/scenes/` holds scene content and animation. Edit the appropriate `REEL.add` call. Titles use `cap.t`, sublines use `cap.s`, and `[[…]]` marks highlighted text.
- `js/core/art.js` and `js/core/fx.js` hold shared illustration and animation helpers. `js/main.js` owns playback, scene transitions, and controls. `css/style.css` owns layout and caption styling.
- Preserve the 1080 × 1920 stage and Arabic RTL layout. Follow the approved source when changing training procedures, attendance rules, or escalation steps. The README maps scenes to the source document.

## Verify changes

- Preview edited scenes and adjacent transitions. Check Arabic text wrapping and clipping in a narrow viewport and confirm that fonts and other assets load.
- For playback changes, check play/pause, restart, seeking, and speed. Check `?clean=1&autoplay=0` when changing the recording view.
- Keep credentials, participant data, and internal documents out of this public repository.
