// Builds the interactive Origami Glass 84-icon Studio HTML (both standalone dist/index.html & Orca inline visual)

export function buildShowcaseHtml({ icons, categories, palettes, motionCss, isInline = false }) {
  const iconsMeta = icons.map(({ index, id, file, category, zh, en, zone, prototypeRefs, motion, toggleable, toggleLabel, stateLabels }) => ({
    index, id, file, category, zh, en, zone, prototypeRefs, motion,
    toggleable: !!toggleable, toggleLabel: toggleLabel || '', stateLabels: stateLabels || null,
  }));
  const svgMapEntries = icons.map(ic => `  ${JSON.stringify(ic.id)}: ${JSON.stringify(ic.innerSvg)}`).join(',\n');
  const outerPad = isInline ? '0' : '22px 26px 40px';
  const maxW = isInline ? 'none' : '1180px';
  const marginAuto = isInline ? '0' : '0 auto';

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Origami Icon · Texzi 全量 ${icons.length} 枚折纸琉璃图标库</title>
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
    gap: 10px 14px; margin-bottom: 12px;
  }
  .brand-title { display: flex; align-items: center; gap: 10px; }
  .z-badge {
    width: 28px; height: 28px; border-radius: 8px;
    background: linear-gradient(120deg, var(--tx-ribbon-start) 0%, var(--tx-ribbon-mid) 48%, var(--tx-ribbon-end) 100%);
    color: #fff; font-weight: 700; font-size: 13px;
    display: grid; place-items: center; box-shadow: 0 2px 6px rgba(24,28,48,0.14);
  }
  .brand-title h1 { margin: 0; font-size: 15.5px; font-weight: 600; color: var(--tx-ink1); }
  .brand-title p { margin: 2px 0 0; font-size: 12px; color: var(--tx-muted); }
  .controls { display: flex; flex-wrap: wrap; align-items: center; gap: 7px; }
  .ctrl-group {
    display: inline-flex; align-items: center; gap: 2px;
    padding: 3px; border-radius: 8px; background: var(--tx-recessed);
  }
  .pal-bar {
    display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
    gap: 8px 12px; padding: 7px 10px; border-radius: 10px; margin-bottom: 10px;
    background: var(--tx-paper); border: 1px solid var(--tx-hairline);
    transition: background 200ms ease, border-color 200ms ease;
  }
  .pal-bar-left { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
  .pal-bar-lbl { font-size: 11.5px; font-weight: 600; color: var(--tx-ink2); margin-right: 2px; white-space: nowrap; }
  .pal-pills { display: inline-flex; flex-wrap: wrap; align-items: center; gap: 4px; }
  .pal-btn {
    display: inline-flex; align-items: center; gap: 6px;
    height: 27px; padding: 0 9px 0 7px; border-radius: 7px;
    border: 1px solid transparent; background: var(--tx-recessed);
    color: var(--tx-ink2); font: inherit; font-size: 11.5px; font-weight: 500;
    cursor: pointer; transition: background 150ms ease, border-color 150ms ease, color 150ms ease, box-shadow 150ms ease;
    white-space: nowrap;
  }
  .pal-btn:hover { background: var(--tx-hover-bg); color: var(--tx-ink1); }
  .pal-btn.active {
    background: var(--tx-paper); color: var(--tx-accent); font-weight: 600;
    border-color: var(--tx-accent); box-shadow: 0 1px 3px rgba(20,24,42,0.08);
  }
  .pal-btn .sw-pair {
    display: inline-flex; align-items: center;
  }
  .pal-btn .dot-acc {
    width: 11px; height: 11px; border-radius: 99px; border: 1px solid rgba(0,0,0,0.08);
    transition: transform 150ms ease, background 180ms ease;
  }
  .pal-btn .dot-wash {
    width: 9px; height: 9px; border-radius: 99px; margin-left: -3px;
    border: 1px solid rgba(0,0,0,0.08); transition: background 180ms ease;
  }
  .pal-btn:hover .dot-acc { transform: scale(1.12); }
  .token-chips {
    display: inline-flex; flex-wrap: wrap; align-items: center; gap: 6px;
    font-family: "Cascadia Mono", Consolas, monospace; font-size: 10.5px; color: var(--tx-muted);
  }
  .tok-chip {
    display: inline-flex; align-items: center; gap: 4px;
    padding: 2px 7px; border-radius: 6px; background: var(--tx-paper-subtle);
    border: 1px solid var(--tx-hairline);
  }
  .tok-sw { width: 9px; height: 9px; border-radius: 3px; border: 1px solid rgba(128,128,128,0.28); }
  .tok-ribbon {
    width: 28px; height: 8px; border-radius: 99px;
    background: linear-gradient(120deg, var(--tx-ribbon-start) 0%, var(--tx-ribbon-mid) 50%, var(--tx-ribbon-end) 100%);
  }
  .chip-btn {
    border: 0; border-radius: 6px; background: transparent; color: var(--tx-ink2);
    font: inherit; font-size: 12px; font-weight: 500; height: 24px; padding: 0 8px;
    cursor: pointer; transition: background 140ms ease, color 140ms ease; white-space: nowrap;
  }
  .chip-btn:hover { background: var(--tx-hover-bg); color: var(--tx-ink1); }
  .chip-btn.active {
    background: var(--tx-paper); color: var(--tx-accent); font-weight: 600;
    box-shadow: 0 1px 2px rgba(20,24,42,0.08);
  }
  .action-btn {
    border: 0; border-radius: 7px; background: var(--tx-accent); color: var(--tx-on-primary, #fff);
    font: inherit; font-size: 12px; font-weight: 600; height: 28px; padding: 0 11px;
    cursor: pointer; transition: background 140ms ease;
  }
  .action-btn:hover { background: var(--tx-accent-hover); }
  .action-btn.ghost {
    background: var(--tx-paper); color: var(--tx-ink1); border: 1px solid var(--tx-hairline);
  }
  .action-btn.ghost.active { background: var(--tx-active-bg); color: var(--tx-accent); border-color: var(--tx-accent); }

  .state-demo-panel {
    border-radius: 11px; padding: 10px 12px; margin-bottom: 10px;
    background: var(--tx-paper); border: 1px solid var(--tx-hairline);
    display: flex; flex-direction: column; gap: 8px;
  }
  .demo-head {
    display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px;
  }
  .demo-title { font-size: 12px; font-weight: 600; color: var(--tx-ink1); }
  .demo-sub { font-size: 11px; color: var(--tx-muted); }
  .demo-sample-text {
    font-size: 12px; padding: 3px 9px; border-radius: 6px;
    background: var(--tx-paper-subtle); border: 1px solid var(--tx-hairline);
    color: var(--tx-ink1); transition: all 180ms ease;
  }
  .demo-sample-text.is-b { font-weight: 700; }
  .demo-sample-text.is-i { font-style: italic; }
  .demo-sample-text.is-s { text-decoration: line-through; opacity: 0.72; }
  .demo-strip {
    display: flex; flex-wrap: wrap; align-items: center; gap: 6px;
  }
  .demo-sep { width: 1px; height: 20px; background: var(--tx-hairline); margin: 0 2px; }
  .demo-btn {
    display: inline-flex; align-items: center; gap: 5px;
    height: 30px; padding: 0 9px 0 7px; border-radius: 7px;
    border: 1px solid var(--tx-hairline); background: var(--tx-paper-subtle);
    color: var(--tx-ink1); font: inherit; font-size: 11.5px; font-weight: 500;
    cursor: pointer; transition: background 140ms ease, border-color 140ms ease, color 140ms ease;
  }
  .demo-btn:hover { background: var(--tx-hover-bg); border-color: var(--tx-accent); }
  .demo-btn.is-active { background: var(--tx-active-bg); border-color: var(--tx-accent); color: var(--tx-accent); font-weight: 600; }
  .demo-btn .d-lbl { white-space: nowrap; }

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
    height: 26px; width: 188px; padding: 0 10px; border-radius: 6px;
    border: 1px solid var(--tx-hairline); background: var(--tx-paper-subtle);
    color: var(--tx-ink1); font: inherit; font-size: 12px; outline: none;
  }
  .search-input:focus { border-color: var(--tx-accent); }

  .paper-stage {
    border-radius: 12px; background: var(--tx-paper); border: 1px solid var(--tx-hairline);
    padding: 12px;
  }
  .icon-grid {
    display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: 9px;
  }
  .card {
    position: relative; border-radius: 10px; padding: 10px 10px 9px;
    background: var(--tx-paper-subtle); border: 1px solid var(--tx-hairline);
    cursor: pointer; transition: background 150ms ease, border-color 150ms ease, transform 150ms ease;
    display: flex; flex-direction: column; gap: 6px;
  }
  .card:hover { background: var(--tx-paper); border-color: var(--tx-accent); transform: translateY(-1px); }
  .card-top { display: flex; justify-content: space-between; align-items: center; font-size: 10px; color: var(--tx-muted); }
  .card-idx { font-family: "Cascadia Mono", Consolas, monospace; font-weight: 600; }
  .hero-well {
    display: flex; align-items: center; justify-content: space-between;
    padding: 8px 10px; border-radius: 8px; background: var(--tx-paper); border: 1px solid var(--tx-hairline);
  }
  .size-ladder { display: flex; align-items: flex-end; gap: 6px; }
  .sz-item { display: flex; flex-direction: column; align-items: center; gap: 2px; font-size: 9px; color: var(--tx-muted); }
  .card-name { font-size: 12.5px; font-weight: 600; color: var(--tx-ink1); }
  .card-id { font-size: 10.5px; font-family: "Cascadia Mono", Consolas, monospace; color: var(--tx-muted); }
  .card-motion { margin: 0; font-size: 10.5px; line-height: 1.4; color: var(--tx-ink2); min-height: 29px; }
  .card-foot { display: flex; justify-content: space-between; align-items: center; gap: 6px; font-size: 10px; color: var(--tx-accent); }
  .state-pill {
    font-size: 9.5px; font-weight: 600; padding: 1px 6px; border-radius: 99px;
    background: var(--tx-recessed); color: var(--tx-ink2); white-space: nowrap;
    transition: background 180ms ease, color 180ms ease;
  }
  .card.is-active { border-color: var(--tx-accent); background: var(--tx-paper); }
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
<div class="studio" id="studio" data-style="duotone">
  <div class="shell-frame">
    <div class="studio-hd">
      <div class="brand-title">
        <div class="z-badge">Z</div>
        <div>
          <h1>Origami Icon · Texzi 全量 ${icons.length} 枚折纸琉璃动态图标库</h1>
          <p>覆盖 Texzi-Review.free 全量 87 屏与 v0.6.x 原型 · 5×2 官方主题配色实时联动 · 折纸双色 &amp; 纯线性 2 套定稿样式</p>
        </div>
      </div>
      <div class="controls">
        <div class="ctrl-group" id="modeGroup">
          <button type="button" class="chip-btn active" data-mode="light">浅色</button>
          <button type="button" class="chip-btn" data-mode="dark">深色</button>
        </div>
        <div class="ctrl-group" id="styleGroup">
          <button type="button" class="chip-btn active" data-style="duotone">折纸双色</button>
          <button type="button" class="chip-btn" data-style="outline">纯线性</button>
        </div>
        <div class="ctrl-group" id="swGroup">
          <button type="button" class="chip-btn" data-sw="1.5">1.5</button>
          <button type="button" class="chip-btn active" data-sw="1.85">1.85</button>
          <button type="button" class="chip-btn" data-sw="2.2">2.2</button>
        </div>
        <button type="button" class="action-btn ghost" id="slowBtn">慢速 0.4×</button>
        <button type="button" class="action-btn" id="playAllBtn">演示本组动效</button>
      </div>
    </div>

    <!-- Texzi 5x2 Official Theme Palette Switcher (Live Duotone Preview) -->
    <div class="pal-bar">
      <div class="pal-bar-left">
        <span class="pal-bar-lbl">官方配色 (5×2)：</span>
        <div class="pal-pills" id="palGroup" role="radiogroup" aria-label="切换 Texzi 5 套官方配色"></div>
      </div>
      <div class="token-chips" id="tokenChips"></div>
    </div>

    <!-- Interactive Live State-Transition Workbench Demo -->
    <div class="state-demo-panel">
      <div class="demo-head">
        <div>
          <span class="demo-title">状态切换实景案例（点击真实联动）</span>
          <span class="demo-sub"> · 点击下方工具栏图标可现场体验粗体/斜体/删除线、太阳↔眉月切主题、最大化↔窗口化、展开↔收起、锁定↔解锁等状态动画</span>
        </div>
        <span class="demo-sample-text" id="demoSampleText">Texzi 折纸琉璃 · 实时格式预览</span>
      </div>
      <div class="demo-strip" id="stateDemoStrip"></div>
    </div>

    <div class="filter-bar">
      <div class="cat-tabs" id="catTabs"></div>
      <input type="search" class="search-input" id="searchInput" placeholder="筛选图标名 / 功能…" />
    </div>

    <div class="paper-stage">
      <div class="icon-grid" id="iconGrid"></div>
    </div>

    <div class="spec-bar">
      <span>规范：<code>24×24</code> 网格 · <code>折纸双色 / 纯线性</code> 双样式 · 动态 SVG <code>&lt;mask&gt;</code> 真遮挡 · 零顿挫曲线</span>
      <span id="themeReadout"></span>
    </div>
  </div>
</div>

<script>
const PALETTES = ${JSON.stringify(palettes)};
const CATEGORIES = ${JSON.stringify(categories)};
const ICONS = ${JSON.stringify(iconsMeta)};
const SVG_MAP = {
${svgMapEntries}
};

const qs = new URLSearchParams(location.search);
let state = {
  palette: qs.get('palette') || 'soft-ribbon',
  mode: qs.get('mode') === 'dark' ? 'dark' : 'light',
  style: qs.get('style') === 'outline' ? 'outline' : 'duotone',
  sw: parseFloat(qs.get('sw') || '1.85') || 1.85,
  slow: false,
  category: qs.get('cat') || 'all',
  query: '',
};

let uid = 0;
function makeSvg(id, size) {
  const u = (++uid) + '-' + id;
  return '<svg class="tx-icon" viewBox="0 0 24 24" width="' + size + '" height="' + size + '" aria-hidden="true">' + SVG_MAP[id].replace(/__UID__/g, u) + '</svg>';
}

function applyTheme() {
  const p = PALETTES[state.palette] || PALETTES['soft-ribbon'];
  const t = p[state.mode];
  const el = document.getElementById('studio');
  el.setAttribute('data-style', state.style);
  const vars = {
    '--tx-wash-start': t.washStart, '--tx-wash-mid': t.washMid, '--tx-wash-end': t.washEnd,
    '--tx-paper': t.paper, '--tx-paper-subtle': t.paperSubtle, '--tx-recessed': t.recessed,
    '--tx-ink1': t.ink1, '--tx-ink2': t.ink2, '--tx-muted': t.muted,
    '--tx-accent': t.accent, '--tx-accent-hover': t.accentHover, '--tx-wash': t.wash,
    '--tx-ribbon-start': t.ribbonStart, '--tx-ribbon-mid': t.ribbonMid, '--tx-ribbon-end': t.ribbonEnd,
    '--tx-hairline': t.hairline, '--tx-hover-bg': t.hoverBg, '--tx-active-bg': t.activeBg,
    '--tx-on-primary': state.mode === 'dark' ? '#151923' : '#FFFFFF',
    '--ic-stroke': t.stroke, '--ic-accent': t.accent, '--ic-wash': t.wash, '--ic-paper': t.paper,
    '--ic-danger': state.mode === 'dark' ? '#FF6B70' : '#E5484D',
    '--ic-danger-wash': state.mode === 'dark' ? 'rgba(255,107,112,0.22)' : 'rgba(229,72,77,0.16)',
    '--ic-sw': String(state.sw), '--ic-speed': state.slow ? '2.4' : '1',
  };
  for (const [k, v] of Object.entries(vars)) {
    el.style.setProperty(k, v);
    document.documentElement.style.setProperty(k, v);
  }
  document.querySelectorAll('.tx-icon').forEach(s => {
    s.style.setProperty('--ic-stroke', t.stroke);
    s.style.setProperty('--ic-accent', t.accent);
    s.style.setProperty('--ic-wash', t.wash);
    s.style.setProperty('--ic-paper', t.paper);
    s.style.setProperty('--ic-danger', state.mode === 'dark' ? '#FF6B70' : '#E5484D');
    s.style.setProperty('--ic-danger-wash', state.mode === 'dark' ? 'rgba(255,107,112,0.22)' : 'rgba(229,72,77,0.16)');
    s.style.setProperty('--ic-sw', String(state.sw));
    s.style.setProperty('--ic-speed', state.slow ? '2.4' : '1');
  });
  document.querySelectorAll('#palGroup .pal-btn').forEach(x => {
    const pid = x.dataset.pal;
    const pt = PALETTES[pid][state.mode];
    x.classList.toggle('active', pid === state.palette);
    x.setAttribute('aria-checked', pid === state.palette ? 'true' : 'false');
    const da = x.querySelector('.dot-acc');
    const dw = x.querySelector('.dot-wash');
    if (da) da.style.background = pt.accent;
    if (dw) dw.style.background = pt.wash;
  });
  const tokenChips = document.getElementById('tokenChips');
  if (tokenChips) {
    tokenChips.innerHTML =
      '<span class="tok-chip" title="120° z-ribbon"><span class="tok-ribbon"></span><span>' + p.en + '</span></span>' +
      '<span class="tok-chip"><span class="tok-sw" style="background:' + t.stroke + '"></span><span>stroke ' + t.stroke + '</span></span>' +
      '<span class="tok-chip"><span class="tok-sw" style="background:' + t.accent + '"></span><span>accent ' + t.accent + '</span></span>' +
      '<span class="tok-chip"><span class="tok-sw" style="background:' + t.wash + '"></span><span>wash ' + t.wash + '</span></span>';
  }
  document.querySelectorAll('#modeGroup .chip-btn').forEach(x => x.classList.toggle('active', x.dataset.mode === state.mode));
  document.querySelectorAll('#styleGroup .chip-btn').forEach(x => x.classList.toggle('active', x.dataset.style === state.style));
  document.querySelectorAll('#swGroup .chip-btn').forEach(x => x.classList.toggle('active', parseFloat(x.dataset.sw) === state.sw));
  document.getElementById('themeReadout').textContent =
    '当前：' + p.name + ' (' + p.en + ') · ' + (state.mode === 'light' ? '浅色' : '深色') + ' · ' + (state.style === 'outline' ? '纯线性' : '折纸双色') + ' · 线宽 ' + state.sw;
}

function triggerPlay(el) {
  el.classList.remove('is-playing');
  void el.offsetWidth;
  el.classList.add('is-playing');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('is-playing'), Math.round(1180 * (state.slow ? 2.4 : 1)));
}

