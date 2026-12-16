// Builds the offline interactive Origami Icon v2 Studio HTML (dist/index.html & Orca inline visual)
// Supports: glass (v2) / duotone / outline, 5x2 official themes, 15/18/20/24/48 DIP real optical sizing,
// true reversible RAF hover/interrupt/0.25x slow-mo/reduced-motion controller, and Modern + Bookshelf live workbench comparison.

export function buildShowcaseHtml({ icons, categories, palettes, themes, motionCss, v2ArtSource, manifestIcons, isInline = false }) {
  const manifestById = Object.fromEntries((manifestIcons || []).map(m => [m.id, m]));
  const iconsMeta = icons.map(({ index, id, file, category, zh, en, zone, prototypeRefs, motion, toggleable, toggleLabel, stateLabels }) => {
    const m = manifestById[id] || {};
    return {
      index, id, file, category, zh, en, zone, prototypeRefs, motion,
      toggleable: !!toggleable,
      toggleLabel: toggleLabel || '',
      stateLabels: stateLabels || null,
      v2Pilot: !!m.v2Pilot,
      recommendedStyle: m.recommendedStyle || 'duotone',
      fallbackStyle: m.fallbackStyle || 'duotone',
      motionType: m.motionType || 'css-legacy',
      migrationBatch: m.migrationBatch || '3 · 其余场景',
    };
  });

  // Transform src/v2-art.mjs ESM exports into an inline IIFE namespace V2Art so dist/index.html works 100% offline via file://
  const v2InlineJs = v2ArtSource
    .replace(/^export const /gm, 'const ')
    .replace(/^export function /gm, 'function ') +
    '\nreturn { icons, V2_PILOT_IDS, clamp, curve, impulse, sample, rgb, mix, contrast, resolve, render };';

  const svgMapEntries = icons.map(ic => `  ${JSON.stringify(ic.id)}: ${JSON.stringify(ic.innerSvg)}`).join(',\n');
  const outerPad = isInline ? '0' : '20px 24px 38px';
  const maxW = isInline ? 'none' : '1220px';
  const marginAuto = isInline ? '0' : '0 auto';

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Origami Icon v2 · Texzi 全量 ${icons.length} 枚折纸琉璃图标库（glass / duotone / outline）</title>
<style>
  *, *::before, *::after { box-sizing: border-box; }
  html, body {
    margin: 0; padding: 0;
    font-family: "Segoe UI Variable Text", "Segoe UI", "Microsoft YaHei UI", system-ui, sans-serif;
    background: ${isInline ? 'transparent' : 'var(--tx-paper-subtle, #F6F7FB)'};
    color: var(--tx-ink1, #181B25);
    -webkit-font-smoothing: antialiased;
  }
  .studio { max-width: ${maxW}; margin: ${marginAuto}; padding: ${outerPad}; }
  .shell-frame {
    border-radius: 14px; padding: 14px;
    background: linear-gradient(132deg, var(--tx-wash-start) 0%, var(--tx-wash-mid) 55%, var(--tx-wash-end) 100%);
    border: 1px solid var(--tx-hairline);
    transition: background 220ms ease, border-color 220ms ease;
  }
  .studio-hd {
    display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
    gap: 10px 14px; margin-bottom: 11px;
  }
  .brand-title { display: flex; align-items: center; gap: 10px; }
  .z-badge {
    width: 30px; height: 30px; border-radius: 8px;
    background: linear-gradient(120deg, var(--tx-ribbon-start) 0%, var(--tx-ribbon-mid) 48%, var(--tx-ribbon-end) 100%);
    color: #fff; font-weight: 700; font-size: 13px;
    display: grid; place-items: center; box-shadow: 0 2px 6px rgba(24,28,48,0.14);
  }
  .brand-title h1 { margin: 0; font-size: 15.5px; font-weight: 650; color: var(--tx-ink1); }
  .brand-title p { margin: 2px 0 0; font-size: 11.5px; color: var(--tx-muted); }
  .controls { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
  .ctrl-group {
    display: inline-flex; align-items: center; gap: 2px;
    padding: 3px; border-radius: 8px; background: var(--tx-recessed);
  }
  .chip-btn {
    border: 0; border-radius: 6px; background: transparent; color: var(--tx-ink2);
    font: inherit; font-size: 11.5px; font-weight: 500; height: 24px; padding: 0 8px;
    cursor: pointer; transition: background 140ms ease, color 140ms ease; white-space: nowrap;
  }
  .chip-btn:hover { background: var(--tx-hover-bg); color: var(--tx-ink1); }
  .chip-btn.active {
    background: var(--tx-paper); color: var(--tx-accent); font-weight: 650;
    box-shadow: 0 1px 2px rgba(20,24,42,0.08);
  }
  .chip-btn:focus-visible, .pal-btn:focus-visible, .action-btn:focus-visible, .cat-tab:focus-visible, .wb-row:focus-visible, .card:focus-visible {
    outline: 2px solid var(--tx-accent); outline-offset: 1px;
  }
  .action-btn {
    border: 0; border-radius: 7px; background: var(--tx-accent); color: var(--tx-on-primary, #fff);
    font: inherit; font-size: 11.5px; font-weight: 600; height: 28px; padding: 0 10px;
    cursor: pointer; transition: background 140ms ease; white-space: nowrap;
  }
  .action-btn:hover { background: var(--tx-accent-hover); }
  .action-btn.ghost {
    background: var(--tx-paper); color: var(--tx-ink1); border: 1px solid var(--tx-hairline);
  }
  .action-btn.ghost.active { background: var(--tx-active-bg); color: var(--tx-accent); border-color: var(--tx-accent); }

  .pal-bar {
    display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
    gap: 8px 12px; padding: 7px 10px; border-radius: 10px; margin-bottom: 10px;
    background: var(--tx-paper); border: 1px solid var(--tx-hairline);
  }
  .pal-bar-left { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
  .pal-bar-lbl { font-size: 11.5px; font-weight: 600; color: var(--tx-ink2); margin-right: 2px; white-space: nowrap; }
  .pal-pills { display: inline-flex; flex-wrap: wrap; align-items: center; gap: 4px; }
  .pal-btn {
    display: inline-flex; align-items: center; gap: 6px;
    height: 27px; padding: 0 9px 0 7px; border-radius: 7px;
    border: 1px solid transparent; background: var(--tx-recessed);
    color: var(--tx-ink2); font: inherit; font-size: 11.5px; font-weight: 500;
    cursor: pointer; transition: background 150ms ease, border-color 150ms ease, color 150ms ease;
    white-space: nowrap;
  }
  .pal-btn:hover { background: var(--tx-hover-bg); color: var(--tx-ink1); }
  .pal-btn.active {
    background: var(--tx-paper); color: var(--tx-accent); font-weight: 650;
    border-color: var(--tx-accent); box-shadow: 0 1px 3px rgba(20,24,42,0.08);
  }
  .pal-btn .sw-pair { display: inline-flex; align-items: center; }
  .pal-btn .dot-acc { width: 11px; height: 11px; border-radius: 99px; border: 1px solid rgba(0,0,0,0.08); }
  .pal-btn .dot-wash { width: 9px; height: 9px; border-radius: 99px; margin-left: -3px; border: 1px solid rgba(0,0,0,0.08); }
  .token-chips {
    display: inline-flex; flex-wrap: wrap; align-items: center; gap: 5px;
    font-family: "Cascadia Mono", Consolas, monospace; font-size: 10px; color: var(--tx-muted);
  }
  .tok-chip {
    display: inline-flex; align-items: center; gap: 4px;
    padding: 2px 6px; border-radius: 6px; background: var(--tx-paper-subtle);
    border: 1px solid var(--tx-hairline);
  }
  .tok-sw { width: 8px; height: 8px; border-radius: 2px; border: 1px solid rgba(128,128,128,0.28); }

  /* v2 Reversible Workbench Panel */
  .v2-workbench {
    border-radius: 12px; padding: 11px 12px; margin-bottom: 10px;
    background: var(--tx-paper); border: 1px solid var(--tx-hairline);
  }
  .wb-hd {
    display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
    gap: 8px; margin-bottom: 10px;
  }
  .wb-title { font-size: 12.5px; font-weight: 650; color: var(--tx-ink1); }
  .wb-sub { font-size: 11px; color: var(--tx-muted); margin-left: 6px; }
  .wb-grid {
    display: grid; grid-template-columns: minmax(250px, 1fr) minmax(250px, 1fr) minmax(260px, 1.15fr); gap: 10px;
  }
  @media (max-width: 920px) { .wb-grid { grid-template-columns: 1fr; } }
  .wb-col {
    border-radius: 9px; padding: 8px; background: var(--tx-paper-subtle); border: 1px solid var(--tx-hairline);
    display: flex; flex-direction: column; gap: 3px;
  }
  .wb-col-hd {
    display: flex; align-items: center; justify-content: space-between;
    font-size: 10.5px; font-weight: 650; color: var(--tx-muted); padding: 0 4px 4px;
    border-bottom: 1px solid var(--tx-hairline); margin-bottom: 3px;
  }
  .wb-row {
    width: 100%; border: 0; border-radius: 7px; padding: 0 8px; height: 29px;
    background: transparent; color: var(--tx-ink1); font: inherit; font-size: 12px;
    display: flex; align-items: center; gap: 7px; cursor: pointer; text-align: left;
    position: relative; transition: background 110ms ease;
  }
  .wb-row:hover { background: var(--tx-hover-bg); }
  .wb-row.is-selected { background: var(--tx-active-bg); color: var(--tx-accent); font-weight: 600; }
  .wb-row.is-selected::before {
    content: ""; position: absolute; left: 0; top: 5px; bottom: 5px; width: 3px; border-radius: 99px; background: var(--tx-accent);
  }
  .wb-row.indent { padding-left: 20px; }
  .wb-row .wb-slot { display: inline-grid; place-items: center; flex-shrink: 0; pointer-events: none; }
  .wb-row .wb-chev { font-size: 10px; color: var(--tx-muted); width: 10px; text-align: center; pointer-events: none; }
  .wb-row .wb-tag {
    margin-left: auto; font-size: 10px; padding: 1px 6px; border-radius: 99px;
    background: var(--tx-recessed); color: var(--tx-muted); font-weight: 500; pointer-events: none;
  }
  .wb-row.is-selected .wb-tag { background: var(--tx-paper); color: var(--tx-accent); }
  .wb-insp {
    display: flex; flex-direction: column; justify-content: space-between; gap: 8px;
  }
  .wb-insp-top { display: flex; align-items: center; gap: 12px; }
  .wb-loupe {
    width: 68px; height: 68px; border-radius: 10px; background: var(--tx-paper);
    border: 1px solid var(--tx-hairline); display: grid; place-items: center; flex-shrink: 0;
  }
  .wb-insp-meta h3 { margin: 0; font-size: 13px; color: var(--tx-ink1); }
  .wb-insp-meta p { margin: 3px 0 0; font-size: 11px; color: var(--tx-ink2); line-height: 1.4; }
  .wb-sizes {
    display: flex; align-items: flex-end; justify-content: space-between; gap: 6px;
    padding: 6px 10px; border-radius: 8px; background: var(--tx-paper); border: 1px solid var(--tx-hairline);
  }
  .wb-sz { display: flex; flex-direction: column; align-items: center; gap: 3px; font-size: 9.5px; color: var(--tx-muted); font-family: "Cascadia Mono", Consolas, monospace; }
  .wb-scrub { display: flex; align-items: center; gap: 8px; font-size: 10.5px; color: var(--tx-muted); }
  .wb-scrub input[type="range"] { flex: 1; accent-color: var(--tx-accent); }

  .filter-bar {
    display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
    gap: 8px; padding: 8px 10px; border-radius: 10px; background: var(--tx-paper);
    border: 1px solid var(--tx-hairline); margin-bottom: 10px;
  }
  .cat-tabs { display: flex; flex-wrap: wrap; gap: 4px; }
  .cat-tab {
    border: 0; border-radius: 6px; background: transparent; color: var(--tx-ink2);
    font: inherit; font-size: 11.5px; font-weight: 500; height: 26px; padding: 0 9px;
    cursor: pointer; transition: background 140ms ease, color 140ms ease;
  }
  .cat-tab:hover { background: var(--tx-hover-bg); color: var(--tx-ink1); }
  .cat-tab.active { background: var(--tx-active-bg); color: var(--tx-accent); font-weight: 600; }
  .search-input {
    height: 26px; width: 196px; padding: 0 10px; border-radius: 6px;
    border: 1px solid var(--tx-hairline); background: var(--tx-paper-subtle);
    color: var(--tx-ink1); font: inherit; font-size: 12px; outline: none;
  }
  .search-input:focus { border-color: var(--tx-accent); }

  .paper-stage {
    border-radius: 12px; background: var(--tx-paper); border: 1px solid var(--tx-hairline);
    padding: 12px;
  }
  .icon-grid {
    display: grid; grid-template-columns: repeat(auto-fill, minmax(182px, 1fr)); gap: 9px;
  }
  .card {
    position: relative; border-radius: 10px; padding: 10px 10px 9px;
    background: var(--tx-paper-subtle); border: 1px solid var(--tx-hairline);
    cursor: pointer; transition: background 140ms ease, border-color 140ms ease;
    display: flex; flex-direction: column; gap: 6px; text-align: left; font: inherit; color: inherit;
  }
  .card:hover { background: var(--tx-paper); border-color: var(--tx-accent); }
  .card.is-active { border-color: var(--tx-accent); background: var(--tx-paper); }
  .card-top { display: flex; justify-content: space-between; align-items: center; gap: 4px; font-size: 10px; color: var(--tx-muted); width: 100%; }
  .card-idx { font-family: "Cascadia Mono", Consolas, monospace; font-weight: 650; }
  .badge-v2 {
    font-size: 9.5px; font-weight: 650; padding: 1px 6px; border-radius: 99px;
    background: var(--tx-active-bg); color: var(--tx-accent);
  }
  .badge-fb {
    font-size: 9.5px; font-weight: 500; padding: 1px 6px; border-radius: 99px;
    background: var(--tx-recessed); color: var(--tx-muted);
  }
  .hero-well {
    display: flex; align-items: center; justify-content: space-between; width: 100%;
    padding: 8px 10px; border-radius: 8px; background: var(--tx-paper); border: 1px solid var(--tx-hairline);
  }
  .size-ladder { display: flex; align-items: flex-end; gap: 6px; }
  .sz-item { display: flex; flex-direction: column; align-items: center; gap: 2px; font-size: 9px; color: var(--tx-muted); font-family: "Cascadia Mono", Consolas, monospace; }
  .card-name { font-size: 12.5px; font-weight: 650; color: var(--tx-ink1); }
  .card-id { font-size: 10.5px; font-family: "Cascadia Mono", Consolas, monospace; color: var(--tx-muted); }
  .card-motion { margin: 0; font-size: 10.5px; line-height: 1.4; color: var(--tx-ink2); min-height: 29px; }
  .card-foot { display: flex; justify-content: space-between; align-items: center; gap: 6px; font-size: 10px; color: var(--tx-accent); width: 100%; }
  .state-pill {
    font-size: 9.5px; font-weight: 600; padding: 1px 6px; border-radius: 99px;
    background: var(--tx-recessed); color: var(--tx-ink2); white-space: nowrap;
  }
  .card.is-active .state-pill { background: var(--tx-active-bg); color: var(--tx-accent); }
  .spec-bar {
    display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px;
    margin-top: 10px; font-size: 11px; color: var(--tx-muted); padding: 0 2px;
  }
  .spec-bar code { font-family: "Cascadia Mono", Consolas, monospace; color: var(--tx-ink1); }

  ${motionCss}
</style>
</head>
<body>
<div class="studio" id="studio" data-style="glass">
  <div class="shell-frame">
    <div class="studio-hd">
      <div class="brand-title">
        <div class="z-badge">Z</div>
        <div>
          <h1>Origami Icon v2 · Texzi 全量 ${icons.length} 枚折纸琉璃图标库</h1>
          <p>首批 21 枚 v2 琉璃折面试点（含 #100 普通目录 / #101 应用日志）· 保留 duotone &amp; outline 全量兼容 · 可逆进度动效与 15–48 DIP 光学线宽分级</p>
        </div>
      </div>
      <div class="controls">
        <div class="ctrl-group" id="modeGroup">
          <button type="button" class="chip-btn active" data-mode="light">浅色</button>
          <button type="button" class="chip-btn" data-mode="dark">深色</button>
        </div>
        <div class="ctrl-group" id="styleGroup">
          <button type="button" class="chip-btn active" data-style="glass">琉璃折面 v2</button>
          <button type="button" class="chip-btn" data-style="duotone">折纸双色</button>
          <button type="button" class="chip-btn" data-style="outline">纯线性</button>
        </div>
        <div class="ctrl-group" id="sizeGroup" title="切换实尺预览与光学线宽档位">
          <button type="button" class="chip-btn" data-size="15">15</button>
          <button type="button" class="chip-btn" data-size="18">18</button>
          <button type="button" class="chip-btn" data-size="20">20</button>
          <button type="button" class="chip-btn active" data-size="24">24</button>
          <button type="button" class="chip-btn" data-size="48">48</button>
        </div>
        <button type="button" class="action-btn ghost" id="flatBtn" title="关闭渐变与细高光，验证 NSH 原生实色回退">实色 Flat</button>
        <button type="button" class="action-btn ghost" id="slowBtn">慢放 0.25×</button>
        <button type="button" class="action-btn ghost" id="reduceBtn">减少动效</button>
      </div>
    </div>

    <div class="pal-bar">
      <div class="pal-bar-left">
        <span class="pal-bar-lbl">官方配色 (5×2)：</span>
        <div class="pal-pills" id="palGroup" role="radiogroup" aria-label="切换 Texzi 5 套官方配色"></div>
      </div>
      <div class="token-chips" id="tokenChips"></div>
    </div>

    <!-- v2 Reversible Motion & Modern/Bookshelf Live Workbench -->
    <div class="v2-workbench">
      <div class="wb-hd">
        <div>
          <span class="wb-title">v2 工作台实时联调（现代侧栏 &amp; 书架面板 · 可逆悬停 / 快扫立即折返 / 点击真实提交）</span>
          <span class="wb-sub">快速划过各行验证 0 ms 起动与中途折返不排队；点击工作区/目录/任务/只读锁独立切换真实业务态</span>
        </div>
        <button type="button" class="action-btn" id="sweepDemoBtn">模拟快速连扫</button>
      </div>
      <div class="wb-grid">
        <div class="wb-col">
          <div class="wb-col-hd"><span>现代布局 · Modern 侧栏</span><span>工作区 18 / 目录 15 DIP</span></div>
          <div id="modernRail"></div>
        </div>
        <div class="wb-col">
          <div class="wb-col-hd"><span>设置 &amp; 书架试点行</span><span>16 / 18 / 20 DIP 齐平</span></div>
          <div id="settingsRail"></div>
        </div>
        <div class="wb-col wb-insp">
          <div class="wb-col-hd"><span>当前焦点逐帧校样（可拖动进度 h）</span><span id="inspTierLbl">24 DIP · 1.16u</span></div>
          <div class="wb-insp-top">
            <div class="wb-loupe" id="inspLoupe"></div>
            <div class="wb-insp-meta">
              <h3 id="inspTitle">工作区 · workspace-folder</h3>
              <p id="inspDesc">底边和页签固定。前片让开，亮纸从夹层露出。展开后，纸张进一步升起。</p>
            </div>
          </div>
          <div class="wb-sizes" id="inspSizes"></div>
          <div class="wb-scrub">
            <span>悬停 h</span>
            <input type="range" id="inspRange" min="0" max="100" value="0" />
            <span id="inspPct">0%</span>
            <button type="button" class="chip-btn" id="inspCommitBtn">切换业务态</button>
          </div>
        </div>
      </div>
    </div>

    <div class="filter-bar">
      <div class="cat-tabs" id="catTabs"></div>
      <input type="search" class="search-input" id="searchInput" placeholder="筛选图标 ID / 中文名 / 槽位…" />
    </div>

    <div class="paper-stage">
      <div class="icon-grid" id="iconGrid"></div>
    </div>

    <div class="spec-bar">
      <span>规范：<code>24×24</code> 网格 · <code>glass / duotone / outline</code> · 光学线宽 <code>1.58 / 1.16 / 0.88</code> · 零 <code>&lt;mask&gt;</code>/滤镜原生路径 · 可逆进度控制器</span>
      <span id="themeReadout"></span>
    </div>
  </div>
</div>

<script>
const V2Art = (function(){
${v2InlineJs}
})();

const THEMES = ${JSON.stringify(themes)};
const PALETTES = ${JSON.stringify(palettes)};
const CATEGORIES = ${JSON.stringify(categories)};
const ICONS = ${JSON.stringify(iconsMeta)};
const SVG_MAP = {
${svgMapEntries}
};

const qs = new URLSearchParams(location.search);
let state = {
  palette: THEMES[qs.get('palette')] ? qs.get('palette') : 'soft-ribbon',
  mode: qs.get('mode') === 'dark' ? 'dark' : 'light',
  style: ['glass', 'duotone', 'outline'].includes(qs.get('style')) ? qs.get('style') : 'glass',
  size: [15, 18, 20, 24, 48].includes(Number(qs.get('size'))) ? Number(qs.get('size')) : 24,
  flat: qs.get('flat') === '1',
  slow: false,
  reduced: window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  category: qs.get('cat') || 'all',
  query: '',
  inspId: 'workspace-folder',
  inspH: 0,
};

let uidCounter = 0;
const committedValues = Object.create(null); // Persists true business state a (0 or 1) by icon id across filter/theme changes
const activeControllers = new Set();
let rafId = 0;

function resolvedColor() {
  return V2Art.resolve(THEMES[state.palette][state.mode]);
}

function opticalTierLabel(sz, style) {
  if (style !== 'glass') return sz + ' DIP · 1.85u (' + style + ')';
  if (sz < 20) return sz + ' DIP · 1.58u 紧凑实色';
  if (sz >= 32) return sz + ' DIP · 0.88u 展示母版';
  return sz + ' DIP · 1.16u 工作台';
}

function renderV2Html(id, size, h, a, uidPrefix, overrideStyle) {
  const st = overrideStyle || state.style;
  const c = resolvedColor();
  const isDisplay = st === 'glass' && size >= 32 && !state.flat;
  return V2Art.render(id, c, {
    uid: uidPrefix + '-' + (++uidCounter),
    size,
    progress: h,
    value: a,
    style: st,
    flat: state.flat || size < 20,
    display: isDisplay,
  });
}

function renderLegacyHtml(id, size, fallbackStyle) {
  const u = 'lg-' + (++uidCounter) + '-' + id;
  return '<span data-style="' + fallbackStyle + '" style="display:inline-grid;place-items:center">' +
    '<svg class="tx-icon" viewBox="0 0 24 24" width="' + size + '" height="' + size + '" aria-hidden="true">' +
    SVG_MAP[id].replace(/__UID__/g, u) + '</svg></span>';
}

// Reversible RAF Controller (gateMs=0, immediate mid-flight reversal with D*sqrt(|h1-h0|), stops when settled)
function createV2Controller(id, drawFn) {
  const meta = V2Art.icons.find(x => x.id === id);
  const ctrl = {
    id, meta,
    h: 0, a: committedValues[id] || 0,
    h0: 0, h1: 0, hStart: 0, hDur: 0,
    a0: committedValues[id] || 0, a1: committedValues[id] || 0, aStart: 0, aDur: 0,
    pulseStart: -1,
    draw() { drawFn(this.h, this.a); },
    hover(enter) {
      const now = performance.now();
      const speed = state.slow ? 4 : 1;
      if (state.reduced) {
        this.h = 0; this.h0 = 0; this.h1 = 0; this.hDur = 0; this.pulseStart = -1;
        this.draw(); return;
      }
      if (meta.type === 'pulse') {
        if (enter && this.pulseStart < 0) {
          this.pulseStart = now;
          this.hDur = meta.enter * speed;
          scheduleTick(this);
        }
        return;
      }
      const target = enter ? 1 : 0;
      if (target === this.h1 && this.hDur > 0) return;
      const dist = Math.abs(target - this.h);
      if (dist < 0.001) { this.h = target; this.hDur = 0; this.draw(); return; }
      this.h0 = this.h;
      this.h1 = target;
      this.hStart = now;
      const baseDur = (enter ? meta.enter : meta.exit) * speed;
      this.hDur = Math.max(16, baseDur * Math.sqrt(dist));
      scheduleTick(this);
    },
    commit(nextVal) {
      const target = nextVal ? 1 : 0;
      committedValues[id] = target;
      const now = performance.now();
      const speed = state.slow ? 4 : 1;
      if (state.reduced) {
        this.a = target; this.a0 = target; this.a1 = target; this.aDur = 0;
        if (target === 1) { this.h = 0; this.h1 = 0; this.hDur = 0; }
        this.draw(); return;
      }
      const dist = Math.abs(target - this.a);
      this.a0 = this.a; this.a1 = target; this.aStart = now;
      this.aDur = Math.max(16, (target ? meta.enter : meta.exit) * speed * Math.sqrt(Math.max(dist, 0.25)));
      if (target === 0 && this.h > 0) {
        this.h0 = this.h; this.h1 = 0; this.hStart = now;
        this.hDur = Math.max(16, meta.exit * speed * Math.sqrt(this.h));
      }
      scheduleTick(this);
    },
    step(now) {
      let running = false;
      if (this.pulseStart >= 0) {
        const t = (now - this.pulseStart) / this.hDur;
        if (t >= 1) { this.h = 0; this.pulseStart = -1; }
        else { this.h = V2Art.impulse(meta, t); running = true; }
      } else if (this.hDur > 0) {
        const t = Math.min(1, (now - this.hStart) / this.hDur);
        const eased = V2Art.curve(meta, t, this.h1 < this.h0);
        this.h = this.h0 + (this.h1 - this.h0) * eased;
        if (t >= 1) { this.h = this.h1; this.hDur = 0; } else running = true;
      }
      if (this.aDur > 0) {
        const t = Math.min(1, (now - this.aStart) / this.aDur);
        const eased = V2Art.curve(meta, t, this.a1 < this.a0);
        this.a = this.a0 + (this.a1 - this.a0) * eased;
        if (t >= 1) {
          this.a = this.a1; this.aDur = 0;
          if (this.a === 1 && this.h1 === 1) { this.h = 0; this.h1 = 0; this.hDur = 0; }
        } else running = true;
      }
      this.draw();
      return running;
    }
  };
  ctrl.draw();
  return ctrl;
}

function scheduleTick(ctrl) {
  activeControllers.add(ctrl);
  if (!rafId) rafId = requestAnimationFrame(tickAll);
}
function tickAll(now) {
  rafId = 0;
  for (const ctrl of Array.from(activeControllers)) {
    if (!ctrl.step(now)) activeControllers.delete(ctrl);
  }
  if (activeControllers.size > 0) rafId = requestAnimationFrame(tickAll);
}

// Track all live v2 redraw callbacks for theme/style/size sync
const v2RedrawHooks = [];

function updateInspector(id) {
  state.inspId = id;
  const meta = V2Art.icons.find(x => x.id === id) || V2Art.icons[0];
  const a = committedValues[meta.id] || 0;
  const h = state.inspH;
  document.getElementById('inspTitle').textContent = meta.name + ' · ' + meta.id + ' (' + meta.type + ' · ' + meta.enter + '/' + meta.exit + 'ms)';
  document.getElementById('inspDesc').textContent = meta.detail;
  document.getElementById('inspTierLbl').textContent = opticalTierLabel(state.size, state.style);
  document.getElementById('inspLoupe').innerHTML = renderV2Html(meta.id, 52, h, a, 'insp-lg');
  const szWrap = document.getElementById('inspSizes');
  szWrap.innerHTML = [15, 18, 20, 24, 32].map(sz =>
    '<div class="wb-sz">' + renderV2Html(meta.id, sz, h, a, 'insp-' + sz) + '<span>' + sz + '</span></div>'
  ).join('');
  const cBtn = document.getElementById('inspCommitBtn');
  cBtn.style.display = meta.on ? '' : 'none';
  if (meta.on) cBtn.textContent = a ? ('当前：' + meta.on + ' → ' + meta.off) : ('当前：' + meta.off + ' → ' + meta.on);
}

// Build Workbench interactive rails
const wbRows = [];
function buildWorkbench() {
  const modernDefs = [
    { id: 'workspace-folder', label: 'Texzi-Notes', tag: '工作区 · 18', size: 18, toggle: true },
    { id: 'folder', label: '项目笔记', tag: '目录 · 15', size: 15, toggle: true, indent: true },
    { id: 'markdown-doc', label: 'v0.6.4 路线图.md', tag: '文档 · 15', size: 15, indent: true },
    { id: 'task-checkbox', label: '任务开关（悬停不勾选）', tag: '确认提交', size: 18, toggle: true },
    { id: 'lock-readonly', label: '只读锁（悬停不抬梁）', tag: '确认解锁', size: 18, toggle: true },
    { id: 'split-view', label: '左右分屏', tag: '确认等宽', size: 18, toggle: true },
  ];
  const settingsDefs = [
    { id: 'settings', label: '设置与主题', tag: '20 DIP', size: 20, selected: true },
    { id: 'settings-editor', label: '编辑器设置', tag: '16 DIP', size: 16 },
    { id: 'settings-logs', label: '应用日志 (#158 NEW)', tag: '16 DIP', size: 16 },
    { id: 'quote', label: '引用块（双引号接力）', tag: 'sequence', size: 18 },
    { id: 'keyboard', label: '快捷键（键帽接力）', tag: 'sequence', size: 18 },
    { id: 'layout-bookshelf', label: '书架布局', tag: '20 DIP', size: 20 },
  ];

  let selectedBtn = null;
  function mountList(containerId, defs) {
    const el = document.getElementById(containerId);
    el.innerHTML = '';
    defs.forEach(def => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'wb-row' + (def.indent ? ' indent' : '') + (def.selected ? ' is-selected' : '');
      if (def.selected) selectedBtn = btn;
      const slot = document.createElement('span');
      slot.className = 'wb-slot';
      slot.style.width = Math.max(20, def.size) + 'px';
      slot.style.height = Math.max(20, def.size) + 'px';
      const chev = def.id === 'folder' ? '<span class="wb-chev">▸</span>' : '';
      btn.innerHTML = chev;
      btn.appendChild(slot);
      const lbl = document.createElement('span'); lbl.textContent = def.label; btn.appendChild(lbl);
      const tag = document.createElement('span'); tag.className = 'wb-tag'; tag.textContent = def.tag; btn.appendChild(tag);

      const ctrl = createV2Controller(def.id, (h, a) => {
        slot.innerHTML = renderV2Html(def.id, def.size, h, a, 'wb-' + def.id);
        const ch = btn.querySelector('.wb-chev');
        if (ch) ch.textContent = a > 0.5 ? '▾' : '▸';
      });
      v2RedrawHooks.push(() => { ctrl.a = committedValues[def.id] || 0; ctrl.draw(); });

      btn.addEventListener('pointerenter', () => {
        ctrl.hover(true);
        state.inspH = 0;
        document.getElementById('inspRange').value = '0';
        document.getElementById('inspPct').textContent = '0%';
        updateInspector(def.id);
      });
      btn.addEventListener('pointerleave', () => ctrl.hover(false));
      btn.addEventListener('click', () => {
        if (selectedBtn && selectedBtn !== btn) selectedBtn.classList.remove('is-selected');
        btn.classList.add('is-selected');
        selectedBtn = btn;
        if (def.toggle) {
          const next = !(committedValues[def.id] || 0);
          ctrl.commit(next);
          v2RedrawHooks.forEach(fn => fn());
        }
        updateInspector(def.id);
      });
      el.appendChild(btn);
      wbRows.push({ btn, ctrl });
    });
  }
  mountList('modernRail', modernDefs);
  mountList('settingsRail', settingsDefs);
}

function applyTheme() {
  const p = THEMES[state.palette] || THEMES['soft-ribbon'];
  const t = p[state.mode];
  const c = V2Art.resolve(t);
  const el = document.getElementById('studio');
  el.setAttribute('data-style', state.style === 'outline' ? 'outline' : 'duotone');
  const vars = {
    '--tx-wash-start': t.washStart, '--tx-wash-mid': t.washMid, '--tx-wash-end': t.washEnd,
    '--tx-paper': t.paper, '--tx-paper-subtle': t.paperSubtle, '--tx-recessed': t.recessed,
    '--tx-ink1': t.ink1, '--tx-ink2': t.ink2, '--tx-muted': t.muted,
    '--tx-accent': t.accent, '--tx-accent-hover': t.accentHover, '--tx-wash': t.wash,
    '--tx-ribbon-start': t.ribbonStart, '--tx-ribbon-mid': t.ribbonMid, '--tx-ribbon-end': t.ribbonEnd,
    '--tx-hairline': t.hairline, '--tx-hover-bg': t.hoverBg, '--tx-active-bg': t.activeBg,
    '--tx-on-primary': t.onPrimary || (state.mode === 'dark' ? '#151923' : '#FFFFFF'),
    '--ic-stroke': t.stroke, '--ic-accent': t.accent, '--ic-wash': t.wash, '--ic-paper': t.paper,
    '--ic-danger': t.danger || (state.mode === 'dark' ? '#FF9CA6' : '#A32C3A'),
    '--ic-danger-wash': state.mode === 'dark' ? 'rgba(255,107,112,0.22)' : 'rgba(229,72,77,0.16)',
    '--ic-sw': '1.85', '--ic-speed': state.slow ? '4' : '1',
  };
  for (const [k, v] of Object.entries(vars)) {
    el.style.setProperty(k, v);
    document.documentElement.style.setProperty(k, v);
  }
  document.querySelectorAll('#palGroup .pal-btn').forEach(x => {
    const pid = x.dataset.pal;
    const pt = THEMES[pid][state.mode];
    x.classList.toggle('active', pid === state.palette);
    x.setAttribute('aria-checked', pid === state.palette ? 'true' : 'false');
    x.querySelector('.dot-acc').style.background = pt.accent;
    x.querySelector('.dot-wash').style.background = pt.wash;
  });
  document.getElementById('tokenChips').innerHTML =
    '<span class="tok-chip"><span class="tok-sw" style="background:' + c.edge + '"></span>edge ' + c.edge + '</span>' +
    '<span class="tok-chip"><span class="tok-sw" style="background:' + c.signal + '"></span>signal ' + c.signal + '</span>' +
    '<span class="tok-chip"><span class="tok-sw" style="background:' + c.back + '"></span>back ' + c.back + '</span>' +
    '<span class="tok-chip"><span class="tok-sw" style="background:' + c.paneB + '"></span>paneB ' + c.paneB + '</span>' +
    '<span class="tok-chip"><span class="tok-sw" style="background:' + c.fold + '"></span>fold ' + c.fold + '</span>';

  document.querySelectorAll('#modeGroup .chip-btn').forEach(x => x.classList.toggle('active', x.dataset.mode === state.mode));
  document.querySelectorAll('#styleGroup .chip-btn').forEach(x => x.classList.toggle('active', x.dataset.style === state.style));
  document.querySelectorAll('#sizeGroup .chip-btn').forEach(x => x.classList.toggle('active', Number(x.dataset.size) === state.size));
  document.getElementById('flatBtn').classList.toggle('active', state.flat);
  document.getElementById('slowBtn').classList.toggle('active', state.slow);
  document.getElementById('reduceBtn').classList.toggle('active', state.reduced);

  v2RedrawHooks.forEach(fn => fn());
  updateInspector(state.inspId);

  const styleLbl = state.style === 'glass' ? '琉璃折面 v2' : state.style === 'outline' ? '纯线性' : '折纸双色';
  document.getElementById('themeReadout').textContent =
    '当前：' + p.name + ' (' + p.en + ') · ' + (state.mode === 'light' ? '浅色' : '深色') + ' · ' + styleLbl + ' · ' + opticalTierLabel(state.size, state.style);
}

// Mount 5 official palette buttons
const palGroup = document.getElementById('palGroup');
for (const [id, p] of Object.entries(THEMES)) {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'pal-btn' + (id === state.palette ? ' active' : '');
  b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', id === state.palette ? 'true' : 'false');
  b.title = p.name + ' · ' + p.en; b.dataset.pal = id;
  const pt = p[state.mode];
  b.innerHTML = '<span class="sw-pair"><span class="dot-acc" style="background:' + pt.accent + '"></span><span class="dot-wash" style="background:' + pt.wash + '"></span></span><span>' + p.name + '</span>';
  b.addEventListener('click', () => { state.palette = id; applyTheme(); });
  palGroup.appendChild(b);
}

document.getElementById('modeGroup').addEventListener('click', e => { const b = e.target.closest('[data-mode]'); if (b) { state.mode = b.dataset.mode; applyTheme(); } });
document.getElementById('styleGroup').addEventListener('click', e => { const b = e.target.closest('[data-style]'); if (b) { state.style = b.dataset.style; renderGrid(); applyTheme(); } });
document.getElementById('sizeGroup').addEventListener('click', e => { const b = e.target.closest('[data-size]'); if (b) { state.size = Number(b.dataset.size); renderGrid(); applyTheme(); } });
document.getElementById('flatBtn').addEventListener('click', () => { state.flat = !state.flat; applyTheme(); });
document.getElementById('slowBtn').addEventListener('click', () => { state.slow = !state.slow; applyTheme(); });
document.getElementById('reduceBtn').addEventListener('click', () => { state.reduced = !state.reduced; applyTheme(); });

document.getElementById('inspRange').addEventListener('input', e => {
  state.inspH = Number(e.target.value) / 100;
  document.getElementById('inspPct').textContent = e.target.value + '%';
  updateInspector(state.inspId);
});
document.getElementById('inspCommitBtn').addEventListener('click', () => {
  committedValues[state.inspId] = committedValues[state.inspId] ? 0 : 1;
  v2RedrawHooks.forEach(fn => fn());
  updateInspector(state.inspId);
});
document.getElementById('sweepDemoBtn').addEventListener('click', () => {
  wbRows.forEach(({ ctrl }, idx) => {
    setTimeout(() => ctrl.hover(true), idx * 65);
    setTimeout(() => ctrl.hover(false), idx * 65 + 117);
  });
});

// Category filter tabs
const catTabs = document.getElementById('catTabs');
const v2Count = ICONS.filter(x => x.v2Pilot).length;
const statefulCount = ICONS.filter(x => x.toggleable).length;
const allTabs = [
  { id: 'all', zh: '全部 (' + ICONS.length + ')' },
  { id: 'v2', zh: 'v2 琉璃试点 (' + v2Count + ')' },
  { id: 'stateful', zh: '状态切换 ⇄ (' + statefulCount + ')' },
  ...CATEGORIES,
];
allTabs.forEach(c => {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'cat-tab' + (c.id === state.category ? ' active' : '');
  b.dataset.cat = c.id; b.textContent = c.zh;
  b.addEventListener('click', () => {
    state.category = c.id;
    catTabs.querySelectorAll('.cat-tab').forEach(x => x.classList.toggle('active', x.dataset.cat === c.id));
    renderGrid();
  });
  catTabs.appendChild(b);
});
document.getElementById('searchInput').addEventListener('input', e => {
  state.query = e.target.value.trim().toLowerCase();
  renderGrid();
});

function triggerLegacyPlay(el) {
  if (state.reduced) return;
  el.classList.remove('is-playing');
  void el.offsetWidth;
  el.classList.add('is-playing');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('is-playing'), Math.round(1150 * (state.slow ? 4 : 1)));
}

let gridRedrawStart = 0;
function renderGrid() {
  // Trim previous grid redraw hooks while preserving workbench hooks
  v2RedrawHooks.length = gridRedrawStart;
  const grid = document.getElementById('iconGrid');
  grid.innerHTML = '';

  const filtered = ICONS.filter(ic => {
    if (state.category === 'v2' && !ic.v2Pilot) return false;
    else if (state.category === 'stateful' && !ic.toggleable) return false;
    else if (!['all', 'v2', 'stateful'].includes(state.category) && ic.category !== state.category) return false;
    if (!state.query) return true;
    return (ic.id + ' ' + ic.zh + ' ' + ic.en + ' ' + ic.zone).toLowerCase().includes(state.query);
  });

  filtered.forEach(ic => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'card tx-trigger' + (committedValues[ic.id] ? ' is-active' : '');
    const topBadge = ic.v2Pilot
      ? '<span class="badge-v2">v2 试点</span>'
      : (state.style === 'glass' ? '<span class="badge-fb">回退 ' + ic.fallbackStyle + '</span>' : '<span>' + ic.zone.split(' · ')[0] + '</span>');
    const pillHtml = ic.toggleable
      ? '<span class="state-pill">' + (ic.stateLabels ? ic.stateLabels[committedValues[ic.id] ? 1 : 0] : (committedValues[ic.id] ? '已激活' : '默认态')) + '</span>'
      : '';

    const heroSize = state.size === 48 ? 44 : Math.max(28, state.size);
    const ladderA = state.size === 18 ? 18 : 20;
    const ladderB = state.size === 15 ? 15 : 16;

    const v2Meta = ic.v2Pilot ? V2Art.icons.find(x => x.id === ic.id) : null;
    const motionDesc = (v2Meta && state.style === 'glass')
      ? ('v2 ' + v2Meta.title + '（' + v2Meta.enter + '/' + v2Meta.exit + 'ms）：' + v2Meta.detail)
      : ic.motion;
    card.innerHTML =
      '<div class="card-top"><span class="card-idx">#' + String(ic.index).padStart(2, '0') + '</span>' + topBadge + '</div>' +
      '<div class="hero-well">' +
        '<div class="g-hero"></div>' +
        '<div class="size-ladder">' +
          '<div class="sz-item"><span class="g-s1"></span><span>' + ladderA + '</span></div>' +
          '<div class="sz-item"><span class="g-s2"></span><span>' + ladderB + '</span></div>' +
        '</div>' +
      '</div>' +
      '<div><div class="card-name">' + ic.zh + '</div><div class="card-id">' + ic.id + '</div></div>' +
      '<p class="card-motion">' + motionDesc + '</p>' +
      '<div class="card-foot"><span>' + (ic.toggleable ? (ic.toggleLabel || '点击切换状态 ⇄') : (ic.v2Pilot ? '可逆悬停预览' : '悬停 / 点击试播')) + '</span>' + pillHtml + '</div>';

    const heroEl = card.querySelector('.g-hero');
    const s1El = card.querySelector('.g-s1');
    const s2El = card.querySelector('.g-s2');

    if (ic.v2Pilot) {
      const ctrl = createV2Controller(ic.id, (h, a) => {
        heroEl.innerHTML = renderV2Html(ic.id, heroSize, h, a, 'c-' + ic.id);
        s1El.innerHTML = renderV2Html(ic.id, ladderA, h, a, 'c1-' + ic.id);
        s2El.innerHTML = renderV2Html(ic.id, ladderB, h, a, 'c2-' + ic.id);
      });
      v2RedrawHooks.push(() => {
        ctrl.a = committedValues[ic.id] || 0;
        card.classList.toggle('is-active', !!ctrl.a);
        const pill = card.querySelector('.state-pill');
        if (pill && ic.stateLabels) pill.textContent = ic.stateLabels[ctrl.a ? 1 : 0];
        ctrl.draw();
      });
      card.addEventListener('pointerenter', () => {
        ctrl.hover(true);
        updateInspector(ic.id);
      });
      card.addEventListener('pointerleave', () => ctrl.hover(false));
      card.addEventListener('click', () => {
        if (ic.toggleable) {
          const next = !(committedValues[ic.id] || 0);
          ctrl.commit(next);
          card.classList.toggle('is-active', next);
          const pill = card.querySelector('.state-pill');
          if (pill && ic.stateLabels) pill.textContent = ic.stateLabels[next ? 1 : 0];
          v2RedrawHooks.forEach(fn => fn());
        } else {
          ctrl.hover(true);
          setTimeout(() => ctrl.hover(false), state.slow ? 900 : 280);
        }
        updateInspector(ic.id);
      });
    } else {
      const effStyle = state.style === 'glass' ? ic.fallbackStyle : state.style;
      heroEl.innerHTML = renderLegacyHtml(ic.id, heroSize, effStyle);
      s1El.innerHTML = renderLegacyHtml(ic.id, ladderA, effStyle);
      s2El.innerHTML = renderLegacyHtml(ic.id, ladderB, effStyle);
      card.addEventListener('mouseenter', () => triggerLegacyPlay(card));
      card.addEventListener('click', () => {
        if (ic.toggleable) {
          const next = !(committedValues[ic.id] || 0);
          committedValues[ic.id] = next ? 1 : 0;
          card.classList.toggle('is-active', next);
          const pill = card.querySelector('.state-pill');
          if (pill && ic.stateLabels) pill.textContent = ic.stateLabels[next ? 1 : 0];
        } else {
          triggerLegacyPlay(card);
        }
      });
    }
    grid.appendChild(card);
  });
}

buildWorkbench();
gridRedrawStart = v2RedrawHooks.length;
renderGrid();
applyTheme();
</script>
</body>
</html>
`;
}
