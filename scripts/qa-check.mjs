#!/usr/bin/env node
/**
 * Automated QA Check & Headless Visual Contact Sheet Generator for Origami Icon (84 icons)
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { ALL_ICONS, CATEGORIES } from '../src/icons/index.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const QA_TMP = path.join(ROOT, '.qa-tmp');
fs.mkdirSync(QA_TMP, { recursive: true });

let errors = 0;
function fail(msg) { console.error('[FAIL]', msg); errors++; }

// 1. Structural & contract checks
const ids = new Set();
for (const ic of ALL_ICONS) {
  if (ids.has(ic.id)) fail(`Duplicate icon id: ${ic.id}`);
  ids.add(ic.id);
  for (const [label, rel] of [
    ['animated', path.join('animated', `${ic.id}.svg`)],
    ['static/duotone', path.join('static', 'duotone', `${ic.id}.svg`)],
    ['static/outline', path.join('static', 'outline', `${ic.id}.svg`)],
  ]) {
    const p = path.join(DIST, rel);
    if (!fs.existsSync(p)) { fail(`Missing ${label} SVG for ${ic.id}`); continue; }
    const content = fs.readFileSync(p, 'utf8');
    if (!content.includes('viewBox="0 0 24 24"')) fail(`Invalid viewBox in ${rel}`);
    if (content.includes('__UID__')) fail(`Unresolved __UID__ placeholder in ${rel}`);
    if (content.includes('data-style="hc"')) fail(`Forbidden hc style reference in ${rel}`);
    if (label === 'static/outline' && /class="[^"]*\btx-wash\b/.test(content)) {
      fail(`Wash layer leaked into static outline SVG: ${rel}`);
    }
  }
}

const showcase = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
if (showcase.includes('data-style="hc"') || showcase.includes('高对比')) {
  fail('Forbidden hc/高对比 style still present in dist/index.html');
}

console.log(`Structural QA checked ${ALL_ICONS.length} icons (${ALL_ICONS.length * 3} SVGs): ${errors} errors.`);
if (errors > 0) process.exit(1);

// 2. Render visual specimen sheets (Duotone Light, Outline Light, Duotone Dark) in headless Edge
const edgeCandidates = [
  process.env.CHROME,
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
].filter(Boolean);
const browser = edgeCandidates.find(p => fs.existsSync(p));
if (!browser) {
  console.warn('No headless Edge/Chrome found; skipping visual PNG sheet rendering.');
  process.exit(0);
}

const palettes = JSON.parse(fs.readFileSync(path.join(ROOT, 'spec', 'palettes.json'), 'utf8'));
const motionCss = fs.readFileSync(path.join(ROOT, 'src', 'motion.css'), 'utf8');

function renderSheet(mode, style, outPng) {
  const pal = palettes['soft-ribbon'][mode];
  let uid = 0;
  const cells = ALL_ICONS.map(ic => {
    const inner = ic.innerSvg.replace(/__UID__/g, 'sh-' + (++uid));
    return `<div class="c">
      <div class="ic"><svg class="tx-icon" viewBox="0 0 24 24" width="32" height="32">${inner}</svg></div>
      <div class="nm">${String(ic.index).padStart(2, '0')} ${ic.zh}</div>
      <div class="id">${ic.id}</div>
    </div>`;
  }).join('');
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
    * { box-sizing: border-box; }
    body { margin: 0; padding: 20px; font-family: "Segoe UI Variable Text", "Microsoft YaHei UI", sans-serif; background: ${pal.paperSubtle}; color: ${pal.ink1}; }
    .wrap { background: ${pal.paper}; border: 1px solid ${pal.hairline}; border-radius: 14px; padding: 18px; }
    h1 { margin: 0 0 4px; font-size: 18px; }
    p { margin: 0 0 14px; font-size: 12px; color: ${pal.muted}; }
    .grid { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 8px; }
    .c { display: flex; flex-direction: column; align-items: center; gap: 3px; padding: 9px 4px 7px; border-radius: 8px; background: ${pal.paperSubtle}; border: 1px solid ${pal.hairline}; }
    .ic { height: 36px; display: grid; place-items: center; }
    .nm { font-size: 10px; font-weight: 600; color: ${pal.ink1}; text-align: center; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; }
    .id { font-size: 8.5px; color: ${pal.muted}; font-family: Consolas, monospace; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; }
    ${motionCss}
    .tx-icon { --ic-stroke: ${pal.stroke}; --ic-accent: ${pal.accent}; --ic-wash: ${pal.wash}; --ic-paper: ${pal.paper}; --ic-sw: 1.85; }
  </style></head><body data-style="${style}">
    <div class="wrap">
      <h1>Origami Icon — Full ${ALL_ICONS.length}-Icon Specimen (${style === 'duotone' ? '折纸双色 Duotone' : '纯线性 Outline'} · ${mode})</h1>
      <p>Texzi-Review.free 87-Screen Full Prototype Coverage · 24×24 Keyline · Stroke 1.85 · Soft Ribbon (${mode})</p>
      <div class="grid">${cells}</div>
    </div>
  </body></html>`;
  const htmlPath = path.join(QA_TMP, `sheet-${mode}-${style}.html`);
  fs.writeFileSync(htmlPath, html, 'utf8');
  const prof = path.join(QA_TMP, `prof-${mode}-${style}`);
  execFileSync(browser, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars',
    '--window-size=1280,820', '--force-device-scale-factor=2',
    `--user-data-dir=${prof}`,
    `--screenshot=${outPng}`,
    'file:///' + htmlPath.replace(/\\/g, '/'),
  ], { stdio: 'pipe' });
  console.log('Rendered specimen:', outPng);
}

renderSheet('light', 'duotone', path.join(ROOT, 'assets', 'readme', 'gallery-duotone-light.png'));
renderSheet('light', 'outline', path.join(ROOT, 'assets', 'readme', 'gallery-outline-light.png'));
renderSheet('dark', 'duotone', path.join(ROOT, 'assets', 'readme', 'gallery-duotone-dark.png'));
console.log('All QA checks & visual specimen renders passed!');
