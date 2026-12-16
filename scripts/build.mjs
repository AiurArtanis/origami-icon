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

// 4. Write manifest.json (101 icons, 3 styles, explicit v2 pilot + fallback declarations)
const v2ById = Object.fromEntries(v2MotionCatalog.map(x => [x.id, x]));
const manifest = {
  name: 'origami-icon',
  version: pkg.version,
  specVersion: 'v2.0',
  aesthetic: 'Origami Glass v2 (折纸琉璃 · 琉璃折面 / 折纸双色 / 纯线性)',
  grid: '24x24',
  styles: ['glass', 'duotone', 'outline'],
  opticalStrokeTiers: { compact: 1.58, workbench: 1.16, display: 0.88, legacy: 1.85 },
  defaultStrokeWidth: 1.85,
  totalIcons: ALL_ICONS.length,
  v2PilotCount: V2_ICONS.length,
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
      v2Pilot: isV2,
      migrationBatch: mig?.['批次'] || '3 · 其余场景',
      recommendedStyle: recStyle,
      fallbackStyle,
      motionType: isV2 ? v2ById[id].type : 'css-legacy',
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
const mdRows = ALL_ICONS.map(ic => {
  const m = manifest.icons[ic.index - 1];
  const v2Badge = m.v2Pilot ? `v2 试点 (\`${m.recommendedStyle}\`)` : `计划 · 回退 \`${m.fallbackStyle}\``;
  return `| ${String(ic.index).padStart(2, '0')} | \`${ic.id}\` | ${ic.zh} | ${catMap[ic.category]} | ${v2Badge} | ${ic.zone} | ${ic.prototypeRefs.join(' · ')} |`;
}).join('\n');

const mappingMd = `# Texzi-Review.free 全量原型图标映射表（${ALL_ICONS.length} 枚 · Origami Icon v2）

> 本表由 \`scripts/build.mjs\` 自动生成，逐一追踪 \`Texzi-Review.free\`（7 页、87 屏画板、47 组件）与 \`texzi-app\`（含 v0.6.0–v0.6.4）原生工作台的全部图标槽位，并同步登记 \`spec/migration.csv\` 的 v2 迁移状态。

- **网格与几何**：\`24×24\` 网格 · \`2..22\` 活性区（所有中间帧与半线宽严守 \`0..24\`）· 外圆角 \`~2.5\` · 45° 折角 · 每枚 ≤ 4 语义部件
- **三套样式体系**：
  - **琉璃折面（\`glass\` · v2）**：以明度分前后、以同主题色带分材质，采用后片→内页→遮挡前片的真实绘制次序（零 \`<mask>\` / 模糊 / 滤镜，适配原生 NSH 实色路径），光学线宽 \`1.58u\`（12–19 DIP 去渐变）/ \`1.16u\`（20–31 DIP）/ \`0.88u\`（≥32 DIP 展示）。当前已完成 **${V2_ICONS.length} 枚首批试点**（20 枚设计包试点 + \`#101 settings-logs\`），其余 ${ALL_ICONS.length - V2_ICONS.length} 枚在 \`spec/migration.csv\` 登记并显式回退至 \`duotone\` / \`outline\`（绝不机械套渐变）。
  - **折纸双色（\`duotone\`）**：保留全量 ${ALL_ICONS.length} 枚兼容，适配密集编辑区与紧凑目录行。
  - **纯线性（\`outline\`）**：保留全量 ${ALL_ICONS.length} 枚 \`currentColor\` 纯轮廓兼容，供高对比度、面包屑与单色工具栏使用。
- **交付产物**：\`dist/animated/*.svg\`（${ALL_ICONS.length}）· \`dist/static/duotone/*.svg\`（${ALL_ICONS.length}）· \`dist/static/outline/*.svg\`（${ALL_ICONS.length}）· \`dist/static/glass/*.svg\`（${V2_ICONS.length}）· \`dist/v2/{glass,display,flat,poses,reversible,tracks}/*\`
- **关键语义区分约定（v0.6.1 – v0.6.4）**：
  - **工作区入口 vs 普通文件夹（\`#157\` · v2 首轮核心验收）**：
    - \`#18 workspace-folder\`（工作区文件夹）：**独占 45° 折角与亮纸内页**，18 DIP 悬停前片下翻让出约 29–30% 图形宽度、显露亮纸（对齐 F119/F124/F129/F162/F163/F172 节拍），真实展开后纸再抬高且移出保留；纯线性静止无标签态亦凭 45° 折角一眼分辨。
    - \`#100 folder\`（普通文件夹闭合）、\`#24 folder-open\`（展开命令/旧版展开端点）、\`#25 folder-plus\`（新建文件夹）：**共用页签、背板和底边基线**，空夹口、不带纸、不带折角，15 DIP 目录树与书架展开只动前片。
  - **设置页「应用日志」分组（\`#158\`）**：新增 \`#101 settings-logs\`（归入「设置、外观与状态」，已纳入首批 v2 试点），与 \`#96 settings-general\` / \`#97 settings-editor\` / \`#98 settings-files\` / \`#99 ui-language\` 视觉重量齐平，且与 \`#91 bell-notice\`（实时通知）、\`#32 markdown-doc\`、\`#89 file-code\` 清晰区分。
  - **Spotlight / 统一命令面板 vs 独立搜索（\`#92/#118\`）**：统一命令面板与 Spotlight 为同一面板，入口与面板头统一使用 \`#28 command\`；\`#95 command-spotlight\` 保留作备选；独立搜索保持专用于 \`#67 search\`。
  - **界面语言 vs 文档语法语言（\`#124\`）**：界面语言使用 \`#99 ui-language\`；文档语法高亮保持 \`#85 language-code\`。

| # | Icon ID | 中文名 | 分类 | v2 迁移状态 | 位置 / 语义 | 原型出处（Texzi-Review.free / 实码） |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- |
${mdRows}
`;
fs.writeFileSync(path.join(DOCS_DIR, 'PROTOTYPE_MAPPING.md'), mappingMd, 'utf8');

console.log(`Built ${ALL_ICONS.length} icons x 3 legacy formats (${ALL_ICONS.length * 3} SVGs) + ${V2_ICONS.length} v2 glass pilots (min contrast ${minContrast.toFixed(3)} across ${contrastPairs} pairs) + manifest.json + dist/index.html + docs/PROTOTYPE_MAPPING.md`);
