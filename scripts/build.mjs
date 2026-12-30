#!/usr/bin/env node
/**
 * Origami Icon v2 Build Pipeline
 * Generates:
 *   1. dist/animated/*.svg                  (101 standalone hover-animated SVGs, XML-safe CDATA)
 *   2. dist/static/duotone/*.svg            (101 clean static Origami Duotone SVGs, XML-safe)
 *   3. dist/static/outline/*.svg            (101 clean static Pure Outline SVGs using currentColor, XML-safe)
 *   4. dist/static/glass/*.svg              (21 Batch-1 v2 Origami Glass workbench SVGs, zero <mask>/<filter>)
 *   5. dist/v2/{glass,display,flat,poses,reversible,tracks}/*  (full 5x2 themed v2 pilot & NSH-safe assets)
 *   6. spec/resolved.json & spec/motion.json (computed 5x2 role colors >=3.11 contrast & 21-icon motion spec)
 *   7. dist/manifest.json                   (full 101-icon manifest with v2Pilot + fallback declarations)
 *   8. dist/index.html                      (offline Origami Icon v2 Studio: glass/duotone/outline + 5x2 + 15-48 DIP + reversible motion)
 *   9. docs/PROTOTYPE_MAPPING.md            (101-icon traceability table -> Texzi-Review.free + v0.6.0-v0.6.4)
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ALL_ICONS, CATEGORIES } from '../src/icons/index.mjs';
import { buildShowcaseHtml } from '../src/showcase-template.mjs';
import { icons as V2_ICONS, V2_PILOT_IDS, render as renderV2, resolve as resolveTheme, contrast, sample, curve } from '../src/v2-art.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const ANIM_DIR = path.join(DIST, 'animated');
const DUO_DIR = path.join(DIST, 'static', 'duotone');
const OUT_DIR = path.join(DIST, 'static', 'outline');
const GLASS_DIR = path.join(DIST, 'static', 'glass');
const V2_DIR = path.join(DIST, 'v2');
const DOCS_DIR = path.join(ROOT, 'docs');

const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
const palettes = JSON.parse(fs.readFileSync(path.join(ROOT, 'spec', 'palettes.json'), 'utf8'));
const themes = JSON.parse(fs.readFileSync(path.join(ROOT, 'spec', 'themes.json'), 'utf8'));
const commandMap = JSON.parse(fs.readFileSync(path.join(ROOT, 'spec', 'command-icon-map.json'), 'utf8'));
const motionCss = fs.readFileSync(path.join(ROOT, 'src', 'motion.css'), 'utf8');
const v2ArtSource = fs.readFileSync(path.join(ROOT, 'src', 'v2-art.mjs'), 'utf8');

// Parse spec/migration.csv (UTF-8 with optional BOM)
function parseMigrationCsv(filePath) {
  const raw = fs.readFileSync(filePath, 'utf8').replace(/^\uFEFF/, '').trim();
  const lines = raw.split(/\r?\n/);
  const headers = lines[0].split(',');
  const map = new Map();
  for (const line of lines.slice(1)) {
    if (!line.trim()) continue;
    const cols = line.split(',');
    const row = Object.fromEntries(headers.map((h, i) => [h, (cols[i] || '').trim()]));
    map.set(row.id, row);
  }
  return map;
}
const migrationMap = parseMigrationCsv(path.join(ROOT, 'spec', 'migration.csv'));

for (const d of [ANIM_DIR, DUO_DIR, OUT_DIR, GLASS_DIR, DOCS_DIR]) {
  fs.mkdirSync(d, { recursive: true });
}
// Clean stale SVGs from legacy static/animated dirs and reset dist/v2
for (const d of [ANIM_DIR, DUO_DIR, OUT_DIR, GLASS_DIR]) {
  for (const f of fs.readdirSync(d)) {
    if (f.endsWith('.svg')) fs.unlinkSync(path.join(d, f));
  }
}
if (fs.existsSync(V2_DIR)) fs.rmSync(V2_DIR, { recursive: true, force: true });
fs.mkdirSync(V2_DIR, { recursive: true });

function writeFileEnsure(filePath, content) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, content, 'utf8');
}

// Escape plain-text catalog labels and isolate CSS as XML character data (fixes 103 XML errors from v1).
function xmlText(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}
const motionXml = '<![CDATA[' + motionCss.replaceAll(']]>', ']]]]><![CDATA[>') + ']]>';

// Convert dynamic SVG markup to crisp static Duotone SVG (Soft Ribbon light baseline, CSS-var overridable)
function toStaticDuotone(icon) {
  const uid = 'duo-' + icon.id;
  let inner = (icon.staticInnerSvg ?? icon.innerSvg).replace(/__UID__/g, uid);
  inner = inner.replace(/<path class="tx-bold-heavy"[^>]*\/>/g, '');
  inner = inner.replace(/<[^>]*class="[^"]*\btx-lay-(side-wash|pill-side|line-side)\b[^"]*"[^>]*\/>/g, '');
  inner = inner.replace(/<[^>]*class="[^"]*\btx-sb-chev-out\b[^"]*"[^>]*\/>/g, '');
  inner = inner.replace(/<[^>]*class="[^"]*\btx-gfocus-dot\b[^"]*"[^>]*\/>/g, '');
  inner = inner.replace(/<g class="tx-wmax-back">[\s\S]*?<\/g>/g, '');
  inner = inner.replace(/<[^>]*class="[^"]*\btx-wmax-restore-bar\b[^"]*"[^>]*\/>/g, '');
  inner = inner.replace(/<[^>]*class="[^"]*\btx-strike-base\b[^"]*"[^>]*\/>/g, '');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" role="img" aria-label="${xmlText(icon.zh)} (${xmlText(icon.en)})">
  <title>${xmlText(icon.zh)} · ${xmlText(icon.en)}</title>
  <style>
    .tx-stroke { fill: none; stroke: var(--ic-stroke, #2B3042); stroke-width: var(--ic-sw, 1.85); stroke-linecap: round; stroke-linejoin: round; }
    .tx-stroke-dot { fill: var(--ic-stroke, #2B3042); stroke: none; }
    .tx-accent-stroke { fill: none; stroke: var(--ic-accent, #5B50E6); stroke-width: var(--ic-sw, 1.85); stroke-linecap: round; stroke-linejoin: round; }
    .tx-wash { fill: var(--ic-wash, #D8D1FF); stroke: none; }
    .tx-wash-stroke { fill: none; stroke: var(--ic-wash, #D8D1FF); stroke-width: 3.1; stroke-linecap: round; }
    .tx-accent-fill { fill: var(--ic-accent, #5B50E6); stroke: none; }
    .tx-paper-fill { fill: var(--ic-paper, #FCFCFE); stroke: none; }
    .tx-paper-line { fill: none; stroke: var(--ic-paper, #FCFCFE); stroke-width: 1.3; stroke-linecap: round; }
    .tx-table-cell-bg { fill: var(--ic-accent, #5B50E6); opacity: 0.16; }
    .tx-table-focus { fill: none; stroke: var(--ic-accent, #5B50E6); stroke-width: 2.0; stroke-linejoin: round; }
    .tx-folder-sheet-body { fill: var(--ic-accent, #5B50E6); }
    .tx-folder-sheet-line { stroke: var(--ic-paper, #FCFCFE); stroke-width: 1.3; stroke-linecap: round; }
  </style>
  ${inner.trim()}
</svg>\n`;
}

// Convert dynamic SVG markup to crisp static Pure Outline SVG (currentColor, zero wash/opaque fills)
function toStaticOutline(icon) {
  const uid = 'out-' + icon.id;
  let inner = (icon.staticInnerSvg ?? icon.innerSvg).replace(/__UID__/g, uid);
  inner = inner.replace(/<path class="tx-bold-heavy"[^>]*\/>/g, '');
  inner = inner.replace(/<[^>]*class="[^"]*\btx-lay-(side-wash|pill-side|line-side)\b[^"]*"[^>]*\/>/g, '');
  inner = inner.replace(/<[^>]*class="[^"]*\btx-sb-chev-out\b[^"]*"[^>]*\/>/g, '');
  inner = inner.replace(/<[^>]*class="[^"]*\btx-gfocus-dot\b[^"]*"[^>]*\/>/g, '');
  inner = inner.replace(/<g class="tx-wmax-back">[\s\S]*?<\/g>/g, '');
  inner = inner.replace(/<[^>]*class="[^"]*\btx-wmax-restore-bar\b[^"]*"[^>]*\/>/g, '');
  inner = inner.replace(/<[^>]*class="[^"]*\btx-strike-base\b[^"]*"[^>]*\/>/g, '');
  inner = inner.replace(/<[^>]*class="[^"]*\b(tx-wash|tx-wash-stroke|tx-dogear-fill|tx-folder-crease|tx-table-cell-bg)\b[^"]*"[^>]*\/>/g, '');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" role="img" aria-label="${xmlText(icon.zh)} (${xmlText(icon.en)})">
  <title>${xmlText(icon.zh)} · ${xmlText(icon.en)}</title>
  <style>
    .tx-stroke, .tx-accent-stroke, .tx-table-focus { fill: none; stroke: currentColor; stroke-width: var(--ic-sw, 1.85); stroke-linecap: round; stroke-linejoin: round; }
    .tx-stroke-dot, .tx-accent-fill { fill: currentColor; stroke: none; }
    .tx-folder-sheet-body { fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linejoin: round; }
    .tx-folder-sheet-line { fill: none; stroke: currentColor; stroke-width: 1.3; stroke-linecap: round; }
  </style>
  ${inner.trim()}
</svg>\n`;
}

// Standalone hover-animated SVG (XML-safe CDATA)
function toAnimatedSvg(icon) {
  const uid = 'anim-' + icon.id;
  const inner = icon.innerSvg.replace(/__UID__/g, uid);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="48" height="48" class="tx-icon tx-standalone" role="img" aria-label="${xmlText(icon.zh)} (${xmlText(icon.en)})">
  <title>${xmlText(icon.zh)} · ${xmlText(icon.en)}</title>
  <style>${motionXml}</style>
  ${inner.trim()}
</svg>\n`;
}

// 1. Export all 101 icons in legacy 3 formats (backward-compatible)
for (const ic of ALL_ICONS) {
  fs.writeFileSync(path.join(ANIM_DIR, `${ic.id}.svg`), toAnimatedSvg(ic), 'utf8');
  fs.writeFileSync(path.join(DUO_DIR, `${ic.id}.svg`), toStaticDuotone(ic), 'utf8');
  fs.writeFileSync(path.join(OUT_DIR, `${ic.id}.svg`), toStaticOutline(ic), 'utf8');
}

// 2. Resolve 5x2 official themes & export all 21 v2 Origami Glass pilot assets
const roles = {};
let minContrast = 100;
let contrastPairs = 0;

for (const [themeName, theme] of Object.entries(themes)) {
  roles[themeName] = {};
  for (const mode of ['light', 'dark']) {
    const c = resolveTheme(theme[mode]);
    const key = `${themeName}-${mode}`;
    roles[themeName][mode] = c;
    for (const bg of ['paper', 'paperSubtle', 'recessed', 'washStart', 'washMid', 'washEnd', 'paneA', 'paneB', 'paneC']) {
      const eRatio = contrast(c.edge, c[bg]);
      const sRatio = contrast(c.signal, c[bg]);
      minContrast = Math.min(minContrast, eRatio, sRatio);
      contrastPairs += 2;
    }
    for (const x of V2_ICONS) {
      const glassSvg = renderV2(x.id, c, { uid: `oi-${key}-${x.id}` });
      writeFileEnsure(path.join(V2_DIR, 'glass', key, `${x.id}.svg`), glassSvg + '\n');
      if (themeName === 'soft-ribbon' && mode === 'light') {
        writeFileEnsure(path.join(GLASS_DIR, `${x.id}.svg`), renderV2(x.id, c, { uid: `glass-${x.id}` }) + '\n');
      }
      const dispSvg = renderV2(x.id, c, { uid: `show-${key}-${x.id}`, size: 48, display: true });
      writeFileEnsure(path.join(V2_DIR, 'display', key, `${x.id}.svg`), dispSvg + '\n');
      if (themeName === 'soft-ribbon') {
        for (const sz of [15, 18, 24]) {
          writeFileEnsure(path.join(V2_DIR, 'flat', mode, String(sz), `${x.id}.svg`), renderV2(x.id, c, { size: sz, flat: true }) + '\n');
        }
      }
    }
  }
}
if (minContrast < 3.0) {
  throw new Error(`Insufficient v2 contrast floor: ${minContrast.toFixed(3)} < 3.0`);
}

// 3. Export v2 reversible 33-step JSON tracks, legacy-compatible .frames samples, and key poses
const baseColor = roles['soft-ribbon'].light;
const v2MotionCatalog = [];
for (const x of V2_ICONS) {
  const flatSvg = (h, a) => renderV2(x.id, baseColor, { flat: true, progress: h, value: a });
  const ease = t => curve(x, t);
  const track = (ms, get) => {
    const last = Math.ceil(ms * 60 / 1000);
    return [ms, ...Array.from({ length: last + 1 }, (_, i) => get(i / last))].join('\n');
  };
  const dur = x.type === 'pulse' ? x.enter : x.enter + x.exit;
  const pulse = a => track(dur, t => flatSvg(sample(x.id, dur * t, x.enter), a));

  const states = Array.from({ length: 33 }, (_, i) => flatSvg(i / 32, 0));
  const posesObj = { schema: 'reversible-2', id: x.id, steps: 32, hover: states };
  if (x.on) {
    posesObj.activeHover = states.map((_, i) => flatSvg(i / 32, 1));
    posesObj.value = states.map((_, i) => flatSvg(0, i / 32));
  }
  writeFileEnsure(path.join(V2_DIR, 'reversible', `${x.id}.json`), JSON.stringify(posesObj));

  const tracks = [pulse(0)];
  if (x.on) {
    tracks.push(
      pulse(1),
      track(x.enter, t => flatSvg(0, ease(t))),
      track(x.exit, t => flatSvg(0, 1 - curve(x, t, true))),
    );
  }
  writeFileEnsure(path.join(V2_DIR, 'tracks', `${x.id}-glass.frames`), tracks.join('\n\n') + '\n');

  const detailH = x.id === 'quote' ? 0.255 : x.id === 'keyboard' ? 0.318 : x.type === 'pulse' ? 1 : 0.72;
  const poseList = [
    ['rest', 0, 0],
    ['hover', x.type === 'pulse' ? 0 : 1, 0],
    ['detail', detailH, 0],
    ...(x.on ? [['active', 0, 1]] : []),
  ];
  for (const [pose, h, a] of poseList) {
    writeFileEnsure(
      path.join(V2_DIR, 'poses', pose, `${x.id}.svg`),
      renderV2(x.id, baseColor, { uid: `s-${pose}-${x.id}`, progress: h, value: a }) + '\n',
    );
  }

  v2MotionCatalog.push({
    ...x,
    control: `dist/v2/reversible/${x.id}.json`,
    tracks: tracks.length,
    frameCounts: tracks.map(t => t.split('\n').length - 1),
    sample: `dist/v2/tracks/${x.id}-glass.frames`,
  });
}

writeFileEnsure(path.join(ROOT, 'spec', 'resolved.json'), JSON.stringify(roles, null, 2) + '\n');
writeFileEnsure(path.join(ROOT, 'spec', 'motion.json'), JSON.stringify({
  schema: 'study-2',
  specVersion: 'v2.0',
  grid: 24,
  gateMs: 0,
  sampleFps: 60,
  curve: {
    hold: '1-(1-t)^3',
    workspace: '(1-exp(-4.25*t))/(1-exp(-4.25))',
    return: '1-(1-t)^2.35',
    sequence: 'linear phase',
    pulse: 'impulse(x,t) in src/v2-art.mjs',
  },
  hoverGain: {
    'workspace-folder': 0.82,
    folder: 0.76,
    otherToggle: 0.54,
  },
  sampleTheme: 'soft-ribbon/light',
  sampleStyle: 'glass/flat',
  sequence: ['HoverOff', 'HoverOn', 'Activate', 'Deactivate'],
  icons: v2MotionCatalog,
}, null, 2) + '\n');

// 4. Write manifest.json (Dual-Edition: Line Edition 线稿版 + Fluid Edition 灵动版)
const v2ById = Object.fromEntries(v2MotionCatalog.map(x => [x.id, x]));
const manifest = {
  name: 'origami-icon',
  version: pkg.version,
  specVersion: 'v2.0',
  aesthetic: 'Origami Icon 双版本长期并存体系：线稿版（Line Edition · 折纸双色/纯线性）+ 灵动版（Fluid Edition v2 · 琉璃折面/可逆动效）',
  grid: '24x24',
  editions: {
    line: {
      id: 'line',
      zh: '线稿版',
      en: 'Line Edition',
      description: `保持 #01–#149 编号稳定并补齐 v0.8.0 文字工具箱 12 枚核心图标 #150–#${ALL_ICONS.length}（#270，共 ${commandMap.totalVisibleCommands} 条命令 100% 专用覆盖），含 #257 等腰 90° 大纲折叠箭头。`,
      styles: ['duotone', 'outline'],
      defaultStrokeWidth: 1.85,
      totalIcons: ALL_ICONS.length,
      paths: {
        animated: 'dist/animated/<id>.svg',
        staticDuotone: 'dist/static/duotone/<id>.svg',
        staticOutline: 'dist/static/outline/<id>.svg',
      },
    },
    fluid: {
      id: 'fluid',
      zh: '灵动版',
      en: 'Fluid Edition (v2)',
      description: `独立并存的 v2 琉璃折面与可逆进度动效体系（${V2_ICONS.length} 枚试点，零 <mask>/零滤镜、光学线宽 1.58/1.16/0.88、5×2 派生角色色，覆盖全部 10 项设置导航与资源管理器开合目录），未迁移项显式回退线稿版。`,
      styles: ['glass'],
      opticalStrokeTiers: { compact: 1.58, workbench: 1.16, display: 0.88 },
      pilotIcons: V2_ICONS.length,
      fallbackEdition: 'line',
      paths: {
        staticGlass: 'dist/static/glass/<id>.svg',
        themedGlass: 'dist/v2/glass/<theme>-<mode>/<id>.svg',
        display: 'dist/v2/display/<theme>-<mode>/<id>.svg',
        flat: 'dist/v2/flat/<mode>/<size>/<id>.svg',
        reversible: 'dist/v2/reversible/<id>.json',
        frames: 'dist/v2/tracks/<id>-glass.frames',
      },
    },
  },
  commandPalette: {
    specFile: 'spec/command-icon-map.json',
    totalVisibleCommands: commandMap.totalVisibleCommands,
    mappedCommands: commandMap.mappedCommands,
    coveragePercent: commandMap.coveragePercent,
    distinctIconsUsed: commandMap.distinctIconsUsed,
    sharedGroupCount: commandMap.sharedGroups.length,
  },
  styles: ['glass', 'duotone', 'outline'],
  opticalStrokeTiers: { compact: 1.58, workbench: 1.16, display: 0.88, legacy: 1.85 },
  defaultStrokeWidth: 1.85,
  totalIcons: ALL_ICONS.length,
  v2PilotCount: V2_ICONS.length,
  fluidPilotCount: V2_ICONS.length,
  categories: CATEGORIES,
  icons: ALL_ICONS.map(({ index, id, category, zh, en, zone, prototypeRefs, motion, toggleable }) => {
    const mig = migrationMap.get(id);
    const isV2 = V2_PILOT_IDS.has(id);
    const recStyle = mig?.['推荐默认样式'] || (isV2 ? 'glass' : 'duotone');
    const fallbackStyle = isV2 ? 'glass' : (recStyle === 'outline' ? 'outline' : 'duotone');
    const files = {
      animated: `dist/animated/${id}.svg`,
      staticDuotone: `dist/static/duotone/${id}.svg`,
      staticOutline: `dist/static/outline/${id}.svg`,
    };
    if (isV2) {
      files.staticGlass = `dist/static/glass/${id}.svg`;
      files.reversible = `dist/v2/reversible/${id}.json`;
      files.frames = `dist/v2/tracks/${id}-glass.frames`;
    }
    return {
      index, id, category, zh, en, zone, prototypeRefs, motion,
      toggleable: !!toggleable,
      editions: isV2 ? ['line', 'fluid'] : ['line'],
      fluidPilot: isV2,
      v2Pilot: isV2,
      fallbackEdition: isV2 ? null : 'line',
      migrationBatch: mig?.['批次'] || '3 · 其余场景',
      recommendedStyle: recStyle,
      fallbackStyle,
      motionType: isV2 ? v2ById[id].type : 'css-line',
      availableStyles: isV2 ? ['glass', 'duotone', 'outline'] : ['duotone', 'outline'],
      files,
    };
  }),
};
fs.writeFileSync(path.join(DIST, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n', 'utf8');

// 5. Write upgraded offline interactive HTML showcase (dist/index.html + Orca inline visual)
const showcaseHtml = buildShowcaseHtml({
  icons: ALL_ICONS,
  categories: CATEGORIES,
  palettes,
  themes,
  motionCss,
  v2ArtSource,
  manifestIcons: manifest.icons,
  isInline: false,
});
fs.writeFileSync(path.join(DIST, 'index.html'), showcaseHtml, 'utf8');

const orcaScratch = process.env.ORCA_CHAT_SCRATCH_DIR || 'C:\\Users\\eehyk\\AppData\\Roaming\\orca\\chat-scratch\\8f88e4c43576b575f9d753497951c04b';
if (fs.existsSync(orcaScratch)) {
  const inlineHtml = buildShowcaseHtml({
    icons: ALL_ICONS,
    categories: CATEGORIES,
    palettes,
    themes,
    motionCss,
    v2ArtSource,
    manifestIcons: manifest.icons,
    isInline: true,
  });
  fs.writeFileSync(path.join(orcaScratch, 'origami-icon-v2-101.html'), inlineHtml, 'utf8');
  console.log('Wrote Orca inline visual:', path.join(orcaScratch, 'origami-icon-v2-101.html'), 'bytes:', Buffer.byteLength(inlineHtml, 'utf8'));
}

// 6. Write docs/PROTOTYPE_MAPPING.md
const catMap = Object.fromEntries(CATEGORIES.map(c => [c.id, c.zh]));
const iconById = Object.fromEntries(ALL_ICONS.map(ic => [ic.id, ic]));
const mdRows = ALL_ICONS.map(ic => {
  const m = manifest.icons[ic.index - 1];
  const edBadge = m.fluidPilot
    ? `线稿版 + **灵动版** (\`${m.recommendedStyle}\`)`
    : `线稿版（灵动版回退 \`${m.fallbackStyle}\`）`;
  return `| ${String(ic.index).padStart(2, '0')} | \`${ic.id}\` | ${ic.zh} | ${catMap[ic.category]} | ${edBadge} | ${ic.zone} | ${ic.prototypeRefs.join(' · ')} |`;
}).join('\n');

const cmdRows = commandMap.commands.map((c, i) => {
  const ic = iconById[c.iconId];
  const tag = c.status === 'reused' ? '复用既有' : c.status === 'new-shared' ? '新增（语义共享组）' : '新增专用';
  return `| ${String(i + 1).padStart(2, '0')} | \`${c.commandId}\` | ${c.group} | ${c.name} | \`#${String(ic.index).padStart(3, '0')} ${ic.id}\` (${ic.zh}) | ${tag} |`;
}).join('\n');

const sharedRows = commandMap.sharedGroups.map(g =>
  `| \`#${g.iconIndex} ${g.iconId}\` | ${g.commands.map(c => `\`${c}\``).join(' · ')} | ${g.rationale} |`
).join('\n');

const mappingMd = `# Texzi-Review.free 全量原型图标映射表（${ALL_ICONS.length} 枚 · 线稿版 & 灵动版长期并存）

> 本表由 \`scripts/build.mjs\` 自动生成，逐一追踪 \`Texzi-Review.free\`（7 页、87 屏画板、47 组件）与 \`texzi-app\`（含 v0.6.0–v0.8.0）原生工作台的全部图标槽位，并同时维护**「线稿版」**与**「灵动版」**两套独立资产。

- **两套长期并存体系（互不覆盖）**：
  - **线稿版（Line Edition · 全量 ${ALL_ICONS.length} 枚）**：保持 \`#01–#149\` 编号稳定，补齐 v0.8.0 文字工具箱 12 枚核心图标 \`#150–#${ALL_ICONS.length}\`（\`#270\`）；默认线宽 \`1.85\`（支持 \`1.5 / 1.85 / 2.2\`），资产位于 \`dist/static/duotone/\`、\`dist/static/outline/\`、\`dist/animated/\`。
  - **灵动版（Fluid Edition v2 · ${V2_ICONS.length} 枚试点 + ${ALL_ICONS.length - V2_ICONS.length} 枚规划）**：独立维护的琉璃折面（\`glass\`）与可逆进度动效体系，采用后片→内页→遮挡前片的真实绘制次序（零 \`<mask>\` / 零滤镜，适配原生 NSH 实色路径）、光学尺寸分级线宽 \`1.58u\`（12–19 DIP 去渐变）/ \`1.16u\`（20–31 DIP）/ \`0.88u\`（≥32 DIP 展示），资产位于 \`dist/static/glass/\` 与 \`dist/v2/{glass,display,flat,poses,reversible,tracks}/\`。其余 ${ALL_ICONS.length - V2_ICONS.length} 枚在 \`spec/migration.csv\` 登记并显式回退至线稿版（绝不机械套渐变）。
- **网格与几何**：\`24×24\` 网格 · \`2..22\` 活性区（所有中间帧与半线宽严守 \`0..24\`）· 外圆角 \`~2.5\` · 45° 折角 · 每枚 ≤ 4 语义部件
- **关键语义区分约定（v0.6.1 – v0.8.0）**：
  - **v0.8.0 文字工具箱 12 枚核心图标（\`#270\` · \`#150–#161\`）**：查重现有 149 枚零重复后顺延补齐：\`#150 sort-ascending\` / \`#151 sort-descending\`（成对升降序）、\`#152 dedupe-lines\`（稳定去重）、\`#153 join-lines\`（合并行，区别于 \`#134 group-merge\`）、\`#154 trim-trailing\`（删除行尾空白，区别于 \`#138 space-cjk\`）、\`#155 case-upper\` / \`#156 case-lower\`（大小写转换，区别于 \`#69 match-case\`）、\`#157 match-add-prev\`（与 \`#124 match-add-next\` 严格垂直镜像配对）、\`#158 cursor-remove\`（与 \`#126 cursor-undo\` / \`#127 cursor-clear\` 同族三连）、\`#159 affix-lines\`（行前后缀）、\`#160 wrap-selection\`（包裹选区，区别于 \`#38 inline-code\`）、\`#161 minify\`（压缩 JSON/结构化文本，区别于 \`#89 file-code\`）；H1–H6 标题统一复用 \`#40 heading\` + 色阶，不另增图标。
  - **大纲折叠箭头等腰 90° 光学居中重绘（\`#257\`）**：\`#22 chevron-down\`（\`M6.5 9.25 L12.0 14.75 L17.5 9.25\`）与 \`#23 chevron-right\`（\`M9.25 6.5 L14.75 12.0 L9.25 17.5\`）在**线稿版与灵动版双版统一升级**，严格共享同一套等腰直角折线几何（精确 \`90.0°\` 夹角、臂长 \`7.78u\`、圆头圆角），包围盒与视觉重心严锁 \`(12.0, 12.0)\`，\`#23\` 顺转 \`+90°\` 与 \`#22\` 零偏移像素重合，确保在 12/14/16/20 DIP 下与 H1–H4 任意字号标题天然垂直居中。
  - **v0.7.2 三大新功能专用命令图标（\`#207\` / \`#206\` / \`#205\`）**：查重现有 146 枚无语义重叠后，新增 \`#147 compare-docs\`（主动比较文稿 · 区别于 \`#12 split-view\` 与 \`#139 sync-scroll\`）、\`#148 blitz-collect\`（整理到闪写 · 区别于 \`#04 blitz-bolt\` 独立入口）、\`#149 search-to-doc\`（搜索结果打开为文档 · 区别于 \`#129 search-folder\`），维持统一命令面板 **${commandMap.mappedCommands}/${commandMap.totalVisibleCommands} (${commandMap.coveragePercent}%)** 零占位符契约。
  - **工作区入口 vs 普通文件夹（折叠/展开）（\`#157\` / \`#192\`）**：
    - \`#18 workspace-folder\`（工作区文件夹）：**线稿版**保留原版 45° 折纸微折角与探出书页；**灵动版**独占 45° 折角与亮纸内页，18 DIP 悬停前片下翻让出约 29–30% 图形宽度、显露亮纸（对齐 F119/F124/F129/F162/F163/F172 节拍）。
    - \`#100 folder\`（普通文件夹 · 折叠）与 \`#24 folder-open\`（打开文件夹 · 展开）：v0.7.0 起在**线稿版与灵动版双版同源成对**——共用完全一致的后片页签、底边基线、宽度（\`cx=12.0\`）与空夹口无内页/无折角特征，目录展开/收起零位移跳动、零风格切换！
  - **闪写静止态纯净闪电（\`#196\`）**：\`#04 blitz-bolt\` 在线稿版（\`duotone\` / \`outline\` / \`animated\`）与灵动版（\`glass\` / \`poses/rest\`）静止态均已移除右下孤立圆点/笔迹并水平居中（\`cx=12.0\`），仅保留纯净闪电轮廓（不影响独立状态徽标）。
  - **侧栏展开/收起双态显式方向（\`#195\`）**：\`#08 sidebar-toggle\` 升级为线稿版 + 灵动版双版双态图标：\`rest (a=0)\` 为**侧栏展开态**（宽侧栏 + 向内收起折角 \`‹\`）；\`active (a=1)\` 为**侧栏收起态**（贴边窄轨 + 向外展开折角 \`›\`），在浅/深色与玻璃/双色/纯线性三种样式下均一眼可辨。
  - **设置页全量 10 项导航光学居中对齐与「文件夹」分组（\`#187\` / \`#198\`）**：
    - 全部 10 项设置导航现已 **100% 升级为灵动版（Fluid v2）+ 线稿版双版齐备**（补齐 \`#96 settings-general\`、\`#98 settings-files\`、\`#09 layout-switch\`、\`#92 update-download\`，消除图 6 混用跳变），且全部完成 \`cx=12.0, cy=12.0\` 光学居中校准（重点修正 \`#80 theme-palette\` 对称居中色扇、\`#97 settings-editor\`、\`#32 markdown-doc\`、\`#81 keyboard\`、\`#101 settings-logs\`）。
    - **\`#198\` 设置页「文件夹」分组去重结论**：直接复用 \`#100 folder\`（普通文件夹，已双版齐备且 \`cx=12.0\` 光学居中，不重复造轮子；\`#18 workspace-folder\` 保持专用于单根工作区入口）。
  - **统一命令面板 91 条可见命令全覆盖（\`#197\`）**：覆盖率 **${commandMap.mappedCommands}/${commandMap.totalVisibleCommands} (${commandMap.coveragePercent}%)**，共使用 **${commandMap.distinctIconsUsed}** 枚独立图标（复用既有 ${commandMap.reusedExistingIcons} 枚 + 新增专用 ${commandMap.newDedicatedIcons} 枚 \`#102–#${ALL_ICONS.length}\`），彻底消除大面积回退 \`source-mode\`（\`>_\`）占位问题，机器可读真源见 \`spec/command-icon-map.json\`。
  - **Spotlight / 统一命令面板 vs 独立搜索（\`#92/#118\`）**：统一命令面板与 Spotlight 为同一面板，入口与面板头统一使用 \`#28 command\`；\`#95 command-spotlight\` 保留作备选；独立搜索保持专用于 \`#67 search\`。
  - **界面语言 vs 文档语法语言（\`#124\`）**：界面语言使用 \`#99 ui-language\`；文档语法高亮保持 \`#85 language-code\`。

## 一、全量 ${ALL_ICONS.length} 枚图标目录（\`#01–#${ALL_ICONS.length}\`）

| # | Icon ID | 中文名 | 分类 | 双版本覆盖状态 | 位置 / 语义 | 原型出处（Texzi-Review.free / 实码） |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- |
${mdRows}

## 二、\`#197\` 统一命令面板全量 ${commandMap.totalVisibleCommands} 条可见命令 → 图标映射表（100% 覆盖）

> 机器可读真源：\`spec/command-icon-map.json\`（追踪自 \`crates/texzi-app/src/native_menu.rs\` + \`spotlight.rs\` + \`app_shell.rs::supported\`）。

### 语义共享说明（仅 ${commandMap.sharedGroups.length} 组近义命令共享图标）

| 共享图标 | 共享命令 ID | 共享合理性说明 |
| :--- | :--- | :--- |
${sharedRows}

### 全部 ${commandMap.totalVisibleCommands} 条可见命令逐一映射

| # | Command ID | 分组 | 命令名称 | 对应 Origami Icon | 状态 |
| :-: | :--- | :--- | :--- | :--- | :--- |
${cmdRows}
`;
fs.writeFileSync(path.join(DOCS_DIR, 'PROTOTYPE_MAPPING.md'), mappingMd, 'utf8');

console.log(`Built ${ALL_ICONS.length} icons x 3 legacy formats (${ALL_ICONS.length * 3} SVGs) + ${V2_ICONS.length} v2 glass pilots (min contrast ${minContrast.toFixed(3)} across ${contrastPairs} pairs) + manifest.json + dist/index.html + docs/PROTOTYPE_MAPPING.md`);
