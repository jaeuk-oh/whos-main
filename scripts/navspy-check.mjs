import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const url = process.argv[2] || 'https://www.whatonsolve.com/';
const bin = [
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
].find((p) => existsSync(p));
const port = 9333;
const profile = mkdtempSync(join(tmpdir(), 'nav-'));
const chrome = spawn(bin, ['--headless=new','--disable-gpu',`--remote-debugging-port=${port}`,`--user-data-dir=${profile}`,'--no-first-run','about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getWs() {
  for (let i = 0; i < 60; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${port}/json/list`);
      const list = await r.json();
      const p = list.find((t) => t.type === 'page');
      if (p) return p.webSocketDebuggerUrl;
    } catch {}
    await sleep(200);
  }
  throw new Error('no target');
}

function connect(wsUrl) {
  const ws = new WebSocket(wsUrl);
  let id = 0;
  const pending = new Map();
  ws.addEventListener('message', (e) => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) {
      const { resolve, reject } = pending.get(m.id);
      pending.delete(m.id);
      m.error ? reject(new Error(m.error.message)) : resolve(m.result);
    }
  });
  const ready = new Promise((res) => ws.addEventListener('open', res, { once: true }));
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const mid = ++id;
    pending.set(mid, { resolve, reject });
    ws.send(JSON.stringify({ id: mid, method, params }));
  });
  return { ready, send, close: () => ws.close() };
}

try {
  const { ready, send, close } = connect(await getWs());
  await ready;
  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url });
  await sleep(2500);

  const positions = await send('Runtime.evaluate', {
    expression: `JSON.stringify(['hero','problem','why','process','services','cases','founder','faq','contact'].map(id => { const el = document.getElementById(id); return el ? { id, top: Math.round(el.getBoundingClientRect().top + scrollY) } : null }))`,
    returnByValue: true,
  });
  const secs = JSON.parse(positions.result.value).filter(Boolean);
  console.log('section tops:', secs);

  for (const s of secs) {
    await send('Runtime.evaluate', { expression: `window.scrollTo(0, ${s.top + 40})` });
    await sleep(500);
    const active = await send('Runtime.evaluate', {
      expression: `document.querySelector('.nav__link--active')?.textContent || '(none)'`,
      returnByValue: true,
    });
    console.log(`scrolled into #${s.id.padEnd(10)} -> nav shows: ${active.result.value}`);
  }
  close();
} finally {
  chrome.kill();
  await new Promise((r) => setTimeout(r, 400));
  try { rmSync(profile, { recursive: true, force: true }); } catch {}
}
