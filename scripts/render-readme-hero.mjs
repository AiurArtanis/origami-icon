#!/usr/bin/env node
/**
 * Generates GitHub-safe Light & Dark README Hero Covers for Origami Icon v2
 *   - Concept: Origami Glass v2 24x24 Keyline Specimen Sheet (Daylight Vellum vs. Midnight Drafting Lightbox)
 *   - Evidence: Real v2 parametric glass artwork from src/v2-art.mjs + exact 101-icon / 21-pilot / 3-style / 5x2 counts
 *   - GitHub constraints: zero <script>, zero <foreignObject>, zero remote fonts, scoped CSS, full-contrast frame 0
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { ALL_ICONS } from '../src/icons/index.mjs';
import { icons as V2_ICONS, render as renderV2, resolve as resolveTheme } from '../src/v2-art.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'assets', 'readme');
const PREVIEW_DIR = path.join(ROOT, '.readme-preview');
fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(PREVIEW_DIR, { recursive: true });

const themes = JSON.parse(fs.readFileSync(path.join(ROOT, 'spec', 'themes.json'), 'utf8'));

function buildHeroSvg(mode) {
  const dark = mode === 'dark';
  const c = resolveTheme(themes['soft-ribbon'][mode]);
  const T = dark ? {
    bg0: '#16192A', bg1: '#181E35', bg2: '#13222E',
    outerBorder: '#343D5C',
    card: '#1B2133', cardAlt: '#22293F', cardBorder: '#333D5C',
    foldFace: '#2C3554',
    ink1: '#F2F5FC', ink2: '#C3CCE0', muted: '#95A1BC',
    accent: '#A29AFF',
    gridLine: 'rgba(162,154,255,0.18)', keyGuide: 'rgba(162,154,255,0.48)',
    rule: '#2E3754', badgeBg: '#262D4A', badgeText: '#CFC9FF',
    ribbon0: '#F2C2B0', ribbon1: '#AAA0FF', ribbon2: '#A6C5FA',
    swatches: ['#9B92FF', '#74A9FF', '#8CC9AC', '#EC7D9E', '#B8CBE0'],
    shadow: 'rgba(0,0,0,0.45)',
  } : {
    bg0: '#FCF0EF', bg1: '#EFEFFF', bg2: '#EAF8F6',
    outerBorder: '#D8DCF0',
    card: '#FCFCFE', cardAlt: '#F3F5FC', cardBorder: '#D5DAF0',
    foldFace: '#ECEAFD',
    ink1: '#151824', ink2: '#42495E', muted: '#576077',
    accent: '#5B50E6',
    gridLine: 'rgba(91,80,230,0.13)', keyGuide: 'rgba(91,80,230,0.40)',
    rule: '#DFE3F2', badgeBg: '#ECEAFF', badgeText: '#473CCB',
    ribbon0: '#E6B09D', ribbon1: '#8E84EB', ribbon2: '#8EB2EC',
    swatches: ['#5B50E6', '#2552B8', '#356B52', '#8F1D48', '#394B61'],
    shadow: 'rgba(26,32,60,0.09)',
  };

  // 24x24 keyline blueprint loupe (x=648, y=68, size=240 -> 10px per grid unit)
  const gx = 648, gy = 68, gs = 240, step = 10;
  let gridLines = '';
  for (let i = 1; i < 24; i++) {
    const isMajor = i % 4 === 0;
    const op = isMajor ? 1 : 0.45;
    gridLines += `<line x1="${gx + i * step}" y1="${gy}" x2="${gx + i * step}" y2="${gy + gs}" stroke="${T.gridLine}" stroke-width="${isMajor ? 1.1 : 0.7}" opacity="${op}" />`;
    gridLines += `<line x1="${gx}" y1="${gy + i * step}" x2="${gx + gs}" y2="${gy + i * step}" stroke="${T.gridLine}" stroke-width="${isMajor ? 1.1 : 0.7}" opacity="${op}" />`;
  }

  // Real v2 Origami Glass workspace-folder opening pose (F129 peak preview: flap opened revealing bright sheet!)
  const heroInner = renderV2('workspace-folder', c, { uid: `hero-ws-${mode}`, size: 48, progress: 0.85, value: 0, style: 'glass', display: true, raw: true });

  // 6 real v2 specimen cells (top row: Glass v2, bottom row: Duotone / Outline)
  const topSpec = [
    { id: 'search', lbl: 'search', st: 'glass', disp: true },
    { id: 'settings', lbl: 'settings', st: 'glass', disp: true },
    { id: 'settings-logs', lbl: 'logs', st: 'glass', disp: true },
  ];
  const botSpec = [
    { id: 'folder', lbl: 'folder', st: 'duotone', disp: false },
    { id: 'markdown-doc', lbl: 'doc', st: 'outline', disp: false },
    { id: 'command', lbl: 'cmd', st: 'outline', disp: false },
  ];
  const specCells = [
    ...topSpec.map((it, col) => ({ ...it, col, row: 0 })),
    ...botSpec.map((it, col) => ({ ...it, col, row: 1 })),
  ].map(({ id, lbl, st, disp, col, row }) => {
    const cx = 924 + col * 98;
    const cy = row === 0 ? 110 : 258;
    const inner = renderV2(id, c, { uid: `hs-${mode}-${row}-${col}`, size: disp ? 48 : 24, progress: 0, value: 0, style: st, display: disp, raw: true });
    return `
      <g transform="translate(${cx}, ${cy})">
        <rect x="0" y="0" width="88" height="94" rx="12" fill="${T.card}" stroke="${T.cardBorder}" stroke-width="1.3" />
        <svg x="23" y="13" width="42" height="42" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round">
          ${inner}
        </svg>
        <text x="44" y="78" text-anchor="middle" font-family="ui-monospace, 'Cascadia Mono', Consolas, monospace" font-size="14" font-weight="600" fill="${T.muted}">${lbl}</text>
      </g>`;
  }).join('\n');

  const swatchDots = T.swatches.map((hex, i) =>
    `<circle cx="${82 + i * 28}" cy="462" r="8.5" fill="${hex}" stroke="${T.card}" stroke-width="2" />`
  ).join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 540" width="1280" height="540" role="img" aria-label="Origami Icon v2 — Texzi ${ALL_ICONS.length}-icon Origami Glass keyline specimen (${mode})">
  <title>Origami Icon v2 · Texzi 折纸琉璃图标系统 (${ALL_ICONS.length} Icons · ${V2_ICONS.length} v2 Pilots · ${mode})</title>
  <defs>
    <linearGradient id="bg-wash-${mode}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${T.bg0}" />
      <stop offset="52%" stop-color="${T.bg1}" />
      <stop offset="100%" stop-color="${T.bg2}" />
    </linearGradient>
    <linearGradient id="ribbon-${mode}" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${T.ribbon0}" />
      <stop offset="50%" stop-color="${T.ribbon1}" />
      <stop offset="100%" stop-color="${T.ribbon2}" />
    </linearGradient>
    <clipPath id="sheet-clip-${mode}">
      <path d="M24 24 H1196 L1256 84 V504 C1256 510.6 1250.6 516 1244 516 H36 C29.4 516 24 510.6 24 504 Z" />
    </clipPath>
    <filter id="card-shadow-${mode}" x="-4%" y="-4%" width="108%" height="112%">
      <feDropShadow dx="0" dy="8" stdDeviation="10" flood-color="${T.shadow}" />
    </filter>
  </defs>

  <rect x="1" y="1" width="1278" height="538" rx="22" fill="url(#bg-wash-${mode})" stroke="${T.outerBorder}" stroke-width="2" />

  <g filter="url(#card-shadow-${mode})">
    <path d="M36 24 H1196 L1256 84 V504 C1256 510.6 1250.6 516 1244 516 H36 C29.4 516 24 510.6 24 504 V36 C24 29.4 29.4 24 36 24 Z"
          fill="${T.card}" stroke="${T.cardBorder}" stroke-width="1.5" />
    <rect x="24" y="24" width="1172" height="5" fill="url(#ribbon-${mode})" clip-path="url(#sheet-clip-${mode})" />
    <path d="M1196 24 V74 C1196 79.5 1200.5 84 1206 84 H1256 Z" fill="${T.foldFace}" stroke="${T.cardBorder}" stroke-width="1.5" stroke-linejoin="round" />
    <path d="M1196 24 L1256 84" stroke="${T.keyGuide}" stroke-width="1.2" stroke-dasharray="4 4" />
  </g>

  <rect x="72" y="68" width="310" height="36" rx="18" fill="${T.badgeBg}" />
  <circle cx="94" cy="86" r="5" fill="${T.accent}" />
  <text x="110" y="92" font-family="ui-monospace, 'Cascadia Mono', Consolas, monospace" font-size="16" font-weight="700" fill="${T.badgeText}">TEXZI DESIGN SYSTEM · V2.0</text>

  <text x="68" y="202" font-family="'Segoe UI Variable Display', 'Segoe UI', -apple-system, BlinkMacSystemFont, Helvetica, Arial, sans-serif" font-size="84" font-weight="800" letter-spacing="-2.5" fill="${T.ink1}">origami-icon</text>
  <text x="72" y="254" font-family="'Segoe UI Variable Text', 'Microsoft YaHei UI', 'PingFang SC', sans-serif" font-size="28" font-weight="600" fill="${T.ink2}">折纸琉璃 v2 · 琉璃折面与可逆动效图标系统</text>
  <text x="72" y="294" font-family="'Segoe UI Variable Text', 'Segoe UI', -apple-system, sans-serif" font-size="19" fill="${T.muted}">24×24 keyline · glass / duotone / outline · reversible motion</text>

  <line x1="72" y1="330" x2="594" y2="330" stroke="${T.rule}" stroke-width="1.5" />

  <g transform="translate(72, 356)">
    <text x="0" y="26" font-family="ui-monospace, 'Cascadia Mono', Consolas, monospace" font-size="32" font-weight="700" fill="${T.ink1}">${ALL_ICONS.length}</text>
    <text x="0" y="54" font-family="'Segoe UI Variable Text', 'Microsoft YaHei UI', sans-serif" font-size="18" fill="${T.muted}">全量原型图标</text>

    <text x="148" y="26" font-family="ui-monospace, 'Cascadia Mono', Consolas, monospace" font-size="32" font-weight="700" fill="${T.accent}">${V2_ICONS.length}</text>
    <text x="148" y="54" font-family="'Segoe UI Variable Text', 'Microsoft YaHei UI', sans-serif" font-size="18" fill="${T.muted}">v2 琉璃试点</text>

    <text x="300" y="26" font-family="ui-monospace, 'Cascadia Mono', Consolas, monospace" font-size="32" font-weight="700" fill="${T.ink1}">3</text>
    <text x="300" y="54" font-family="'Segoe UI Variable Text', 'Microsoft YaHei UI', sans-serif" font-size="18" fill="${T.muted}">折面/双色/线性</text>

    <text x="452" y="26" font-family="ui-monospace, 'Cascadia Mono', Consolas, monospace" font-size="32" font-weight="700" fill="${T.ink1}">5×2</text>
    <text x="452" y="54" font-family="'Segoe UI Variable Text', 'Microsoft YaHei UI', sans-serif" font-size="18" fill="${T.muted}">主题角色色</text>
  </g>

  <g>
    ${swatchDots}
    <text x="232" y="468" font-family="ui-monospace, 'Cascadia Mono', Consolas, monospace" font-size="16" font-weight="600" fill="${T.muted}">GLASS 1.58 / 1.16 / 0.88 · MIT</text>
  </g>

  <g>
    <rect x="${gx}" y="${gy}" width="${gs}" height="${gs}" rx="18" fill="${T.cardAlt}" stroke="${T.cardBorder}" stroke-width="1.5" />
    ${gridLines}
    <rect x="${gx + 20}" y="${gy + 20}" width="200" height="200" rx="16" fill="none" stroke="${T.keyGuide}" stroke-width="1.4" stroke-dasharray="6 4" />
    <circle cx="${gx + 120}" cy="${gy + 120}" r="100" fill="none" stroke="${T.keyGuide}" stroke-width="1.1" stroke-dasharray="4 4" />
    <line x1="${gx + 20}" y1="${gy + 220}" x2="${gx + 220}" y2="${gy + 20}" stroke="${T.keyGuide}" stroke-width="1.1" stroke-dasharray="3 5" />

    <svg x="${gx}" y="${gy}" width="${gs}" height="${gs}" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round">
      ${heroInner}
    </svg>

    <rect x="${gx}" y="328" width="${gs}" height="150" rx="14" fill="${T.cardAlt}" stroke="${T.cardBorder}" stroke-width="1.3" />
    <text x="${gx + 18}" y="360" font-family="ui-monospace, 'Cascadia Mono', Consolas, monospace" font-size="15" font-weight="700" fill="${T.accent}">V2 GLASS SPECIMEN</text>
    <text x="${gx + 18}" y="392" font-family="'Segoe UI Variable Text', 'Microsoft YaHei UI', sans-serif" font-size="19" font-weight="700" fill="${T.ink1}">先开夹口 · 再见纸页</text>
    <text x="${gx + 18}" y="424" font-family="ui-monospace, 'Cascadia Mono', Consolas, monospace" font-size="15" fill="${T.muted}">zero mask · NSH solid</text>
    <text x="${gx + 18}" y="452" font-family="ui-monospace, 'Cascadia Mono', Consolas, monospace" font-size="15" fill="${T.muted}">0 ms gate · reversible</text>
  </g>

  <g>
    <text x="924" y="92" font-family="ui-monospace, 'Cascadia Mono', Consolas, monospace" font-size="15.5" font-weight="700" fill="${T.accent}">STYLE 01 · GLASS 琉璃折面</text>
    <text x="924" y="240" font-family="ui-monospace, 'Cascadia Mono', Consolas, monospace" font-size="15.5" font-weight="700" fill="${T.ink2}">STYLE 02/03 · DUO / OUT</text>
    ${specCells}

    <rect x="924" y="376" width="284" height="102" rx="14" fill="${T.cardAlt}" stroke="${T.cardBorder}" stroke-width="1.3" />
    <text x="944" y="406" font-family="ui-monospace, 'Cascadia Mono', Consolas, monospace" font-size="15" font-weight="700" fill="${T.muted}">CONTRAST &amp; COVERAGE</text>
    <text x="944" y="438" font-family="'Segoe UI Variable Text', 'Microsoft YaHei UI', sans-serif" font-size="19" font-weight="700" fill="${T.ink1}">Texzi v0.6.4 · 101 枚</text>
    <text x="944" y="464" font-family="ui-monospace, 'Cascadia Mono', Consolas, monospace" font-size="15" font-weight="600" fill="${T.accent}">180 pairs min ≥ 3.11:1</text>
  </g>
</svg>\n`;
}

const lightPath = path.join(OUT_DIR, 'hero-light.svg');
const darkPath = path.join(OUT_DIR, 'hero-dark.svg');
fs.writeFileSync(lightPath, buildHeroSvg('light'), 'utf8');
fs.writeFileSync(darkPath, buildHeroSvg('dark'), 'utf8');
console.log('Wrote v2 hero covers:', lightPath, darkPath);

const browser = [
  process.env.CHROME,
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
].find(p => p && fs.existsSync(p));

if (browser) {
  const lightUrl = 'file:///' + lightPath.replace(/\\/g, '/');
  const darkUrl = 'file:///' + darkPath.replace(/\\/g, '/');
  const checkHtml = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
    body { margin: 0; padding: 20px; font-family: "Segoe UI", sans-serif; background: #e8ebf2; }
    .row { display: flex; gap: 20px; margin-bottom: 20px; align-items: flex-start; }
    .frame { padding: 18px; border-radius: 12px; }
    .gh-light { background: #ffffff; color: #1f2328; border: 1px solid #d0d7de; }
    .gh-dark { background: #0d1117; color: #e6edf3; border: 1px solid #30363d; }
    .lbl { font-size: 12px; font-weight: 600; margin-bottom: 10px; opacity: 0.75; }
    .desk { width: 830px; }
    .mob { width: 360px; }
    img { width: 100%; height: auto; display: block; }
  </style></head><body>
    <div class="row">
      <div class="frame gh-light"><div class="lbl">GitHub Light · 830px Desktop (Origami Icon v2)</div><div class="desk"><img src="${lightUrl}" /></div></div>
      <div class="frame gh-light"><div class="lbl">GitHub Light · 360px Mobile (Origami Icon v2)</div><div class="mob"><img src="${lightUrl}" /></div></div>
    </div>
    <div class="row">
      <div class="frame gh-dark"><div class="lbl">GitHub Dark (#0d1117) · 830px Desktop (Origami Icon v2)</div><div class="desk"><img src="${darkUrl}" /></div></div>
      <div class="frame gh-dark"><div class="lbl">GitHub Dark (#0d1117) · 360px Mobile (Origami Icon v2)</div><div class="mob"><img src="${darkUrl}" /></div></div>
    </div>
  </body></html>`;
  const h = path.join(PREVIEW_DIR, 'hero-github-check-v2.html');
  const p = path.join(PREVIEW_DIR, 'hero-github-check-v2.png');
  fs.writeFileSync(h, checkHtml, 'utf8');
  execFileSync(browser, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars',
    '--window-size=1320,900', '--force-device-scale-factor=2',
    `--user-data-dir=${path.join(PREVIEW_DIR, 'edge-prof-v2')}`,
    `--screenshot=${p}`,
    'file:///' + h.replace(/\\/g, '/'),
  ], { stdio: 'pipe' });
  console.log('Rendered GitHub v2 hero check PNG:', p);
}
