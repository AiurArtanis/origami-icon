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
    '--window-size=1280,1060', '--force-device-scale-factor=2',
    `--user-data-dir=${prof}`,
    `--screenshot=${outPng}`,
    'file:///' + htmlPath.replace(/\\/g, '/'),
  ], { stdio: 'pipe' });
  console.log('Rendered specimen:', outPng);
}

renderSheet('light', 'duotone', path.join(ROOT, 'assets', 'readme', 'gallery-duotone-light.png'));
renderSheet('light', 'outline', path.join(ROOT, 'assets', 'readme', 'gallery-outline-light.png'));
renderSheet('dark', 'duotone', path.join(ROOT, 'assets', 'readme', 'gallery-duotone-dark.png'));

// 2b. Render Texzi 5 Official Palettes Duotone Comparison Sheets (Light & Dark) for README
const PALETTE_SAMPLE_IDS = [
  'explorer', 'blitz-bolt', 'zen-focus',
  'workspace-folder', 'command-spotlight',
  'markdown-doc', 'image',
  'table-grid', 'search',
  'settings-general', 'ui-language', 'bell-notice',
];

function renderPaletteCompare(mode, outPng) {
  const byIconId = Object.fromEntries(ALL_ICONS.map(ic => [ic.id, ic]));
  const isDark = mode === 'dark';
  const pageBg = isDark ? '#0D1117' : '#F4F5FA';
  const cardBg = isDark ? '#141923' : '#FFFFFF';
  const cardBorder = isDark ? '#2A3142' : '#DFE3F0';
  const ink = isDark ? '#ECEFF7' : '#181B25';
  const muted = isDark ? '#9AA5BA' : '#596276';
  let pUid = 0;

  const bands = Object.entries(palettes).map(([palId, pal]) => {
    const t = pal[mode];
    const cells = PALETTE_SAMPLE_IDS.map(id => {
      const ic = byIconId[id];
      const inner = ic.innerSvg.replace(/__UID__/g, `pc-${mode}-${palId}-${++pUid}`);
      return `<div class="tile" style="background:${t.paperSubtle};border-color:${t.hairline}">
        <svg class="tx-icon" viewBox="0 0 24 24" width="30" height="30" style="--ic-stroke:${t.stroke};--ic-accent:${t.accent};--ic-wash:${t.wash};--ic-paper:${t.paper};--ic-sw:1.85">${inner}</svg>
        <span style="color:${t.ink2}">${ic.zh}</span>
      </div>`;
    }).join('');
    return `<div class="band" style="background:linear-gradient(132deg,${t.washStart} 0%,${t.washMid} 55%,${t.washEnd} 100%);border-color:${t.hairline}">
      <div class="band-in" style="background:${t.paper};border-color:${t.hairline}">
        <div class="ribbon" style="background:linear-gradient(120deg,${t.ribbonStart} 0%,${t.ribbonMid} 50%,${t.ribbonEnd} 100%)"></div>
        <div class="band-body">
          <div class="meta">
            <div class="pname" style="color:${t.ink1}">${pal.name} <span style="color:${t.muted}">${pal.en}</span></div>
            <div class="toks">
              <span class="tk" style="background:${t.paperSubtle};border-color:${t.hairline};color:${t.ink2}"><i style="background:${t.stroke}"></i>${t.stroke}</span>
              <span class="tk" style="background:${t.paperSubtle};border-color:${t.hairline};color:${t.accent}"><i style="background:${t.accent}"></i>${t.accent}</span>
              <span class="tk" style="background:${t.paperSubtle};border-color:${t.hairline};color:${t.ink2}"><i style="background:${t.wash}"></i>${t.wash}</span>
            </div>
          </div>
          <div class="tiles">${cells}</div>
        </div>
      </div>
    </div>`;
  }).join('');

  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
    * { box-sizing: border-box; }
    body { margin: 0; padding: 18px; font-family: "Segoe UI Variable Text", "Microsoft YaHei UI", sans-serif; background: ${pageBg}; color: ${ink}; }
    .outer { background: ${cardBg}; border: 1px solid ${cardBorder}; border-radius: 16px; padding: 18px; }
    .hd { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 12px; }
    h1 { margin: 0; font-size: 17px; font-weight: 700; }
    .sub { font-size: 11.5px; color: ${muted}; }
    .band { border-radius: 12px; padding: 7px; border: 1px solid; margin-bottom: 10px; }
    .band:last-child { margin-bottom: 0; }
    .band-in { border-radius: 9px; border: 1px solid; overflow: hidden; }
    .ribbon { height: 3px; width: 100%; }
    .band-body { display: grid; grid-template-columns: 236px 1fr; gap: 12px; align-items: center; padding: 10px 12px; }
    .pname { font-size: 14px; font-weight: 700; margin-bottom: 7px; }
    .pname span { font-size: 11px; font-weight: 500; margin-left: 4px; }
    .toks { display: flex; flex-wrap: wrap; gap: 4px; }
    .tk { display: inline-flex; align-items: center; gap: 4px; padding: 2px 6px; border-radius: 5px; border: 1px solid; font-family: "Cascadia Mono", Consolas, monospace; font-size: 9.5px; }
    .tk i { display: inline-block; width: 8px; height: 8px; border-radius: 2px; border: 1px solid rgba(128,128,128,0.25); }
    .tiles { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 6px; }
    .tile { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 7px 3px 6px; border-radius: 7px; border: 1px solid; }
    .tile span { font-size: 9.5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; }
    ${motionCss}
  </style></head><body data-style="duotone">
    <div class="outer">
      <div class="hd">
        <h1>Origami Icon — Texzi 五套官方配色折纸双色对比（5×2 Duotone · ${isDark ? '深色 Dark' : '浅色 Light'}）</h1>
        <span class="sub">12 枚跨分类代表图标 · 严格对齐 DESIGN.md 5×2 主题令牌（--ic-stroke / --ic-accent / --ic-wash）</span>
      </div>
      ${bands}
    </div>
  </body></html>`;
  const htmlPath = path.join(QA_TMP, `palette-compare-${mode}.html`);
  fs.writeFileSync(htmlPath, html, 'utf8');
  execFileSync(browser, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars',
    '--window-size=1280,695', '--force-device-scale-factor=2',
    `--user-data-dir=${path.join(QA_TMP, `prof-pal-cmp-${mode}`)}`,
    `--screenshot=${outPng}`,
    'file:///' + htmlPath.replace(/\\/g, '/'),
  ], { stdio: 'pipe' });
  console.log('Rendered 5-palette comparison:', outPng);
}

renderPaletteCompare('light', path.join(ROOT, 'assets', 'readme', 'palette-compare-light.png'));
renderPaletteCompare('dark', path.join(ROOT, 'assets', 'readme', 'palette-compare-dark.png'));

// 3. Render dedicated Multi-Frame Animation & State-Toggle QA Filmstrip for all 12 optimizations
const byId = Object.fromEntries(ALL_ICONS.map(ic => [ic.id, ic]));
const palL = palettes['soft-ribbon'].light;
let qUid = 0;

function renderFilmstrip(rows, outPng, height) {
  const fracs = [0, 0.22, 0.46, 0.72, 0.96];
  const rowHtml = rows.map(r => {
    const ic = byId[r.id];
    const cells = r.activeOnly
      ? [false, true].map(isAct => {
          const inner = ic.innerSvg.replace(/__UID__/g, 'qa-' + (++qUid));
          return `<div class="cell" data-style="${r.style || 'duotone'}">
            <div class="box tx-trigger ${isAct ? 'is-active' : ''}">
              <svg class="tx-icon" viewBox="0 0 24 24" width="44" height="44">${inner}</svg>
            </div>
            <span>${isAct ? r.actLabel : r.restLabel}</span>
          </div>`;
        }).join('')
      : fracs.map(f => {
          const negMs = -Math.round(r.dur * f);
          const inner = ic.innerSvg.replace(/__UID__/g, 'qa-' + (++qUid));
          return `<div class="cell" data-style="${r.style || 'duotone'}">
            <div class="box tx-trigger is-playing" style="--qa-delay:${negMs}ms">
              <svg class="tx-icon" viewBox="0 0 24 24" width="44" height="44">${inner}</svg>
            </div>
            <span>t=${Math.round(f * 100)}%</span>
          </div>`;
        }).join('');
    return `<div class="row"><div class="rl">${r.label}</div><div class="cells">${cells}</div></div>`;
  }).join('');

  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
    body { margin: 0; padding: 14px; font-family: "Segoe UI", sans-serif; background: #F4F5FA; color: #181B25; }
    .row { display: flex; align-items: center; gap: 10px; margin-bottom: 8px; background: #fff; padding: 8px 12px; border-radius: 9px; border: 1px solid #dfe3f0; }
    .rl { width: 220px; font-size: 12px; font-weight: 600; flex-shrink: 0; }
    .cells { display: flex; gap: 10px; }
    .cell { display: flex; flex-direction: column; align-items: center; gap: 2px; }
    .box { width: 54px; height: 54px; display: grid; place-items: center; border-radius: 8px; background: #F7F8FC; border: 1px dashed #d6daea; }
    .cell span { font-size: 10px; color: #596276; }
    ${motionCss}
    .tx-icon { --ic-stroke: ${palL.stroke}; --ic-accent: ${palL.accent}; --ic-wash: ${palL.wash}; --ic-paper: ${palL.paper}; --ic-danger: #E5484D; --ic-danger-wash: rgba(229,72,77,0.16); --ic-sw: 1.85; --ic-speed: 1; }
    .box.is-playing * { animation-play-state: paused !important; animation-delay: var(--qa-delay) !important; }
  </style></head><body>${rowHtml}</body></html>`;
  const h = path.join(QA_TMP, path.basename(outPng, '.png') + '.html');
  fs.writeFileSync(h, html, 'utf8');
  execFileSync(browser, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars',
    `--window-size=680,${height}`, '--force-device-scale-factor=2',
    `--user-data-dir=${path.join(QA_TMP, 'prof-' + path.basename(outPng, '.png'))}`,
    `--screenshot=${outPng}`,
    'file:///' + h.replace(/\\/g, '/'),
  ], { stdio: 'pipe' });
  console.log('Rendered motion QA filmstrip:', outPng);
}

