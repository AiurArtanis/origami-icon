// Texzi v0.6.3 & v0.6.4 Functional Icon Additions (#100-#101)
// Appended to preserve 100% stability of existing #01-#99 indices while belonging strictly to the 6 clean categories.
// Designed strictly under Origami Icon v2 rules (aligned folder baseline, empty pocket for #100, zero <mask> on #100/#101).

export const V063_064_ICONS = [
  {
    id: 'folder',
    category: 'navigation',
    zh: '普通文件夹',
    en: 'Folder',
    zone: '目录树 / 书架普通文件夹（折叠态 / 展开态可逆切换）· #157',
    prototypeRefs: ['v0.6.4 #157 普通目录与工作区入口分离（15 DIP 现代文件树 & 书架目录行，空夹口不带纸不带折角）'],
    motion: 'v2 空夹口外翻（260/200 ms 可逆驻留）：底边与背板页签固定，前片向右下翻，无内页无折角；是否展开由目录树状态决定',
    toggleable: true,
    toggleLabel: '点击切换展开 / 合拢 ⇄',
    stateLabels: ['合拢', '已展开'],
    innerSvg: `
      <g class="tx-fld-wrap">
        <path class="tx-stroke" d="M2.75 17.65 V6.5 Q2.75 4.0 5.25 4.0 H9.0 Q9.7 4.0 10.35 4.65 L12.0 6.3 H18.25 Q20.65 6.3 20.65 8.7 V17.0 Q20.65 19.0 18.65 19.0 H5.0 Q2.75 19.0 2.75 17.65 Z" />
        <g class="tx-fld-front">
          <path class="tx-wash" d="M2.75 8.77 Q2.75 6.8 4.72 6.8 H18.8 Q20.8 6.8 20.8 8.8 L20.8 17.8 Q20.65 20.1 18.6 20.1 H5.25 Q2.75 20.1 2.75 17.65 Z" />
          <path class="tx-stroke" d="M2.75 8.77 Q2.75 6.8 4.72 6.8 H18.8 Q20.8 6.8 20.8 8.8 L20.8 17.8 Q20.65 20.1 18.6 20.1 H5.25 Q2.75 20.1 2.75 17.65 Z" />
        </g>
      </g>
    `,
  },
  {
    id: 'settings-logs',
    category: 'settings-status',
    zh: '应用日志',
    en: 'App Logs',
    zone: '设置页左侧分组 · 应用日志（报错 / 更新 / 应用内提示）· #158',
    prototypeRefs: ['v0.6.3 #158 设置页新增「应用日志」分组导航与日志面板标题（16 DIP · 与 #96/#97/#98/#99 齐平，区别于 #91 实时通知）'],
    motion: 'v2 归档微探与日志舒展（270/195 ms 可逆驻留）：日志本外框与时间轴固定，后页归档卡微探出、首末日志线轻展',
    innerSvg: `
      <rect class="tx-wash" x="4.15" y="4.15" width="5.0" height="16.7" rx="2.2" />
      <rect class="tx-stroke" x="4.15" y="4.15" width="15.7" height="16.7" rx="2.55" />
      <circle class="tx-accent-fill tx-slog-d1" cx="7.45" cy="8.4" r="1.2" />
      <line class="tx-accent-stroke tx-slog-l1" pathLength="100" x1="10.5" y1="8.4" x2="16.6" y2="8.4" />
      <circle class="tx-stroke-dot tx-slog-d2" cx="7.45" cy="12.5" r="1.15" />
      <line class="tx-stroke tx-slog-l2" pathLength="100" x1="10.5" y1="12.5" x2="16.85" y2="12.5" />
      <circle class="tx-stroke-dot tx-slog-d3" cx="7.45" cy="16.6" r="1.15" />
      <line class="tx-stroke tx-slog-l3" pathLength="100" x1="10.5" y1="16.6" x2="15.2" y2="16.6" />
    `,
  },
];
