// Builds the offline interactive Origami Icon Dual-Edition Studio HTML (dist/index.html & Orca inline visual)
// Permanently coexists two official editions:
//   - 灵动版 (Fluid Edition v2): 21 glass pilots, optical 15/18/20/24/48 DIP stroke tiering, flat NSH fallback, reversible RAF controller
//   - 线稿版 (Line Edition): 101 intact duotone/outline/animated icons (#01-#99 untouched verbatim + #100/#101), 1.5/1.85/2.2 stroke width

export function buildShowcaseHtml({ icons, categories, palettes, themes, motionCss, v2ArtSource, manifestIcons, isInline = false }) {
  const manifestById = Object.fromEntries((manifestIcons || []).map(m => [m.id, m]));
  const iconsMeta = icons.map(({ index, id, file, category, zh, en, zone, prototypeRefs, motion, toggleable, toggleLabel, stateLabels }) => {
    const m = manifestById[id] || {};
    return {
      index, id, file, category, zh, en, zone, prototypeRefs, motion,
      toggleable: !!toggleable,
      toggleLabel: toggleLabel || '',
      stateLabels: stateLabels || null,
      fluidPilot: !!m.fluidPilot,
      recommendedStyle: m.recommendedStyle || 'duotone',
      fallbackStyle: m.fallbackStyle || 'duotone',
      motionType: m.motionType || 'css-line',
      migrationBatch: m.migrationBatch || '3 · 其余场景',
    };
  });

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
<title>Origami Icon · 线稿版 &amp; 灵动版 双版本全量 ${icons.length} 枚图标库</title>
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
  .ctrl-group.edition-grp {
    border: 1px solid var(--tx-accent); background: var(--tx-paper);
  }
  .chip-btn {
    border: 0; border-radius: 6px; background: transparent; color: var(--tx-ink2);
    font: inherit; font-size: 11.5px; font-weight: 500; height: 24px; padding: 0 9px;
    cursor: pointer; transition: background 140ms ease, color 140ms ease; white-space: nowrap;
  }
  .chip-btn:hover { background: var(--tx-hover-bg); color: var(--tx-ink1); }
  .chip-btn.active {
    background: var(--tx-paper); color: var(--tx-accent); font-weight: 650;
    box-shadow: 0 1px 2px rgba(20,24,42,0.08);
  }
  .edition-grp .chip-btn.active {
    background: var(--tx-accent); color: var(--tx-on-primary, #fff); box-shadow: none;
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
  .is-hidden { display: none !important; }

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

  /* Edition Banner */
  .edition-banner {
    display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
    gap: 8px; padding: 8px 12px; border-radius: 10px; margin-bottom: 10px;
    background: var(--tx-paper); border: 1px solid var(--tx-hairline);
    font-size: 11.5px; color: var(--tx-ink2);
  }
  .edition-banner b { color: var(--tx-ink1); }
  .edition-tag {
    display: inline-flex; align-items: center; gap: 5px;
    padding: 2px 8px; border-radius: 99px; font-weight: 650; font-size: 11px;
    background: var(--tx-active-bg); color: var(--tx-accent); margin-right: 6px;
  }

  /* Fluid Edition Reversible Workbench Panel */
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
  .wb-insp { display: flex; flex-direction: column; justify-content: space-between; gap: 8px; }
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

  /* Line Edition Live State-Transition Demo Strip */
  .state-demo-panel {
    border-radius: 11px; padding: 10px 12px; margin-bottom: 10px;
    background: var(--tx-paper); border: 1px solid var(--tx-hairline);
    display: flex; flex-direction: column; gap: 8px;
  }
  .demo-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; }
  .demo-title { font-size: 12px; font-weight: 650; color: var(--tx-ink1); }
  .demo-sub { font-size: 11px; color: var(--tx-muted); }
  .demo-sample-text {
    font-size: 12px; padding: 3px 9px; border-radius: 6px;
    background: var(--tx-paper-subtle); border: 1px solid var(--tx-hairline);
    color: var(--tx-ink1);
  }
  .demo-sample-text.is-b { font-weight: 700; }
  .demo-sample-text.is-i { font-style: italic; }
  .demo-sample-text.is-s { text-decoration: line-through; opacity: 0.72; }
  .demo-strip { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
  .demo-btn {
    display: inline-flex; align-items: center; gap: 5px;
    height: 30px; padding: 0 9px 0 7px; border-radius: 7px;
    border: 1px solid var(--tx-hairline); background: var(--tx-paper-subtle);
    color: var(--tx-ink1); font: inherit; font-size: 11.5px; font-weight: 500;
    cursor: pointer;
  }
  .demo-btn:hover { background: var(--tx-hover-bg); border-color: var(--tx-accent); }
  .demo-btn.is-active { background: var(--tx-active-bg); border-color: var(--tx-accent); color: var(--tx-accent); font-weight: 600; }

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
<div class="studio" id="studio" data-style="duotone">
  <div class="shell-frame">
    <div class="studio-hd">
      <div class="brand-title">
        <div class="z-badge">Z</div>
        <div>
          <h1>Origami Icon · 线稿版 &amp; 灵动版 双版本全量 ${icons.length} 枚图标库</h1>
          <p>长期并存维护两套独立资产：<b>线稿版</b>（原版 101 枚折纸双色/纯线性零覆盖）与 <b>灵动版</b>（v2 琉璃折面与可逆进度动效，首批 21 枚试点）</p>
        </div>
      </div>
      <div class="controls">
        <div class="ctrl-group edition-grp" id="editionGroup" title="切换长期并存的两套版本">
          <button type="button" class="chip-btn active" data-edition="fluid">灵动版（v2 琉璃）</button>
          <button type="button" class="chip-btn" data-edition="line">线稿版（原版全量）</button>
        </div>
        <div class="ctrl-group" id="modeGroup">
          <button type="button" class="chip-btn active" data-mode="light">浅色</button>
          <button type="button" class="chip-btn" data-mode="dark">深色</button>
        </div>
        <div class="ctrl-group" id="styleGroup">
          <button type="button" class="chip-btn active" data-style="glass" data-only="fluid">琉璃折面</button>
          <button type="button" class="chip-btn" data-style="duotone">折纸双色</button>
          <button type="button" class="chip-btn" data-style="outline">纯线性</button>
        </div>
        <div class="ctrl-group" id="sizeGroup" title="灵动版光学尺寸与线宽档位">
          <button type="button" class="chip-btn" data-size="15">15</button>
          <button type="button" class="chip-btn" data-size="18">18</button>
          <button type="button" class="chip-btn" data-size="20">20</button>
          <button type="button" class="chip-btn active" data-size="24">24</button>
          <button type="button" class="chip-btn" data-size="48">48</button>
        </div>
        <div class="ctrl-group is-hidden" id="swGroup" title="线稿版可调线宽">
          <button type="button" class="chip-btn" data-sw="1.5">1.5</button>
          <button type="button" class="chip-btn active" data-sw="1.85">1.85</button>
          <button type="button" class="chip-btn" data-sw="2.2">2.2</button>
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

    <div class="edition-banner" id="editionBanner"></div>

    <!-- Fluid Edition (灵动版) Reversible Motion Workbench -->
    <div class="v2-workbench" id="fluidWorkbench">
      <div class="wb-hd">
        <div>
          <span class="wb-title">灵动版实时联调（现代侧栏 &amp; 书架面板 · 可逆悬停 / 快扫立即折返 / 点击真实提交）</span>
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
          <div class="wb-col-hd"><span>灵动版逐帧校样（可拖动进度 h）</span><span id="inspTierLbl">24 DIP · 1.16u</span></div>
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

    <!-- Line Edition (线稿版) Live State-Transition Workbench Strip -->
    <div class="state-demo-panel is-hidden" id="lineWorkbench">
      <div class="demo-head">
        <div>
          <span class="demo-title">线稿版实景状态切换（原版 #01–#99 完整保留 + #100 普通文件夹 / #101 应用日志）</span>
          <span class="demo-sub"> · 点击体验原版粗体/斜体/删除线、三写作模式、太阳↔眉月切主题、工作区与普通目录展开对照</span>
        </div>
        <span class="demo-sample-text" id="demoSampleText">Texzi 线稿版 · 实时格式预览</span>
      </div>
      <div class="demo-strip" id="lineDemoStrip"></div>
    </div>

    <div class="filter-bar">
      <div class="cat-tabs" id="catTabs"></div>
      <input type="search" class="search-input" id="searchInput" placeholder="筛选图标 ID / 中文名 / 槽位…" />
    </div>

    <div class="paper-stage">
      <div class="icon-grid" id="iconGrid"></div>
    </div>

    <div class="spec-bar">
      <span>双版本长期并存：<code>线稿版（dist/static/duotone · outline · dist/animated）</code> + <code>灵动版（dist/static/glass · dist/v2/*）</code></span>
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
const initEdition = qs.get('edition') === 'line' ? 'line' : 'fluid';
let state = {
  edition: initEdition,
  palette: THEMES[qs.get('palette')] ? qs.get('palette') : 'soft-ribbon',
  mode: qs.get('mode') === 'dark' ? 'dark' : 'light',
  style: initEdition === 'line'
    ? (qs.get('style') === 'outline' ? 'outline' : 'duotone')
    : (['glass', 'duotone', 'outline'].includes(qs.get('style')) ? qs.get('style') : 'glass'),
  size: [15, 18, 20, 24, 48].includes(Number(qs.get('size'))) ? Number(qs.get('size')) : 24,
  sw: parseFloat(qs.get('sw') || '1.85') || 1.85,
  flat: qs.get('flat') === '1',
  slow: false,
  reduced: window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  category: qs.get('cat') || 'all',
  query: '',
  inspId: 'workspace-folder',
  inspH: 0,
};

let uidCounter = 0;
const committedValues = Object.create(null);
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
    size, progress: h, value: a, style: st,
    flat: state.flat || size < 20,
    display: isDisplay,
  });
}

function renderLineHtml(id, size, styleMode) {
  const u = 'ln-' + (++uidCounter) + '-' + id;
  return '<span data-style="' + styleMode + '" style="display:inline-grid;place-items:center">' +
    '<svg class="tx-icon" viewBox="0 0 24 24" width="' + size + '" height="' + size + '" aria-hidden="true">' +
    SVG_MAP[id].replace(/__UID__/g, u) + '</svg></span>';
}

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
          this.pulseStart = now; this.hDur = meta.enter * speed; scheduleTick(this);
        }
        return;
      }
      const target = enter ? 1 : 0;
      if (target === this.h1 && this.hDur > 0) return;
      const dist = Math.abs(target - this.h);
      if (dist < 0.001) { this.h = target; this.hDur = 0; this.draw(); return; }
      this.h0 = this.h; this.h1 = target; this.hStart = now;
      this.hDur = Math.max(16, (enter ? meta.enter : meta.exit) * speed * Math.sqrt(dist));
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

const v2RedrawHooks = [];

function updateInspector(id) {
  state.inspId = id;
  const meta = V2Art.icons.find(x => x.id === id) || V2Art.icons[0];
  const a = committedValues[meta.id] || 0;
  const h = state.inspH;
  const st = state.edition === 'fluid' ? state.style : 'glass';
  document.getElementById('inspTitle').textContent = meta.name + ' · ' + meta.id + ' (' + meta.type + ' · ' + meta.enter + '/' + meta.exit + 'ms)';
  document.getElementById('inspDesc').textContent = meta.detail;
  document.getElementById('inspTierLbl').textContent = opticalTierLabel(state.size, st);
  document.getElementById('inspLoupe').innerHTML = renderV2Html(meta.id, 52, h, a, 'insp-lg', st);
  const szWrap = document.getElementById('inspSizes');
  szWrap.innerHTML = [15, 18, 20, 24, 32].map(sz =>
    '<div class="wb-sz">' + renderV2Html(meta.id, sz, h, a, 'insp-' + sz, st) + '<span>' + sz + '</span></div>'
  ).join('');
  const cBtn = document.getElementById('inspCommitBtn');
  cBtn.style.display = meta.on ? '' : 'none';
  if (meta.on) cBtn.textContent = a ? ('当前：' + meta.on + ' → ' + meta.off) : ('当前：' + meta.off + ' → ' + meta.on);
}

const wbRows = [];
function buildFluidWorkbench() {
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
      btn.innerHTML = def.id === 'folder' ? '<span class="wb-chev">▸</span>' : '';
      btn.appendChild(slot);
      const lbl = document.createElement('span'); lbl.textContent = def.label; btn.appendChild(lbl);
      const tag = document.createElement('span'); tag.className = 'wb-tag'; tag.textContent = def.tag; btn.appendChild(tag);

      const ctrl = createV2Controller(def.id, (h, a) => {
        const st = state.edition === 'fluid' ? state.style : 'glass';
        slot.innerHTML = renderV2Html(def.id, def.size, h, a, 'wb-' + def.id, st);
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

function buildLineWorkbench() {
  const strip = document.getElementById('lineDemoStrip');
  const sampleText = document.getElementById('demoSampleText');
  strip.innerHTML = '';
  const defs = [
    { id: 'workspace-folder', labels: ['工作区·合拢', '工作区·展开'] },
    { id: 'folder', labels: ['普通目录·合拢', '普通目录·展开'] },
    { id: 'settings-logs', labels: ['应用日志', '应用日志'], hoverOnly: true },
    { id: 'bold', labels: ['粗体', '已加粗'], onToggle: on => sampleText.classList.toggle('is-b', on) },
    { id: 'italic', labels: ['斜体', '已斜体'], onToggle: on => sampleText.classList.toggle('is-i', on) },
    { id: 'strikethrough', labels: ['删除线', '已划线'], onToggle: on => sampleText.classList.toggle('is-s', on) },
    { id: 'zen-focus', labels: ['禅模式', '禅模式·开'] },
    { id: 'theme-mode-toggle', labels: ['浅色 ☀', '深色 🌙'], syncMode: true, onToggle: on => { state.mode = on ? 'dark' : 'light'; applyTheme(); } },
    { id: 'window-maximize', labels: ['最大化', '窗口化'] },
  ];
  defs.forEach(item => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'demo-btn tx-trigger' + (item.syncMode && state.mode === 'dark' ? ' is-active' : '');
    btn.innerHTML = renderLineHtml(item.id, 18, state.style === 'outline' ? 'outline' : 'duotone') +
      '<span class="d-lbl">' + (item.syncMode && state.mode === 'dark' ? item.labels[1] : item.labels[0]) + '</span>';
    btn.addEventListener('mouseenter', () => triggerLegacyPlay(btn));
    btn.addEventListener('click', () => {
      if (item.hoverOnly) { triggerLegacyPlay(btn); return; }
      const active = btn.classList.toggle('is-active');
      btn.querySelector('.d-lbl').textContent = active ? item.labels[1] : item.labels[0];
      if (item.onToggle) item.onToggle(active);
    });
    strip.appendChild(btn);
  });
}

function applyTheme() {
  const p = THEMES[state.palette] || THEMES['soft-ribbon'];
  const t = p[state.mode];
  const c = V2Art.resolve(t);
  const el = document.getElementById('studio');
  const isFluid = state.edition === 'fluid';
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
    '--ic-sw': String(state.sw), '--ic-speed': state.slow ? '4' : '1',
  };
  for (const [k, v] of Object.entries(vars)) {
    el.style.setProperty(k, v);
    document.documentElement.style.setProperty(k, v);
  }

  // Sync edition-specific UI visibility
  document.querySelectorAll('#editionGroup .chip-btn').forEach(x => x.classList.toggle('active', x.dataset.edition === state.edition));
  document.querySelectorAll('#styleGroup [data-only="fluid"]').forEach(x => x.classList.toggle('is-hidden', !isFluid));
  document.getElementById('sizeGroup').classList.toggle('is-hidden', !isFluid);
  document.getElementById('flatBtn').classList.toggle('is-hidden', !isFluid);
  document.getElementById('swGroup').classList.toggle('is-hidden', isFluid);
  document.getElementById('fluidWorkbench').classList.toggle('is-hidden', !isFluid);
  document.getElementById('lineWorkbench').classList.toggle('is-hidden', isFluid);

  document.getElementById('editionBanner').innerHTML = isFluid
    ? '<div><span class="edition-tag">灵动版 · Fluid v2</span><b>琉璃折面与可逆进度动效</b>（21 枚首批试点；零 &lt;mask&gt;/滤镜原生实色路径；其余 80 枚显式回退至线稿版，绝不机械套渐变）</div><span>资产目录：<code>dist/static/glass/</code> · <code>dist/v2/*</code></span>'
    : '<div><span class="edition-tag">线稿版 · Line Classic</span><b>原版全量 101 枚完整保留零覆盖</b>（#01–#99 几何与原版一像素不差 + 新增 #100 普通文件夹 / #101 应用日志，支持折纸双色与纯线性及 1.5/1.85/2.2 线宽）</div><span>资产目录：<code>dist/static/duotone/</code> · <code>dist/static/outline/</code> · <code>dist/animated/</code></span>';

  document.querySelectorAll('#palGroup .pal-btn').forEach(x => {
    const pid = x.dataset.pal;
    const pt = THEMES[pid][state.mode];
    x.classList.toggle('active', pid === state.palette);
    x.setAttribute('aria-checked', pid === state.palette ? 'true' : 'false');
    x.querySelector('.dot-acc').style.background = pt.accent;
    x.querySelector('.dot-wash').style.background = pt.wash;
  });

  document.getElementById('tokenChips').innerHTML = isFluid
    ? '<span class="tok-chip"><span class="tok-sw" style="background:' + c.edge + '"></span>edge ' + c.edge + '</span>' +
      '<span class="tok-chip"><span class="tok-sw" style="background:' + c.signal + '"></span>signal ' + c.signal + '</span>' +
      '<span class="tok-chip"><span class="tok-sw" style="background:' + c.back + '"></span>back ' + c.back + '</span>' +
      '<span class="tok-chip"><span class="tok-sw" style="background:' + c.paneB + '"></span>paneB ' + c.paneB + '</span>' +
      '<span class="tok-chip"><span class="tok-sw" style="background:' + c.fold + '"></span>fold ' + c.fold + '</span>'
    : '<span class="tok-chip"><span class="tok-sw" style="background:' + t.stroke + '"></span>stroke ' + t.stroke + '</span>' +
      '<span class="tok-chip"><span class="tok-sw" style="background:' + t.accent + '"></span>accent ' + t.accent + '</span>' +
      '<span class="tok-chip"><span class="tok-sw" style="background:' + t.wash + '"></span>wash ' + t.wash + '</span>';

  document.querySelectorAll('#modeGroup .chip-btn').forEach(x => x.classList.toggle('active', x.dataset.mode === state.mode));
  document.querySelectorAll('#styleGroup .chip-btn').forEach(x => x.classList.toggle('active', x.dataset.style === state.style));
  document.querySelectorAll('#sizeGroup .chip-btn').forEach(x => x.classList.toggle('active', Number(x.dataset.size) === state.size));
  document.querySelectorAll('#swGroup .chip-btn').forEach(x => x.classList.toggle('active', parseFloat(x.dataset.sw) === state.sw));
  document.getElementById('flatBtn').classList.toggle('active', state.flat);
  document.getElementById('slowBtn').classList.toggle('active', state.slow);
  document.getElementById('reduceBtn').classList.toggle('active', state.reduced);

  if (isFluid) {
    v2RedrawHooks.forEach(fn => fn());
    updateInspector(state.inspId);
  } else {
    buildLineWorkbench();
  }

  const edName = isFluid ? '灵动版' : '线稿版';
  const styleLbl = state.style === 'glass' ? '琉璃折面' : state.style === 'outline' ? '纯线性' : '折纸双色';
  document.getElementById('themeReadout').textContent =
    '当前：' + edName + ' · ' + p.name + ' (' + (state.mode === 'light' ? '浅色' : '深色') + ') · ' + styleLbl + ' · ' + (isFluid ? opticalTierLabel(state.size, state.style) : ('线宽 ' + state.sw));
}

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

document.getElementById('editionGroup').addEventListener('click', e => {
  const b = e.target.closest('[data-edition]'); if (!b) return;
  state.edition = b.dataset.edition;
  if (state.edition === 'line' && state.style === 'glass') state.style = 'duotone';
  if (state.edition === 'fluid' && state.style !== 'glass') state.style = 'glass';
  renderGrid();
  applyTheme();
});
document.getElementById('modeGroup').addEventListener('click', e => { const b = e.target.closest('[data-mode]'); if (b) { state.mode = b.dataset.mode; applyTheme(); } });
document.getElementById('styleGroup').addEventListener('click', e => { const b = e.target.closest('[data-style]'); if (b) { state.style = b.dataset.style; renderGrid(); applyTheme(); } });
document.getElementById('sizeGroup').addEventListener('click', e => { const b = e.target.closest('[data-size]'); if (b) { state.size = Number(b.dataset.size); renderGrid(); applyTheme(); } });
document.getElementById('swGroup').addEventListener('click', e => { const b = e.target.closest('[data-sw]'); if (b) { state.sw = parseFloat(b.dataset.sw); applyTheme(); } });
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

const catTabs = document.getElementById('catTabs');
const fluidCount = ICONS.filter(x => x.fluidPilot).length;
const statefulCount = ICONS.filter(x => x.toggleable).length;
const allTabs = [
  { id: 'all', zh: '全部 (' + ICONS.length + ')' },
  { id: 'fluid', zh: '灵动版试点 (' + fluidCount + ')' },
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
  v2RedrawHooks.length = gridRedrawStart;
  const grid = document.getElementById('iconGrid');
  grid.innerHTML = '';
  const isFluid = state.edition === 'fluid';

  const filtered = ICONS.filter(ic => {
    if (state.category === 'fluid' && !ic.fluidPilot) return false;
    else if (state.category === 'stateful' && !ic.toggleable) return false;
    else if (!['all', 'fluid', 'stateful'].includes(state.category) && ic.category !== state.category) return false;
    if (!state.query) return true;
    return (ic.id + ' ' + ic.zh + ' ' + ic.en + ' ' + ic.zone).toLowerCase().includes(state.query);
  });

  filtered.forEach(ic => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'card tx-trigger' + (committedValues[ic.id] ? ' is-active' : '');
    const useFluidEngine = isFluid && ic.fluidPilot;

    const topBadge = isFluid
      ? (ic.fluidPilot ? '<span class="badge-v2">灵动版</span>' : '<span class="badge-fb">回退线稿版 · ' + ic.fallbackStyle + '</span>')
      : (ic.fluidPilot ? '<span class="badge-fb">线稿版 · 含灵动版</span>' : '<span class="badge-fb">线稿版</span>');

    const pillHtml = ic.toggleable
      ? '<span class="state-pill">' + (ic.stateLabels ? ic.stateLabels[committedValues[ic.id] ? 1 : 0] : (committedValues[ic.id] ? '已激活' : '默认态')) + '</span>'
      : '';

    const heroSize = isFluid ? (state.size === 48 ? 44 : Math.max(28, state.size)) : 34;
    const ladderA = isFluid ? (state.size === 18 ? 18 : 20) : 22;
    const ladderB = isFluid ? (state.size === 15 ? 15 : 16) : 16;

    const v2Meta = ic.fluidPilot ? V2Art.icons.find(x => x.id === ic.id) : null;
    const motionDesc = (useFluidEngine && v2Meta)
      ? ('灵动版 ' + v2Meta.title + '（' + v2Meta.enter + '/' + v2Meta.exit + 'ms）：' + v2Meta.detail)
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
      '<div class="card-foot"><span>' + (ic.toggleable ? (ic.toggleLabel || '点击切换状态 ⇄') : (useFluidEngine ? '可逆悬停预览' : '悬停 / 点击试播')) + '</span>' + pillHtml + '</div>';

    const heroEl = card.querySelector('.g-hero');
    const s1El = card.querySelector('.g-s1');
    const s2El = card.querySelector('.g-s2');

    if (useFluidEngine) {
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
      card.addEventListener('pointerenter', () => { ctrl.hover(true); updateInspector(ic.id); });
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
      const effStyle = isFluid ? ic.fallbackStyle : (state.style === 'outline' ? 'outline' : 'duotone');
      heroEl.innerHTML = renderLineHtml(ic.id, heroSize, effStyle);
      s1El.innerHTML = renderLineHtml(ic.id, ladderA, effStyle);
      s2El.innerHTML = renderLineHtml(ic.id, ladderB, effStyle);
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

buildFluidWorkbench();
gridRedrawStart = v2RedrawHooks.length;
renderGrid();
applyTheme();
</script>
</body>
</html>
`;
}
