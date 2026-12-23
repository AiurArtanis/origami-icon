// Texzi v0.7.2 Feature Command Icons (#147-#149)
// Appended to preserve 100% stability of #01-#146 indices across the 6 clean categories.
// Every icon strictly follows Origami Icon Line Edition spec: 24x24 grid, 2..22 active area,
// stroke 1.85, round caps/joins, dynamic <mask> for zero-bleed pure outline, crisp at 16 DIP,
// and custom unmistakable semantic hover motion.

export const V072_FEATURES_ICONS = [
  // #147 — #207 主动比较文稿
  {
    id: 'compare-docs',
    category: 'markdown',
    zh: '主动比较文稿',
    en: 'Compare Documents',
    zone: '统一命令面板 / 标签菜单 / 文件多选 · texzi.compare.open · #207',
    prototypeRefs: ['v0.7.2 #207 主动比较文稿（对比剪贴板 / 上次保存 / 另一标签 / 两文件 · 16 DIP · 清晰区别于 #12 split-view 普通分屏）'],
    motion: '悬停左右双文稿轻盈外展留出比对视域，中央主色双向差异箭头上下反相错位滑移呼应对照',
    innerSvg: `
      <defs>
        <mask id="tx-cmp-mask-__UID__" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="0" y="0" width="24" height="24" fill="#ffffff" />
          <g class="tx-cmp-top">
            <rect x="7.8" y="6.2" width="8.6" height="5.6" rx="1.6" fill="#000000" />
          </g>
          <g class="tx-cmp-bot">
            <rect x="7.6" y="12.2" width="8.6" height="5.6" rx="1.6" fill="#000000" />
          </g>
        </mask>
      </defs>
      <g mask="url(#tx-cmp-mask-__UID__)">
        <g class="tx-cmp-left">
          <rect class="tx-wash" x="2.8" y="4.0" width="7.8" height="16.0" rx="2.0" />
          <rect class="tx-stroke" x="2.8" y="4.0" width="7.8" height="16.0" rx="2.0" />
          <line class="tx-stroke" x1="5.0" y1="8.8" x2="8.2" y2="8.8" />
          <line class="tx-stroke" x1="5.0" y1="15.2" x2="7.6" y2="15.2" />
        </g>
        <g class="tx-cmp-right">
          <rect class="tx-wash" x="13.4" y="4.0" width="7.8" height="16.0" rx="2.0" opacity="0.55" />
          <rect class="tx-stroke" x="13.4" y="4.0" width="7.8" height="16.0" rx="2.0" />
          <line class="tx-stroke" x1="16.0" y1="8.8" x2="19.0" y2="8.8" />
          <line class="tx-stroke" x1="16.0" y1="15.2" x2="18.6" y2="15.2" />
        </g>
      </g>
      <g class="tx-cmp-top">
        <line class="tx-accent-stroke" x1="9.2" y1="9.0" x2="14.6" y2="9.0" />
        <path class="tx-accent-stroke" d="M12.6 7.0 L14.8 9.0 L12.6 11.0" />
      </g>
      <g class="tx-cmp-bot">
        <line class="tx-accent-stroke" x1="14.8" y1="15.0" x2="9.4" y2="15.0" />
        <path class="tx-accent-stroke" d="M11.4 13.0 L9.2 15.0 L11.4 17.0" />
      </g>
    `,
  },
  // #148 — #206 整理到闪写
  {
    id: 'blitz-collect',
    category: 'shell',
    zh: '整理到闪写',
    en: 'Collect to Blitz',
    zone: '统一命令面板 / 文件树多选 / 正文选区 / 搜索结果 · texzi.blitz.collect · #206',
    prototypeRefs: ['v0.7.2 #206 整理到闪写（多源素材汇集至闪写 · 16 DIP · 清晰区别于 #04 blitz-bolt 独立闪电入口）'],
    motion: '悬停后层折纸素材卡向主卡汇入收拢，卡内摘录行依次绘出，右下主色闪电同步弹起闪亮',
    innerSvg: `
      <defs>
        <mask id="tx-bcol-mask-__UID__" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="0" y="0" width="24" height="24" fill="#ffffff" />
          <g class="tx-bcol-bolt">
            <path d="M17.2 9.4 L11.6 16.0 H15.4 L14.4 21.4 L20.8 14.4 H17.0 Z" fill="#000000" stroke="#000000" stroke-width="2.6" stroke-linejoin="round" />
          </g>
        </mask>
      </defs>
      <g mask="url(#tx-bcol-mask-__UID__)">
        <g class="tx-bcol-back">
          <path class="tx-stroke" d="M6.6 3.0 H14.8 C15.9 3.0 16.8 3.9 16.8 5.0 V6.4" />
        </g>
        <rect class="tx-wash" x="3.6" y="5.8" width="13.0" height="14.2" rx="2.4" />
        <rect class="tx-stroke" x="3.6" y="5.8" width="13.0" height="14.2" rx="2.4" />
        <line class="tx-stroke tx-draw-1" pathLength="100" x1="6.4" y1="9.8" x2="13.4" y2="9.8" />
        <line class="tx-stroke tx-draw-2" pathLength="100" x1="6.4" y1="13.4" x2="11.2" y2="13.4" />
      </g>
      <g class="tx-bcol-bolt">
        <path class="tx-wash" d="M17.2 10.0 L12.4 15.8 H15.8 L15.0 20.8 L20.2 14.8 H16.8 Z" />
        <path class="tx-accent-stroke" d="M17.2 10.0 L12.4 15.8 H15.8 L15.0 20.8 L20.2 14.8 H16.8 Z" />
      </g>
    `,
  },
  // #149 — #205 将搜索结果打开为文档
  {
    id: 'search-to-doc',
    category: 'search',
    zh: '搜索结果打开为文档',
    en: 'Search Results to Document',
    zone: '侧栏搜索工具栏 / 统一命令面板 · texzi.find.openResultsAsDocument · #205',
    prototypeRefs: ['v0.7.2 #205 将搜索结果固定为带来源的只读文档标签页（16 DIP · 清晰区别于 #129 search-folder 目录查找）'],
    motion: '悬停右下主色放大镜明显放大并向页内命中行探查，文档折角微展且页内命中结果行依次绘出',
    innerSvg: `
      <defs>
        <mask id="tx-sdoc-mask-__UID__" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="0" y="0" width="24" height="24" fill="#ffffff" />
          <g class="tx-sfold-lens">
            <circle cx="15.8" cy="15.8" r="5.0" fill="#000000" />
            <line x1="18.6" y1="18.6" x2="21.4" y2="21.4" stroke="#000000" stroke-width="3.6" stroke-linecap="round" />
          </g>
        </mask>
      </defs>
      <g mask="url(#tx-sdoc-mask-__UID__)">
        <path class="tx-stroke" d="M6.4 3.0 H13.4 L18.6 8.2 V18.6 C18.6 19.8 17.6 20.8 16.4 20.8 H6.4 C5.2 20.8 4.2 19.8 4.2 18.6 V5.2 C4.2 4.0 5.2 3.0 6.4 3.0 Z" />
        <g class="tx-doc-fold">
          <path class="tx-wash" d="M13.4 3.0 V6.8 C13.4 7.6 14.0 8.2 14.8 8.2 H18.6 Z" />
          <path class="tx-stroke" d="M13.4 3.0 V6.8 C13.4 7.6 14.0 8.2 14.8 8.2 H18.6" />
        </g>
        <line class="tx-accent-stroke tx-draw-1" pathLength="100" x1="7.2" y1="10.4" x2="12.6" y2="10.4" />
        <line class="tx-stroke tx-draw-2" pathLength="100" x1="7.2" y1="14.2" x2="10.8" y2="14.2" />
      </g>
      <g class="tx-sfold-lens">
        <circle class="tx-wash" cx="15.8" cy="15.8" r="3.4" />
        <circle class="tx-accent-stroke" cx="15.8" cy="15.8" r="3.4" />
        <line class="tx-accent-stroke" x1="18.4" y1="18.4" x2="20.8" y2="20.8" />
      </g>
    `,
  },
];