const palGroup = document.getElementById('palGroup');
for (const [id, p] of Object.entries(PALETTES)) {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'pal-btn' + (id === state.palette ? ' active' : '');
  b.setAttribute('role', 'radio');
  b.setAttribute('aria-checked', id === state.palette ? 'true' : 'false');
  b.title = p.name + ' · ' + p.en; b.dataset.pal = id;
  const pt = p[state.mode];
  b.innerHTML =
    '<span class="sw-pair"><span class="dot-acc" style="background:' + pt.accent + '"></span><span class="dot-wash" style="background:' + pt.wash + '"></span></span>' +
    '<span>' + p.name + '</span>';
  b.addEventListener('click', () => {
    state.palette = id;
    applyTheme();
  });
  palGroup.appendChild(b);
}

document.getElementById('modeGroup').addEventListener('click', e => {
  const b = e.target.closest('[data-mode]'); if (!b) return;
  state.mode = b.dataset.mode; applyTheme();
});
document.getElementById('styleGroup').addEventListener('click', e => {
  const b = e.target.closest('[data-style]'); if (!b) return;
  state.style = b.dataset.style; applyTheme();
});
document.getElementById('swGroup').addEventListener('click', e => {
  const b = e.target.closest('[data-sw]'); if (!b) return;
  state.sw = parseFloat(b.dataset.sw); applyTheme();
});
document.getElementById('slowBtn').addEventListener('click', function() {
  state.slow = !state.slow; this.classList.toggle('active', state.slow); applyTheme();
});

