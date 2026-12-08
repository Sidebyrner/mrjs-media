// node cues.js templates/pool-night-closer.html out/cues.json  -> audio cue list for audio/pool_audio.py
const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
(async () => { const [page, out] = process.argv.slice(2); const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://' + path.resolve(page)); const duration = await p.evaluate(() => window.ready);
  const cues = await p.evaluate(() => window.AUDIO || []); const starts = await p.evaluate(() => (window.SCENES || (typeof SCENES !== 'undefined' ? SCENES : [])).map(s => s.t0));
  fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, JSON.stringify({ duration, cues, starts })); console.log(duration, cues.length); await b.close() })();
