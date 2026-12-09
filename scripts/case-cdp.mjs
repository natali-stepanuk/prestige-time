// Етап 9: інтерактивні скриншоти живого сайту через Edge DevTools Protocol (без нових залежностей).
// Кроки виконують звичайні дії користувача на сторінці; жодних змін на сайті.
import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const PORT = 9333;
const B = 'https://prestige-time.vercel.app';
const only = process.argv[2];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const proc = spawn(EDGE, ['--headless=new', '--disable-gpu', `--remote-debugging-port=${PORT}`, `--user-data-dir=${tmpdir()}/pt-cdp-${Date.now()}`, 'about:blank'], { stdio: 'ignore' });
let targets;
for (let i = 0; i < 40; i++) { try { targets = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json(); if (targets.length) break; } catch {} await sleep(500); }
const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0; const wait = new Map();
ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && wait.has(d.id)) { wait.get(d.id)(d); wait.delete(d.id); } };
const send = (method, params = {}) => new Promise((r) => { const i = ++id; wait.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expr) => (await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })).result?.result?.value;
mkdirSync('case/shots', { recursive: true });

async function session(w, h, mobile, dsf, fn) {
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: dsf, mobile });
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  const go = async (path) => { await send('Page.navigate', { url: B + path }); await sleep(7000); };
  const shot = async (name) => { const r = await send('Page.captureScreenshot', { format: 'png' }); writeFileSync(`case/shots/${name}.png`, Buffer.from(r.result.data, 'base64')); console.log('shot', name); };
  await fn({ go, shot, ev, sleep, send });
}
const click = (sel) => `document.querySelector(${JSON.stringify(sel)}).click()`;
const setv = (name, v) => `(()=>{const e=document.querySelector('dialog[data-modal] [name="${name}"]');e.value=${JSON.stringify(v)};e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));e.dispatchEvent(new Event('blur',{bubbles:true}))})()`;

// Десктоп 1440×900
if (!only) await session(1440, 900, false, 2, async ({ go, shot, ev, sleep }) => {
  await go('/en/collection/aurea');
  await ev(click('[data-header-consult]')); await sleep(1500); await shot('i-modal-empty-d');
  await ev(`document.querySelector('dialog[data-modal] button[type=submit], dialog[data-modal] [data-submit]').click()`); await sleep(1200); await shot('i-modal-error-d');
  await ev(setv('name', 'Olena')); await ev(setv('contact', '+380 50 123 45 67')); await sleep(600);
  await ev(`document.querySelector('dialog[data-modal] [data-submit]').click()`); await sleep(3500); await shot('i-modal-success-d');
  await go('/en/collection');
  await ev(`[...document.querySelectorAll('.segment')].find(b=>/her/i.test(b.textContent)).click()`); await sleep(1500); await shot('i-filter-her-d');
  await go('/en/collection/aurea');
  await ev(`document.querySelector('[data-zoom-open], .zoom-open, [data-zoom-trigger]')?.click()`); await sleep(2500); await shot('i-zoom-d');
});
// Телефон 390×844
if (!only) await session(390, 844, true, 3, async ({ go, shot, ev, sleep }) => {
  await go('/en/collection');
  await ev(`document.querySelector('[aria-label*="menu" i]')?.click()`); await sleep(1200); await shot('i-menu-m');
  await go('/en/collection');
  await ev(`[...document.querySelectorAll('.segment')].find(b=>/her/i.test(b.textContent)).click()`); await sleep(1500); await shot('i-filter-her-m');
  await go('/en/collection/aurea');
  await ev(`document.querySelector('[data-consult]:not([data-header-consult])')?.click() || document.querySelector('[data-consult]').click()`); await sleep(1500); await shot('i-modal-empty-m');
});
if (only === 'extra') {
  await session(390, 844, true, 3, async ({ go, shot, ev, sleep }) => {
    await go('/en/collection/aurea');
    await ev(click('[data-header-consult]')); await sleep(1500);
    await ev(`document.querySelector('dialog[data-modal] [data-submit]').click()`); await sleep(1200); await shot('i-modal-error-m');
    await ev(setv('name', 'Olena')); await ev(setv('contact', '+380 50 123 45 67')); await sleep(600);
    await ev(`document.querySelector('dialog[data-modal] [data-submit]').click()`); await sleep(3500); await shot('i-modal-success-m');
  });
  await session(1440, 900, false, 2, async ({ go, shot, ev, sleep }) => {
    await go('/en/collection/aurea');
    await ev(`document.querySelector('[data-zoom-open], .zoom-open, [data-zoom-trigger]')?.click()`); await sleep(9000); await shot('i-zoom-d2');
    for (const m of ['alba', 'meridian', 'vesper', 'equinox', 'aurea', 'nocturne']) { await go('/en/collection/' + m); await sleep(3000); await shot('model-' + m + '-d'); }
  });
}
ws.close(); proc.kill();
