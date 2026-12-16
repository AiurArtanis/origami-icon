#!/usr/bin/env node
/**
 * Automated QA Check & Headless Visual Contact Sheet Generator for Origami Icon v2 (101 icons, 21 v2 pilots)
 */
import fs from 'node:fs';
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
  execFileSync(browser, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars',
    `--window-size=${width},${height}`, '--force-device-scale-factor=2',
    `--user-data-dir=${path.join(QA_TMP, `prof-${name}`)}`,
    `--screenshot=${outPng}`,
    'file:///' + htmlPath.replace(/\\/g, '/'),
  ], { stdio: 'pipe' });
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
      <p>原版 #01–#99 零覆盖完整保留 + #100 普通文件夹 / #101 应用日志 · 24×24 Keyline · Stroke 1.85 · Soft Ribbon (${mode}) · 角标「灵动」表示同步提供灵动版</p>
      <div class="grid">${cells}</div>
    </div>
  </body></html>`;
  snapHtml(html, `sheet-${mode}-${style}`, outPng, 1280, 1060);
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
    .grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 8px; }
    .tile { display: flex; flex-direction: column; align-items: center; gap: 3px; padding: 10px 6px 8px; border-radius: 10px; border: 1px solid; }
    .tile.light { background: ${cL.paperSubtle}; border-color: ${cL.hairline}; }
    .tile.dark { background: ${cD.paperSubtle}; border-color: ${cD.hairline}; }
    .nm { font-size: 11px; font-weight: 650; }
    .id { font-size: 9px; font-family: Consolas, monospace; opacity: 0.68; }
  </style></head><body>
    <div class="sec light">
      <h2>Origami Icon · 灵动版（Fluid v2）首批 21 枚琉璃折面试点总览（浅色 Soft Ribbon）</h2>
      <p>独立并存体系（不覆盖线稿版）· 20 枚设计包试点 + #101 settings-logs（应用日志）· 零 &lt;mask&gt; / 零滤镜</p>
      <div class="grid">${mkCells(cL, 'light')}</div>
    </div>
    <div class="sec dark">
      <h2>Origami Icon · 灵动版（Fluid v2）首批 21 枚琉璃折面试点总览（深色 Soft Ribbon Dark）</h2>
      <p>暗色纸面自适应折面明度与冷暖高光 · 全部 180 组角色色对对比度 ≥ 3.11:1</p>
      <div class="grid">${mkCells(cD, 'dark')}</div>
    </div>
  </body></html>`;
  snapHtml(html, 'gallery-v2-glass', path.join(ROOT, 'assets', 'readme', 'gallery-v2-glass-matrix.png'), 1120, 770);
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
    .mhdr { display: grid; grid-template-columns: 120px repeat(21, 1fr); gap: 3px; font-size: 8px; color: #596276; text-align: center; padding: 0 8px 4px; }
    .mrow { display: grid; grid-template-columns: 120px 1fr; align-items: center; gap: 6px; padding: 5px 8px; border-radius: 7px; border: 1px solid; margin-bottom: 4px; }
    .mlbl { font-size: 10.5px; white-space: nowrap; }
    .mcells { display: grid; grid-template-columns: repeat(21, 1fr); gap: 3px; }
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

console.log('All Origami Icon v2 QA checks & visual specimen renders passed!');