renderFilmstrip([
  { id: 'image', label: '01. Image Solar Orbit (Duotone)', dur: 1120, style: 'duotone' },
  { id: 'image', label: '01. Image Solar Orbit (OUTLINE)', dur: 1120, style: 'outline' },
  { id: 'moon-dark', label: '02. Moon Clean Crescent (Duo)', dur: 760, style: 'duotone' },
  { id: 'moon-dark', label: '02. Moon Clean Crescent (OUT)', dur: 760, style: 'outline' },
  { id: 'theme-mode-toggle', label: '03. Theme Toggle Sun <-> Moon', activeOnly: true, restLabel: 'Light Sun', actLabel: 'Dark Moon', style: 'duotone' },
  { id: 'theme-mode-toggle', label: '03. Theme Toggle (OUTLINE)', activeOnly: true, restLabel: 'Light Sun', actLabel: 'Dark Moon', style: 'outline' },
], path.join(QA_TMP, 'opt3-zoom-qa.png'), 560);

// Also capture top of dist/index.html showing the 5-palette switcher & live state-transition demo bar
execFileSync(browser, [
  '--headless=new', '--disable-gpu', '--hide-scrollbars',
  '--window-size=1180,780', '--force-device-scale-factor=2',
  `--user-data-dir=${path.join(QA_TMP, 'prof-showcase-demo')}`,
  `--screenshot=${path.join(QA_TMP, 'showcase-state-demo.png')}`,
  'file:///' + path.join(DIST, 'index.html').replace(/\\/g, '/'),
], { stdio: 'pipe' });
console.log('Rendered showcase state demo:', path.join(QA_TMP, 'showcase-state-demo.png'));

