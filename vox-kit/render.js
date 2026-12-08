// node render.js preview 2.6,7.0  |  node render.js video [parts]
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');
const FPS = 30;
const page_url = 'file://' + path.resolve(process.env.PAGE || 'templates/gameday-slate.html') + (process.env.QS || '');

async function openPage(browser) {
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  page.on('pageerror', e => console.error('PAGEERR', e.message));
  await page.goto(page_url);
  const dur = await page.evaluate(() => window.ready);
  return { page, dur };
}

async function preview(times) {
  const browser = await chromium.launch();
  const { page } = await openPage(browser);
  fs.mkdirSync(path.join(process.cwd(), 'out'), { recursive: true });
  for (const t of times) {
    await page.evaluate(t => window.renderFrame(t), t);
    const f = path.join(process.cwd(), 'out', `p_${t.toFixed(2)}.png`);
    await page.screenshot({ path: f });
    console.log(f);
  }
  await browser.close();
}

async function part(browser, i, n, total) {
  const { page } = await openPage(browser);
  const a = Math.floor(total * i / n), b = Math.floor(total * (i + 1) / n);
  const out = path.join(process.cwd(), 'out', `${process.env.PREFIX||''}part${i}.mp4`);
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', String(FPS), out], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let f = a; f < b; f++) {
    await page.evaluate(t => window.renderFrame(t), f / FPS);
    const buf = await page.screenshot({ type: 'jpeg', quality: 95 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
  }
  ff.stdin.end();
  await new Promise(r => ff.on('close', r));
  return out;
}

async function video(n) {
  const browser = await chromium.launch();
  const { page, dur } = await openPage(browser);
  await page.close();
  const total = Math.round(dur * FPS);
  console.log('duration', dur, 'frames', total);
  fs.mkdirSync(path.join(process.cwd(), 'out'), { recursive: true });
  const t0 = Date.now();
  const parts = await Promise.all([...Array(n).keys()].map(i => part(browser, i, n, total)));
  await browser.close();
  fs.writeFileSync(path.join(process.cwd(), 'out', (process.env.PREFIX||'')+'list.txt'), parts.map(p => `file '${p}'`).join('\n'));
  console.log('rendered in', ((Date.now() - t0) / 1000).toFixed(1), 's');
}

const [mode, arg] = process.argv.slice(2);
if (mode === 'preview') preview(arg.split(',').map(Number));
else video(Number(arg || 4));
