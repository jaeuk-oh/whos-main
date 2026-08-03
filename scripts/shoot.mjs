/**
 * Dev-only screenshot helper for reviewing layout at a given width.
 *
 *   node scripts/shoot.mjs <url> <width> <height> <outPath>
 */
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';

const [url, width, height, out] = process.argv.slice(2);

const chrome = [
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/google-chrome',
].find((p) => existsSync(p));

if (!chrome) {
  console.error('Chrome을 찾지 못했습니다.');
  process.exit(1);
}

execFileSync(
  chrome,
  [
    '--headless',
    '--disable-gpu',
    '--hide-scrollbars',
    '--force-device-scale-factor=1',
    '--virtual-time-budget=6000',
    // Reveal-on-scroll starts at opacity 0; reduced motion renders the
    // finished state so captures don't depend on observer timing.
    '--force-prefers-reduced-motion',
    `--window-size=${width},${height}`,
    `--screenshot=${out}`,
    url,
  ],
  { stdio: 'pipe' },
);

console.log(`${out} (${width}x${height})`);
