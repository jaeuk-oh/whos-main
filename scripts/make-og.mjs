/**
 * Renders public/og.png (1200x630) with headless Chrome.
 *
 *   node scripts/make-og.mjs
 *
 * Kept as a script rather than a build step: the OG image changes only
 * when the brand copy changes, and this avoids a Puppeteer dependency.
 */
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, copyFileSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(fileURLToPath(import.meta.url), '../..');

const CHROME_CANDIDATES = [
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/opt/pw-browsers/chromium',
];

const chrome = CHROME_CANDIDATES.find((p) => existsSync(p));
if (!chrome) {
  console.error('Chrome을 찾지 못했습니다. CHROME_CANDIDATES에 경로를 추가하세요.');
  process.exit(1);
}

const pretendard = pathToFileURL(
  join(root, 'node_modules/pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css'),
).href;

const html = `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<link rel="stylesheet" href="${pretendard}">
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    width: 1200px; height: 630px;
    display: flex; flex-direction: column; justify-content: space-between;
    padding: 88px 96px;
    background: #ffffff;
    font-family: 'Pretendard Variable', system-ui, sans-serif;
    color: #0a0a0a;
    word-break: keep-all;
  }
  body::before {
    content: ''; position: absolute; inset: 0;
    background-image:
      linear-gradient(#0a0a0a 1px, transparent 1px),
      linear-gradient(90deg, #0a0a0a 1px, transparent 1px);
    background-size: 80px 80px;
    opacity: 0.03;
  }
  .top { position: relative; display: flex; align-items: center; gap: 14px; }
  .mark { width: 44px; height: 44px; border-radius: 10px; background: #0a0a0a; position: relative; }
  .mark svg { position: absolute; inset: 0; }
  .brand { font-size: 26px; font-weight: 700; letter-spacing: -0.02em; }
  .mid { position: relative; }
  h1 { font-size: 62px; font-weight: 700; line-height: 1.24; letter-spacing: -0.035em; }
  h1 .dim { color: #3f3f46; }
  p { margin-top: 26px; font-size: 25px; line-height: 1.55; color: #71717a; }
  .bar { position: relative; display: flex; align-items: center; gap: 18px; }
  .bar span { font-size: 21px; font-weight: 600; color: #3f3f46; }
  .bar i { width: 26px; height: 2px; background: #d4d4d8; border-radius: 2px; }
  .bar .last { color: #2563eb; }
</style>
</head>
<body>
  <div class="top">
    <div class="mark">
      <svg viewBox="0 0 32 32" width="44" height="44">
        <path d="M8 22 L16 22 L16 10 L24 10" stroke="#2563eb" stroke-width="2"
              stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        <circle cx="8" cy="22" r="2.6" fill="#ffffff"/>
        <circle cx="24" cy="10" r="2.6" fill="#2563eb"/>
      </svg>
    </div>
    <div class="brand">오재욱 · AX Engineer</div>
  </div>

  <div class="mid">
    <h1>현장의 불편을 찾아,<br><span class="dim">AI와 코드로 직접 고칩니다.</span></h1>
    <p>AI는 규칙으로 안 되는 부분에만 씁니다.</p>
  </div>

  <div class="bar">
    <span>발견</span><i></i>
    <span>원인 파악</span><i></i>
    <span>만들기</span><i></i>
    <span class="last">확인과 수정</span>
  </div>
</body>
</html>`;

const work = mkdtempSync(join(tmpdir(), 'og-'));
const page = join(work, 'og.html');
const shot = join(work, 'og.png');
writeFileSync(page, html, 'utf8');

try {
  execFileSync(
    chrome,
    [
      '--headless',
      // Chrome refuses to start sandboxed as root (CI / cloud containers)
      ...(process.getuid?.() === 0 ? ['--no-sandbox'] : []),
      '--disable-gpu',
      '--hide-scrollbars',
      '--force-device-scale-factor=1',
      '--allow-file-access-from-files',
      '--window-size=1200,630',
      `--screenshot=${shot}`,
      pathToFileURL(page).href,
    ],
    { stdio: 'pipe' },
  );

  copyFileSync(shot, join(root, 'public/og.png'));
  console.log('public/og.png 생성 완료 (1200x630)');
} finally {
  rmSync(work, { recursive: true, force: true });
}
