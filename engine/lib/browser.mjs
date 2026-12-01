// Headless Chromium for bang-motion scenes (Playwright).
// GSAP from cdnjs is served from node_modules so renders work offline and deterministically.
import { createRequire } from 'node:module';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { ROOT, env } from './env.mjs';

const require = createRequire(import.meta.url);

function loadPlaywright() {
  const candidates = [
    () => require('playwright'),
    () => require(path.join(ROOT, 'node_modules', 'playwright')),
    () => require('/opt/node-tools/node_modules/playwright'),
  ];
  for (const c of candidates) { try { return c(); } catch {} }
  console.error('✖ Playwright not found. Run: npm i && npx playwright install chromium');
  process.exit(2);
}

export async function launch() {
  const { chromium } = loadPlaywright();
  const exe = [env('CHROMIUM_PATH'), '/opt/pw-browsers/chromium-1243/chrome-linux64/chrome'].find((p) => p && existsSync(p));
  return chromium.launch({
    executablePath: exe,
    args: ['--autoplay-policy=no-user-gesture-required', '--enable-webgl', '--ignore-gpu-blocklist', '--use-gl=angle', '--use-angle=swiftshader', '--allow-file-access-from-files'],
  });
}

export async function openScene(browser, htmlFile, { viewport } = {}) {
  const ctx = await browser.newContext({ viewport: viewport || { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });

  // serve GSAP (+ plugins) locally when present
  await page.route(/cdnjs\.cloudflare\.com\/ajax\/libs\/gsap\/[^/]+\/(.+)$/, async (route) => {
    const file = route.request().url().match(/gsap\/[^/]+\/(.+)$/)[1];
    const local = path.join(ROOT, 'node_modules', 'gsap', 'dist', file);
    if (existsSync(local)) return route.fulfill({ body: readFileSync(local), contentType: 'application/javascript' });
    return route.continue();
  });

  const url = 'file://' + path.resolve(htmlFile) + '?clean=1';
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction('window.OPENER && window.OPENER.ready && (!window.OPENER.clipsReady || window.OPENER.clipsReady())', null, { timeout: 120000 });
  await page.evaluate(() => document.fonts.ready);
  const meta = await page.evaluate(() => { const o = window.OPENER; o.tl.pause(0); return { W: o.W || 1920, H: o.H || 1080, DURATION: o.DURATION }; });
  await page.setViewportSize({ width: meta.W, height: meta.H });
  return { page, ctx, meta, errors };
}

export async function seek(page, t) {
  await page.evaluate(async (time) => {
    const o = window.OPENER;
    if (o.seekFrame) { await o.seekFrame(time); o.seek(time); }
    else (o.seek || o.tl.time.bind(o.tl))(time);
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    if (o.seek) o.seek(time);
  }, t);
}
