// Category 01: Classic 9 Sign-off Icons (Refined Origami Glass Core)
const GEAR_PATH = 'M9.87 5.25 Q10.4 5.03 10.49 4.5 L10.67 3.36 Q10.76 2.83 11.36 2.83 L12.64 2.83 Q13.24 2.83 13.33 3.36 L13.51 4.5 Q13.6 5.03 14.13 5.25 L15.27 5.72 Q15.8 5.94 16.23 5.63 L17.17 4.95 Q17.6 4.64 18.02 5.06 L18.94 5.98 Q19.36 6.4 19.05 6.83 L18.37 7.77 Q18.06 8.2 18.28 8.73 L18.75 9.87 Q18.97 10.4 19.5 10.49 L20.64 10.67 Q21.17 10.76 21.17 11.36 L21.17 12.64 Q21.17 13.24 20.64 13.33 L19.5 13.51 Q18.97 13.6 18.75 14.13 L18.28 15.27 Q18.06 15.8 18.37 16.23 L19.05 17.17 Q19.36 17.6 18.94 18.02 L18.02 18.94 Q17.6 19.36 17.17 19.05 L16.23 18.37 Q15.8 18.06 15.27 18.28 L14.13 18.75 Q13.6 18.97 13.51 19.5 L13.33 20.64 Q13.24 21.17 12.64 21.17 L11.36 21.17 Q10.76 21.17 10.67 20.64 L10.49 19.5 Q10.4 18.97 9.87 18.75 L8.73 18.28 Q8.2 18.06 7.77 18.37 L6.83 19.05 Q6.4 19.36 5.98 18.94 L5.06 18.02 Q4.64 17.6 4.95 17.17 L5.63 16.23 Q5.94 15.8 5.72 15.27 L5.25 14.13 Q5.03 13.6 4.5 13.51 L3.36 13.33 Q2.83 13.24 2.83 12.64 L2.83 11.36 Q2.83 10.76 3.36 10.67 L4.5 10.49 Q5.03 10.4 5.25 9.87 L5.72 8.73 Q5.94 8.2 5.63 7.77 L4.95 6.83 Q4.64 6.4 5.06 5.98 L5.98 5.06 Q6.4 4.64 6.83 4.95 L7.77 5.63 Q8.2 5.94 8.73 5.72 Z';

