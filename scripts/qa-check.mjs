#!/usr/bin/env node
/**
 * Automated QA Check & Headless Visual Contact Sheet Generator for Origami Icon v2 (101 icons, 21 v2 pilots)
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { ALL_ICONS } from '../src/icons/index.mjs';
import { icons as V2_ICONS, V2_PILOT_IDS, render as renderV2, resolve as resolveTheme, sample } from '../src/v2-art.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const QA_TMP = path.join(ROOT, '.qa-tmp');
fs.mkdirSync(QA_TMP, { recursive: true });

let errors = 0;
function fail(msg) { console.error('[FAIL]', msg); errors++; }

// 1. Structural & contract checks (101 icons x 3 legacy + 21 v2 static glass)
const ids = new Set();
for (const ic of ALL_ICONS) {
  if (ids.has(ic.id)) fail(`Duplicate icon id: ${ic.id}`);
  ids.add(ic.id);
  const targets = [
    ['animated', path.join('animated', `${ic.id}.svg`)],
    ['static/duotone', path.join('static', 'duotone', `${ic.id}.svg`)],
    ['static/outline', path.join('static', 'outline', `${ic.id}.svg`)],
  ];
  if (V2_PILOT_IDS.has(ic.id)) {
    targets.push(['static/glass', path.join('static', 'glass', `${ic.id}.svg`)]);
  }
  for (const [label, rel] of targets) {
    const p = path.join(DIST, rel);
    if (!fs.existsSync(p)) { fail(`Missing ${label} SVG for ${ic.id}`); continue; }
    const content = fs.readFileSync(p, 'utf8');
    if (!content.includes('viewBox="0 0 24 24"')) fail(`Invalid viewBox in ${rel}`);
    if (content.includes('__UID__')) fail(`Unresolved __UID__ placeholder in ${rel}`);
    if (content.includes('data-style="hc"')) fail(`Forbidden hc style reference in ${rel}`);
    if (label === 'static/outline' && /class="[^"]*\btx-wash\b/.test(content)) {
      fail(`Wash layer leaked into static outline SVG: ${rel}`);
    }
    if (label === 'static/glass' && /<mask|<filter|var\(|currentColor|NaN|undefined/.test(content)) {
      fail(`Forbidden native-unsafe token in static glass SVG: ${rel}`);
    }
  }
}

const showcase = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
if (showcase.includes('data-style="hc"')) {
  fail('Forbidden data-style="hc" still present in dist/index.html');
}

// Run v2 mathematical timing, contrast & integrity verifier
execFileSync(process.execPath, [path.join(ROOT, 'scripts', 'v2-verify.mjs')], { stdio: 'inherit' });

console.log(`Structural QA checked ${ALL_ICONS.length} icons (${ALL_ICONS.length * 3} legacy SVGs + ${V2_ICONS.length} v2 static glass SVGs): ${errors} errors.`);
if (errors > 0) process.exit(1);

// 2. Headless browser visual rendering
const edgeCandidates = [
  process.env.CHROME,
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
].filter(Boolean);
const browser = edgeCandidates.find(p => fs.existsSync(p));
if (!browser) {
  console.warn('[WARN] No headless Edge/Chrome found; visual specimen tests NOT RUN.');
  process.exit(0);
}

const palettes = JSON.parse(fs.readFileSync(path.join(ROOT, 'spec', 'palettes.json'), 'utf8'));
const themes = JSON.parse(fs.readFileSync(path.join(ROOT, 'spec', 'themes.json'), 'utf8'));
const motionCss = fs.readFileSync(path.join(ROOT, 'src', 'motion.css'), 'utf8');
const byId = Object.fromEntries(ALL_ICONS.map(ic => [ic.id, ic]));

function snapHtml(html, name, outPng, width, height) {
  const htmlPath = path.join(QA_TMP, `${name}.html`);
  fs.writeFileSync(htmlPath, html, 'utf8');
  const profDir = fs.mkdtempSync(path.join(os.tmpdir(), `origami-edge-${name}-`));
  try {
    execFileSync(browser, [
      '--headless=new', '--disable-gpu', '--hide-scrollbars',
      `--window-size=${width},${height}`, '--force-device-scale-factor=2',
      `--user-data-dir=${profDir}`,
      `--screenshot=${outPng}`,
      'file:///' + htmlPath.replace(/\\/g, '/'),
    ], { stdio: 'pipe' });
  } finally {
    fs.rmSync(profDir, { recursive: true, force: true });
  }
  console.log('Rendered:', outPng);
}

// 2a. Full 101-Icon Specimens (Duotone Light, Outline Light, Duotone Dark)
function renderSheet(mode, style, outPng) {
  const pal = palettes['soft-ribbon'][mode];
  let uid = 0;
  const cells = ALL_ICONS.map(ic => {
    const inner = ic.innerSvg.replace(/__UID__/g, 'sh-' + (++uid));
    const badge = V2_PILOT_IDS.has(ic.id) ? '<span class="v2dot" title="同步提供灵动版">灵动</span>' : '';
    return `<div class="c">
      ${badge}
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
    .c { position: relative; display: flex; flex-direction: column; align-items: center; gap: 3px; padding: 9px 4px 7px; border-radius: 8px; background: ${pal.paperSubtle}; border: 1px solid ${pal.hairline}; }
    .v2dot { position: absolute; top: 4px; right: 4px; font-size: 8px; font-weight: 700; padding: 0 4px; border-radius: 99px; background: ${pal.activeBg}; color: ${pal.accent}; }
    .ic { height: 36px; display: grid; place-items: center; }
    .nm { font-size: 10px; font-weight: 600; color: ${pal.ink1}; text-align: center; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; }
    .id { font-size: 8.5px; color: ${pal.muted}; font-family: Consolas, monospace; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; }
    ${motionCss}
    .tx-icon { --ic-stroke: ${pal.stroke}; --ic-accent: ${pal.accent}; --ic-wash: ${pal.wash}; --ic-paper: ${pal.paper}; --ic-sw: 1.85; }
  </style></head><body data-style="${style}">
    <div class="wrap">
      <h1>Origami Icon · 线稿版全量 ${ALL_ICONS.length} 枚图标总览（${style === 'duotone' ? '折纸双色 Duotone' : '纯线性 Outline'} · ${mode}）</h1>
      <p>编号稳定 #01–#101 + v0.7.0 命令面板 #102–#146 + v0.7.2 新功能 #147–#149 + v0.8.0 工具箱 #150–#${ALL_ICONS.length} · 24×24 Keyline · Stroke 1.85 · Soft Ribbon (${mode}) · 角标「灵动」表示同步提供灵动版 (${V2_ICONS.length} 枚)</p>
      <div class="grid">${cells}</div>
    </div>
  </body></html>`;
  snapHtml(html, `sheet-${mode}-${style}`, outPng, 1280, 1510);
}

renderSheet('light', 'duotone', path.join(ROOT, 'assets', 'readme', 'gallery-duotone-light.png'));
renderSheet('light', 'outline', path.join(ROOT, 'assets', 'readme', 'gallery-outline-light.png'));
renderSheet('dark', 'duotone', path.join(ROOT, 'assets', 'readme', 'gallery-duotone-dark.png'));

// 2b. 5-Palette Comparison Sheets for README (using v2 Origami Glass on 12 representative pilot icons!)
const PALETTE_SAMPLE_IDS = [
  'explorer', 'blitz-bolt', 'workspace-folder', 'folder',
  'command', 'markdown-doc', 'image', 'search',
  'settings', 'settings-editor', 'settings-logs', 'bell-notice',
];
function renderPaletteCompare(mode, outPng) {
  const isDark = mode === 'dark';
  const pageBg = isDark ? '#0D1117' : '#F4F5FA';
  const cardBg = isDark ? '#141923' : '#FFFFFF';
  const cardBorder = isDark ? '#2A3142' : '#DFE3F0';
  const ink = isDark ? '#ECEFF7' : '#181B25';
  const muted = isDark ? '#9AA5BA' : '#596276';
  let pUid = 0;

  const bands = Object.entries(themes).map(([palId, pal]) => {
    const t = pal[mode];
    const c = resolveTheme(t);
    const cells = PALETTE_SAMPLE_IDS.map(id => {
      const ic = byId[id];
      const svg = renderV2(id, c, { uid: `pc-${mode}-${palId}-${++pUid}`, size: 32, style: 'glass', display: false });
      return `<div class="tile" style="background:${t.paperSubtle};border-color:${t.hairline}">
        ${svg}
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
              <span class="tk" style="background:${t.paperSubtle};border-color:${t.hairline};color:${t.ink2}"><i style="background:${c.edge}"></i>edge ${c.edge}</span>
              <span class="tk" style="background:${t.paperSubtle};border-color:${t.hairline};color:${c.signal}"><i style="background:${c.signal}"></i>sig ${c.signal}</span>
              <span class="tk" style="background:${t.paperSubtle};border-color:${t.hairline};color:${t.ink2}"><i style="background:${c.fold}"></i>fold ${c.fold}</span>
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
    .hd { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; margin-bottom: 12px; }
    h1 { margin: 0; font-size: 15.5px; font-weight: 700; white-space: nowrap; }
    .sub { font-size: 11px; color: ${muted}; white-space: nowrap; }
    .band { border-radius: 12px; padding: 7px; border: 1px solid; margin-bottom: 10px; }
    .band:last-child { margin-bottom: 0; }
    .band-in { border-radius: 9px; border: 1px solid; overflow: hidden; }
    .ribbon { height: 3px; width: 100%; }
    .band-body { display: grid; grid-template-columns: 248px 1fr; gap: 12px; align-items: center; padding: 10px 12px; }
    .pname { font-size: 14px; font-weight: 700; margin-bottom: 7px; }
    .pname span { font-size: 11px; font-weight: 500; margin-left: 4px; }
    .toks { display: flex; flex-wrap: wrap; gap: 4px; }
    .tk { display: inline-flex; align-items: center; gap: 4px; padding: 2px 6px; border-radius: 5px; border: 1px solid; font-family: "Cascadia Mono", Consolas, monospace; font-size: 9px; }
    .tk i { display: inline-block; width: 8px; height: 8px; border-radius: 2px; border: 1px solid rgba(128,128,128,0.25); }
    .tiles { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 6px; }
    .tile { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 7px 3px 6px; border-radius: 7px; border: 1px solid; }
    .tile span { font-size: 9.5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; }
  </style></head><body>
    <div class="outer">
      <div class="hd">
        <h1>Origami Icon · 灵动版 五套官方配色对比（5×2 琉璃折面 · ${isDark ? '深色 Dark' : '浅色 Light'}）</h1>
        <span class="sub">12 枚灵动版试点代表图标 · 由 spec/themes.json 派生角色色（edge / signal / back / pane / fold · 最小对比度 ≥ 3.11:1）</span>
      </div>
      ${bands}
    </div>
  </body></html>`;
  snapHtml(html, `palette-compare-${mode}`, outPng, 1280, 700);
}

renderPaletteCompare('light', path.join(ROOT, 'assets', 'readme', 'palette-compare-light.png'));
renderPaletteCompare('dark', path.join(ROOT, 'assets', 'readme', 'palette-compare-dark.png'));

// 2b-line. Line Edition (线稿版) 5-Palette Duotone Comparison Sheets (Light & Dark) for README
const LINE_PALETTE_SAMPLE_IDS = [
  'explorer', 'blitz-bolt', 'zen-focus',
  'workspace-folder', 'folder', 'command',
  'markdown-doc', 'table-grid', 'search',
  'settings-general', 'ui-language', 'settings-logs',
];
function renderLinePaletteCompare(mode, outPng) {
  const isDark = mode === 'dark';
  const pageBg = isDark ? '#0D1117' : '#F4F5FA';
  const cardBg = isDark ? '#141923' : '#FFFFFF';
  const cardBorder = isDark ? '#2A3142' : '#DFE3F0';
  const ink = isDark ? '#ECEFF7' : '#181B25';
  const muted = isDark ? '#9AA5BA' : '#596276';
  let pUid = 0;

  const bands = Object.entries(palettes).map(([palId, pal]) => {
    const t = pal[mode];
    const cells = LINE_PALETTE_SAMPLE_IDS.map(id => {
      const ic = byId[id];
      const inner = ic.innerSvg.replace(/__UID__/g, `lpc-${mode}-${palId}-${++pUid}`);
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
    .hd { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; margin-bottom: 12px; }
    h1 { margin: 0; font-size: 15.5px; font-weight: 700; white-space: nowrap; }
    .sub { font-size: 11px; color: ${muted}; white-space: nowrap; }
    .band { border-radius: 12px; padding: 7px; border: 1px solid; margin-bottom: 10px; }
    .band:last-child { margin-bottom: 0; }
    .band-in { border-radius: 9px; border: 1px solid; overflow: hidden; }
    .ribbon { height: 3px; width: 100%; }
    .band-body { display: grid; grid-template-columns: 238px 1fr; gap: 12px; align-items: center; padding: 10px 12px; }
    .pname { font-size: 14px; font-weight: 700; margin-bottom: 7px; }
    .pname span { font-size: 11px; font-weight: 500; margin-left: 4px; }
    .toks { display: flex; flex-wrap: wrap; gap: 4px; }
    .tk { display: inline-flex; align-items: center; gap: 4px; padding: 2px 6px; border-radius: 5px; border: 1px solid; font-family: "Cascadia Mono", Consolas, monospace; font-size: 9px; }
    .tk i { display: inline-block; width: 8px; height: 8px; border-radius: 2px; border: 1px solid rgba(128,128,128,0.25); }
    .tiles { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 6px; }
    .tile { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 7px 3px 6px; border-radius: 7px; border: 1px solid; }
    .tile span { font-size: 9.5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; }
    ${motionCss}
  </style></head><body data-style="duotone">
    <div class="outer">
      <div class="hd">
        <h1>Origami Icon · 线稿版 五套官方配色对比（5×2 折纸双色 · ${isDark ? '深色 Dark' : '浅色 Light'}）</h1>
        <span class="sub">12 枚线稿版跨分类代表图标 · 原版零覆盖 · 严格对齐 DESIGN.md 5×2 令牌（--ic-stroke / --ic-accent / --ic-wash）</span>
      </div>
      ${bands}
    </div>
  </body></html>`;
  snapHtml(html, `palette-compare-line-${mode}`, outPng, 1280, 695);
}

renderLinePaletteCompare('light', path.join(ROOT, 'assets', 'readme', 'palette-compare-line-light.png'));
renderLinePaletteCompare('dark', path.join(ROOT, 'assets', 'readme', 'palette-compare-line-dark.png'));

// 2c. Dedicated README Showcase for all 21 v2 Glass Pilots (Light + Dark)
{
  let u = 0;
  const cL = resolveTheme(themes['soft-ribbon'].light);
  const cD = resolveTheme(themes['soft-ribbon'].dark);
  const mkCells = (c, mode) => V2_ICONS.map(x => `
    <div class="tile ${mode}">
      ${renderV2(x.id, c, { uid: `v2g-${mode}-${++u}`, size: 36, style: 'glass', display: true })}
      <div class="nm">${x.name}</div>
      <div class="id">${x.id}</div>
    </div>`).join('');
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
    * { box-sizing: border-box; }
    body { margin: 0; padding: 18px; font-family: "Segoe UI Variable Text", "Microsoft YaHei UI", sans-serif; background: #F4F5FA; color: #181B25; }
    .sec { border-radius: 14px; padding: 16px; margin-bottom: 14px; border: 1px solid #dfe3f0; }
    .sec.light { background: ${cL.paper}; }
    .sec.dark { background: ${cD.paper}; color: ${cD.ink1}; border-color: #2b3246; margin-bottom: 0; }
    h2 { margin: 0 0 4px; font-size: 16px; }
    p { margin: 0 0 12px; font-size: 11.5px; opacity: 0.72; }
    .grid { display: grid; grid-template-columns: repeat(10, 1fr); gap: 7px; }
    .tile { display: flex; flex-direction: column; align-items: center; gap: 3px; padding: 8px 4px 7px; border-radius: 10px; border: 1px solid; }
    .tile.light { background: ${cL.paperSubtle}; border-color: ${cL.hairline}; }
    .tile.dark { background: ${cD.paperSubtle}; border-color: ${cD.hairline}; }
    .nm { font-size: 10px; font-weight: 650; text-align: center; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; }
    .id { font-size: 8px; font-family: Consolas, monospace; opacity: 0.68; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; }
  </style></head><body>
    <div class="sec light">
      <h2>Origami Icon · 灵动版（Fluid v2）全部 ${V2_ICONS.length} 枚琉璃折面试点总览（浅色 Soft Ribbon）</h2>
      <p>独立并存体系（不覆盖线稿版）· 覆盖全部 10 项设置导航、目录树开合、大纲等腰 90° 折叠箭头（chevron-down / chevron-right）、侧栏双态与核心工作台 · 零 &lt;mask&gt; / 零滤镜</p>
      <div class="grid">${mkCells(cL, 'light')}</div>
    </div>
    <div class="sec dark">
      <h2>Origami Icon · 灵动版（Fluid v2）全部 ${V2_ICONS.length} 枚琉璃折面试点总览（深色 Soft Ribbon Dark）</h2>
      <p>暗色纸面自适应折面明度与冷暖高光 · 全部 180 组角色色对对比度 ≥ 3.11:1</p>
      <div class="grid">${mkCells(cD, 'dark')}</div>
    </div>
  </body></html>`;
  snapHtml(html, 'gallery-v2-glass', path.join(ROOT, 'assets', 'readme', 'gallery-v2-glass-matrix.png'), 1240, 770);
}

// 3. Dedicated Review QA Sheet 1: #157 Workspace vs Plain Folder (15/18/20/24 DIP, Modern & Bookshelf, Light/Dark, Glass/Outline/Monochrome)
{
  let u = 0;
  const cL = resolveTheme(themes['soft-ribbon'].light);
  const cD = resolveTheme(themes['soft-ribbon'].dark);
  const cML = resolveTheme(themes['mist-white'].light);
  const leg = (id, sz) => `<svg class="tx-icon" viewBox="0 0 24 24" width="${sz}" height="${sz}">${byId[id].innerSvg.replace(/__UID__/g, 'qa1-' + (++u))}</svg>`;
  const v2 = (id, c, sz, st, h = 0, a = 0) => renderV2(id, c, { uid: 'qa1v-' + (++u), size: sz, style: st, progress: h, value: a, flat: sz < 20 });

  const mkPanel = (mode, st, title) => {
    const c = mode === 'dark' ? cD : cL;
    const isDark = mode === 'dark';
    const isOut = st === 'outline';
    return `<div class="mock ${mode}" style="background:${c.paperSubtle};border-color:${c.hairline};color:${c.ink1}" data-style="${isOut ? 'outline' : 'duotone'}">
      <div class="m-hd">${title}</div>
      <div class="m-split">
        <div class="pane" style="background:${c.paper};border-color:${c.hairline}">
          <div class="p-hd" style="color:${c.muted}">现代布局 · Modern 侧栏（18/15 DIP）</div>
          <div class="row ws" style="background:${c.paperSubtle};border-color:${c.hairline}">
            ${v2('workspace-folder', c, 18, st, 0, 0)} <b>Texzi-Notes</b> <span class="pill" style="background:${c.activeBg};color:${c.accent}">工作区</span><span class="ch">▾</span>
          </div>
          <div class="row"><span class="ch">▾</span> ${v2('folder', c, 15, st, 0, 1)} <span>docs（展开）</span></div>
          <div class="row ind">${v2('markdown-doc', c, 15, st, 0, 0)} <span>DESIGN.md</span></div>
          <div class="row sel" style="background:${c.activeBg};color:${c.accent}"><span class="bar" style="background:${c.accent}"></span><span class="ch">▸</span> ${v2('folder', c, 15, st, 0, 0)} <b>notes（选中·折叠）</b></div>
          <div class="row"><span class="ch">▸</span> ${v2('folder', c, 15, st, 0, 0)} <span>archive（折叠）</span></div>
        </div>
        <div class="pane" style="background:${c.paper};border-color:${c.hairline}">
          <div class="p-hd" style="color:${c.muted}">书架布局 · Bookshelf 面板</div>
          <div class="row ws" style="background:${c.paperSubtle};border-color:${c.hairline}">
            ${v2('workspace-folder', c, 18, st, 0, 1)} <b>Texzi-Notes（展开）</b> <span class="pill" style="background:${c.activeBg};color:${c.accent}">工作区</span>
          </div>
          <div class="row">${v2('folder', c, 15, st, 0, 1)} <span>产品规划（展开）</span><span class="cnt" style="color:${c.muted}">3</span></div>
          <div class="row ind">${v2('markdown-doc', c, 15, st, 0, 0)} <span>v0.6.4 路线图.md</span></div>
          <div class="row sel" style="background:${c.activeBg};color:${c.accent}"><span class="bar" style="background:${c.accent}"></span>${v2('folder', c, 15, st, 0, 0)} <b>会议纪要（选中）</b><span class="cnt">5</span></div>
          <div class="row">${v2('folder', c, 15, st, 0, 0)} <span>草稿箱（折叠）</span><span class="cnt">${leg('folder-plus', 15)}</span></div>
        </div>
      </div>
    </div>`;
  };

  const sizeRows = [
    { label: '#18 灵动版·工作区（静止·独占折角）', fn: (c, sz, st) => v2('workspace-folder', c, sz, st, 0, 0) },
    { label: '#18 灵动版·工作区（悬停·露亮纸）', fn: (c, sz, st) => v2('workspace-folder', c, sz, st, 1, 0) },
    { label: '#18 灵动版·工作区（展开·抬纸）', fn: (c, sz, st) => v2('workspace-folder', c, sz, st, 0, 1) },
    { label: '#100 灵动版·普通目录（静止·空夹口）', fn: (c, sz, st) => v2('folder', c, sz, st, 0, 0) },
    { label: '#100 灵动版·普通目录（展开·空夹口）', fn: (c, sz, st) => v2('folder', c, sz, st, 0, 1) },
    { label: '#18 线稿版·工作区（原版零覆盖）', fn: (c, sz, st) => `<span data-style="${st === 'outline' ? 'outline' : 'duotone'}">${leg('workspace-folder', sz)}</span>` },
    { label: '#100 线稿版·普通目录（空夹口）', fn: (c, sz, st) => `<span data-style="${st === 'outline' ? 'outline' : 'duotone'}">${leg('folder', sz)}</span>` },
    { label: '#24 线稿版·打开文件夹（原版零覆盖）', fn: (c, sz, st) => `<span data-style="${st === 'outline' ? 'outline' : 'duotone'}">${leg('folder-open', sz)}</span>` },
  ].map(r => `
    <div class="srow">
      <div class="sn">${r.label}</div>
      <div class="grp light">${[15, 18, 20, 24].map(s => `<div class="sz">${r.fn(cL, s, 'glass')}<span>${s}</span></div>`).join('')}</div>
      <div class="grp mist">${[15, 18, 20, 24].map(s => `<div class="sz">${r.fn(cML, s, 'glass')}<span>${s}</span></div>`).join('')}</div>
      <div class="grp light">${[15, 18, 20, 24].map(s => `<div class="sz">${r.fn(cL, s, 'outline')}<span>${s}</span></div>`).join('')}</div>
      <div class="grp dark">${[15, 18, 20, 24].map(s => `<div class="sz">${r.fn(cD, s, 'glass')}<span>${s}</span></div>`).join('')}</div>
    </div>`).join('');

  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
    * { box-sizing: border-box; }
    body { margin: 0; padding: 16px; font-family: "Segoe UI Variable Text", "Microsoft YaHei UI", sans-serif; background: #F4F5FA; color: #181B25; }
    h1 { margin: 0 0 4px; font-size: 16px; }
    h2 { margin: 12px 0 6px; font-size: 13px; color: #2E3448; }
    .sub { font-size: 11.5px; color: #596276; margin: 0 0 10px; }
    .mgrid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .mock { border-radius: 12px; padding: 10px; border: 1px solid; }
    .m-hd { font-size: 11.5px; font-weight: 700; margin-bottom: 8px; }
    .m-split { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .pane { border-radius: 9px; padding: 7px; border: 1px solid; display: flex; flex-direction: column; gap: 3px; }
    .p-hd { font-size: 10px; font-weight: 600; margin-bottom: 3px; }
    .row { position: relative; display: flex; align-items: center; gap: 6px; padding: 5px 7px; border-radius: 6px; font-size: 11px; }
    .row.ws { border: 1px solid; margin-bottom: 2px; }
    .row.ind { padding-left: 22px; }
    .row.sel .bar { position: absolute; left: 0; top: 4px; bottom: 4px; width: 3px; border-radius: 99px; }
    .ch { font-size: 10px; opacity: 0.65; width: 9px; text-align: center; }
    .pill { font-size: 9px; font-weight: 650; padding: 1px 5px; border-radius: 4px; margin-left: auto; }
    .cnt { font-size: 10px; margin-left: auto; display: inline-grid; place-items: center; }
    .hdr { display: grid; grid-template-columns: 215px repeat(4, 1fr); gap: 8px; padding: 0 10px 4px; font-size: 10.5px; font-weight: 650; color: #596276; }
    .srow { display: grid; grid-template-columns: 215px repeat(4, 1fr); align-items: center; gap: 8px; background: #fff; border: 1px solid #dfe3f0; border-radius: 8px; padding: 6px 10px; margin-bottom: 5px; }
    .sn { font-size: 11.5px; font-weight: 650; }
    .grp { display: flex; align-items: flex-end; justify-content: space-around; gap: 6px; padding: 6px 8px; border-radius: 7px; }
    .grp.light { background: ${cL.paper}; border: 1px solid #e7eaf4; }
    .grp.mist { background: ${cML.paper}; border: 1px solid #e3e7ee; }
    .grp.dark { background: ${cD.paper}; border: 1px solid #262c3d; color: ${cD.ink1}; }
    .grp.dark .tx-icon, .mock.dark .tx-icon { --ic-stroke: ${cD.stroke}; --ic-accent: ${cD.accent}; --ic-wash: ${cD.wash}; --ic-paper: ${cD.paper}; }
    .sz { display: flex; flex-direction: column; align-items: center; gap: 2px; font-size: 9px; color: #667085; font-family: Consolas, monospace; }
    .grp.dark .sz { color: #9aa4b8; }
    ${motionCss}
    .tx-icon { --ic-stroke: ${cL.stroke}; --ic-accent: ${cL.accent}; --ic-wash: ${cL.wash}; --ic-paper: ${cL.paper}; --ic-sw: 1.85; }
  </style></head><body>
    <h1>Origami Icon v2 · #157 工作区入口 vs 普通目录 专项视觉 QA</h1>
    <p class="sub">首轮核心验收：#18 工作区独占 45° 折角与亮纸内页；#100 普通文件夹 / #24 打开文件夹 / #25 新建文件夹共用背板与底边基线、空夹口不带纸不带折角。</p>
    <h2>A. 现代布局 &amp; 书架布局实景并排对照（浅/深 × v2 琉璃折面 / 纯线性无色轮廓）</h2>
    <div class="mgrid">
      ${mkPanel('light', 'glass', '浅色 Light · v2 琉璃折面（柔光缎带）')}
      ${mkPanel('light', 'outline', '浅色 Light · 纯线性 Outline（无彩色剪影核验）')}
      ${mkPanel('dark', 'glass', '深色 Dark · v2 琉璃折面（柔光缎带）')}
      ${mkPanel('dark', 'outline', '深色 Dark · 纯线性 Outline（无彩色剪影核验）')}
    </div>
    <h2>B. 15 / 18 / 20 / 24 DIP 实尺光学线宽与盲测剪影矩阵（柔光缎带 · 素白微岚低彩度 · 纯线性 · 深色）</h2>
    <div class="hdr"><div>图标与姿态</div><div>Soft Ribbon · Glass</div><div>Mist White · 低彩度</div><div>Outline · 纯线性无标签</div><div>Soft Ribbon Dark · Glass</div></div>
    ${sizeRows}
  </body></html>`;
  snapHtml(html, 'v2-workspace-vs-folder-qa', path.join(QA_TMP, 'v2-workspace-vs-folder-qa.png'), 1240, 1200);
}

// 4. Dedicated Review QA Sheet 2: 21 v2 Pilots × 5x2 Matrix + #158 Settings Logs Peer Weight Alignment
{
  let u = 0;
  const cL = resolveTheme(themes['soft-ribbon'].light);
  const cD = resolveTheme(themes['soft-ribbon'].dark);
  const matrixRows = Object.entries(themes).flatMap(([tId, tObj]) => ['light', 'dark'].map(mode => {
    const t = tObj[mode];
    const c = resolveTheme(t);
    const cells = V2_ICONS.map(x => `<div class="mc">${renderV2(x.id, c, { uid: `m21-${++u}`, size: 22, style: 'glass' })}</div>`).join('');
    return `<div class="mrow ${mode}" style="background:${t.paper};border-color:${t.hairline};color:${t.ink1}">
      <div class="mlbl"><b>${tObj.name}</b> <span style="color:${t.muted}">${mode}</span></div>
      <div class="mcells">${cells}</div>
    </div>`;
  })).join('');

  const settingsPeers = ['settings-general', 'settings-editor', 'theme-palette', 'keyboard', 'settings-files', 'ui-language', 'settings-logs', 'update-download', 'bell-notice'];
  const peerRows = settingsPeers.map(id => {
    const ic = byId[id];
    const isV2 = V2_PILOT_IDS.has(id);
    const isNew = id === 'settings-logs';
    const renderOne = (c, sz, st) => isV2
      ? renderV2(id, c, { uid: `pr-${++u}`, size: sz, style: st, flat: sz < 20 })
      : `<span data-style="${st === 'outline' ? 'outline' : 'duotone'}"><svg class="tx-icon" viewBox="0 0 24 24" width="${sz}" height="${sz}">${ic.innerSvg.replace(/__UID__/g, 'prl-' + (++u))}</svg></span>`;
    return `<div class="prow ${isNew ? 'hi' : ''}">
      <div class="pn">#${String(ic.index).padStart(2, '0')} ${ic.zh} ${isNew ? '<span class="newt">NEW #158</span>' : isV2 ? '<span class="v2t">v2</span>' : '<span class="fbt">duotone</span>'}<br><code>${ic.id}</code></div>
      <div class="pgrp light">${[15, 16, 18, 20, 24].map(s => `<div class="sz">${renderOne(cL, s, 'glass')}<span>${s}</span></div>`).join('')}</div>
      <div class="pgrp light">${[15, 16, 18, 20, 24].map(s => `<div class="sz">${renderOne(cL, s, 'outline')}<span>${s}</span></div>`).join('')}</div>
      <div class="pgrp dark">${[15, 16, 18, 20, 24].map(s => `<div class="sz">${renderOne(cD, s, 'glass')}<span>${s}</span></div>`).join('')}</div>
    </div>`;
  }).join('');

  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
    * { box-sizing: border-box; }
    body { margin: 0; padding: 16px; font-family: "Segoe UI Variable Text", "Microsoft YaHei UI", sans-serif; background: #F4F5FA; color: #181B25; }
    h1 { margin: 0 0 4px; font-size: 16px; }
    h2 { margin: 12px 0 6px; font-size: 13px; color: #2E3448; }
    .sub { font-size: 11px; color: #596276; margin: 0 0 8px; }
    .mhdr { display: grid; grid-template-columns: 110px repeat(${V2_ICONS.length}, 1fr); gap: 2px; font-size: 7.5px; color: #596276; text-align: center; padding: 0 6px 4px; }
    .mrow { display: grid; grid-template-columns: 110px 1fr; align-items: center; gap: 6px; padding: 5px 6px; border-radius: 7px; border: 1px solid; margin-bottom: 4px; }
    .mlbl { font-size: 10px; white-space: nowrap; }
    .mcells { display: grid; grid-template-columns: repeat(${V2_ICONS.length}, 1fr); gap: 2px; }
    .mc { display: grid; place-items: center; }
    .phdr { display: grid; grid-template-columns: 205px repeat(3, 1fr); gap: 8px; padding: 0 10px 4px; font-size: 10.5px; font-weight: 650; color: #596276; }
    .prow { display: grid; grid-template-columns: 205px repeat(3, 1fr); align-items: center; gap: 8px; background: #fff; border: 1px solid #dfe3f0; border-radius: 8px; padding: 5px 10px; margin-bottom: 4px; }
    .prow.hi { border: 1.5px solid #5B50E6; background: #FAF9FF; }
    .pn { font-size: 11px; font-weight: 650; line-height: 1.3; }
    .pn code { font-size: 9.5px; font-weight: 400; color: #667085; }
    .newt { font-size: 8.5px; padding: 0 5px; border-radius: 99px; background: #5B50E6; color: #fff; margin-left: 3px; }
    .v2t { font-size: 8.5px; padding: 0 5px; border-radius: 99px; background: #ECEAFF; color: #473CCB; margin-left: 3px; }
    .fbt { font-size: 8.5px; padding: 0 5px; border-radius: 99px; background: #EEF0F6; color: #596276; margin-left: 3px; }
    .pgrp { display: flex; align-items: flex-end; justify-content: space-around; gap: 6px; padding: 5px 8px; border-radius: 7px; }
    .pgrp.light { background: ${cL.paper}; border: 1px solid #e7eaf4; }
    .pgrp.dark { background: ${cD.paper}; border: 1px solid #262c3d; color: ${cD.ink1}; }
    .pgrp.dark .tx-icon { --ic-stroke: ${cD.stroke}; --ic-accent: ${cD.accent}; --ic-wash: ${cD.wash}; --ic-paper: ${cD.paper}; }
    .sz { display: flex; flex-direction: column; align-items: center; gap: 2px; font-size: 8.5px; color: #667085; font-family: Consolas, monospace; }
    .pgrp.dark .sz { color: #9aa4b8; }
    ${motionCss}
    .tx-icon { --ic-stroke: ${cL.stroke}; --ic-accent: ${cL.accent}; --ic-wash: ${cL.wash}; --ic-paper: ${cL.paper}; --ic-sw: 1.85; }
  </style></head><body>
    <h1>Origami Icon v2 · 21 枚首批试点 5×2 主题矩阵 &amp; #158 应用日志设置分组齐平 QA</h1>
    <h2>A. 全部 21 枚 v2 试点 × 5 套官方主题明暗矩阵（22 DIP 工作台实色/渐变）</h2>
    <div class="mhdr"><div>主题</div>${V2_ICONS.map(x => `<div>${x.name}</div>`).join('')}</div>
    ${matrixRows}
    <h2>B. #158 设置页「应用日志」(#101 settings-logs) 与全量设置分组及通知对照（15 / 16 / 18 / 20 / 24 DIP）</h2>
    <div class="phdr"><div>设置分组图标</div><div>Light · v2 Glass / Duotone</div><div>Light · Outline 纯线性</div><div>Dark · v2 Glass / Duotone</div></div>
    ${peerRows}
  </body></html>`;
  snapHtml(html, 'v2-pilot-21-matrix-qa', path.join(QA_TMP, 'v2-pilot-21-matrix-qa.png'), 1280, 1180);
}

// 5. Dedicated Review QA Sheet 3: F118–F172 Opening Trajectory Comparison & Motion Keyframes
{
  let u = 0;
  const cL = resolveTheme(themes['soft-ribbon'].light);
  const pass1Hold = (161 - 119 + 1) * 1000 / 60;
  const fFrames = [118, 119, 121, 124, 129, 138, 161, 163, 172];
  const mkOpenRow = (id, label) => {
    const gain = id === 'workspace-folder' ? 0.82 : 0.76;
    const travel = id === 'workspace-folder' ? 6.82 : 6.25;
    const cells = fFrames.map(f => {
      const age = (f - 119 + 1) * 1000 / 60;
      const h = sample(id, age, pass1Hold, 2);
      const pct = (h * gain * travel / 18.05 * 100).toFixed(1);
      return `<div class="fcell">
        <div class="fbox">${renderV2(id, cL, { uid: `op-${++u}`, size: 42, progress: h, value: 0, style: 'glass' })}</div>
        <div class="fl">F${f}</div>
        <div class="fp">${pct}%</div>
      </div>`;
    }).join('');
    return `<div class="frow"><div class="rl">${label}</div><div class="fcells">${cells}</div></div>`;
  };

  // Rapid-sweep interruption strip (33 ms, 117 ms, 550 ms hold then leave)
  const sweepCells = [
    ['33ms 离开', sample('workspace-folder', 33, 33, 2)],
    ['+50ms 回收', sample('workspace-folder', 83, 33, 2)],
    ['117ms 离开', sample('workspace-folder', 117, 117, 2)],
    ['+80ms 回收', sample('workspace-folder', 197, 117, 2)],
    ['550ms 停留', sample('workspace-folder', 550, 550, 2)],
    ['+90ms 回收', sample('workspace-folder', 640, 550, 2)],
    ['+300ms 归零', sample('workspace-folder', 850, 550, 2)],
    ['真实展开 a=1', -1],
    ['展开态悬停', -2],
  ].map(([lbl, val]) => {
    const h = val === -1 ? 0 : val === -2 ? 1 : val;
    const a = val < 0 ? 1 : 0;
    return `<div class="fcell">
      <div class="fbox">${renderV2('workspace-folder', cL, { uid: `swp-${++u}`, size: 42, progress: h, value: a, style: 'glass' })}</div>
      <div class="fl">${lbl}</div>
      <div class="fp">${a ? `a=1, h=${h}` : `h=${(h * 100).toFixed(0)}%`}</div>
    </div>`;
  }).join('');

  // Key v2 pilot motion strips
  const pilotStrips = [
    { id: 'settings-logs', label: '#101 应用日志 (NEW · 270/195ms)', pts: [[0,0,'静止'], [0.35,0,'35%'], [0.7,0,'70%'], [1,0,'悬停终态'], [0.4,0,'回收40%'], [0,0,'归位']] },
    { id: 'settings-editor', label: '#97 编辑器设置 (落笔→短线)', pts: [[0,0,'静止'], [0.35,0,'落笔'], [0.7,0,'带出短线'], [1,0,'悬停终态'], [0.3,0,'先收线'], [0,0,'抬笔']] },
    { id: 'quote', label: '#44 引用块 (双引号交错)', pts: [[0,0,'静止'], [0.22,0,'左起'], [0.40,0,'右起'], [0.60,0,'交错'], [0.85,0,'回落'], [1,0,'对齐']] },
    { id: 'keyboard', label: '#81 快捷键 (键帽接力)', pts: [[0,0,'静止'], [0.18,0,'键1'], [0.32,0,'键2'], [0.48,0,'键3+空格'], [0.75,0,'空格沉槽'], [1,0,'终态']] },
    { id: 'task-checkbox', label: '#43 任务列表 (悬停不勾/提交绘勾)', pts: [[0,0,'静止'], [1,0,'悬停仅翻角'], [0,0.34,'提交短笔'], [0,0.72,'连出长笔'], [0,1,'已勾选'], [1,1,'已勾悬停']] },
    { id: 'lock-readonly', label: '#83 只读锁 (悬停不抬梁/提交解锁)', pts: [[0,0,'锁定'], [1,0,'悬停锁芯沉'], [0,0.45,'解锁中'], [0,1,'已解锁'], [1,1,'解锁悬停'], [0,0,'重锁']] },
  ].map(r => `<div class="frow"><div class="rl">${r.label}</div><div class="fcells">${r.pts.map(([h, a, lbl]) => `
    <div class="fcell">
      <div class="fbox">${renderV2(r.id, cL, { uid: `kp-${++u}`, size: 42, progress: h, value: a, style: 'glass' })}</div>
      <div class="fl">${lbl}</div>
    </div>`).join('')}</div></div>`).join('');

  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
    * { box-sizing: border-box; }
    body { margin: 0; padding: 16px; font-family: "Segoe UI Variable Text", "Microsoft YaHei UI", sans-serif; background: #F4F5FA; color: #181B25; }
    h1 { margin: 0 0 4px; font-size: 16px; }
    h2 { margin: 12px 0 6px; font-size: 13px; color: #2E3448; }
    .sub { font-size: 11px; color: #596276; margin: 0 0 8px; }
    .frow { display: flex; align-items: center; gap: 10px; background: #fff; border: 1px solid #dfe3f0; border-radius: 9px; padding: 7px 10px; margin-bottom: 6px; }
    .rl { width: 235px; font-size: 11.5px; font-weight: 650; flex-shrink: 0; }
    .fcells { display: flex; gap: 8px; flex-wrap: nowrap; }
    .fcell { display: flex; flex-direction: column; align-items: center; gap: 2px; width: 78px; }
    .fbox { width: 52px; height: 52px; border-radius: 8px; background: #F7F8FC; border: 1px solid #e3e6f2; display: grid; place-items: center; }
    .fl { font-size: 9.5px; font-weight: 600; color: #363D52; white-space: nowrap; }
    .fp { font-size: 9px; color: #5B50E6; font-family: Consolas, monospace; }
  </style></head><body>
    <h1>Origami Icon v2 · F118–F172 开夹轨迹、33/117/550 ms 快扫中断与关键试点逐帧 QA</h1>
    <h2>A. 同一条 Files 悬停输入（60 fps · F119 进入 / F162 移开）：v2 工作区 vs v2 普通目录</h2>
    ${mkOpenRow('workspace-folder', '#18 工作区 (v2 · 先开夹口再见亮纸)')}
    ${mkOpenRow('folder', '#100 普通目录 (v2 · 空夹口无内页)')}
    <div class="frow"><div class="rl">快扫中断 (33/117/550ms) &amp; 业务展开</div><div class="fcells">${sweepCells}</div></div>
    <h2>B. #101 应用日志 &amp; 首批重点试点可逆动效 / 状态守卫关键帧</h2>
    ${pilotStrips}
  </body></html>`;
  snapHtml(html, 'v2-opening-filmstrip-qa', path.join(QA_TMP, 'v2-opening-filmstrip-qa.png'), 1080, 960);
}

// 6. Capture dist/index.html views for BOTH editions (灵动版 Light/Dark + 线稿版 Light)
execFileSync(browser, [
  '--headless=new', '--disable-gpu', '--hide-scrollbars',
  '--window-size=1220,880', '--force-device-scale-factor=2',
  `--user-data-dir=${path.join(QA_TMP, 'prof-showcase-v2-light')}`,
  `--screenshot=${path.join(QA_TMP, 'showcase-v2-light.png')}`,
  'file:///' + path.join(DIST, 'index.html').replace(/\\/g, '/') + '?edition=fluid&style=glass&palette=soft-ribbon&mode=light',
], { stdio: 'pipe' });
console.log('Rendered:', path.join(QA_TMP, 'showcase-v2-light.png'));

execFileSync(browser, [
  '--headless=new', '--disable-gpu', '--hide-scrollbars',
  '--window-size=1220,880', '--force-device-scale-factor=2',
  `--user-data-dir=${path.join(QA_TMP, 'prof-showcase-line-light')}`,
  `--screenshot=${path.join(QA_TMP, 'showcase-line-light.png')}`,
  'file:///' + path.join(DIST, 'index.html').replace(/\\/g, '/') + '?edition=line&style=duotone&palette=soft-ribbon&mode=light',
], { stdio: 'pipe' });
console.log('Rendered:', path.join(QA_TMP, 'showcase-line-light.png'));

execFileSync(browser, [
  '--headless=new', '--disable-gpu', '--hide-scrollbars',
  '--window-size=1220,880', '--force-device-scale-factor=2',
  `--user-data-dir=${path.join(QA_TMP, 'prof-showcase-v2-dark')}`,
  `--screenshot=${path.join(QA_TMP, 'showcase-v2-dark.png')}`,
  'file:///' + path.join(DIST, 'index.html').replace(/\\/g, '/') + '?edition=fluid&style=glass&palette=indigo-sea&mode=dark',
], { stdio: 'pipe' });
console.log('Rendered:', path.join(QA_TMP, 'showcase-v2-dark.png'));

// 7. v0.7.0 Dedicated Review QA Specimens (4 required PNGs in .qa-tmp/, NEVER committed to Git)
const commandMap = JSON.parse(fs.readFileSync(path.join(ROOT, 'spec', 'command-icon-map.json'), 'utf8'));
{
  // 7a. #197 Command Palette Full 91-Command Coverage Matrix (16 DIP Light / Dark / Selected)
  let u = 0;
  const cL = resolveTheme(themes['soft-ribbon'].light);
  const cD = resolveTheme(themes['soft-ribbon'].dark);
  const mkIcon = (id, mode, sz = 16) => {
    const ic = byId[id];
    const p = palettes['soft-ribbon'][mode];
    const inner = (ic.staticInnerSvg ?? ic.innerSvg).replace(/__UID__/g, `cmd-${mode}-${++u}`);
    return `<svg class="tx-icon" viewBox="0 0 24 24" width="${sz}" height="${sz}" style="--ic-stroke:${p.stroke};--ic-accent:${p.accent};--ic-wash:${p.wash};--ic-paper:${p.paper};--ic-sw:1.85">${inner}</svg>`;
  };
  const rows = commandMap.commands.map((c, idx) => {
    const ic = byId[c.iconId];
    const sel = idx % 7 === 0;
    const badge = c.status === 'new' ? '<b class="bnew">NEW</b>' : c.status === 'new-shared' ? '<b class="bsh">SHR</b>' : '';
    return `<div class="crow ${sel ? 'sel' : ''}">
      <span class="n">${String(idx + 1).padStart(2, '0')}</span>
      <span class="ic-l">${mkIcon(c.iconId, 'light', 16)}</span>
      <span class="ic-d">${mkIcon(c.iconId, 'dark', 16)}</span>
      <span class="nm">${c.name} ${badge}</span>
      <span class="id">#${String(ic.index).padStart(3, '0')} ${c.iconId}</span>
    </div>`;
  }).join('');
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
    * { box-sizing: border-box; }
    body { margin: 0; padding: 14px; font-family: "Segoe UI Variable Text", "Microsoft YaHei UI", sans-serif; background: #F4F5FA; color: #181B25; }
    .hd { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 10px; }
    h1 { margin: 0; font-size: 15.5px; }
    .stat { font-size: 11px; color: #473CCB; font-weight: 650; }
    .grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 4px 8px; }
    .crow { display: grid; grid-template-columns: 20px 22px 22px 1fr auto; align-items: center; gap: 5px; padding: 3px 6px; border-radius: 6px; background: #FFFFFF; border: 1px solid #E3E6F2; font-size: 10.5px; }
    .crow.sel { background: #ECEAFF; border-color: #5B50E6; }
    .n { font-size: 9px; color: #7C859C; font-family: Consolas, monospace; }
    .ic-l { width: 22px; height: 22px; border-radius: 4px; background: ${cL.paper}; display: grid; place-items: center; border: 1px solid #E8EAF4; }
    .ic-d { width: 22px; height: 22px; border-radius: 4px; background: ${cD.paper}; display: grid; place-items: center; border: 1px solid #2A3142; }
    .nm { font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .id { font-size: 8.5px; color: #667085; font-family: Consolas, monospace; white-space: nowrap; }
    .bnew { font-size: 7.5px; padding: 0 3px; border-radius: 3px; background: #5B50E6; color: #fff; margin-left: 2px; }
    .bsh { font-size: 7.5px; padding: 0 3px; border-radius: 3px; background: #0E7C66; color: #fff; margin-left: 2px; }
    ${motionCss}
  </style></head><body data-style="duotone">
    <div class="hd">
      <h1>#197 统一命令面板全量 ${commandMap.totalVisibleCommands} 条可见命令专用图标覆盖矩阵（16 DIP · 浅色 / 深色 / 选中态）</h1>
      <span class="stat">覆盖率 ${commandMap.mappedCommands}/${commandMap.totalVisibleCommands} (${commandMap.coveragePercent}%) · ${commandMap.distinctIconsUsed} 枚独立图标（复用 ${commandMap.reusedExistingIcons} + 新增 ${commandMap.newDedicatedIcons} · 共享仅 ${commandMap.sharedGroups.length} 组）· 零 source-mode 占位</span>
    </div>
    <div class="grid">${rows}</div>
  </body></html>`;
  snapHtml(html, 'v070-197-command-palette-qa', path.join(QA_TMP, 'v070-197-command-palette-qa.png'), 1360, 1140);
}

{
  // 7b. #196 Blitz Bolt Rest State Clean Verification (Enlarged 96px + 16/20 DIP · Light & Dark · Fluid/Duotone/Outline)
  let u = 0;
  const cL = resolveTheme(themes['soft-ribbon'].light);
  const cD = resolveTheme(themes['soft-ribbon'].dark);
  const pL = palettes['soft-ribbon'].light;
  const pD = palettes['soft-ribbon'].dark;
  const lineSvg = (style, mode, sz) => {
    const p = mode === 'dark' ? pD : pL;
    const raw = fs.readFileSync(path.join(DIST, 'static', style, 'blitz-bolt.svg'), 'utf8')
      .replace(/width="24" height="24"/, `width="${sz}" height="${sz}"`);
    return `<span style="color:${p.stroke};--ic-stroke:${p.stroke};--ic-accent:${p.accent};--ic-wash:${p.wash};--ic-paper:${p.paper};display:inline-flex">${raw}</span>`;
  };
  const v2Svg = (mode, sz, h = 0) => renderV2('blitz-bolt', mode === 'dark' ? cD : cL, { uid: `bb-${mode}-${++u}`, size: sz, progress: h, value: 0, style: 'glass', display: sz >= 32, flat: sz < 20 });
  const cell = (title, dark, big, s20, s16) => `<div class="card ${dark ? 'dk' : 'lt'}">
    <div class="t">${title}</div>
    <div class="big"><div class="gridbg"></div>${big}</div>
    <div class="mini"><span>20 DIP ${s20}</span><span>16 DIP ${s16}</span></div>
  </div>`;
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
    * { box-sizing: border-box; }
    body { margin: 0; padding: 16px; font-family: "Segoe UI Variable Text", "Microsoft YaHei UI", sans-serif; background: #F4F5FA; color: #181B25; }
    h1 { margin: 0 0 4px; font-size: 16px; }
    p { margin: 0 0 12px; font-size: 11.5px; color: #596276; }
    .row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-bottom: 10px; }
    .card { border-radius: 12px; padding: 12px; border: 1px solid #dfe3f0; display: flex; flex-direction: column; align-items: center; gap: 8px; }
    .card.lt { background: ${cL.paper}; }
    .card.dk { background: ${cD.paper}; color: ${cD.ink1}; border-color: #2b3246; }
    .t { font-size: 11.5px; font-weight: 650; }
    .big { position: relative; width: 108px; height: 108px; border-radius: 10px; display: grid; place-items: center; border: 1px dashed rgba(91,80,230,0.35); }
    .big::before { content: ''; position: absolute; left: 50%; top: 0; bottom: 0; width: 1px; background: rgba(235,64,92,0.35); }
    .big::after { content: ''; position: absolute; top: 50%; left: 0; right: 0; height: 1px; background: rgba(235,64,92,0.35); }
    .mini { display: flex; gap: 14px; align-items: center; font-size: 10.5px; font-family: Consolas, monospace; opacity: 0.85; }
    .mini span { display: inline-flex; align-items: center; gap: 5px; }
  </style></head><body>
    <h1>#196 闪写（#04 blitz-bolt）静止态纯净闪电轮廓核验（放大 96px 十字基准 + 20 / 16 DIP 实尺）</h1>
    <p>验证灵动版（Glass）、线稿版双色（Duotone）、线稿版纯线性（Outline）在静止态（h=0）均已彻底移除右下角孤立圆点/笔迹，仅保留水平居中（cx=12.0）纯净闪电轮廓；第四列对照灵动版悬停态（h=1）速写笔迹。</p>
    <div class="row">
      ${cell('Light · 灵动版 Glass (静止 h=0)', false, v2Svg('light', 96, 0), v2Svg('light', 20, 0), v2Svg('light', 16, 0))}
      ${cell('Light · 线稿版 Duotone (静止)', false, lineSvg('duotone', 'light', 96), lineSvg('duotone', 'light', 20), lineSvg('duotone', 'light', 16))}
      ${cell('Light · 线稿版 Outline (静止)', false, lineSvg('outline', 'light', 96), lineSvg('outline', 'light', 20), lineSvg('outline', 'light', 16))}
      ${cell('Light · 灵动版悬停态 (h=1 仅悬停出现)', false, v2Svg('light', 96, 1), v2Svg('light', 20, 1), v2Svg('light', 16, 1))}
    </div>
    <div class="row">
      ${cell('Dark · 灵动版 Glass (静止 h=0)', true, v2Svg('dark', 96, 0), v2Svg('dark', 20, 0), v2Svg('dark', 16, 0))}
      ${cell('Dark · 线稿版 Duotone (静止)', true, lineSvg('duotone', 'dark', 96), lineSvg('duotone', 'dark', 20), lineSvg('duotone', 'dark', 16))}
      ${cell('Dark · 线稿版 Outline (静止)', true, lineSvg('outline', 'dark', 96), lineSvg('outline', 'dark', 20), lineSvg('outline', 'dark', 16))}
      ${cell('Dark · 灵动版悬停态 (h=1 仅悬停出现)', true, v2Svg('dark', 96, 1), v2Svg('dark', 20, 1), v2Svg('dark', 16, 1))}
    </div>
  </body></html>`;
  snapHtml(html, 'v070-196-blitz-bolt-qa', path.join(QA_TMP, 'v070-196-blitz-bolt-qa.png'), 1120, 540);
}

{
  // 7c. #192 Explorer Folder Closed (#100) <-> Open (#24) <-> Workspace (#18) Side-by-Side Parity QA
  let u = 0;
  const cL = resolveTheme(themes['soft-ribbon'].light);
  const cD = resolveTheme(themes['soft-ribbon'].dark);
  const pL = palettes['soft-ribbon'].light;
  const pD = palettes['soft-ribbon'].dark;
  const lineSvg = (id, style, mode, sz) => {
    const p = mode === 'dark' ? pD : pL;
    const raw = fs.readFileSync(path.join(DIST, 'static', style, `${id}.svg`), 'utf8')
      .replace(/width="24" height="24"/, `width="${sz}" height="${sz}"`);
    return `<span style="color:${p.stroke};--ic-stroke:${p.stroke};--ic-accent:${p.accent};--ic-wash:${p.wash};--ic-paper:${p.paper};display:inline-flex">${raw}</span>`;
  };
  const v2Svg = (id, mode, sz) => renderV2(id, mode === 'dark' ? cD : cL, { uid: `fp-${id}-${mode}-${++u}`, size: sz, progress: 0, value: 0, style: 'glass', display: sz >= 32, flat: sz < 20 });
  const sizes = [15, 16, 18, 24, 48];
  const mkRow = (label, mode, kind) => {
    const dark = mode === 'dark';
    const tri = sz => ['folder', 'folder-open', 'workspace-folder'].map(id => {
      const g = kind === 'glass' ? v2Svg(id, mode, sz) : lineSvg(id, kind, mode, sz);
      return `<div class="it">${g}</div>`;
    }).join('');
    return `<div class="r ${dark ? 'dk' : 'lt'}">
      <div class="rl">${label}</div>
      ${sizes.map(sz => `<div class="grp"><div class="sz">${sz} DIP</div><div class="tri">${tri(sz)}</div></div>`).join('')}
    </div>`;
  };
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
    * { box-sizing: border-box; }
    body { margin: 0; padding: 16px; font-family: "Segoe UI Variable Text", "Microsoft YaHei UI", sans-serif; background: #F4F5FA; color: #181B25; }
    h1 { margin: 0 0 4px; font-size: 16px; }
    p { margin: 0 0 12px; font-size: 11.5px; color: #596276; }
    .r { display: grid; grid-template-columns: 185px repeat(5, 1fr); align-items: center; gap: 8px; padding: 9px 12px; border-radius: 10px; border: 1px solid #dfe3f0; margin-bottom: 8px; }
    .r.lt { background: ${cL.paper}; }
    .r.dk { background: ${cD.paper}; color: ${cD.ink1}; border-color: #2b3246; }
    .rl { font-size: 11.5px; font-weight: 650; }
    .grp { display: flex; flex-direction: column; align-items: center; gap: 5px; }
    .sz { font-size: 9.5px; opacity: 0.72; font-family: Consolas, monospace; }
    .tri { display: flex; align-items: center; gap: 10px; border-bottom: 1px dashed rgba(235,64,92,0.45); padding: 2px 6px 3px; }
    .it { display: grid; place-items: center; }
    .tree { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 10px; }
    .tbox { border-radius: 10px; padding: 10px 14px; border: 1px solid #dfe3f0; font-size: 12.5px; }
    .tbox.lt { background: ${cL.paper}; }
    .tbox.dk { background: ${cD.paper}; color: ${cD.ink1}; border-color: #2b3246; }
    .trow { display: flex; align-items: center; gap: 7px; padding: 4px 6px; border-radius: 6px; }
    .trow.ind { padding-left: 22px; }
    .trow.act { background: rgba(91,80,230,0.12); font-weight: 600; }
  </style></head><body>
    <h1>#192 资源管理器目录折叠 / 展开同源成对核验（#100 folder ↔ #24 folder-open ↔ #18 workspace-folder）</h1>
    <p>每组三枚从左至右依次为：<strong>#100 folder（闭合空夹）</strong> · <strong>#24 folder-open（展开空夹 · 新增灵动版）</strong> · <strong>#18 workspace-folder（工作区独占折角+纸页）</strong>，红虚线为底边基线核验线。</p>
    ${mkRow('Light · 灵动版 Fluid Glass', 'light', 'glass')}
    ${mkRow('Dark · 灵动版 Fluid Glass', 'dark', 'glass')}
    ${mkRow('Light · 线稿版 Duotone', 'light', 'duotone')}
    ${mkRow('Dark · 线稿版 Duotone', 'dark', 'duotone')}
    ${mkRow('Light · 线稿版 Outline', 'light', 'outline')}
    <div class="tree">
      <div class="tbox lt">
        <div class="trow">${v2Svg('workspace-folder', 'light', 16)} <strong>texzi-notes（工作区入口 #18）</strong></div>
        <div class="trow act">${v2Svg('folder-open', 'light', 16)} docs（已展开目录 #24 · 灵动版同源零跳变）</div>
        <div class="trow ind">${v2Svg('markdown-doc', 'light', 15)} README.md</div>
        <div class="trow">${v2Svg('folder', 'light', 16)} drafts（折叠目录 #100 · 灵动版空夹口）</div>
      </div>
      <div class="tbox dk">
        <div class="trow">${v2Svg('workspace-folder', 'dark', 16)} <strong>texzi-notes（工作区入口 #18）</strong></div>
        <div class="trow act">${v2Svg('folder-open', 'dark', 16)} docs（已展开目录 #24 · 灵动版同源零跳变）</div>
        <div class="trow ind">${v2Svg('markdown-doc', 'dark', 15)} README.md</div>
        <div class="trow">${v2Svg('folder', 'dark', 16)} drafts（折叠目录 #100 · 灵动版空夹口）</div>
      </div>
    </div>
  </body></html>`;
  snapHtml(html, 'v070-192-folder-pair-qa', path.join(QA_TMP, 'v070-192-folder-pair-qa.png'), 1180, 680);
}

{
  // 7d. #187 (Fig 6) + #198 Settings Nav 10-Item Vertical Optical Alignment & Slot Proof + #195 Sidebar Toggle Dual-State
  let u = 0;
  const cL = resolveTheme(themes['soft-ribbon'].light);
  const cD = resolveTheme(themes['soft-ribbon'].dark);
  const pL = palettes['soft-ribbon'].light;
  const pD = palettes['soft-ribbon'].dark;
  const settingsNav = [
    ['settings-general', '常用', '#96 · 新增灵动'],
    ['settings-editor', '编辑器', '#97 · 居中校准'],
    ['theme-palette', '外观', '#80 · 对称色扇'],
    ['settings-files', '文件与恢复', '#98 · 新增灵动'],
    ['folder', '文件夹 (#198)', '#100 · 复用去重'],
    ['markdown-doc', 'Markdown', '#32 · 居中校准'],
    ['layout-switch', '窗口与标签', '#09 · 新增灵动'],
    ['keyboard', '快捷键', '#81 · 均宽校准'],
    ['settings-logs', '应用日志', '#101 · 居中校准'],
    ['update-download', '关于与更新', '#92 · 新增灵动'],
  ];
  const lineSvg = (id, style, mode, sz) => {
    const p = mode === 'dark' ? pD : pL;
    const raw = fs.readFileSync(path.join(DIST, 'static', style, `${id}.svg`), 'utf8')
      .replace(/width="24" height="24"/, `width="${sz}" height="${sz}"`);
    return `<span style="color:${p.stroke};--ic-stroke:${p.stroke};--ic-accent:${p.accent};--ic-wash:${p.wash};--ic-paper:${p.paper};display:inline-flex">${raw}</span>`;
  };
  const v2Svg = (id, mode, sz, a = 0) => renderV2(id, mode === 'dark' ? cD : cL, { uid: `sn-${id}-${mode}-${++u}`, size: sz, progress: 0, value: a, style: 'glass', display: sz >= 32, flat: sz < 20 });
  const mkNavCol = (title, mode, kind) => {
    const dark = mode === 'dark';
    const items = settingsNav.map(([id, label, note], i) => {
      const g = kind === 'glass' ? v2Svg(id, mode, 16) : lineSvg(id, kind, mode, 16);
      return `<div class="nav-item ${i === 4 ? 'hi' : ''}">
        <span class="slot">${g}</span>
        <span class="nlbl">${label}</span>
        <span class="nnote">${note}</span>
      </div>`;
    }).join('');
    return `<div class="col ${dark ? 'dk' : 'lt'}">
      <div class="chd">${title}</div>
      <div class="nav-list"><div class="axis"></div>${items}</div>
    </div>`;
  };
  const sbPair = (title, mode, kind) => {
    const dark = mode === 'dark';
    const p = dark ? pD : pL;
    const openG = sz => kind === 'glass'
      ? v2Svg('sidebar-toggle', mode, sz, 0)
      : `<svg class="tx-icon" viewBox="0 0 24 24" width="${sz}" height="${sz}" style="--ic-stroke:${p.stroke};--ic-accent:${p.accent};--ic-wash:${p.wash};--ic-paper:${p.paper};--ic-sw:1.85">${byId['sidebar-toggle'].innerSvg.replace(/__UID__/g, `sbo-${++u}`)}</svg>`;
    const colG = sz => kind === 'glass'
      ? v2Svg('sidebar-toggle', mode, sz, 1)
      : `<svg class="tx-icon tx-trigger is-active" viewBox="0 0 24 24" width="${sz}" height="${sz}" style="--ic-stroke:${p.stroke};--ic-accent:${p.accent};--ic-wash:${p.wash};--ic-paper:${p.paper};--ic-sw:1.85">${byId['sidebar-toggle'].innerSvg.replace(/__UID__/g, `sbc-${++u}`)}</svg>`;
    return `<div class="sbcard ${dark ? 'dk' : 'lt'}" data-style="${kind === 'outline' ? 'outline' : 'duotone'}">
      <div class="chd">${title}</div>
      <div class="sbrow"><span>展开态 (a=0 · ‹)</span>${[16, 18, 24].map(sz => `<span class="sbsz">${openG(sz)}<i>${sz}</i></span>`).join('')}</div>
      <div class="sbrow"><span>收起态 (a=1 · ›)</span>${[16, 18, 24].map(sz => `<span class="sbsz">${colG(sz)}<i>${sz}</i></span>`).join('')}</div>
    </div>`;
  };
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
    * { box-sizing: border-box; }
    body { margin: 0; padding: 16px; font-family: "Segoe UI Variable Text", "Microsoft YaHei UI", sans-serif; background: #F4F5FA; color: #181B25; }
    h1 { margin: 0 0 4px; font-size: 16px; }
    h2 { margin: 14px 0 8px; font-size: 13.5px; color: #2E3448; }
    p { margin: 0 0 10px; font-size: 11px; color: #596276; }
    .cols { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
    .col, .sbcard { border-radius: 12px; padding: 10px 12px; border: 1px solid #dfe3f0; }
    .col.lt, .sbcard.lt { background: ${cL.paper}; }
    .col.dk, .sbcard.dk { background: ${cD.paper}; color: ${cD.ink1}; border-color: #2b3246; }
    .chd { font-size: 11.5px; font-weight: 700; margin-bottom: 8px; }
    .nav-list { position: relative; display: flex; flex-direction: column; gap: 3px; }
    .axis { position: absolute; left: 17px; top: 0; bottom: 0; width: 1px; background: rgba(235,64,92,0.55); pointer-events: none; z-index: 2; }
    .nav-item { display: flex; align-items: center; gap: 9px; padding: 5px 8px; border-radius: 7px; font-size: 12px; }
    .nav-item.hi { background: rgba(91,80,230,0.12); font-weight: 650; }
    .slot { width: 18px; height: 18px; display: grid; place-items: center; border: 1px dashed rgba(91,80,230,0.28); border-radius: 3px; flex-shrink: 0; }
    .nlbl { flex: 1; white-space: nowrap; }
    .nnote { font-size: 9px; opacity: 0.65; font-family: Consolas, monospace; white-space: nowrap; }
    .sbgrid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
    .sbrow { display: flex; align-items: center; justify-content: space-between; gap: 6px; padding: 5px 0; font-size: 11px; border-top: 1px solid rgba(128,128,128,0.16); }
    .sbsz { display: inline-flex; flex-direction: column; align-items: center; gap: 2px; }
    .sbsz i { font-style: normal; font-size: 8.5px; opacity: 0.65; font-family: Consolas, monospace; }
    ${motionCss}
  </style></head><body>
    <h1>#187（图 6）设置页全量 10 项导航垂直光学居中与均宽槽位核验 + #198「文件夹」分组 + #195 侧栏双态</h1>
    <p>红色纵轴贯穿所有 10 项设置导航 18×18 槽位中线（cx=12.0）：全部 10 项现已 100% 支持灵动版（Fluid Glass），消除原图 6 混用跳变与外观色扇左偏。</p>
    <div class="cols">
      ${mkNavCol('Light · 灵动版 Fluid Glass (16 DIP)', 'light', 'glass')}
      ${mkNavCol('Dark · 灵动版 Fluid Glass (16 DIP)', 'dark', 'glass')}
      ${mkNavCol('Light · 线稿版 Duotone (16 DIP)', 'light', 'duotone')}
      ${mkNavCol('Light · 线稿版 Outline (16 DIP)', 'light', 'outline')}
    </div>
    <h2>#195 展开 / 收起侧栏（#08 sidebar-toggle）双态明确性核验（16 / 18 / 24 DIP · 展开 ‹ vs 收起 ›）</h2>
    <div class="sbgrid">
      ${sbPair('Light · 灵动版 Fluid', 'light', 'glass')}
      ${sbPair('Dark · 灵动版 Fluid', 'dark', 'glass')}
      ${sbPair('Light · 线稿版 Duotone', 'light', 'duotone')}
      ${sbPair('Light · 线稿版 Outline', 'light', 'outline')}
    </div>
  </body></html>`;
  snapHtml(html, 'v070-187-198-195-settings-sidebar-qa', path.join(QA_TMP, 'v070-187-198-195-settings-sidebar-qa.png'), 1280, 680);
}

// 8. v0.7.2 Dedicated Review QA Specimens (2 required PNGs in .qa-tmp/, NEVER committed to Git)
{
  // 8a. #257 Outline Chevron Before/After Enlarged Crosshair + H1-H4 Hierarchy Alignment Proof
  let u = 0;
  const cL = resolveTheme(themes['soft-ribbon'].light);
  const cD = resolveTheme(themes['soft-ribbon'].dark);
  const pL = palettes['soft-ribbon'].light;
  const pD = palettes['soft-ribbon'].dark;
  const oldDown = `<svg viewBox="0 0 24 24" width="96" height="96" fill="none"><path d="M6.2 9.2 L12.0 15.2 L17.8 9.2" stroke="#D94B5A" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const oldRight = `<svg viewBox="0 0 24 24" width="96" height="96" fill="none"><path d="M9.2 6.2 L15.2 12.0 L9.2 17.8" stroke="#D94B5A" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const newDown = (sz, dark) => {
    const p = dark ? pD : pL;
    const raw = fs.readFileSync(path.join(DIST, 'static/duotone/chevron-down.svg'), 'utf8').replace(/width="24" height="24"/, `width="${sz}" height="${sz}"`);
    return `<span style="color:${p.stroke};--ic-stroke:${p.stroke};--ic-accent:${p.accent};--ic-wash:${p.wash};--ic-paper:${p.paper};display:inline-flex">${raw}</span>`;
  };
  const newRight = (sz, dark) => {
    const p = dark ? pD : pL;
    const raw = fs.readFileSync(path.join(DIST, 'static/duotone/chevron-right.svg'), 'utf8').replace(/width="24" height="24"/, `width="${sz}" height="${sz}"`);
    return `<span style="color:${p.stroke};--ic-stroke:${p.stroke};--ic-accent:${p.accent};--ic-wash:${p.wash};--ic-paper:${p.paper};display:inline-flex">${raw}</span>`;
  };
  const v2Chev = (id, sz, dark, a = 0) => renderV2(id, dark ? cD : cL, { uid: `c257-${id}-${++u}`, size: sz, progress: 0, value: a, style: 'glass', display: sz >= 32, flat: sz < 20 });

  const mkOutlineMock = (title, dark, styleKind) => {
    const ic = (down, sz) => styleKind === 'glass'
      ? v2Chev(down ? 'chevron-down' : 'chevron-right', sz, dark, 0)
      : (down ? newDown(sz, dark) : newRight(sz, dark));
    const rows = [
      { lvl: 0, fs: 15, fw: 700, chev: 'down', sz: 14, text: '测试反馈（H1 一级标题）', act: false },
      { lvl: 1, fs: 13.5, fw: 650, chev: 'down', sz: 14, text: 'bug（H2 选中章节）', act: true },
      { lvl: 2, fs: 12.5, fw: 500, chev: 'right', sz: 14, text: '折叠箭头与标题对齐（H3 已折叠）', act: false },
      { lvl: 2, fs: 12.5, fw: 500, chev: 'none', sz: 14, text: '长标题多层级视觉居中验收条目（H3 叶子）', act: false },
      { lvl: 1, fs: 13.5, fw: 600, chev: 'right', sz: 14, text: '功能（H2 已折叠）', act: false },
      { lvl: 3, fs: 12, fw: 500, chev: 'none', sz: 12, text: '四级深层嵌套标题（H4 · 12 DIP 校验）', act: false },
    ];
    return `<div class="omock ${dark ? 'dk' : 'lt'}">
      <div class="ohd">${title}</div>
      ${rows.map(r => `<div class="orow ${r.act ? 'act' : ''}" style="padding-left:${8 + r.lvl * 14}px">
        <span class="oslot">${r.chev === 'down' ? ic(true, r.sz) : r.chev === 'right' ? ic(false, r.sz) : ''}</span>
        <span class="otxt" style="font-size:${r.fs}px;font-weight:${r.fw}">${r.text}</span>
      </div>`).join('')}
    </div>`;
  };

  const sizes = [12, 14, 16, 20];
  const sizeStrip = (dark) => sizes.map(sz => `<div class="scell">
    <div class="spair">${v2Chev('chevron-right', sz, dark, 0)}${v2Chev('chevron-down', sz, dark, 0)}</div>
    <span>${sz} DIP</span>
  </div>`).join('');

  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
    * { box-sizing: border-box; }
    body { margin: 0; padding: 16px; font-family: "Segoe UI Variable Text", "Microsoft YaHei UI", sans-serif; background: #F4F5FA; color: #181B25; }
    h1 { margin: 0 0 4px; font-size: 16px; }
    h2 { margin: 12px 0 8px; font-size: 13px; color: #2E3448; }
    p { margin: 0 0 10px; font-size: 11px; color: #596276; }
    .top { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
    .bcard { background: #fff; border: 1px solid #dfe3f0; border-radius: 11px; padding: 10px; display: flex; flex-direction: column; align-items: center; gap: 6px; }
    .bcard.ok { border-color: #5B50E6; background: #FAF9FF; }
    .bt { font-size: 11px; font-weight: 700; text-align: center; }
    .bmeta { font-size: 9.5px; color: #596276; font-family: Consolas, monospace; text-align: center; }
    .loupe { position: relative; width: 108px; height: 108px; border-radius: 10px; background: #F7F8FC; border: 1px dashed rgba(91,80,230,0.35); display: grid; place-items: center; }
    .loupe::before { content: ''; position: absolute; left: 50%; top: 0; bottom: 0; width: 1px; background: rgba(235,64,92,0.55); }
    .loupe::after { content: ''; position: absolute; top: 50%; left: 0; right: 0; height: 1px; background: rgba(235,64,92,0.55); }
    .mid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px; }
    .omock { border-radius: 12px; padding: 10px 12px; border: 1px solid #dfe3f0; }
    .omock.lt { background: ${cL.paper}; }
    .omock.dk { background: ${cD.paper}; color: ${cD.ink1}; border-color: #2b3246; }
    .ohd { font-size: 11px; font-weight: 700; margin-bottom: 8px; opacity: 0.85; }
    .orow { position: relative; display: flex; align-items: center; gap: 6px; height: 28px; border-radius: 6px; padding-right: 8px; }
    .orow::after { content: ''; position: absolute; left: 0; right: 0; top: 50%; height: 1px; background: rgba(235,64,92,0.16); pointer-events: none; }
    .orow.act { background: rgba(91,80,230,0.13); border-left: 2.5px solid #5B50E6; }
    .oslot { width: 16px; height: 16px; display: grid; place-items: center; flex-shrink: 0; }
    .otxt { line-height: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .strips { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 10px; }
    .strip { border-radius: 10px; padding: 8px 14px; border: 1px solid #dfe3f0; display: flex; align-items: center; justify-content: space-between; }
    .strip.lt { background: ${cL.paper}; }
    .strip.dk { background: ${cD.paper}; color: ${cD.ink1}; border-color: #2b3246; }
    .scell { display: flex; flex-direction: column; align-items: center; gap: 4px; font-size: 9.5px; font-family: Consolas, monospace; opacity: 0.8; }
    .spair { display: flex; align-items: center; gap: 8px; }
  </style></head><body>
    <h1>#257 大纲折叠箭头重绘前后放大十字准星 &amp; H1–H4 多层级居中对齐核验（#22 chevron-down / #23 chevron-right）</h1>
    <p>彻底修正原 88.06° 非直角与 +0.2u 重心偏移：新版双态共用严格 90.00° 等腰直角几何（d=5.5u，臂长 7.78u），视觉与几何重心严锁 (12.0, 12.0)，#23 顺转 +90° 与 #22 像素重合。</p>
    <div class="top">
      <div class="bcard"><div class="bt">重绘前 · #22 展开 (非直角+偏移)</div><div class="loupe">${oldDown}</div><div class="bmeta">dx=5.8 dy=6.0 (88.06°)<br>cy=12.20 (+0.20u 偏下)</div></div>
      <div class="bcard"><div class="bt">重绘前 · #23 折叠 (非直角+偏移)</div><div class="loupe">${oldRight}</div><div class="bmeta">dx=6.0 dy=5.8 (88.06°)<br>cx=12.20 (+0.20u 偏右)</div></div>
      <div class="bcard ok"><div class="bt">重绘后 · #22 展开 (等腰 90° 居中)</div><div class="loupe">${newDown(96, false)}</div><div class="bmeta">M6.5 9.25 L12 14.75 L17.5 9.25<br>90.00° · cx=12.00 cy=12.00</div></div>
      <div class="bcard ok"><div class="bt">重绘后 · #23 折叠 (等腰 90° 居中)</div><div class="loupe">${newRight(96, false)}</div><div class="bmeta">M9.25 6.5 L14.75 12 L9.25 17.5<br>90.00° · +90° 精确重合 #22</div></div>
    </div>
    <h2>大纲实景模拟（红微线贯穿每行垂直中轴，验收 H1–H4 不同字号与嵌套深度居中对齐）</h2>
    <div class="mid">
      ${mkOutlineMock('Light · 灵动版 Fluid (14 / 12 DIP)', false, 'glass')}
      ${mkOutlineMock('Dark · 灵动版 Fluid (14 / 12 DIP)', true, 'glass')}
      ${mkOutlineMock('Light · 线稿版 Duotone (14 / 12 DIP)', false, 'duotone')}
    </div>
    <div class="strips">
      <div class="strip lt"><b style="font-size:11px">Light 实尺核验 (› / ⌄)</b>${sizeStrip(false)}</div>
      <div class="strip dk"><b style="font-size:11px">Dark 实尺核验 (› / ⌄)</b>${sizeStrip(true)}</div>
    </div>
  </body></html>`;
  snapHtml(html, 'v072-257-chevron-qa', path.join(QA_TMP, 'v072-257-chevron-qa.png'), 1180, 680);
}

{
  // 8b. #207 / #206 / #205 New Command Icons (16/20/32 DIP Light & Dark + Motion Keyframes + Peer Distinction)
  let u = 0;
  const cL = resolveTheme(themes['soft-ribbon'].light);
  const cD = resolveTheme(themes['soft-ribbon'].dark);
  const pL = palettes['soft-ribbon'].light;
  const pD = palettes['soft-ribbon'].dark;
  const newDefs = [
    { id: 'compare-docs', issue: '#207', cmd: 'texzi.compare.open', peerId: 'split-view', peerNote: '对比 #12 普通分屏' },
    { id: 'blitz-collect', issue: '#206', cmd: 'texzi.blitz.collect', peerId: 'blitz-bolt', peerNote: '对比 #04 独立闪写' },
    { id: 'search-to-doc', issue: '#205', cmd: 'texzi.find.openResultsAsDocument', peerId: 'search-folder', peerNote: '对比 #129 目录查找' },
  ];
  const mkSvg = (id, mode, style, sz, ms = 0) => {
    const p = mode === 'dark' ? pD : pL;
    const inner = byId[id].innerSvg.replace(/__UID__/g, `v72-${id}-${++u}`);
    const cls = ms === 0 ? 'tx-trigger' : 'tx-trigger is-playing paused';
    const st = ms === 0 ? '' : `--t:-${ms}ms;`;
    return `<span class="${cls}" data-style="${style}" style="${st}display:inline-flex"><svg class="tx-icon" viewBox="0 0 24 24" width="${sz}" height="${sz}" style="--ic-stroke:${p.stroke};--ic-accent:${p.accent};--ic-wash:${p.wash};--ic-paper:${p.paper};--ic-sw:1.85;--ic-speed:1">${inner}</svg></span>`;
  };
  const times = [0, 140, 280, 420, 580];
  const cards = newDefs.map(d => {
    const ic = byId[d.id];
    const peer = byId[d.peerId];
    return `<div class="row">
      <div class="meta">
        <div class="tag">${d.issue} · #${ic.index}</div>
        <div class="zh">${ic.zh}</div>
        <div class="id">${d.id} · ${d.cmd}</div>
        <div class="mot">${ic.motion}</div>
      </div>
      <div class="spec lt">
        <div class="lbl">Light · Duotone / Outline</div>
        <div class="szs">
          <span>${mkSvg(d.id, 'light', 'duotone', 16)}<i>16</i></span>
          <span>${mkSvg(d.id, 'light', 'duotone', 20)}<i>20</i></span>
          <span>${mkSvg(d.id, 'light', 'duotone', 32)}<i>32</i></span>
          <span class="sep">${mkSvg(d.id, 'light', 'outline', 20)}<i>Out</i></span>
          <span class="peer">${mkSvg(d.peerId, 'light', 'duotone', 20)}<i>${peer.zh}</i></span>
        </div>
      </div>
      <div class="spec dk">
        <div class="lbl">Dark · Duotone / Outline</div>
        <div class="szs">
          <span>${mkSvg(d.id, 'dark', 'duotone', 16)}<i>16</i></span>
          <span>${mkSvg(d.id, 'dark', 'duotone', 20)}<i>20</i></span>
          <span>${mkSvg(d.id, 'dark', 'duotone', 32)}<i>32</i></span>
          <span class="sep">${mkSvg(d.id, 'dark', 'outline', 20)}<i>Out</i></span>
          <span class="peer">${mkSvg(d.peerId, 'dark', 'duotone', 20)}<i>${peer.zh}</i></span>
        </div>
      </div>
      <div class="kf">
        <div class="lbl">悬停动效逐帧 (0 → 580ms)</div>
        <div class="kfs">${times.map(ms => `<span>${mkSvg(d.id, 'light', 'duotone', 30, ms)}<i>${ms}ms</i></span>`).join('')}</div>
      </div>
    </div>`;
  }).join('');

  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
    * { box-sizing: border-box; }
    body { margin: 0; padding: 16px; font-family: "Segoe UI Variable Text", "Microsoft YaHei UI", sans-serif; background: #F4F5FA; color: #181B25; }
    h1 { margin: 0 0 4px; font-size: 16px; }
    p { margin: 0 0 12px; font-size: 11px; color: #596276; }
    .row { display: grid; grid-template-columns: 245px 250px 250px 1fr; gap: 10px; background: #fff; border: 1px solid #dfe3f0; border-radius: 12px; padding: 11px 12px; margin-bottom: 10px; align-items: center; }
    .tag { display: inline-block; font-size: 10px; font-weight: 700; padding: 1px 7px; border-radius: 99px; background: #ECEAFF; color: #473CCB; margin-bottom: 4px; }
    .zh { font-size: 14px; font-weight: 700; }
    .id { font-size: 9.5px; color: #667085; font-family: Consolas, monospace; margin: 2px 0 5px; }
    .mot { font-size: 10.5px; color: #363D52; line-height: 1.4; }
    .spec, .kf { border-radius: 9px; padding: 8px 10px; border: 1px solid #e3e6f2; }
    .spec.lt, .kf { background: ${cL.paper}; }
    .spec.dk { background: ${cD.paper}; color: ${cD.ink1}; border-color: #2b3246; }
    .lbl { font-size: 10px; font-weight: 650; opacity: 0.78; margin-bottom: 7px; }
    .szs, .kfs { display: flex; align-items: flex-end; justify-content: space-around; gap: 6px; }
    .szs > span, .kfs > span { display: flex; flex-direction: column; align-items: center; gap: 4px; }
    .szs i, .kfs i { font-style: normal; font-size: 8.5px; font-family: Consolas, monospace; opacity: 0.72; white-space: nowrap; }
    .sep { padding-left: 8px; border-left: 1px dashed rgba(128,128,128,0.3); }
    .peer { padding-left: 8px; border-left: 1px dashed rgba(91,80,230,0.35); }
    ${motionCss}
    .paused .tx-icon * { animation-delay: var(--t) !important; animation-play-state: paused !important; }
  </style></head><body>
    <h1>v0.7.2 三大新功能专用命令图标 QA（#147 主动比较文稿 · #148 整理到闪写 · #149 搜索结果打开为文档）</h1>
    <p>覆盖 16 / 20 / 32 DIP 浅深色双色与纯线性，附同类语义对照（#12 分屏 / #04 闪写 / #129 目录查找）及 0–580ms 悬停动效逐帧核验。</p>
    ${cards}
  </body></html>`;
  snapHtml(html, 'v072-new-commands-qa', path.join(QA_TMP, 'v072-new-commands-qa.png'), 1240, 560);
}

console.log('All Origami Icon v2 QA checks & visual specimen renders passed!');
