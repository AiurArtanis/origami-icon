#!/usr/bin/env node
/**
 * Generates GitHub-safe Light & Dark README Hero Covers for origami-icon (V2 — post visual QA)
 * Following beauty-readme craft principles:
 *   - Concept: Origami Glass 24x24 Keyline Specimen Sheet (Daylight Vellum vs. Midnight Drafting Lightbox)
 *   - Evidence: Real SVG paths from src/icons/classics.mjs + exact 84-icon / 5x2-palette counts
 *   - GitHub constraints: zero <script>, zero <foreignObject>, zero remote fonts, scoped CSS, full-contrast frame 0
 *   - Renders 830px desktop + 360px mobile previews via <img> on real GitHub light (#ffffff) & dark (#0d1117) backdrops
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { ALL_ICONS } from '../src/icons/index.mjs';
import { CLASSICS_ICONS } from '../src/icons/classics.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'assets', 'readme');
const PREVIEW_DIR = path.join(ROOT, '.readme-preview');
fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(PREVIEW_DIR, { recursive: true });

function cleanIconInner(icon, { outline = false, uid }) {
  let s = icon.innerSvg.replace(/__UID__/g, uid);
  s = s.replace(/<path class="tx-bold-heavy"[^>]*\/>/g, '');
  s = s.replace(/<[^>]*class="[^"]*\btx-lay-(side-wash|pill-side|line-side)\b[^"]*"[^>]*\/>/g, '');
  if (outline) {
    s = s.replace(/<[^>]*class="[^"]*\b(tx-wash|tx-wash-stroke|tx-dogear-fill|tx-table-cell-bg)\b[^"]*"[^>]*\/>/g, '');
  }
  return s.trim();
}

function buildHeroSvg(mode) {
  const dark = mode === 'dark';
  const scope = `hero-${mode}`;
  const T = dark ? {
    // Midnight Illuminated Drafting Lightbox (reinterpreted dark scene, crisp on GitHub #0d1117)
    bg0: '#16192A', bg1: '#181E35', bg2: '#13222E',
    outerBorder: '#343D5C',
    card: '#1B2133', cardAlt: '#22293F', cardBorder: '#333D5C',
    foldFace: '#2C3554',
    ink1: '#F2F5FC', ink2: '#C3CCE0', muted: '#95A1BC',
    stroke: '#E8EDF8', accent: '#A29AFF',
    wash: '#383264', paper: '#1B2133',
    gridLine: 'rgba(162,154,255,0.18)', keyGuide: 'rgba(162,154,255,0.48)',
    rule: '#2E3754', badgeBg: '#262D4A', badgeText: '#CFC9FF',
    ribbon0: '#F2C2B0', ribbon1: '#AAA0FF', ribbon2: '#A6C5FA',
    swatches: ['#9B92FF', '#74A9FF', '#8CC9AC', '#EC7D9E', '#B8CBE0'],
    shadow: 'rgba(0,0,0,0.45)',
  } : {
    // Daylight Folded Vellum Studio (Texzi Soft Ribbon)
    bg0: '#FCF0EF', bg1: '#EFEFFF', bg2: '#EAF8F6',
    outerBorder: '#D8DCF0',
    card: '#FCFCFE', cardAlt: '#F3F5FC', cardBorder: '#D5DAF0',
    foldFace: '#ECEAFD',
    ink1: '#151824', ink2: '#42495E', muted: '#576077',
    stroke: '#262B3D', accent: '#5B50E6',
    wash: '#D8D1FF', paper: '#FCFCFE',
    gridLine: 'rgba(91,80,230,0.13)', keyGuide: 'rgba(91,80,230,0.40)',
    rule: '#DFE3F2', badgeBg: '#ECEAFF', badgeText: '#473CCB',
    ribbon0: '#E6B09D', ribbon1: '#8E84EB', ribbon2: '#8EB2EC',
    swatches: ['#5B50E6', '#2552B8', '#356B52', '#8F1D48', '#394B61'],
    shadow: 'rgba(26,32,60,0.09)',
  };

  const duoIds = ['bold', 'refresh', 'search'];
  const outIds = ['split-view', 'markdown-doc', 'settings'];
  const byId = Object.fromEntries(CLASSICS_ICONS.map(ic => [ic.id, ic]));
  const heroIcon = byId['workspace-folder'];

  // 24x24 keyline blueprint loupe (x=648, y=68, size=240 -> 10px per grid unit)
  const gx = 648, gy = 68, gs = 240, step = 10;
  let gridLines = '';
  for (let i = 1; i < 24; i++) {
    const isMajor = i % 4 === 0;
    const op = isMajor ? 1 : 0.45;
    gridLines += `<line x1="${gx + i * step}" y1="${gy}" x2="${gx + i * step}" y2="${gy + gs}" stroke="${T.gridLine}" stroke-width="${isMajor ? 1.1 : 0.7}" opacity="${op}" />`;
    gridLines += `<line x1="${gx}" y1="${gy + i * step}" x2="${gx + gs}" y2="${gy + i * step}" stroke="${T.gridLine}" stroke-width="${isMajor ? 1.1 : 0.7}" opacity="${op}" />`;
  }

  // 6 real specimen cells (right side: x=924..1216)
  const specCells = [
    ...duoIds.map((id, idx) => ({ ic: byId[id], col: idx, row: 0, outline: false })),
    ...outIds.map((id, idx) => ({ ic: byId[id], col: idx, row: 1, outline: true })),
  ].map(({ ic, col, row, outline }) => {
    const cx = 924 + col * 98;
    const cy = row === 0 ? 110 : 258;
    const cls = outline ? `${scope}-out` : `${scope}-duo`;
    return `
      <g transform="translate(${cx}, ${cy})">
        <rect x="0" y="0" width="88" height="94" rx="12" fill="${T.card}" stroke="${T.cardBorder}" stroke-width="1.3" />
        <svg x="23" y="13" width="42" height="42" viewBox="0 0 24 24" class="${cls}">
          ${cleanIconInner(ic, { outline, uid: `h-${mode}-${ic.id}` })}
        </svg>
        <text x="44" y="78" text-anchor="middle" font-family="ui-monospace, 'Cascadia Mono', Consolas, monospace" font-size="14" font-weight="600" fill="${T.muted}">${ic.id.split('-')[0]}</text>
      </g>`;
  }).join('\n');

  const swatchDots = T.swatches.map((hex, i) =>
    `<circle cx="${82 + i * 28}" cy="462" r="8.5" fill="${hex}" stroke="${T.card}" stroke-width="2" />`
  ).join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 540" width="1280" height="540" role="img" aria-label="Origami Icon — Texzi ${ALL_ICONS.length}-icon Origami Glass keyline specimen (${mode})">
  <title>Origami Icon · Texzi 折纸琉璃图标系统 (${ALL_ICONS.length} Icons · ${mode})</title>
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
  <style>
    .${scope}-duo .tx-stroke { fill: none; stroke: ${T.stroke}; stroke-width: 1.85; stroke-linecap: round; stroke-linejoin: round; }
    .${scope}-duo .tx-stroke-dot { fill: ${T.stroke}; stroke: none; }
    .${scope}-duo .tx-accent-stroke { fill: none; stroke: ${T.accent}; stroke-width: 1.85; stroke-linecap: round; stroke-linejoin: round; }
    .${scope}-duo .tx-wash { fill: ${T.wash}; stroke: none; }
    .${scope}-duo .tx-wash-stroke { fill: none; stroke: ${T.wash}; stroke-width: 3.1; stroke-linecap: round; }
    .${scope}-duo .tx-accent-fill { fill: ${T.accent}; stroke: none; }
    .${scope}-duo .tx-paper-fill { fill: ${T.paper}; stroke: none; }
    .${scope}-duo .tx-paper-line { fill: none; stroke: ${T.paper}; stroke-width: 1.3; stroke-linecap: round; }
    .${scope}-duo .tx-folder-sheet-body { fill: ${T.accent}; }
    .${scope}-duo .tx-folder-sheet-line { stroke: ${T.paper}; stroke-width: 1.3; stroke-linecap: round; }

    .${scope}-out .tx-stroke, .${scope}-out .tx-accent-stroke { fill: none; stroke: ${T.stroke}; stroke-width: 1.85; stroke-linecap: round; stroke-linejoin: round; }
    .${scope}-out .tx-stroke-dot, .${scope}-out .tx-accent-fill { fill: ${T.stroke}; stroke: none; }
    .${scope}-out .tx-wash, .${scope}-out .tx-wash-stroke, .${scope}-out .tx-dogear-fill { opacity: 0; }
  </style>

  <!-- Outer Ambient Origami Glass Backdrop -->
  <rect x="1" y="1" width="1278" height="538" rx="22" fill="url(#bg-wash-${mode})" stroke="${T.outerBorder}" stroke-width="2" />

  <!-- Main Folded Vellum Specimen Sheet (45deg Origami Dog-Ear Top-Right) -->
  <g filter="url(#card-shadow-${mode})">
    <path d="M36 24 H1196 L1256 84 V504 C1256 510.6 1250.6 516 1244 516 H36 C29.4 516 24 510.6 24 504 V36 C24 29.4 29.4 24 36 24 Z"
          fill="${T.card}" stroke="${T.cardBorder}" stroke-width="1.5" />
    <!-- Top Signature Texzi Ribbon Accent Bar -->
    <rect x="24" y="24" width="1172" height="5" fill="url(#ribbon-${mode})" clip-path="url(#sheet-clip-${mode})" />
    <!-- Folded 45deg Origami Corner Flap -->
    <path d="M1196 24 V74 C1196 79.5 1200.5 84 1206 84 H1256 Z" fill="${T.foldFace}" stroke="${T.cardBorder}" stroke-width="1.5" stroke-linejoin="round" />
    <path d="M1196 24 L1256 84" stroke="${T.keyGuide}" stroke-width="1.2" stroke-dasharray="4 4" />
  </g>

  <!-- LEFT EDITORIAL COLUMN (x=72..596 — generous 52px gutter before Keyline Loupe) -->
  <rect x="72" y="68" width="302" height="36" rx="18" fill="${T.badgeBg}" />
  <circle cx="94" cy="86" r="5" fill="${T.accent}" />
  <text x="110" y="92" font-family="ui-monospace, 'Cascadia Mono', Consolas, monospace" font-size="16" font-weight="700" fill="${T.badgeText}">TEXZI DESIGN SYSTEM · V1.0</text>

  <!-- Hero Display Title (84px -> ~54px at GitHub 830px, bold and legible even at 360px!) -->
  <text x="68" y="202" font-family="'Segoe UI Variable Display', 'Segoe UI', -apple-system, BlinkMacSystemFont, Helvetica, Arial, sans-serif" font-size="84" font-weight="800" letter-spacing="-2.5" fill="${T.ink1}">origami-icon</text>

  <!-- Subtitle (28px -> ~18px at GitHub 830px) -->
  <text x="72" y="254" font-family="'Segoe UI Variable Text', 'Microsoft YaHei UI', 'PingFang SC', sans-serif" font-size="28" font-weight="600" fill="${T.ink2}">折纸琉璃 · Texzi 全量动态与静态图标系统</text>

  <!-- Concise Proof Line (safely fits inside x=72..590) -->
  <text x="72" y="294" font-family="'Segoe UI Variable Text', 'Segoe UI', -apple-system, sans-serif" font-size="20" fill="${T.muted}">24×24 folded keyline · smooth hover motion · zero-bleed mask</text>

  <!-- Hairline Divider -->
  <line x1="72" y1="330" x2="594" y2="330" stroke="${T.rule}" stroke-width="1.5" />

  <!-- Grounded Evidence Telemetry Strip -->
  <g transform="translate(72, 356)">
    <text x="0" y="26" font-family="ui-monospace, 'Cascadia Mono', Consolas, monospace" font-size="32" font-weight="700" fill="${T.ink1}">${ALL_ICONS.length}</text>
    <text x="0" y="54" font-family="'Segoe UI Variable Text', 'Microsoft YaHei UI', sans-serif" font-size="18" fill="${T.muted}">全量原型图标</text>

    <text x="144" y="26" font-family="ui-monospace, 'Cascadia Mono', Consolas, monospace" font-size="32" font-weight="700" fill="${T.accent}">2</text>
    <text x="144" y="54" font-family="'Segoe UI Variable Text', 'Microsoft YaHei UI', sans-serif" font-size="18" fill="${T.muted}">双色 / 纯线性</text>

    <text x="296" y="26" font-family="ui-monospace, 'Cascadia Mono', Consolas, monospace" font-size="32" font-weight="700" fill="${T.ink1}">${ALL_ICONS.length * 3}</text>
    <text x="296" y="54" font-family="'Segoe UI Variable Text', 'Microsoft YaHei UI', sans-serif" font-size="18" fill="${T.muted}">SVG 资产文件</text>

    <text x="444" y="26" font-family="ui-monospace, 'Cascadia Mono', Consolas, monospace" font-size="32" font-weight="700" fill="${T.ink1}">5×2</text>
    <text x="444" y="54" font-family="'Segoe UI Variable Text', 'Microsoft YaHei UI', sans-serif" font-size="18" fill="${T.muted}">主题联动</text>
  </g>

  <!-- Bottom 5-Palette Swatch Proof Bar -->
  <g>
    ${swatchDots}
    <text x="232" y="468" font-family="ui-monospace, 'Cascadia Mono', Consolas, monospace" font-size="17" font-weight="600" fill="${T.muted}">STROKE 1.5 / 1.85 / 2.2 · MIT</text>
  </g>

  <!-- CENTER-RIGHT FOCAL SPECIMEN: 24x24 Architectural Keyline Loupe -->
  <g>
    <rect x="${gx}" y="${gy}" width="${gs}" height="${gs}" rx="18" fill="${T.cardAlt}" stroke="${T.cardBorder}" stroke-width="1.5" />
    ${gridLines}
    <rect x="${gx + 20}" y="${gy + 20}" width="200" height="200" rx="16" fill="none" stroke="${T.keyGuide}" stroke-width="1.4" stroke-dasharray="6 4" />
    <circle cx="${gx + 120}" cy="${gy + 120}" r="100" fill="none" stroke="${T.keyGuide}" stroke-width="1.1" stroke-dasharray="4 4" />
    <line x1="${gx + 20}" y1="${gy + 220}" x2="${gx + 220}" y2="${gy + 20}" stroke="${T.keyGuide}" stroke-width="1.1" stroke-dasharray="3 5" />

    <!-- Real Signature Origami Folder Vector Scaled 10x onto the 24x24 Grid -->
    <svg x="${gx}" y="${gy}" width="${gs}" height="${gs}" viewBox="0 0 24 24" class="${scope}-duo">
      ${cleanIconInner(heroIcon, { outline: false, uid: `hero-big-${mode}` })}
    </svg>

    <!-- Blueprint Dimension Callout below Keyline -->
    <rect x="${gx}" y="328" width="${gs}" height="150" rx="14" fill="${T.cardAlt}" stroke="${T.cardBorder}" stroke-width="1.3" />
    <text x="${gx + 18}" y="360" font-family="ui-monospace, 'Cascadia Mono', Consolas, monospace" font-size="15" font-weight="700" fill="${T.accent}">KEYLINE SPECIMEN</text>
    <text x="${gx + 18}" y="392" font-family="'Segoe UI Variable Text', 'Microsoft YaHei UI', sans-serif" font-size="19" font-weight="700" fill="${T.ink1}">45° 折纸微折角</text>
    <text x="${gx + 18}" y="424" font-family="ui-monospace, 'Cascadia Mono', Consolas, monospace" font-size="15" fill="${T.muted}">24×24 grid · 20×20 live</text>
    <text x="${gx + 18}" y="452" font-family="ui-monospace, 'Cascadia Mono', Consolas, monospace" font-size="15" fill="${T.muted}">SVG mask · zero-bleed</text>
  </g>

  <!-- FAR-RIGHT SPLIT-COMPARISON SPECIMEN MATRIX (Duotone Top Row vs Outline Bottom Row) -->
  <g>
    <text x="924" y="92" font-family="ui-monospace, 'Cascadia Mono', Consolas, monospace" font-size="16" font-weight="700" fill="${T.accent}">STYLE 01 · DUOTONE 折纸双色</text>
    <text x="924" y="240" font-family="ui-monospace, 'Cascadia Mono', Consolas, monospace" font-size="16" font-weight="700" fill="${T.ink2}">STYLE 02 · OUTLINE 纯线性</text>
    ${specCells}

    <!-- Bottom Coverage Proof Box -->
    <rect x="924" y="376" width="284" height="102" rx="14" fill="${T.cardAlt}" stroke="${T.cardBorder}" stroke-width="1.3" />
    <text x="944" y="406" font-family="ui-monospace, 'Cascadia Mono', Consolas, monospace" font-size="15" font-weight="700" fill="${T.muted}">PROTOTYPE COVERAGE</text>
    <text x="944" y="438" font-family="'Segoe UI Variable Text', 'Microsoft YaHei UI', sans-serif" font-size="19" font-weight="700" fill="${T.ink1}">Texzi-Review.free · 87 屏</text>
    <text x="944" y="464" font-family="ui-monospace, 'Cascadia Mono', Consolas, monospace" font-size="15" font-weight="600" fill="${T.accent}">dist/animated + static/*</text>
  </g>
</svg>\n`;
}

const lightPath = path.join(OUT_DIR, 'hero-light.svg');
const darkPath = path.join(OUT_DIR, 'hero-dark.svg');
fs.writeFileSync(lightPath, buildHeroSvg('light'), 'utf8');
fs.writeFileSync(darkPath, buildHeroSvg('dark'), 'utf8');
console.log('Wrote V2 hero covers:', lightPath, darkPath);

// Render GitHub-realistic 830px desktop + 360px mobile previews using <img> (exact GitHub camo isolation!)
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
      <div class="frame gh-light"><div class="lbl">GitHub Light · 830px Desktop (V2)</div><div class="desk"><img src="${lightUrl}" /></div></div>
      <div class="frame gh-light"><div class="lbl">GitHub Light · 360px Mobile (V2)</div><div class="mob"><img src="${lightUrl}" /></div></div>
    </div>
    <div class="row">
      <div class="frame gh-dark"><div class="lbl">GitHub Dark (#0d1117) · 830px Desktop (V2)</div><div class="desk"><img src="${darkUrl}" /></div></div>
      <div class="frame gh-dark"><div class="lbl">GitHub Dark (#0d1117) · 360px Mobile (V2)</div><div class="mob"><img src="${darkUrl}" /></div></div>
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
  console.log('Rendered GitHub V2 hero check PNG:', p);
}