const catTabs = document.getElementById('catTabs');
const statefulCount = ICONS.filter(x => x.toggleable).length;
const allTabs = [
  { id: 'all', zh: '全部 (' + ICONS.length + ')' },
  { id: 'stateful', zh: '状态切换 ⇄ (' + statefulCount + ')' },
  ...CATEGORIES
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

let visibleCards = [];
function renderGrid() {
  const grid = document.getElementById('iconGrid');
  grid.innerHTML = '';
  visibleCards = [];
  const filtered = ICONS.filter(ic => {
    if (state.category === 'stateful' && !ic.toggleable) return false;
    else if (state.category !== 'all' && state.category !== 'stateful' && ic.category !== state.category) return false;
    if (!state.query) return true;
    return (ic.id + ' ' + ic.zh + ' ' + ic.en + ' ' + ic.zone).toLowerCase().includes(state.query);
  });
  filtered.forEach(ic => {
    const card = document.createElement('div');
    card.className = 'card tx-trigger';
    const pillHtml = ic.toggleable
      ? '<span class="state-pill">' + (ic.stateLabels ? ic.stateLabels[0] : '默认态') + '</span>'
      : '';
    card.innerHTML =
      '<div class="card-top"><span class="card-idx">#' + String(ic.index).padStart(2, '0') + '</span><span>' + ic.zone.split(' · ')[0] + '</span></div>' +
      '<div class="hero-well">' +
        '<div>' + makeSvg(ic.id, 34) + '</div>' +
        '<div class="size-ladder">' +
          '<div class="sz-item">' + makeSvg(ic.id, 22) + '<span>22</span></div>' +
          '<div class="sz-item">' + makeSvg(ic.id, 16) + '<span>16</span></div>' +
        '</div>' +
      '</div>' +
      '<div><div class="card-name">' + ic.zh + '</div><div class="card-id">' + ic.id + '</div></div>' +
      '<p class="card-motion">' + ic.motion + '</p>' +
      '<div class="card-foot"><span>' + (ic.toggleable ? ic.toggleLabel : '悬停 / 点击试播') + '</span>' + pillHtml + '</div>';
    card.addEventListener('mouseenter', () => {
      triggerPlay(card);
    });
    card.addEventListener('click', () => {
      if (ic.toggleable) {
        const active = card.classList.toggle('is-active');
        const pill = card.querySelector('.state-pill');
        if (pill && ic.stateLabels) pill.textContent = active ? ic.stateLabels[1] : ic.stateLabels[0];
      } else {
        triggerPlay(card);
      }
    });
    grid.appendChild(card);
    visibleCards.push(card);
  });
  applyTheme();
}

document.getElementById('playAllBtn').addEventListener('click', () => {
  const step = state.slow ? 140 : 65;
  visibleCards.slice(0, 24).forEach((c, i) => setTimeout(() => triggerPlay(c), i * step));
});

// Build Live Interactive State-Transition Showcase Strip
const demoStrip = document.getElementById('stateDemoStrip');
const sampleText = document.getElementById('demoSampleText');
const demoDefs = [
  { id: 'bold', labels: ['粗体', '已加粗'], onToggle: on => sampleText.classList.toggle('is-b', on) },
  { id: 'italic', labels: ['斜体', '已斜体'], onToggle: on => sampleText.classList.toggle('is-i', on) },
  { id: 'strikethrough', labels: ['删除线', '已划线'], onToggle: on => sampleText.classList.toggle('is-s', on) },
  { sep: true },
  { id: 'zen-focus', labels: ['禅模式', '禅模式 · 开'] },
  { id: 'spotlight-writing', labels: ['聚光灯', '聚光灯 · 开'] },
  { id: 'typewriter-mode', labels: ['打字机', '打字机 · 锁'] },
  { sep: true },
  { id: 'chevron-down', labels: ['已展开 ▾', '已收起 ▴'] },
  { id: 'sidebar-toggle', labels: ['侧栏展开', '侧栏收起'] },
  { id: 'layout-switch', labels: ['现代布局', '书架布局'] },
  { id: 'split-view', labels: ['右窗焦点', '左窗焦点'] },
  { id: 'lock-readonly', labels: ['已锁定', '已解锁'] },
  { sep: true },
  { id: 'theme-mode-toggle', labels: ['浅色 ☀', '深色 🌙'], syncMode: true, onToggle: on => { state.mode = on ? 'dark' : 'light'; applyTheme(); } },
  { id: 'window-maximize', labels: ['最大化', '窗口化'] },
  { id: 'window-close', labels: ['红叉关闭', '红叉关闭'], hoverOnly: true },
];
let themeDemoBtn = null;
demoDefs.forEach(item => {
  if (item.sep) {
    const s = document.createElement('span'); s.className = 'demo-sep'; demoStrip.appendChild(s); return;
  }
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'demo-btn tx-trigger' + (item.defaultActive ? ' is-active' : '');
  const initActive = item.syncMode ? (state.mode === 'dark') : !!item.defaultActive;
  if (initActive) btn.classList.add('is-active');
  btn.innerHTML = makeSvg(item.id, 18) + '<span class="d-lbl">' + (initActive ? item.labels[1] : item.labels[0]) + '</span>';
  if (item.syncMode) themeDemoBtn = { btn, item };
  btn.addEventListener('mouseenter', () => {
    triggerPlay(btn);
  });
  btn.addEventListener('click', () => {
    if (item.hoverOnly) { triggerPlay(btn); return; }
    const active = btn.classList.toggle('is-active');
    btn.querySelector('.d-lbl').textContent = active ? item.labels[1] : item.labels[0];
    if (item.onToggle) item.onToggle(active);
  });
  demoStrip.appendChild(btn);
});
// Keep sun/moon demo button in sync when top light/dark buttons are clicked
const _origApply = applyTheme;
applyTheme = function() {
  _origApply();
  if (themeDemoBtn) {
    const isDark = state.mode === 'dark';
    themeDemoBtn.btn.classList.toggle('is-active', isDark);
    themeDemoBtn.btn.querySelector('.d-lbl').textContent = isDark ? themeDemoBtn.item.labels[1] : themeDemoBtn.item.labels[0];
  }
};

renderGrid();
</script>
</body>
</html>
`;
}