execFileSync(browser, [
  '--headless=new', '--disable-gpu', '--hide-scrollbars',
  '--window-size=1180,780', '--force-device-scale-factor=2',
  `--user-data-dir=${path.join(QA_TMP, 'prof-showcase-burgundy')}`,
  `--screenshot=${path.join(QA_TMP, 'showcase-burgundy-dark.png')}`,
  'file:///' + path.join(DIST, 'index.html').replace(/\\/g, '/') + '?palette=burgundy-amber&mode=dark',
], { stdio: 'pipe' });
console.log('Rendered showcase burgundy dark check:', path.join(QA_TMP, 'showcase-burgundy-dark.png'));

renderFilmstrip([
  { id: 'row-insert-above', label: '06a. Row Insert (L->R Wipe)', dur: 620 },
  { id: 'col-insert-left', label: '06b. Col Insert (T->B Wipe)', dur: 620 },
  { id: 'row-delete', label: '07a. Row Delete (L->R Erase)', dur: 700 },
  { id: 'col-delete', label: '07b. Col Delete (T->B Erase)', dur: 700 },
  { id: 'goto-line', label: '08. Goto Line Up->Down->Lock', dur: 760 },
  { id: 'moon-dark', label: '09. Half-Moon -> Crescent+Star', dur: 740 },
  { id: 'theme-palette', label: '10. Palette 3 Dots Sequential', dur: 720 },
  { id: 'keyboard', label: '11. Keyboard 3 Dots + Bar', dur: 720 },
], path.join(QA_TMP, 'opt12-filmstrip-b.png'), 680);

renderFilmstrip([
  { id: 'window-maximize', label: '01. Max <-> #20 Restore (Duo)', activeOnly: true, restLabel: 'Maximize', actLabel: '#20 Windowed', style: 'duotone' },
  { id: 'window-maximize', label: '01. Max <-> #20 Restore (OUT)', activeOnly: true, restLabel: 'Maximize', actLabel: '#20 Windowed', style: 'outline' },
  { id: 'strikethrough', label: '02. Strikethrough Off <-> On', activeOnly: true, restLabel: 'Normal', actLabel: 'Striked' },
  { id: 'task-checkbox', label: '03. Checkbox Done <-> Todo', activeOnly: true, restLabel: 'Checked', actLabel: 'Unchecked' },
  { id: 'lock-readonly', label: '04. Lock <-> Unlock (Anchored)', activeOnly: true, restLabel: 'Locked', actLabel: 'Unlocked', style: 'duotone' },
  { id: 'lock-readonly', label: '04. Lock <-> Unlock (OUTLINE)', activeOnly: true, restLabel: 'Locked', actLabel: 'Unlocked', style: 'outline' },
  { id: 'bold', label: '05. Bold Off <-> On', activeOnly: true, restLabel: 'Normal', actLabel: 'Bold' },
  { id: 'italic', label: '06. Italic Off <-> On', activeOnly: true, restLabel: 'Normal', actLabel: 'Italic' },
  { id: 'sidebar-toggle', label: '07. Sidebar Open <-> Closed', activeOnly: true, restLabel: 'Open', actLabel: 'Collapsed' },
  { id: 'layout-switch', label: '08. Layout Modern <-> Shelf (OUT)', activeOnly: true, restLabel: 'Modern', actLabel: 'Bookshelf', style: 'outline' },
], path.join(QA_TMP, 'opt12-states-c.png'), 960);

