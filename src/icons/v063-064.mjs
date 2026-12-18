// Texzi v0.6.3 & v0.6.4 Functional Icon Additions (#100-#101) — Line Edition (线稿版) source definitions
// Appended to preserve 100% stability of existing #01-#99 indices and original Line Edition artwork verbatim.
// Fluid Edition (灵动版 v2) parametric artwork lives independently in src/v2-art.mjs.

export const V063_064_ICONS = [
  {
    id: 'folder',
    category: 'navigation',
    zh: '普通文件夹',
    en: 'Folder',
    zone: '目录树 / 书架普通文件夹 / 设置页「文件夹」分组（#157 / #192 / #198 复用去重）',
    prototypeRefs: ['v0.6.4 #157 普通目录与工作区入口分离（15 DIP 现代文件树 & 书架目录行，空夹口不带纸不带折角）', 'v0.7.0 #192 与 #24 folder-open 双版成对对齐', 'v0.7.0 #198 设置页「文件夹」分组导航复用 (16 DIP · 严守去重规范)'],
    motion: '悬停折纸文件夹轻盈前倾微抬（空夹口无内页无折角，与 #18 工作区入口一眼区分）；灵动版提供 260/200 ms 可逆外翻',
    toggleable: true,
    toggleLabel: '点击切换展开 / 合拢 ⇄',
    stateLabels: ['合拢', '已展开'],
    innerSvg: `
      <g class="tx-fld-wrap">
        <g class="tx-fld-front">
          <path class="tx-wash" d="M3.0 9.6 H21.0 V17.4 C21.0 18.6 20.0 19.6 18.8 19.6 H5.2 C4.0 19.6 3.0 18.6 3.0 17.4 Z" />
          <path class="tx-stroke" d="M3.0 6.6 C3.0 5.4 4.0 4.4 5.2 4.4 H9.1 C9.8 4.4 10.4 4.7 10.8 5.3 L11.9 6.8 H18.8 C20.0 6.8 21.0 7.8 21.0 9.0 V17.4 C21.0 18.6 20.0 19.6 18.8 19.6 H5.2 C4.0 19.6 3.0 18.6 3.0 17.4 Z" />
        </g>
      </g>
    `,
  },
  {
    id: 'settings-logs',
    category: 'settings-status',
    zh: '应用日志',
    en: 'App Logs',
    zone: '设置页左侧分组 · 应用日志（报错 / 更新 / 应用内提示）· #158 / #187',
    prototypeRefs: ['v0.6.3 #158 设置页新增「应用日志」分组导航与日志面板标题（16 DIP · 与 #96/#97/#98/#99 齐平，区别于 #91 实时通知）', 'v0.7.0 #187 设置导航垂直光学居中校准'],
    motion: '悬停三条时间线日志节点与横线自上而下依次点亮绘出；灵动版提供 270/195 ms 归档微探与日志舒展',
    innerSvg: `
      <rect class="tx-wash" x="4.15" y="3.65" width="5.0" height="16.7" rx="2.2" />
      <rect class="tx-stroke" x="4.15" y="3.65" width="15.7" height="16.7" rx="2.55" />
      <circle class="tx-accent-fill tx-slog-d1" cx="7.45" cy="7.9" r="1.2" />
      <line class="tx-accent-stroke tx-slog-l1" pathLength="100" x1="10.5" y1="7.9" x2="16.6" y2="7.9" />
      <circle class="tx-stroke-dot tx-slog-d2" cx="7.45" cy="12.0" r="1.15" />
      <line class="tx-stroke tx-slog-l2" pathLength="100" x1="10.5" y1="12.0" x2="16.85" y2="12.0" />
      <circle class="tx-stroke-dot tx-slog-d3" cx="7.45" cy="16.1" r="1.15" />
      <line class="tx-stroke tx-slog-l3" pathLength="100" x1="10.5" y1="16.1" x2="15.2" y2="16.1" />
    `,
  },
];
