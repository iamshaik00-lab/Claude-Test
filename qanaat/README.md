# Qanaat (Bengali page) video engine

Code-drawn Cinematic 3D Bengali videos. Chrome canvas -> JPEG frames -> ffmpeg.

- engine/q_core.js, q_props.js, q_scenes.js: Type 1 helpers + scenes. q_props7.js, q_scenes7.js: Type 7 (money-math) scenes. q_player.html / q_player7.html load them.
- engine/q_stills.mjs <voice> <t...>, q_stills7.mjs: test stills. q_render.mjs / q_render7.mjs <startFrame> <endFrame> <out.mp4>: render (run two halves in parallel, concat).
- Needs: playwright-core + /usr/bin/google-chrome, ffmpeg, `npm i @fontsource/noto-sans-bengali` (player loads weights 700/900 from node_modules), numpy/scipy for audio.
- Timing: ElevenLabs Scribe word timestamps -> timing.json {dur, lines[], chunks[] (<=4 words, key flag = yellow), ev{} event times}. See type7/ for an example.
- Audio: type7/audio7.py (code-made bed + tick/bell/pop SFX), type1/audio.py. New sound design every video. Mix narration + bed 0.45, loudnorm I=-14.
- Rules: Bengali subtitles white bold + black outline + yellow key words, bottom third (~y1500-1620). Keep boards above y~1450. 1080x1920 @30fps. Same face/clothes per character. No hissy whooshes.