renderFilmstrip([
  { id: 'info-help', label: 'Info Help (Dot Up + Stem Shorten)', dur: 520, style: 'duotone' },
  { id: 'info-help', label: 'Info Help (OUTLINE)', dur: 520, style: 'outline' },
  { id: 'blitz-bolt', label: 'Blitz 闪写 Dual Top->Down (Duo)', dur: 640, style: 'duotone' },
  { id: 'blitz-bolt', label: 'Blitz 闪写 Dual Top->Down (OUT)', dur: 640, style: 'outline' },
  { id: 'update-download', label: 'Check Update', dur: 580, style: 'duotone' },
  { id: 'update-restart', label: 'Restart to Update', dur: 620, style: 'duotone' },
  { id: 'bell-notice', label: 'Bell Notice (OUTLINE)', dur: 640, style: 'outline' },
  { id: 'error-octagon', label: 'Error Octagon', dur: 560, style: 'duotone' },
], path.join(QA_TMP, 'v060-filmstrip.png'), 690);

// 4. Dedicated v0.6.0 Activity Rail 20 DIP Weight & Multi-Size (14/16/20/32 DIP) Visual Inspection
{
  const railIds = ['explorer', 'search', 'toolbox', 'blitz-bolt'];
  const v060CheckIds = ['blitz-bolt', 'update-download', 'update-restart', 'bell-notice', 'info-help', 'warning-draft', 'error-octagon', 'mobile-device', 'context-menu'];
  const renderIcon = (id, sz) => `<svg class="tx-icon" viewBox="0 0 24 24" width="${sz}" height="${sz}">${byId[id].innerSvg.replace(/__UID__/g, 'v6-' + (++qUid))}</svg>`;
  const railHtml = ['duotone', 'outline'].map(st => `
    <div class="rail-box" data-style="${st}">
      <div class="r-title">44 DIP Activity Rail · 20 DIP (${st})</div>
      <div class="rail-col">
        ${railIds.map(id => `<div class="rail-slot ${id === 'blitz-bolt' ? 'hi' : ''}">${renderIcon(id, 20)}</div>`).join('')}
      </div>
      <div class="rail-row-lg">
        ${railIds.map(id => `<div class="rl-item">${renderIcon(id, 36)}<span>${byId[id].zh}</span></div>`).join('')}
      </div>
    </div>
  `).join('');
  const sizeRows = v060CheckIds.map(id => {
    const ic = byId[id];
    return `<div class="srow">
      <div class="sn">#${String(ic.index).padStart(2, '0')} ${ic.zh} <code>${ic.id}</code></div>
      <div class="spair" data-style="duotone">${[14, 16, 20, 32].map(s => `<div class="sz">${renderIcon(id, s)}<span>${s}</span></div>`).join('')}</div>
      <div class="spair" data-style="outline">${[14, 16, 20, 32].map(s => `<div class="sz">${renderIcon(id, s)}<span>${s}</span></div>`).join('')}</div>
    </div>`;
  }).join('');
  const v6Html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
    * { box-sizing: border-box; }
    body { margin: 0; padding: 16px; font-family: "Segoe UI Variable Text", "Microsoft YaHei UI", sans-serif; background: #F4F5FA; color: #181B25; }
    h2 { margin: 0 0 10px; font-size: 15px; }
    .rails { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 14px; }
    .rail-box { background: #fff; border: 1px solid #dfe3f0; border-radius: 10px; padding: 12px; display: flex; align-items: center; gap: 16px; }
    .r-title { font-size: 11px; font-weight: 600; color: #596276; writing-mode: vertical-rl; transform: rotate(180deg); }
    .rail-col { width: 44px; background: #F7F8FC; border: 1px solid #dfe3f0; border-radius: 8px; padding: 6px 0; display: flex; flex-direction: column; align-items: center; gap: 6px; }
    .rail-slot { width: 32px; height: 32px; border-radius: 7px; display: grid; place-items: center; }
    .rail-slot.hi { background: rgba(91,80,230,0.12); }
    .rail-row-lg { display: flex; gap: 14px; align-items: center; }
    .rl-item { display: flex; flex-direction: column; align-items: center; gap: 4px; font-size: 11px; color: #444B5E; }
    .srow { display: grid; grid-template-columns: 240px 1fr 1fr; align-items: center; gap: 10px; background: #fff; border: 1px solid #dfe3f0; border-radius: 8px; padding: 7px 12px; margin-bottom: 6px; }
    .sn { font-size: 12px; font-weight: 600; }
    .sn code { font-weight: 400; font-size: 10.5px; color: #667085; margin-left: 4px; }
    .spair { display: flex; align-items: flex-end; gap: 14px; padding: 4px 10px; border-radius: 6px; background: #F8F9FD; }
    .sz { display: flex; flex-direction: column; align-items: center; gap: 2px; font-size: 9.5px; color: #667085; }
    ${motionCss}
    .tx-icon { --ic-stroke: ${palL.stroke}; --ic-accent: ${palL.accent}; --ic-wash: ${palL.wash}; --ic-paper: ${palL.paper}; --ic-sw: 1.85; }
  </style></head><body>
    <h2>Texzi v0.6.0 Visual Weight &amp; Small-Size Clarity QA (14 / 16 / 20 / 32 DIP · Duotone vs Outline)</h2>
    <div class="rails">${railHtml}</div>
    ${sizeRows}
  </body></html>`;
  const v6Path = path.join(QA_TMP, 'v060-audit-qa.html');
  const v6Png = path.join(QA_TMP, 'v060-audit-qa.png');
  fs.writeFileSync(v6Path, v6Html, 'utf8');
  execFileSync(browser, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars',
    '--window-size=980,960', '--force-device-scale-factor=2',
    `--user-data-dir=${path.join(QA_TMP, 'prof-v060-audit')}`,
    `--screenshot=${v6Png}`,
    'file:///' + v6Path.replace(/\\/g, '/'),
  ], { stdio: 'pipe' });
  console.log('Rendered v0.6.0 audit QA:', v6Png);
}

// 5. Dedicated v0.6.0-R2 Writing Modes Trio (#05 zen-focus, #06 spotlight-writing, #07 typewriter-mode) QA
renderFilmstrip([
  { id: 'zen-focus', label: '#05 Zen Mode 禅模式 (Duo)', activeOnly: true, restLabel: '常规视窗', actLabel: '禅模式已开启', style: 'duotone' },
  { id: 'zen-focus', label: '#05 Zen Mode 禅模式 (OUT)', activeOnly: true, restLabel: '常规视窗', actLabel: '禅模式已开启', style: 'outline' },
  { id: 'spotlight-writing', label: '#06 Spotlight 聚光灯 (Duo)', activeOnly: true, restLabel: '常规上下文', actLabel: '聚光灯已开启', style: 'duotone' },
  { id: 'spotlight-writing', label: '#06 Spotlight 聚光灯 (OUT)', activeOnly: true, restLabel: '常规上下文', actLabel: '聚光灯已开启', style: 'outline' },
  { id: 'typewriter-mode', label: '#07 Typewriter 打字机 (Duo)', activeOnly: true, restLabel: '自由滚动', actLabel: '居中已锁定', style: 'duotone' },
  { id: 'typewriter-mode', label: '#07 Typewriter 打字机 (OUT)', activeOnly: true, restLabel: '自由滚动', actLabel: '居中已锁定', style: 'outline' },
], path.join(QA_TMP, 'v060-r2-writing-states.png'), 620);

{
  const trioIds = ['zen-focus', 'spotlight-writing', 'typewriter-mode', 'align-center', 'outline'];
  const renderIcon = (id, sz, active = false) =>
    `<span class="tx-trigger ${active ? 'is-active' : ''}" style="display:inline-grid;place-items:center"><svg class="tx-icon" viewBox="0 0 24 24" width="${sz}" height="${sz}">${byId[id].innerSvg.replace(/__UID__/g, 'r2-' + (++qUid))}</svg></span>`;
  const palD = palettes['soft-ribbon'].dark;
  const rows = trioIds.map(id => {
    const ic = byId[id];
    const isTrio = ['zen-focus', 'spotlight-writing', 'typewriter-mode'].includes(id);
    return `<div class="srow ${isTrio ? 'trio' : 'ref'}">
      <div class="sn">#${String(ic.index).padStart(2, '0')} ${ic.zh}<br><code>${ic.id}</code></div>
      <div class="spair light" data-style="duotone">${[14, 16, 18, 20, 24, 32].map(s => `<div class="sz">${renderIcon(id, s)}<span>${s}</span></div>`).join('')}</div>
      <div class="spair light" data-style="outline">${[14, 16, 18, 20, 24, 32].map(s => `<div class="sz">${renderIcon(id, s)}<span>${s}</span></div>`).join('')}</div>
      <div class="spair dark" data-style="duotone">${[16, 20, 24].map(s => `<div class="sz">${renderIcon(id, s, isTrio)}<span>${s}${isTrio ? '★' : ''}</span></div>`).join('')}</div>
    </div>`;
  }).join('');
  const r2Html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
    * { box-sizing: border-box; }
    body { margin: 0; padding: 16px; font-family: "Segoe UI Variable Text", "Microsoft YaHei UI", sans-serif; background: #F4F5FA; color: #181B25; }
    h2 { margin: 0 0 4px; font-size: 15px; }
    p { margin: 0 0 12px; font-size: 11.5px; color: #596276; }
    .hdr { display: grid; grid-template-columns: 185px 1fr 1fr 170px; gap: 8px; padding: 0 12px 6px; font-size: 11px; font-weight: 600; color: #596276; }
    .srow { display: grid; grid-template-columns: 185px 1fr 1fr 170px; align-items: center; gap: 8px; background: #fff; border: 1px solid #dfe3f0; border-radius: 9px; padding: 8px 12px; margin-bottom: 7px; }
    .srow.ref { background: #F8F9FC; border-style: dashed; }
    .sn { font-size: 12px; font-weight: 600; line-height: 1.35; }
    .sn code { font-weight: 400; font-size: 10.5px; color: #667085; }
    .spair { display: flex; align-items: flex-end; justify-content: space-around; gap: 8px; padding: 7px 10px; border-radius: 7px; }
    .spair.light { background: ${palL.paper}; border: 1px solid #eceef6; }
    .spair.dark { background: ${palD.paper}; color: ${palD.ink1}; border: 1px solid #262c3d; }
    .spair.dark .tx-icon { --ic-stroke: ${palD.stroke}; --ic-accent: ${palD.accent}; --ic-wash: ${palD.wash}; --ic-paper: ${palD.paper}; }
    .sz { display: flex; flex-direction: column; align-items: center; gap: 3px; font-size: 9.5px; color: #667085; }
    .spair.dark .sz { color: #9aa4b8; }
    ${motionCss}
    .tx-icon { --ic-stroke: ${palL.stroke}; --ic-accent: ${palL.accent}; --ic-wash: ${palL.wash}; --ic-paper: ${palL.paper}; --ic-sw: 1.85; }
  </style></head><body>
    <h2>Texzi v0.6.0-R2 Writing Modes Trio QA (#05 禅模式 · #06 聚光灯 · #07 打字机 vs 对齐/大纲对照)</h2>
    <p>验证 14 / 16 / 18 / 20 / 24 / 32 DIP 下折纸双色与纯线性清晰度、防粘连及深色激活态（★）</p>
    <div class="hdr"><div>图标</div><div>Duotone Light (14–32 DIP)</div><div>Outline Light (14–32 DIP)</div><div>Dark Active (★)</div></div>
    ${rows}
  </body></html>`;
  const r2Path = path.join(QA_TMP, 'v060-r2-writing-modes-qa.html');
  const r2Png = path.join(QA_TMP, 'v060-r2-writing-modes-qa.png');
  fs.writeFileSync(r2Path, r2Html, 'utf8');
  execFileSync(browser, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars',
    '--window-size=1100,560', '--force-device-scale-factor=2',
    `--user-data-dir=${path.join(QA_TMP, 'prof-v060-r2')}`,
    `--screenshot=${r2Png}`,
    'file:///' + r2Path.replace(/\\/g, '/'),
  ], { stdio: 'pipe' });
  console.log('Rendered v0.6.0-R2 writing modes QA:', r2Png);
}

// 6. Dedicated v0.6.1 & v0.6.2 QA (#92 Settings/Spotlight/Outline-Density, #124 UI-Language, #137 Dual-Icon Floating Toggle)
renderFilmstrip([
  { id: 'command-spotlight', label: '#95 Command Spotlight (Duo)', dur: 580, style: 'duotone' },
  { id: 'command-spotlight', label: '#95 Command Spotlight (OUT)', dur: 580, style: 'outline' },
  { id: 'settings-general', label: '#96 General Settings (OUT)', dur: 580, style: 'outline' },
  { id: 'settings-editor', label: '#97 Editor Settings (OUT)', dur: 580, style: 'outline' },
  { id: 'settings-files', label: '#98 Files & Recovery (OUT)', dur: 580, style: 'outline' },
  { id: 'ui-language', label: '#99 Interface Language (Duo)', dur: 600, style: 'duotone' },
], path.join(QA_TMP, 'v061-062-filmstrip.png'), 640);

{
  const palD = palettes['soft-ribbon'].dark;
  const rSvg = (id, sz) => `<svg class="tx-icon" viewBox="0 0 24 24" width="${sz}" height="${sz}">${byId[id].innerSvg.replace(/__UID__/g, 'v61-' + (++qUid))}</svg>`;
  const densityIds = ['explorer', 'workspace-folder', 'folder-open', 'folder-plus'];
  const newPairIds = ['command-spotlight', 'search', 'command', 'settings-general', 'settings-editor', 'settings-files', 'restore-draft', 'ui-language', 'language-code'];

  const densityRows = densityIds.map(id => {
    const ic = byId[id];
    const mkGroup = (themeCls, st, sel) => `<div class="dcell ${themeCls} ${sel ? 'sel' : ''}" data-style="${st}">
      ${[14, 16, 18, 20].map(s => `<div class="sz"><span class="slot ${sel ? 'is-sel' : ''}">${rSvg(id, s)}</span><span>${s}</span></div>`).join('')}
    </div>`;
    return `<div class="drow">
      <div class="sn">#${String(ic.index).padStart(2, '0')} ${ic.zh}<br><code>${ic.id}</code></div>
      ${mkGroup('light', 'outline', false)}
      ${mkGroup('light', 'outline', true)}
      ${mkGroup('dark', 'outline', false)}
      ${mkGroup('dark', 'outline', true)}
    </div>`;
  }).join('');

  const newRows = newPairIds.map(id => {
    const ic = byId[id];
    const isNew = ic.index >= 95;
    return `<div class="nrow ${isNew ? 'is-new' : 'is-ref'}">
      <div class="sn">#${String(ic.index).padStart(2, '0')} ${ic.zh} ${isNew ? '<span class="tag">NEW</span>' : '<span class="tag ref">REF</span>'}<br><code>${ic.id}</code></div>
      <div class="spair light" data-style="duotone">${[14, 16, 18, 20, 32].map(s => `<div class="sz">${rSvg(id, s)}<span>${s}</span></div>`).join('')}</div>
      <div class="spair light" data-style="outline">${[14, 16, 18, 20, 32].map(s => `<div class="sz">${rSvg(id, s)}<span>${s}</span></div>`).join('')}</div>
      <div class="spair dark" data-style="outline">${[14, 16, 18, 20].map(s => `<div class="sz">${rSvg(id, s)}<span>${s}</span></div>`).join('')}</div>
    </div>`;
  }).join('');

  const mkPill = (themeCls, st, sz, activeSide) => `
    <div class="pill-wrap ${themeCls}" data-style="${st}">
      <div class="pill-lbl">${themeCls} · ${st} · ${sz} DIP</div>
      <div class="float-pill">
        <span class="fp-btn ${activeSide === 'rich' ? 'on' : ''}">${rSvg('rich-mode', sz)}</span>
        <span class="fp-btn ${activeSide === 'source' ? 'on' : ''}">${rSvg('source-mode', sz)}</span>
      </div>
    </div>`;

  const v61Html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
    * { box-sizing: border-box; }
    body { margin: 0; padding: 16px; font-family: "Segoe UI Variable Text", "Microsoft YaHei UI", sans-serif; background: #F4F5FA; color: #181B25; }
    h2 { margin: 0 0 4px; font-size: 14.5px; }
    h3 { margin: 12px 0 6px; font-size: 12.5px; color: #343B52; }
    .hdr4 { display: grid; grid-template-columns: 165px repeat(4, 1fr); gap: 8px; padding: 0 10px 4px; font-size: 10.5px; font-weight: 600; color: #596276; }
    .drow { display: grid; grid-template-columns: 165px repeat(4, 1fr); align-items: center; gap: 8px; background: #fff; border: 1px solid #dfe3f0; border-radius: 8px; padding: 6px 10px; margin-bottom: 5px; }
    .dcell { display: flex; align-items: flex-end; justify-content: space-around; gap: 6px; padding: 6px 8px; border-radius: 7px; }
    .dcell.light { background: ${palL.paper}; border: 1px solid #e7eaf4; }
    .dcell.dark { background: ${palD.paper}; border: 1px solid #262c3d; }
    .dcell.dark .tx-icon { --ic-stroke: ${palD.stroke}; --ic-accent: ${palD.accent}; --ic-wash: ${palD.wash}; --ic-paper: ${palD.paper}; }
    .slot { width: 26px; height: 26px; border-radius: 6px; display: grid; place-items: center; }
    .dcell.light .slot.is-sel { background: ${palL.activeBg}; }
    .dcell.light .slot.is-sel .tx-icon { --ic-stroke: ${palL.accent}; }
    .dcell.dark .slot.is-sel { background: ${palD.activeBg}; }
    .dcell.dark .slot.is-sel .tx-icon { --ic-stroke: ${palD.accent}; }
    .hdrN { display: grid; grid-template-columns: 190px 1fr 1fr 195px; gap: 8px; padding: 0 10px 4px; font-size: 10.5px; font-weight: 600; color: #596276; }
    .nrow { display: grid; grid-template-columns: 190px 1fr 1fr 195px; align-items: center; gap: 8px; background: #fff; border: 1px solid #dfe3f0; border-radius: 8px; padding: 6px 10px; margin-bottom: 5px; }
    .nrow.is-ref { background: #F8F9FC; border-style: dashed; }
    .sn { font-size: 11.5px; font-weight: 600; line-height: 1.3; }
    .sn code { font-weight: 400; font-size: 10px; color: #667085; }
    .tag { display: inline-block; font-size: 9px; padding: 0 5px; border-radius: 99px; background: #ECEAFF; color: #473CCB; margin-left: 3px; vertical-align: middle; }
    .tag.ref { background: #E9EDF5; color: #596276; }
    .spair { display: flex; align-items: flex-end; justify-content: space-around; gap: 6px; padding: 5px 8px; border-radius: 7px; }
    .spair.light { background: ${palL.paper}; border: 1px solid #e7eaf4; }
    .spair.dark { background: ${palD.paper}; border: 1px solid #262c3d; }
    .spair.dark .tx-icon { --ic-stroke: ${palD.stroke}; --ic-accent: ${palD.accent}; --ic-wash: ${palD.wash}; --ic-paper: ${palD.paper}; }
    .sz { display: flex; flex-direction: column; align-items: center; gap: 2px; font-size: 9px; color: #667085; }
    .dark .sz { color: #9aa4b8; }
    .pill-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
    .pill-wrap { padding: 10px 12px; border-radius: 9px; display: flex; flex-direction: column; align-items: center; gap: 8px; }
    .pill-wrap.light { background: ${palL.paper}; border: 1px solid #dfe3f0; }
    .pill-wrap.dark { background: ${palD.paper}; border: 1px solid #2c344a; color: ${palD.ink1}; }
    .pill-wrap.dark .tx-icon { --ic-stroke: ${palD.stroke}; --ic-accent: ${palD.accent}; --ic-wash: ${palD.wash}; --ic-paper: ${palD.paper}; }
    .pill-lbl { font-size: 10px; color: #667085; font-weight: 600; }
    .pill-wrap.dark .pill-lbl { color: #9aa4b8; }
    .float-pill { display: inline-flex; align-items: center; gap: 3px; padding: 3px; border-radius: 9px; background: rgba(120,130,160,0.12); border: 1px solid rgba(120,130,160,0.18); }
    .fp-btn { width: 26px; height: 24px; border-radius: 6px; display: grid; place-items: center; }
    .light .fp-btn.on { background: #fff; box-shadow: 0 1px 2px rgba(20,24,42,0.12); }
    .light .fp-btn.on .tx-icon { --ic-stroke: ${palL.accent}; }
    .dark .fp-btn.on { background: rgba(162,154,255,0.18); }
    .dark .fp-btn.on .tx-icon { --ic-stroke: ${palD.accent}; }
    ${motionCss}
    .tx-icon { --ic-stroke: ${palL.stroke}; --ic-accent: ${palL.accent}; --ic-wash: ${palL.wash}; --ic-paper: ${palL.paper}; --ic-sw: 1.85; }
  </style></head><body>
    <h2>Texzi v0.6.1 &amp; v0.6.2 Origami Icon Audit QA (#92 · #124 · #137)</h2>

    <h3>A. #92 纯色线性减密验收（#01 explorer / #18 workspace-folder / #24 folder-open / #25 folder-plus · 14/16/18/20 DIP · 浅深 × 未选/选中）</h3>
    <div class="hdr4"><div>Icon</div><div>Light Outline · 默认</div><div>Light Outline · 选中</div><div>Dark Outline · 默认</div><div>Dark Outline · 选中</div></div>
    ${densityRows}

    <h3>B. #92 统一命令入口/设置分组 &amp; #124 界面语言 vs 现有参照对照（14 / 16 / 18 / 20 / 32 DIP）</h3>
    <div class="hdrN"><div>Icon</div><div>Light Duotone</div><div>Light Outline</div><div>Dark Outline</div></div>
    ${newRows}

    <h3>C. #137 Markdown 富文本 / 纯文本双图标紧凑悬浮切换胶囊复核（#33 rich-mode + #34 source-mode · 14/16 DIP 无文字态）</h3>
    <div class="pill-grid">
      ${mkPill('light', 'duotone', 14, 'rich')}
      ${mkPill('light', 'outline', 14, 'source')}
      ${mkPill('light', 'duotone', 16, 'rich')}
      ${mkPill('light', 'outline', 16, 'source')}
      ${mkPill('dark', 'duotone', 14, 'rich')}
      ${mkPill('dark', 'outline', 14, 'source')}
      ${mkPill('dark', 'duotone', 16, 'rich')}
      ${mkPill('dark', 'outline', 16, 'source')}
    </div>
  </body></html>`;
  const v61Path = path.join(QA_TMP, 'v061-062-audit-qa.html');
  const v61Png = path.join(QA_TMP, 'v061-062-audit-qa.png');
  fs.writeFileSync(v61Path, v61Html, 'utf8');
  execFileSync(browser, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars',
    '--window-size=1160,1380', '--force-device-scale-factor=2',
    `--user-data-dir=${path.join(QA_TMP, 'prof-v061-062')}`,
    `--screenshot=${v61Png}`,
    'file:///' + v61Path.replace(/\\/g, '/'),
  ], { stdio: 'pipe' });
  console.log('Rendered v0.6.1/v0.6.2 audit QA:', v61Png);
}

console.log('All QA checks & visual specimen renders passed!');
