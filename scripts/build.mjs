#!/usr/bin/env node
/**
 * Origami Icon Build Pipeline
 * Generates:
 *   1. dist/animated/*.svg         (99 standalone hover-animated SVGs)
 *   2. dist/static/duotone/*.svg   (99 clean static Origami Duotone SVGs)
 *   3. dist/static/outline/*.svg   (99 clean static Pure Outline SVGs using currentColor)
 *   4. dist/manifest.json          (full machine-readable icon manifest)
 *   5. dist/index.html             (interactive 99-icon Origami Glass Studio)
 *   6. docs/PROTOTYPE_MAPPING.md   (99-icon traceability table -> Texzi-Review.free + v0.6.0/v0.6.1/v0.6.2)
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ALL_ICONS, CATEGORIES } from '../src/icons/index.mjs';
import { buildShowcaseHtml } from '../src/showcase-template.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const ANIM_DIR = path.join(DIST, 'animated');
const DUO_DIR = path.join(DIST, 'static', 'duotone');
const OUT_DIR = path.join(DIST, 'static', 'outline');
const DOCS_DIR = path.join(ROOT, 'docs');

const palettes = JSON.parse(fs.readFileSync(path.join(ROOT, 'spec', 'palettes.json'), 'utf8'));
const motionCss = fs.readFileSync(path.join(ROOT, 'src', 'motion.css'), 'utf8');

for (const d of [ANIM_DIR, DUO_DIR, OUT_DIR, DOCS_DIR]) {
  fs.mkdirSync(d, { recursive: true });
}
// Clean stale SVGs from output directories before regenerating
for (const d of [ANIM_DIR, DUO_DIR, OUT_DIR]) {
  for (const f of fs.readdirSync(d)) {
    if (f.endsWith('.svg')) fs.unlinkSync(path.join(d, f));
  }
}

// Convert dynamic SVG markup to crisp static Duotone SVG (Soft Ribbon light baseline, CSS-var overridable)
function toStaticDuotone(icon) {
  const uid = 'duo-' + icon.id;
  let inner = icon.innerSvg.replace(/__UID__/g, uid);
  // Remove hidden hover/toggle-only layers at rest
  inner = inner.replace(/<path class="tx-bold-heavy"[^>]*\/>/g, '');
  inner = inner.replace(/<[^>]*class="[^"]*\btx-lay-(side-wash|pill-side|line-side)\b[^"]*"[^>]*\/>/g, '');
  inner = inner.replace(/<g class="tx-wmax-back">[\s\S]*?<\/g>/g, '');
  inner = inner.replace(/<[^>]*class="[^"]*\btx-wmax-restore-bar\b[^"]*"[^>]*\/>/g, '');
  inner = inner.replace(/<[^>]*class="[^"]*\btx-strike-base\b[^"]*"[^>]*\/>/g, '');
  inner = inner.replace(/<g class="tx-tm-moon">[\s\S]*?<\/g>/g, '');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" role="img" aria-label="${icon.zh} (${icon.en})">
  <title>${icon.zh} · ${icon.en}</title>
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
  let inner = icon.innerSvg.replace(/__UID__/g, uid);
  inner = inner.replace(/<path class="tx-bold-heavy"[^>]*\/>/g, '');
  inner = inner.replace(/<[^>]*class="[^"]*\btx-lay-(side-wash|pill-side|line-side)\b[^"]*"[^>]*\/>/g, '');
  inner = inner.replace(/<g class="tx-wmax-back">[\s\S]*?<\/g>/g, '');
  inner = inner.replace(/<[^>]*class="[^"]*\btx-wmax-restore-bar\b[^"]*"[^>]*\/>/g, '');
  inner = inner.replace(/<[^>]*class="[^"]*\btx-strike-base\b[^"]*"[^>]*\/>/g, '');
  inner = inner.replace(/<g class="tx-tm-moon">[\s\S]*?<\/g>/g, '');
  inner = inner.replace(/<[^>]*class="[^"]*\b(tx-wash|tx-wash-stroke|tx-dogear-fill|tx-folder-crease|tx-table-cell-bg)\b[^"]*"[^>]*\/>/g, '');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" role="img" aria-label="${icon.zh} (${icon.en})">
  <title>${icon.zh} · ${icon.en}</title>
  <style>
    .tx-stroke, .tx-accent-stroke, .tx-table-focus { fill: none; stroke: currentColor; stroke-width: var(--ic-sw, 1.85); stroke-linecap: round; stroke-linejoin: round; }
    .tx-stroke-dot, .tx-accent-fill { fill: currentColor; stroke: none; }
    .tx-folder-sheet-body { fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linejoin: round; }
    .tx-folder-sheet-line { fill: none; stroke: currentColor; stroke-width: 1.3; stroke-linecap: round; }
  </style>
  ${inner.trim()}
</svg>\n`;
}

// Standalone hover-animated SVG
function toAnimatedSvg(icon) {
  const uid = 'anim-' + icon.id;
  const inner = icon.innerSvg.replace(/__UID__/g, uid);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="48" height="48" class="tx-icon tx-standalone" role="img" aria-label="${icon.zh} (${icon.en})">
  <title>${icon.zh} · ${icon.en}</title>
  <style>${motionCss}</style>
  ${inner.trim()}
</svg>\n`;
}

// 1. Export all 84 icons in 3 formats
for (const ic of ALL_ICONS) {
  fs.writeFileSync(path.join(ANIM_DIR, `${ic.id}.svg`), toAnimatedSvg(ic), 'utf8');
  fs.writeFileSync(path.join(DUO_DIR, `${ic.id}.svg`), toStaticDuotone(ic), 'utf8');
  fs.writeFileSync(path.join(OUT_DIR, `${ic.id}.svg`), toStaticOutline(ic), 'utf8');
}

// 2. Write manifest.json
const manifest = {
  name: 'origami-icon',
  version: '1.0.0',
  aesthetic: 'Origami Glass (折纸琉璃)',
  grid: '24x24',
  styles: ['duotone', 'outline'],
  defaultStrokeWidth: 1.85,
  totalIcons: ALL_ICONS.length,
  categories: CATEGORIES,
  icons: ALL_ICONS.map(({ index, id, category, zh, en, zone, prototypeRefs, motion, toggleable }) => ({
    index, id, category, zh, en, zone, prototypeRefs, motion,
    toggleable: !!toggleable,
    files: {
      animated: `dist/animated/${id}.svg`,
      staticDuotone: `dist/static/duotone/${id}.svg`,
      staticOutline: `dist/static/outline/${id}.svg`,
    },
  })),
};
fs.writeFileSync(path.join(DIST, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n', 'utf8');

// 3. Write full interactive HTML showcase
const showcaseHtml = buildShowcaseHtml({ icons: ALL_ICONS, categories: CATEGORIES, palettes, motionCss, isInline: false });
fs.writeFileSync(path.join(DIST, 'index.html'), showcaseHtml, 'utf8');

// 4. Write Orca chat inline preview if env or known scratch exists
const orcaScratch = process.env.ORCA_CHAT_SCRATCH_DIR || 'C:\\Users\\eehyk\\AppData\\Roaming\\orca\\chat-scratch\\8f88e4c43576b575f9d753497951c04b';
if (fs.existsSync(orcaScratch)) {
  const inlineHtml = buildShowcaseHtml({ icons: ALL_ICONS, categories: CATEGORIES, palettes, motionCss, isInline: true });
  fs.writeFileSync(path.join(orcaScratch, 'origami-icon-full-99-v8.html'), inlineHtml, 'utf8');
  console.log('Wrote Orca inline visual:', path.join(orcaScratch, 'origami-icon-full-99-v8.html'), 'bytes:', Buffer.byteLength(inlineHtml, 'utf8'));
}

// 5. Write docs/PROTOTYPE_MAPPING.md
const catMap = Object.fromEntries(CATEGORIES.map(c => [c.id, c.zh]));
const mdRows = ALL_ICONS.map(ic =>
  `| ${String(ic.index).padStart(2, '0')} | \`${ic.id}\` | ${ic.zh} | ${catMap[ic.category]} | ${ic.zone} | ${ic.prototypeRefs.join(' · ')} |`
).join('\n');

const mappingMd = `# Texzi-Review.free 全量原型图标映射表（${ALL_ICONS.length} 枚）

> 本表由 \`scripts/build.mjs\` 自动生成，逐一追踪 \`Texzi-Review.free\`（7 页、87 屏画板、47 组件）与 \`texzi-app\`（含 v0.6.0 / v0.6.1 / v0.6.2）原生工作台的全部图标槽位。

- **网格与规范**：\`24×24\` 网格 · 80% 活性区 · 圆头圆角 · 折纸微折角 + 低权重柔光衬层
- **定稿样式**：仅保留 **折纸双色（\`duotone\`）** 与 **纯线性（\`outline\`）** 2 套样式
- **交付产物**：\`dist/animated/*.svg\`（交互动态）· \`dist/static/duotone/*.svg\`（静态双色）· \`dist/static/outline/*.svg\`（静态纯线性 \`currentColor\`）
- **关键语义区分约定（v0.6.1 / v0.6.2）**：
  - **Spotlight / 统一命令面板 vs 独立搜索（\`#92/#118\`）**：Spotlight 与命令面板为同一面板，其顶栏入口与面板头统一采用既有 \`#28 command\`（统一命令）；\`#95 command-spotlight\` 保留在 99 枚图标库中作为备选命令入口图标；独立搜索（侧栏跨文件搜索、文内查找 \`Ctrl+F\`、设置筛选）保持专用于 \`#67 search\`。
  - **设置页分组图标（\`#92\`）**：左侧导航「常用」使用 \`#96 settings-general\`、「编辑器」使用 \`#97 settings-editor\`、「文件与恢复」使用 \`#98 settings-files\`（与页内动作按钮「恢复默认」\`#84 restore-draft\` 清晰区分）。
  - **界面语言 vs 文档语法语言（\`#124\`）**：设置页切换 Texzi 界面语言使用 \`#99 ui-language\`；底栏文档代码语言/语法高亮保持使用 \`#85 language-code\`。
  - **富文本 / 纯文本双图标悬浮切换（\`#137\`）**：\`#33 rich-mode\` 与 \`#34 source-mode\` 均采用去外框、光学齐平设计，适配 14–16 DIP 紧凑无文字悬浮切换胶囊。

| # | Icon ID | 中文名 | 分类 | 位置 / 语义 | 原型出处（Texzi-Review.free / 实码） |
| :-: | :--- | :--- | :--- | :--- | :--- |
${mdRows}
`;
fs.writeFileSync(path.join(DOCS_DIR, 'PROTOTYPE_MAPPING.md'), mappingMd, 'utf8');

console.log(`Built ${ALL_ICONS.length} icons x 3 formats (${ALL_ICONS.length * 3} SVGs) + manifest.json + dist/index.html + docs/PROTOTYPE_MAPPING.md`);
