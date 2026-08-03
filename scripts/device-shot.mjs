/**
 * Screenshots a URL at a true device viewport using the DevTools Protocol.
 *
 *   node scripts/device-shot.mjs <url> <width> <height> <outPath> [full] [jsToRunFirst]
 *
 * `--window-size` alone is not enough: Chrome clamps the window to a
 * platform minimum width and then crops the capture, which silently
 * renders a tablet layout while looking like a phone. Emulation
 * .setDeviceMetricsOverride sets the layout viewport for real.
 */
import { spawn, execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [url, width, height, out, mode, evalBefore] = process.argv.slice(2);
const fullPage = mode === 'full';

const bin = [
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/google-chrome',
].find((p) => existsSync(p));

if (!bin) {
  console.error('Chrome을 찾지 못했습니다.');
  process.exit(1);
}

const port = 9223 + Math.floor(Math.random() * 400);
const profile = mkdtempSync(join(tmpdir(), 'cdp-'));

const chrome = spawn(
  bin,
  [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${profile}`,
    '--no-first-run',
    'about:blank',
  ],
  { stdio: 'ignore' },
);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getTarget() {
  for (let i = 0; i < 60; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      const targets = await res.json();
      const page = targets.find((t) => t.type === 'page');
      if (page?.webSocketDebuggerUrl) return page.webSocketDebuggerUrl;
    } catch {
      /* not up yet */
    }
    await sleep(250);
  }
  throw new Error('Chrome 디버깅 포트에 연결하지 못했습니다.');
}

function connect(wsUrl) {
  const ws = new WebSocket(wsUrl);
  let id = 0;
  const pending = new Map();

  ws.addEventListener('message', (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result);
    }
  });

  const ready = new Promise((resolve, reject) => {
    ws.addEventListener('open', resolve, { once: true });
    ws.addEventListener('error', reject, { once: true });
  });

  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const msgId = ++id;
      pending.set(msgId, { resolve, reject });
      ws.send(JSON.stringify({ id: msgId, method, params }));
    });

  return { ready, send, close: () => ws.close() };
}

try {
  const wsUrl = await getTarget();
  const { ready, send, close } = connect(wsUrl);
  await ready;

  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', {
    width: Number(width),
    height: Number(height),
    deviceScaleFactor: 1,
    mobile: Number(width) < 768,
  });

  await send('Page.navigate', { url });
  await sleep(2500);

  // Reveal-on-scroll elements start hidden; force their end state so the
  // capture reflects layout rather than animation timing.
  await send('Runtime.evaluate', {
    expression: `document.querySelectorAll('.reveal').forEach(el => el.classList.add('reveal--in'));`,
  });
  await sleep(400);

  if (evalBefore) {
    await send('Runtime.evaluate', { expression: evalBefore, awaitPromise: true });
    await sleep(600);
  }

  const metrics = await send('Runtime.evaluate', {
    expression: `JSON.stringify({ iw: innerWidth, sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, sh: document.body.scrollHeight })`,
    returnByValue: true,
  });
  console.log('viewport:', metrics.result.value);

  const shot = await send('Page.captureScreenshot', {
    format: 'png',
    captureBeyondViewport: fullPage,
    ...(fullPage ? {} : {}),
  });

  writeFileSync(out, Buffer.from(shot.data, 'base64'));
  console.log(`${out} (${width}x${height}${fullPage ? ', full page' : ''})`);
  close();
} finally {
  chrome.kill();
  await sleep(500); // Chrome flushes its profile on exit
  try {
    rmSync(profile, { recursive: true, force: true });
  } catch {
    /* temp dir; the OS will reap it */
  }
}
