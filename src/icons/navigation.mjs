// Category 02: Navigation, Tabs & Workspace Management (14 icons)
// Directly traced to Texzi-Review.free tabs, breadcrumbs, workspace switcher, sync, trash confirm & command palette.

export const NAVIGATION_ICONS = [
  {
    id: 'workspace-folder',
    category: 'navigation',
    zh: '工作区文件夹',
    en: 'Workspace Folder',
    zone: '单根工作区切换器 · #16/#75',
    prototypeRefs: ['FRAME: folder (18x18 · 258x)', '工作区槽位 / Default', '03-6 · 切换工作区', 'v0.6.1 #92 纯线性减密与消除双描边'],
    motion: '悬停折纸前片微掀、内部书页探头并顺滑落回（动态遮罩消除双描边与纯线性透视），点击可切换展开 / 合拢态',
    toggleable: true,
    toggleLabel: '点击切换展开 / 合拢 ⇄',
    stateLabels: ['合拢', '已展开'],
    innerSvg: `
      <defs>
        <mask id="tx-folder-mask-__UID__" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="0" y="0" width="24" height="24" fill="#ffffff" />
          <g class="tx-folder-flap">
            <path d="M3.0 13.6 L6.6 10.0 H19.0 C20.1 10.0 21.0 10.9 21.0 12.0 V17.4 C21.0 18.6 20.0 19.6 18.8 19.6 H5.2 C4.0 19.6 3.0 18.6 3.0 17.4 Z" fill="#000000" stroke="#000000" stroke-width="1.8" stroke-linejoin="round" />
          </g>
        </mask>
      </defs>
      <g class="tx-hover-breathe">
        <path class="tx-stroke tx-folder-back" d="M3.0 14.8 V6.2 C3.0 5.0 4.0 4.0 5.2 4.0 H9.0 C9.7 4.0 10.3 4.3 10.7 4.9 L11.8 6.4 H18.8 C20.0 6.4 21.0 7.4 21.0 8.6 V13.4" />
        <g mask="url(#tx-folder-mask-__UID__)">
          <g class="tx-folder-sheet">
            <rect class="tx-folder-sheet-body" x="8.6" y="11.2" width="9.6" height="5.0" rx="1.3" />
            <line class="tx-folder-sheet-line" x1="10.6" y1="13.4" x2="16.2" y2="13.4" />
          </g>
        </g>
        <g class="tx-folder-flap">
          <path class="tx-wash" d="M3.0 13.6 L6.6 10.0 H19.0 C20.1 10.0 21.0 10.9 21.0 12.0 V17.4 C21.0 18.6 20.0 19.6 18.8 19.6 H5.2 C4.0 19.6 3.0 18.6 3.0 17.4 Z" />
          <path class="tx-paper-fill tx-dogear-fill" d="M3.2 13.6 L6.6 10.0 V12.4 C6.6 13.1 6.1 13.6 5.4 13.6 Z" />
          <path class="tx-stroke" d="M3.0 13.6 L6.6 10.0 H19.0 C20.1 10.0 21.0 10.9 21.0 12.0 V17.4 C21.0 18.6 20.0 19.6 18.8 19.6 H5.2 C4.0 19.6 3.0 18.6 3.0 17.4 Z" />
          <path class="tx-stroke tx-folder-crease" d="M3.2 13.6 H5.4 C6.1 13.6 6.6 13.1 6.6 12.4 V10.2" />
        </g>
      </g>
    `,
  },
  {
    id: 'refresh',
    category: 'navigation',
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
    id: 'plus',
    category: 'navigation',
    zh: '新建文档 / 标签',
    en: 'Plus / New',
    zone: '标签栏 / 书架新建 · Ctrl+N',
    prototypeRefs: ['FRAME: plus (18x18 · 67x)', 'app_shell.rs::ADD_ICON'],
    motion: '悬停十字单弧顺时针平稳旋转 90°（完全对称零跳帧）',
    innerSvg: `
      <circle class="tx-wash" cx="12" cy="12" r="7.4" opacity="0.7" />
      <g class="tx-plus-spin">
        <line class="tx-stroke" x1="12" y1="5.6" x2="12" y2="18.4" />
        <line class="tx-stroke" x1="5.6" y1="12" x2="18.4" y2="12" />
      </g>
    `,
  },
  {
    id: 'close',
    category: 'navigation',
    zh: '关闭 / 清除',
    en: 'Close / Clear',
    zone: '标签关闭 / 搜索清除 / 抽屉关闭',
    prototypeRefs: ['FRAME: close (17x17/13x13)', 'FRAME: 关闭当前标签 (24x24 · 56x)', '查找替换 ×', 'app_shell.rs::CLOSE_ICON'],
    motion: '悬停平稳旋转 90° 并轻柔缩放呼吸',
    innerSvg: `
      <circle class="tx-wash" cx="12" cy="12" r="6.8" opacity="0.6" />
      <g class="tx-close-spin">
        <line class="tx-stroke" x1="7.4" y1="7.4" x2="16.6" y2="16.6" />
        <line class="tx-stroke" x1="16.6" y1="7.4" x2="7.4" y2="16.6" />
      </g>
    `,
  },
  {
    id: 'chevron-down',
    category: 'navigation',
    zh: '下拉展开 / 收起',
    en: 'Chevron Down',
    zone: '大纲展开态 / 工作区菜单 / 树展开 / 对齐下拉 · #257（等腰 90° · 视觉重心锁定 12,12）',
    prototypeRefs: ['FRAME: chevD (13x13/12x12/11x11/8x8 · 416x)', '06-2 展开替换 ▾', 'app_shell.rs::CHEVRON_DOWN_ICON', 'v0.7.2 #257 大纲折叠箭头等腰 90° 光学居中重绘（与 #23 chevron-right 零偏移成对）'],
    motion: '悬停等腰 90° 折角利落向下轻探再回位，点击绕正中锚点 (12,12) 顺滑旋转 180° 切换展开 / 收起态',
    toggleable: true,
    toggleLabel: '点击切换展开 / 收起 ⇄',
    stateLabels: ['已展开 ⌄', '已收起 ⌃'],
    innerSvg: `
      <g class="tx-chev-d-flip">
        <path class="tx-wash tx-chev-d" d="M6.5 9.25 L12.0 14.75 L17.5 9.25 Z" opacity="0.65" />
        <path class="tx-stroke tx-chev-d" d="M6.5 9.25 L12.0 14.75 L17.5 9.25" />
      </g>
    `,
  },
  {
    id: 'chevron-right',
    category: 'navigation',
    zh: '折叠 / 展开箭头',
    en: 'Chevron Right',
    zone: '大纲折叠态 / 路径导航面包屑 / 子菜单 / 折叠树 · #257（等腰 90° · 视觉重心锁定 12,12）',
    prototypeRefs: ['breadcrumbs.rs::CHEVRON_RIGHT', 'workspace_menu.rs', '03-6 切换工作区 ›', 'v0.7.2 #257 大纲折叠箭头等腰 90° 光学居中重绘（+90° 旋转精确重合 #22 chevron-down）'],
    motion: '悬停等腰 90° 折角利落向右轻推再回位，点击绕正中锚点 (12,12) 顺滑旋转 90° 与展开态精确重合',
    toggleable: true,
    toggleLabel: '点击切换折叠 / 展开 ⇄',
    stateLabels: ['已折叠 ›', '已展开 ⌄'],
    innerSvg: `
      <g class="tx-chev-r-flip">
        <path class="tx-wash tx-chev-r" d="M9.25 6.5 L14.75 12.0 L9.25 17.5 Z" opacity="0.65" />
        <path class="tx-stroke tx-chev-r" d="M9.25 6.5 L14.75 12.0 L9.25 17.5" />
      </g>
    `,
  },
  {
    id: 'folder-open',
    category: 'navigation',
    zh: '打开文件夹',
    en: 'Folder Open',
    zone: '目录树展开目录 / 工作区下拉 / 空状态 · #192（与 #100 folder 同源成对）',
    prototypeRefs: ['03-6 · 打开文件夹…', '03-5 · 未打开文件夹', '04-4 · 无文件夹', 'v0.7.0 #192 资源管理器展开目录与 #100 folder 双版成对对齐'],
    motion: '悬停敞开式折纸空夹口前盖向前轻倾展开再合拢（与 #100 folder 共用后片页签与底边基线，零样式跳变）',
    innerSvg: `
      <path class="tx-stroke" d="M3.0 17.4 V6.6 C3.0 5.4 4.0 4.4 5.2 4.4 H9.1 C9.8 4.4 10.4 4.7 10.8 5.3 L11.9 6.8 H18.4 C19.5 6.8 20.4 7.7 20.4 8.8 V10.6" />
      <g class="tx-fopen-flap">
        <path class="tx-wash" d="M3.0 17.4 L5.0 11.4 C5.2 10.8 5.8 10.4 6.5 10.4 H19.6 C20.5 10.4 21.2 11.2 20.9 12.1 L19.2 18.0 C19.0 18.9 18.2 19.6 17.3 19.6 H5.0 C3.9 19.6 2.8 18.6 3.0 17.4 Z" />
        <path class="tx-stroke" d="M3.0 17.4 L5.0 11.4 C5.2 10.8 5.8 10.4 6.5 10.4 H19.6 C20.5 10.4 21.2 11.2 20.9 12.1 L19.2 18.0 C19.0 18.9 18.2 19.6 17.3 19.6 H5.0 C3.9 19.6 2.8 18.6 3.0 17.4 Z" />
      </g>
    `,
  },
  {
    id: 'folder-plus',
    category: 'navigation',
    zh: '新建文件夹',
    en: 'New Folder',
    zone: '书架文件夹行悬停新建',
    prototypeRefs: ['书架行 / 悬停新建', '04-1 · 默认与文件夹悬停'],
    motion: '悬停内置加号平稳顺时针旋过 90°，文件夹轻盈微抬',
    innerSvg: `
      <g class="tx-lift-subtle">
        <path class="tx-wash" d="M3.2 10.2 H20.8 V17.2 C20.8 18.4 19.8 19.4 18.6 19.4 H5.4 C4.2 19.4 3.2 18.4 3.2 17.2 Z" />
        <path class="tx-stroke" d="M3.2 6.8 C3.2 5.6 4.2 4.6 5.4 4.6 H9.1 C9.7 4.6 10.3 4.9 10.7 5.4 L11.7 6.6 H18.6 C19.8 6.6 20.8 7.6 20.8 8.8 V17.2 C20.8 18.4 19.8 19.4 18.6 19.4 H5.4 C4.2 19.4 3.2 18.4 3.2 17.2 Z" />
        <g class="tx-fplus-badge">
          <line class="tx-accent-stroke" x1="12" y1="10.4" x2="12" y2="16.0" />
          <line class="tx-accent-stroke" x1="9.2" y1="13.2" x2="14.8" y2="13.2" />
        </g>
      </g>
    `,
  },
  {
    id: 'file-plus',
    category: 'navigation',
    zh: '新建文件',
    en: 'New File',
    zone: '资源管理器 / 书架悬停新建',
    prototypeRefs: ['书架行 / 悬停新建', '04-1 · 默认与文件夹悬停'],
    motion: '悬停折纸文档微抬，中央主色加号平滑旋转 90°',
    innerSvg: `
      <g class="tx-lift-subtle">
        <path class="tx-stroke" d="M6.8 2.8 H13.8 L19.2 8.2 V19.0 C19.2 20.2 18.2 21.2 17.0 21.2 H6.8 C5.6 21.2 4.6 20.2 4.6 19.0 V5.0 C4.6 3.8 5.6 2.8 6.8 2.8 Z" />
        <path class="tx-wash" d="M13.8 2.8 V6.8 C13.8 7.6 14.4 8.2 15.2 8.2 H19.2 Z" />
        <path class="tx-stroke" d="M13.8 2.8 V6.8 C13.8 7.6 14.4 8.2 15.2 8.2 H19.2" />
        <g class="tx-docplus-badge">
          <line class="tx-accent-stroke" x1="11.9" y1="11.2" x2="11.9" y2="17.2" />
          <line class="tx-accent-stroke" x1="8.9" y1="14.2" x2="14.9" y2="14.2" />
        </g>
      </g>
    `,
  },
  {
    id: 'trash',
    category: 'navigation',
    zh: '移入回收站',
    en: 'Trash / Delete',
    zone: '工作区删除确认 · #75 · 03-6b',
    prototypeRefs: ['03-6 · 删除文件夹', '03-6b · 删除文件夹 · 移入回收站确认'],
    motion: '悬停回收站顶盖绕右侧支点轻盈掀开 14° 再平稳合拢',
    innerSvg: `
      <g class="tx-trash-lid">
        <path class="tx-stroke" d="M9.0 6.6 V4.8 C9.0 4.0 9.6 3.4 10.4 3.4 H13.6 C14.4 3.4 15.0 4.0 15.0 4.8 V6.6" />
        <line class="tx-stroke" x1="4.4" y1="6.6" x2="19.6" y2="6.6" />
      </g>
      <path class="tx-wash" d="M6.4 7.0 H17.6 L16.8 18.8 C16.7 19.9 15.8 20.8 14.6 20.8 H9.4 C8.2 20.8 7.3 19.9 7.2 18.8 Z" />
      <path class="tx-stroke" d="M6.4 6.6 L7.2 18.8 C7.3 19.9 8.2 20.8 9.4 20.8 H14.6 C15.8 20.8 16.7 19.9 16.8 18.8 L17.6 6.6" />
      <line class="tx-accent-stroke" x1="10.0" y1="10.8" x2="10.2" y2="16.8" />
      <line class="tx-accent-stroke" x1="14.0" y1="10.8" x2="13.8" y2="16.8" />
    `,
  },
  {
    id: 'command',
    category: 'navigation',
    zh: '统一命令',
    en: 'Command Palette',
    zone: 'Spotlight / 统一命令面板入口与面板头 · Ctrl+K · #76/#92/#118',
    prototypeRefs: ['03-7 · 统一命令（Spotlight 与命令面板为同一面板，顶栏入口与面板头统一使用本图标）', '03-7b · 命令 · 结果及键帽', 'v0.6.1 #92 / #118 统一命令入口与面板头'],
    motion: '悬停命令键徽标柔和外扩呼吸，中心焦点格主色微亮',
    innerSvg: `
      <g class="tx-cmd-pulse">
        <rect class="tx-wash" x="9.0" y="9.0" width="6.0" height="6.0" />
        <path class="tx-stroke" d="M9.0 9.0 V6.5 A2.5 2.5 0 1 0 6.5 9.0 H17.5 A2.5 2.5 0 1 0 15.0 6.5 V17.5 A2.5 2.5 0 1 0 17.5 15.0 H6.5 A2.5 2.5 0 1 0 9.0 17.5 Z" />
        <circle class="tx-accent-fill" cx="12" cy="12" r="1.4" />
      </g>
    `,
  },
  {
    id: 'history',
    category: 'navigation',
    zh: '历史记录',
    en: 'History',
    zone: 'Ctrl+K 历史范围 · #76 · 03-7d',
    prototypeRefs: ['03-7d · 历史 · 完整路径', '统一命令 / Default'],
    motion: '悬停外圈时间弧逆时针柔缓轻摆，分针平稳步进回位',
    innerSvg: `
      <circle class="tx-wash" cx="12.2" cy="12.0" r="7.2" opacity="0.7" />
      <g class="tx-hist-arc">
        <path class="tx-stroke" d="M4.8 11.2 A7.4 7.4 0 1 1 6.8 17.2" />
        <path class="tx-stroke" d="M4.6 7.4 V11.2 H8.4" />
      </g>
      <g class="tx-hist-hand">
        <path class="tx-accent-stroke" d="M12.2 8.2 V12.2 L15.2 14.0" />
      </g>
    `,
  },
  {
    id: 'breadcrumb-path',
    category: 'navigation',
    zh: '路径导航',
    en: 'Breadcrumb Path',
    zone: '编辑器顶栏分段路径 · #78',
    prototypeRefs: ['路径导航 / Default', '路径导航 / 目录菜单', '04-2 · 顶栏焦点路径'],
    motion: '悬停三段路径节点自左向右顺次点亮轻滑',
    innerSvg: `
      <rect class="tx-wash" x="3.2" y="8.4" width="17.6" height="7.2" rx="2.4" />
      <line class="tx-stroke tx-bc-1" x1="4.0" y1="12.0" x2="7.2" y2="12.0" />
      <path class="tx-stroke tx-bc-2" d="M9.6 9.8 L11.8 12.0 L9.6 14.2" />
      <line class="tx-accent-stroke tx-bc-3" x1="14.2" y1="12.0" x2="20.0" y2="12.0" />
    `,
  },
  {
    id: 'open-docs',
    category: 'navigation',
    zh: '已打开文档',
    en: 'Open Documents',
    zone: '书架顶部打开文档组 · 04-1 / 04-3',
    prototypeRefs: ['04-1 · 打开的文档 4', '04-3 · 收起侧栏 · 打开文档'],
    motion: '悬停纸叠后两层向左上柔缓错开舒展再轻合（动态遮罩零透视）',
    innerSvg: `
      <defs>
        <mask id="tx-odocs-mask-__UID__" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="0" y="0" width="24" height="24" fill="#ffffff" />
          <rect x="4.0" y="9.2" width="12.4" height="11.2" rx="2.2" fill="#000000" stroke="#000000" stroke-width="1.6" />
        </mask>
      </defs>
      <g mask="url(#tx-odocs-mask-__UID__)">
        <g class="tx-odocs-back">
          <rect class="tx-wash" x="7.6" y="3.8" width="12.4" height="11.2" rx="2.2" />
          <rect class="tx-stroke" x="7.6" y="3.8" width="12.4" height="11.2" rx="2.2" />
        </g>
      </g>
      <rect class="tx-wash" x="4.0" y="9.2" width="12.4" height="11.2" rx="2.2" opacity="0.55" />
      <rect class="tx-stroke" x="4.0" y="9.2" width="12.4" height="11.2" rx="2.2" />
      <line class="tx-accent-stroke" x1="7.0" y1="13.2" x2="13.4" y2="13.2" />
      <line class="tx-stroke" x1="7.0" y1="16.4" x2="11.6" y2="16.4" />
    `,
  },
];
