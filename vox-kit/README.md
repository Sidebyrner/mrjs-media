# J's Vox-style reel kit (rebuilt Dec 7–8, 2026)

Animated paper-cutout Reels for Mr J's, made without shooting video. Each template is an HTML page in which every frame is a pure function of time. Playwright films it and ffmpeg encodes it. The look is set by project doc `claude/33-vox-reel-style.md`.

This copy was rebuilt in a cloud session because the original kit (probably in `~/Documents/pauli_pizza/content_creation`) wasn't reachable. If the original turns up, merge the two and keep this folder as the latest.

## What's here

| Path | What it is |
|---|---|
| `templates/gameday-slate.html` | Multi-game night (Dec 7 MNF slate). TVs click on → each time slot with tags → one big game with a touchdown shake → end card "PICK A TV." Game-day grey palette. Edit the scene functions and tag text. 30.8 s. |
| `templates/quick-hits.html` | Nightly "what's on at J's" Quick Hits (Dec 8 build). Two hooks: the default is A, and `QS='?hook=b'` selects B. Render with `QS='?hook=b' PAGE=templates/quick-hits.html PREFIX=qhb_ node render.js video 4`. Audio: `python3 audio/quickhits_audio.py 29.9 out/bed.wav <click time: 2.05 for A, 0.35 for B>`. Test plan in `TRIAL-REELS.md`. 29.9 s. |
| `templates/pool-night-closer.html` | Wednesday pool night story, "The Closer". Hook → the regular's bank shot → break and run → table-level POV down the cue → overhead bank → pocket-cam POV → "THAT'S GAME." → nickname → next Wednesday → end card. Pool palette. 45.6 s. |
| `templates/src/` | The pool page's source pieces: `pool_top.html` (SVG defs and filters), `pool_base.js` (core helpers: tags, marker notes, camera, wipes, TVs, bar set), `pool_keep.js` (pool palette, standing people, overhead table, balls, bank-shot geometry), `pool_scenes2.js` (the scenes). Edit these, then re-assemble the page (see below). |
| `render.js` | `PAGE=<page> node render.js preview 2.5,10,30` writes stills to `out/`. `PAGE=<page> PREFIX=x_ node render.js video 4` renders 4 parallel parts and writes `out/x_list.txt`. |
| `cues.js` | `node cues.js <page> out/cues.json` exports the page's audio cue list (only pages that define `window.AUDIO`, which is the pool page). |
| `audio/pool_audio.py` | `python3 audio/pool_audio.py out/cues.json out/bed.wav` builds a synthetic bed: chatter with a hush before the big shot, ball clicks, clacks, rails, drops, the break, the pocket-cam roll, the room's roar and whooshes. Needs numpy and scipy. |
| `audio/gameday_audio.py` | `python3 audio/gameday_audio.py 30.8 out/bed.wav` builds the game-day bed (cue times are inside the script). |
| `fonts/` | Oswald 600/700, Barlow 600, Pinyon Script (SIL OFL). |

## Make a reel

```bash
npm i playwright            # uses the bundled Chromium
PAGE=templates/pool-night-closer.html node render.js preview 3,20,33   # look at stills first
PAGE=templates/pool-night-closer.html PREFIX=pool_ node render.js video 4
node cues.js templates/pool-night-closer.html out/cues.json
python3 audio/pool_audio.py out/cues.json out/bed.wav
ffmpeg -f concat -safe 0 -i out/pool_list.txt -i out/bed.wav -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart out/reel.mp4
```

Re-assemble the pool page after editing `templates/src/`. The defs block adds `ballsh`, `dof` and `bshade`; they're already in the built page, so copy them from there.

```bash
python3 - <<'PY'
top=open('templates/src/pool_top.html').read()
js=''.join(open('templates/src/'+f).read() for f in ['pool_base.js','pool_keep.js','pool_scenes2.js'])
open('templates/pool-night-closer.html','w').write(top+'<script>'+js+'</script>\n</body></html>\n')
PY
```

## Rules that bit us (keep them)

- **Look at stills before the full render.** Every fix so far came from a zoomed still: the headline crashing into the wall, a pizza hidden behind customers, the rack frame pointing the wrong way, the 6 ball the same green as the felt.
- **Ball colors must not match the felt.** The 6/14 green is `#0f4528`; the felt is `#2f7d4f`.
- **Nicknames and names on screen:** say them out loud first. "Sticky" read as provocative and was cut. Nicknames come from the shot ("The Closer").
- **No team names, logos or league marks in artwork.** Use city names, and use "HOCKEY", "HOOPS" or "FOOTBALL" on screens. Captions may name teams.
- **No drink prices** unless Connor confirms they're regular prices. If they appear, put "21+" on the creative.
- **Hard cuts inside a climax, torn-paper wipes between chapters.** In `SCENES`, `cut:1` means no wipe and `own:1` means the scene draws its own header.