export const CLASSICS_ICONS = [
  {
    id: 'bold',
    category: 'classics',
    zh: '粗体',
    en: 'Bold',
    zone: '富文本工具 · Ctrl+B',
    prototypeRefs: ['rich_toolbar.rs::bold', '03-1 · 现代 · 默认富文本', '05-1 · 斜线插入菜单'],
    motion: '悬停执行一次顺滑加粗墨压（重墨描边柔滑浮现并微弹回位），点击可切换加粗锁定态',
    toggleable: true,
    toggleLabel: '点击切换激活态 ⇄',
    stateLabels: ['常规', '已加粗'],
    innerSvg: `
      <g class="tx-hover-breathe">
        <g class="tx-bold-group">
          <path class="tx-wash tx-bold-wash" d="M7.2 4.6 H10.6 V19.4 H7.2 Z" />
          <path class="tx-wash tx-bold-bowl-wash" d="M10.6 4.6 H13.0 C15.0 4.6 16.4 5.9 16.4 7.8 C16.4 9.7 15.0 11.1 13.0 11.1 H10.6 Z M10.6 11.1 H13.8 C16.1 11.1 17.7 12.6 17.7 15.25 C17.7 17.9 16.1 19.4 13.8 19.4 H10.6 Z" opacity="0.4" />
          <path class="tx-stroke tx-bold-glyph" d="M7.2 4.6 H13.0 C15.0 4.6 16.4 5.9 16.4 7.8 C16.4 9.7 15.0 11.1 13.0 11.1 H7.2 V4.6 Z M7.2 11.1 H13.8 C16.1 11.1 17.7 12.6 17.7 15.25 C17.7 17.9 16.1 19.4 13.8 19.4 H7.2 V11.1 Z" />
          <path class="tx-bold-heavy" d="M7.2 4.6 H13.0 C15.0 4.6 16.4 5.9 16.4 7.8 C16.4 9.7 15.0 11.1 13.0 11.1 H7.2 V4.6 Z M7.2 11.1 H13.8 C16.1 11.1 17.7 12.6 17.7 15.25 C17.7 17.9 16.1 19.4 13.8 19.4 H7.2 V11.1 Z" />
        </g>
      </g>
    `,
  },
  {
    id: 'refresh',
    category: 'classics',
    zh: '刷新 / 同步',
    en: 'Refresh',
    zone: '工作区与文件树 · F5',
    prototypeRefs: ['03-1 · 资源管理器', '03-6 · 切换工作区'],
    motion: '悬停顺时针一气呵成平滑旋转 360°（独立内层微缩护边防裁切，零顿挫回位）',
    innerSvg: `
      <g class="tx-refresh-spin">
        <g class="tx-refresh-dip">
          <path class="tx-wash-stroke tx-refresh-trail1" d="M7.6 5.6 A8.2 8.2 0 0 1 16.4 5.6" />
          <path class="tx-wash-stroke tx-refresh-trail2" d="M16.4 18.4 A8.2 8.2 0 0 1 7.6 18.4" />
          <path class="tx-stroke tx-refresh-arc1" d="M5.11 8.79 A7.6 7.6 0 0 1 18.71 8.43" />
          <path class="tx-stroke tx-refresh-head1" d="M15.88 7.17 L18.71 8.43 L19.25 5.38" />
          <path class="tx-stroke tx-refresh-arc2" d="M18.89 15.21 A7.6 7.6 0 0 1 5.29 15.57" />
          <path class="tx-stroke tx-refresh-head2" d="M8.12 16.83 L5.29 15.57 L4.75 18.62" />
        </g>
      </g>
    `,
  },
  {
    id: 'search',
    category: 'classics',
    zh: '统一搜索',
    en: 'Search',
    zone: '顶栏 Spotlight · Ctrl+K · #73/#76',
    prototypeRefs: ['FRAME: search (20x20/18x18/16x16/15x15)', '03-7 · 统一命令', '06-1 · 侧栏搜索', '03-8 · 设置搜索'],
    motion: '悬停放大镜平滑放大再柔缓缩小回位（无顿挫缩放呼吸），镜面高光同步轻亮',
    innerSvg: `
      <g class="tx-search-rig">
        <circle class="tx-wash tx-search-lens-bg" cx="10.5" cy="10.5" r="6.1" />
        <path class="tx-accent-stroke tx-search-glint" d="M7.6 9.3 A3.6 3.6 0 0 1 11.4 6.9" />
        <circle class="tx-stroke tx-search-ring" cx="10.5" cy="10.5" r="6.1" />
        <path class="tx-stroke tx-search-handle" d="M15.1 15.1 L20.0 20.0" />
      </g>
    `,
  },
  {
    id: 'workspace-folder',
    category: 'classics',
    zh: '工作区文件夹',
    en: 'Workspace Folder',
    zone: '单根工作区切换器 · #16/#75',
    prototypeRefs: ['FRAME: folder (18x18 · 258x)', '工作区槽位 / Default', '03-6 · 切换工作区'],
    motion: '悬停折纸前片微掀、内部书页探头并顺滑落回（纯线性零透视），点击可切换展开 / 合拢态',
    toggleable: true,
    toggleLabel: '点击切换展开 / 合拢 ⇄',
    stateLabels: ['合拢', '已展开'],
    innerSvg: `
      <defs>
        <mask id="tx-folder-mask-__UID__" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="0" y="0" width="24" height="24" fill="#ffffff" />
          <g class="tx-folder-flap">
            <path d="M3 13.0 L7.4 8.8 H19.0 C20.1 8.8 21.0 9.7 21.0 10.8 V17.2 C21.0 18.5 20.0 19.5 18.7 19.5 H5.3 C4.0 19.5 3 18.5 3 17.2 Z" fill="#000000" stroke="#000000" stroke-width="1.4" stroke-linejoin="round" />
          </g>
        </mask>
      </defs>
      <g class="tx-hover-breathe">
        <rect class="tx-accent-fill tx-folder-tab-mark" x="13.2" y="4.9" width="3.8" height="1.6" rx="0.8" />
        <path class="tx-stroke tx-folder-back" d="M3 6.8 C3 5.5 4.0 4.5 5.3 4.5 H9.1 C9.7 4.5 10.3 4.8 10.7 5.3 L11.7 6.5 H18.7 C20.0 6.5 21.0 7.5 21.0 8.8 V17.2 C21.0 18.5 20.0 19.5 18.7 19.5 H5.3 C4.0 19.5 3 18.5 3 17.2 Z" />
        <g mask="url(#tx-folder-mask-__UID__)">
          <g class="tx-folder-sheet">
            <rect class="tx-folder-sheet-body" x="8.4" y="10.4" width="9.8" height="5.2" rx="1.3" />
            <line class="tx-folder-sheet-line" x1="10.4" y1="12.6" x2="16.2" y2="12.6" />
          </g>
        </g>
        <g class="tx-folder-flap">
          <path class="tx-wash" d="M3 13.0 L7.4 8.8 H19.0 C20.1 8.8 21.0 9.7 21.0 10.8 V17.2 C21.0 18.5 20.0 19.5 18.7 19.5 H5.3 C4.0 19.5 3 18.5 3 17.2 Z" />
          <path class="tx-paper-fill tx-dogear-fill" d="M3.2 13.0 L7.4 8.8 V11.8 C7.4 12.5 6.8 13.0 6.1 13.0 Z" />
          <path class="tx-stroke" d="M3 13.0 L7.4 8.8 H19.0 C20.1 8.8 21.0 9.7 21.0 10.8 V17.2 C21.0 18.5 20.0 19.5 18.7 19.5 H5.3 C4.0 19.5 3 18.5 3 17.2 Z" />
          <path class="tx-stroke tx-folder-crease" d="M3.2 13.0 H6.1 C6.8 13.0 7.4 12.5 7.4 11.8 V9.0" />
        </g>
      </g>
    `,
  },
  {
    id: 'split-view',
    category: 'classics',
    zh: '左右分屏',
    en: 'Split View',
    zone: '路径导航 / 顶栏 · Ctrl+\\ · #78',
    prototypeRefs: ['FRAME: split (18x18/17x17 · 64x)', '03-3 · 左右分屏', '04-2 · 双组文档'],
    motion: '悬停中缝轻移微调并带动 #78 顶部 2px 焦点彩条滑向另一窗格，点击可切焦点侧',
    toggleable: true,
    toggleLabel: '点击切换左右焦点窗格 ⇄',
    stateLabels: ['右窗格焦点', '左窗格焦点'],
    innerSvg: `
      <g class="tx-hover-breathe">
        <clipPath id="tx-split-clip-__UID__"><rect x="3" y="4.2" width="18" height="15.6" rx="2.8" /></clipPath>
        <g clip-path="url(#tx-split-clip-__UID__)">
          <rect class="tx-wash tx-split-wash" x="12" y="4.2" width="9" height="15.6" />
          <rect class="tx-accent-fill tx-split-ribbon" x="13.6" y="6.1" width="5.6" height="1.8" rx="0.9" />
        </g>
        <rect class="tx-stroke" x="3" y="4.2" width="18" height="15.6" rx="2.8" />
        <line class="tx-stroke tx-split-seam" x1="12" y1="4.5" x2="12" y2="19.5" />
      </g>
    `,
  },
  {
    id: 'layout-switch',
    category: 'classics',
    zh: '现代 ↔ 书架',
    en: 'Layout Switch',
    zone: '右上角快速切布局 · workbench.layout',
    prototypeRefs: ['FRAME: layoutModern (18x18)', 'FRAME: layoutBookshelf (18x18)'],
    motion: '悬停顶部标签条顺滑变形切换为左侧书架栏，点击切换现代 / 书架常驻形态',
    toggleable: true,
    toggleLabel: '点击切换现代 / 书架态 ⇄',
    stateLabels: ['现代布局', '书架布局'],
    innerSvg: `
      <g class="tx-hover-breathe">
        <clipPath id="tx-lay-clip-__UID__"><rect x="3" y="4.2" width="18" height="15.6" rx="2.8" /></clipPath>
        <g clip-path="url(#tx-lay-clip-__UID__)">
          <rect class="tx-wash tx-lay-top-wash" x="3" y="4.2" width="18" height="4.8" />
          <rect class="tx-wash tx-lay-side-wash" x="3" y="4.2" width="6.2" height="15.6" />
          <rect class="tx-accent-fill tx-lay-pill-top" x="5.2" y="6.0" width="5.2" height="1.7" rx="0.85" />
          <rect class="tx-accent-fill tx-lay-pill-side" x="4.8" y="7.2" width="2.6" height="4.4" rx="1.1" />
        </g>
        <rect class="tx-stroke" x="3" y="4.2" width="18" height="15.6" rx="2.8" />
        <line class="tx-stroke tx-lay-line-top" x1="3.4" y1="9.0" x2="20.6" y2="9.0" />
        <line class="tx-stroke tx-lay-line-side" x1="9.2" y1="4.6" x2="9.2" y2="19.4" />
      </g>
    `,
  },
  {
    id: 'table-grid',
    category: 'classics',
    zh: '表格操作',
    en: 'Table Grid',
    zone: '文字工具箱上下文 · #74',
    prototypeRefs: ['05-2 · 表格命令', '05-3 · 表格焦点与侧栏工具箱', '表格工具 / Default'],
    motion: '悬停主色焦点格在表格单元格间轻盈跳步巡航，呼应 [R·C] 焦点操作',
    innerSvg: `
      <clipPath id="tx-tbl-clip-__UID__"><rect x="3.2" y="3.2" width="17.6" height="17.6" rx="2.8" /></clipPath>
      <g clip-path="url(#tx-tbl-clip-__UID__)">
        <rect class="tx-wash" x="3.2" y="3.2" width="17.6" height="5.4" />
        <rect class="tx-table-cell-bg" x="9.1" y="8.6" width="5.8" height="6.1" />
      </g>
      <rect class="tx-stroke" x="3.2" y="3.2" width="17.6" height="17.6" rx="2.8" />
      <line class="tx-stroke" x1="3.6" y1="8.6" x2="20.4" y2="8.6" />
      <line class="tx-stroke" x1="3.6" y1="14.7" x2="20.4" y2="14.7" />
      <line class="tx-stroke" x1="9.1" y1="8.6" x2="9.1" y2="20.4" />
      <line class="tx-stroke" x1="14.9" y1="8.6" x2="14.9" y2="20.4" />
      <rect class="tx-table-focus" x="9.1" y="8.6" width="5.8" height="6.1" rx="1.2" />
    `,
  },
  {
    id: 'markdown-doc',
    category: 'classics',
    zh: '折纸文档',
    en: 'Origami Paper',
    zone: 'P1 纸面 / 富文本正文 · 05-1 文本',
    prototypeRefs: ['03-1 · 默认富文本', '05-1 · 斜线插入菜单（文本）', '书架行 / Default'],
    motion: '悬停右上 45° 折纸角轻盈回折，随后标题与正文三行依次自左向右落笔绘出',
    innerSvg: `
      <path class="tx-stroke" d="M6.8 2.8 H13.8 L19.2 8.2 V19.0 C19.2 20.2 18.2 21.2 17.0 21.2 H6.8 C5.6 21.2 4.6 20.2 4.6 19.0 V5.0 C4.6 3.8 5.6 2.8 6.8 2.8 Z" />
      <g class="tx-doc-fold">
        <path class="tx-wash" d="M13.8 2.8 V6.8 C13.8 7.6 14.4 8.2 15.2 8.2 H19.2 Z" />
        <path class="tx-stroke" d="M13.8 2.8 V6.8 C13.8 7.6 14.4 8.2 15.2 8.2 H19.2" />
      </g>
      <line class="tx-accent-stroke tx-doc-l1" x1="7.8" y1="10.2" x2="12.6" y2="10.2" />
      <line class="tx-stroke tx-doc-l2" x1="7.8" y1="13.8" x2="16.0" y2="13.8" />
      <line class="tx-stroke tx-doc-l3" x1="7.8" y1="17.2" x2="14.0" y2="17.2" />
    `,
  },
  {
    id: 'settings',
    category: 'classics',
    zh: '设置与主题',
    en: 'Settings',
    zone: '活动栏底端 · Ctrl+, · 5×2 主题',
    prototypeRefs: ['FRAME: gear (20x20 · 68x)', 'FRAME: gearSm (15x15/16x16 · 60x)', '03-8 · 设置'],
    motion: '悬停齿轮单弧平滑步进 +45°（恰好一齿距无跳帧），中心主色圆点柔和呼吸点亮',
    innerSvg: `
      <g class="tx-gear-spin">
        <path class="tx-wash" d="${GEAR_PATH}" />
        <path class="tx-stroke" d="${GEAR_PATH}" />
      </g>
      <circle class="tx-paper-fill tx-dogear-fill" cx="12" cy="12" r="4.6" />
      <circle class="tx-wash" cx="12" cy="12" r="4.6" opacity="0.65" />
      <circle class="tx-stroke" cx="12" cy="12" r="3.2" />
      <circle class="tx-accent-fill tx-gear-hub" cx="12" cy="12" r="1.6" />
    `,
  },
];
