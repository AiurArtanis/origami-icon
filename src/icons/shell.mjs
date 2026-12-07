// Category 02: Workbench Shell, Activity Rail & Window Controls (12 icons)
// Directly traced to Texzi-Review.free activity rail, titlebar, split groups & window chrome.

export const SHELL_ICONS = [
  {
    id: 'explorer',
    category: 'shell',
    zh: '资源管理器',
    en: 'Explorer',
    zone: '活动栏 · 文件树',
    prototypeRefs: ['FRAME: explorer (20x20 · 78x)', '活动栏按钮 / Default·选中', 'app_shell.rs::FILES_ICON'],
    motion: '悬停后层折纸页轻盈向右上方展开再回位（动态遮罩防纯线性透视）',
    innerSvg: `
      <defs>
        <mask id="tx-exp-mask-__UID__" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="0" y="0" width="24" height="24" fill="#ffffff" />
          <path d="M5.8 7.0 H12.4 L16.2 10.8 V19.4 C16.2 20.4 15.4 21.2 14.4 21.2 H5.8 C4.8 21.2 4.0 20.4 4.0 19.4 V8.8 C4.0 7.8 4.8 7.0 5.8 7.0 Z" fill="#000000" stroke="#000000" stroke-width="1.6" />
        </mask>
      </defs>
      <g mask="url(#tx-exp-mask-__UID__)">
        <g class="tx-exp-back">
          <path class="tx-wash" d="M9.4 3.0 H15.4 L19.6 7.2 V16.2 C19.6 17.1 18.9 17.8 18.0 17.8 H9.4 C8.5 17.8 7.8 17.1 7.8 16.2 V4.6 C7.8 3.7 8.5 3.0 9.4 3.0 Z" />
          <path class="tx-stroke" d="M9.4 3.0 H15.4 L19.6 7.2 V16.2 C19.6 17.1 18.9 17.8 18.0 17.8 H9.4 C8.5 17.8 7.8 17.1 7.8 16.2 V4.6 C7.8 3.7 8.5 3.0 9.4 3.0 Z" />
          <path class="tx-stroke" d="M15.4 3.0 V6.4 C15.4 6.9 15.8 7.2 16.3 7.2 H19.6" />
        </g>
      </g>
      <g class="tx-exp-front">
        <path class="tx-wash" d="M5.8 7.0 H12.4 L16.2 10.8 V19.4 C16.2 20.4 15.4 21.2 14.4 21.2 H5.8 C4.8 21.2 4.0 20.4 4.0 19.4 V8.8 C4.0 7.8 4.8 7.0 5.8 7.0 Z" opacity="0.55" />
        <path class="tx-stroke" d="M5.8 7.0 H12.4 L16.2 10.8 V19.4 C16.2 20.4 15.4 21.2 14.4 21.2 H5.8 C4.8 21.2 4.0 20.4 4.0 19.4 V8.8 C4.0 7.8 4.8 7.0 5.8 7.0 Z" />
        <path class="tx-stroke" d="M12.4 7.0 V10.0 C12.4 10.5 12.8 10.8 13.3 10.8 H16.2" />
        <line class="tx-accent-stroke" x1="7.2" y1="13.8" x2="12.6" y2="13.8" />
        <line class="tx-stroke" x1="7.2" y1="17.0" x2="11.2" y2="17.0" />
      </g>
    `,
  },
  {
    id: 'toolbox',
    category: 'shell',
    zh: '文字工具箱',
    en: 'Text Toolbox',
    zone: '活动栏 · #74 / 06-3',
    prototypeRefs: ['FRAME: toolbox (20x20 · 75x)', '06-3 · 文字工具箱', '05-3 · 表格焦点与侧栏工具箱', 'app_shell.rs::TOOLBOX_ICON'],
    motion: '悬停箱盖与提手轻盈向上开启微弹，锁扣主色同步点亮',
    innerSvg: `
      <clipPath id="tx-tbx-clip-__UID__"><rect x="3.2" y="7.6" width="17.6" height="12.6" rx="2.6" /></clipPath>
      <g clip-path="url(#tx-tbx-clip-__UID__)">
        <rect class="tx-wash" x="3.2" y="7.6" width="17.6" height="5.4" />
      </g>
      <g class="tx-tbx-lid">
        <path class="tx-stroke" d="M8.6 7.6 V5.6 C8.6 4.7 9.3 4.0 10.2 4.0 H13.8 C14.7 4.0 15.4 4.7 15.4 5.6 V7.6" />
        <line class="tx-stroke" x1="3.6" y1="13.0" x2="20.4" y2="13.0" />
      </g>
      <rect class="tx-stroke" x="3.2" y="7.6" width="17.6" height="12.6" rx="2.6" />
      <rect class="tx-accent-fill tx-tbx-clasp" x="10.0" y="11.3" width="4.0" height="3.2" rx="1.0" />
    `,
  },
  {
    id: 'outline',
    category: 'shell',
    zh: '文档大纲',
    en: 'Document Outline',
    zone: '活动栏 · 标题层级树',
    prototypeRefs: ['FRAME: docs (20x20)', '活动栏按钮 / 文档徽章', 'app_shell.rs::OUTLINE_ICON'],
    motion: '悬停三级缩进标题线自上而下顺次轻滑入位，主色标记随动点亮',
    innerSvg: `
      <rect class="tx-wash" x="3.6" y="4.8" width="16.8" height="3.6" rx="1.8" />
      <circle class="tx-accent-fill tx-out-dot" cx="5.2" cy="6.6" r="1.5" />
      <line class="tx-stroke tx-out-l1" x1="9.2" y1="6.6" x2="19.6" y2="6.6" />
      <line class="tx-stroke tx-out-l2" x1="7.4" y1="12.0" x2="19.6" y2="12.0" />
      <line class="tx-stroke tx-out-l3" x1="11.0" y1="17.4" x2="19.6" y2="17.4" />
      <line class="tx-accent-stroke tx-out-rail" x1="5.2" y1="10.4" x2="5.2" y2="17.4" />
    `,
  },
  {
    id: 'zen-focus',
    category: 'shell',
    zh: '专注写作',
    en: 'Zen Focus',
    zone: '活动栏 · F11 · 03-9',
    prototypeRefs: ['FRAME: zen (20x20 · 68x)', '03-9 · 专注写作'],
    motion: '悬停四角取景框向外舒展呼吸，点击可切换专注展开 / 常规态',
    toggleable: true,
    toggleLabel: '点击切换专注展开态 ⇄',
    stateLabels: ['常规视窗', '专注已开启'],
    innerSvg: `
      <rect class="tx-wash tx-zen-core" x="7.4" y="7.4" width="9.2" height="9.2" rx="2.4" />
      <path class="tx-stroke tx-zen-tl" d="M4.2 8.4 V5.8 C4.2 4.9 4.9 4.2 5.8 4.2 H8.4" />
      <path class="tx-stroke tx-zen-tr" d="M15.6 4.2 H18.2 C19.1 4.2 19.8 4.9 19.8 5.8 V8.4" />
      <path class="tx-stroke tx-zen-bl" d="M4.2 15.6 V18.2 C4.2 19.1 4.9 19.8 5.8 19.8 H8.4" />
      <path class="tx-stroke tx-zen-br" d="M15.6 19.8 H18.2 C19.1 19.8 19.8 19.1 19.8 18.2 V15.6" />
      <circle class="tx-accent-fill tx-zen-dot" cx="12" cy="12" r="2.0" />
    `,
  },
  {
    id: 'sidebar-toggle',
    category: 'shell',
    zh: '展开 / 收起侧栏',
    en: 'Sidebar Toggle',
    zone: '工作区槽位 · 03-4 / 03-10b',
    prototypeRefs: ['FRAME: sidebar (20x20/18x18 · 20x)', '工作区槽位 / Default·收起', '03-4 · 收起侧栏', '03-10b · 抽屉'],
    motion: '悬停左侧栏分隔线轻收再展，点击可顺滑切换展开 / 收起常驻态',
    toggleable: true,
    toggleLabel: '点击切换展开 / 收起 ⇄',
    stateLabels: ['侧栏展开', '侧栏收起'],
    innerSvg: `
      <clipPath id="tx-sb-clip-__UID__"><rect x="3.0" y="4.2" width="18.0" height="15.6" rx="2.8" /></clipPath>
      <g clip-path="url(#tx-sb-clip-__UID__)">
        <rect class="tx-wash tx-sb-pane" x="3.0" y="4.2" width="6.2" height="15.6" />
        <line class="tx-accent-stroke tx-sb-item" x1="5.2" y1="8.8" x2="7.2" y2="8.8" />
        <line class="tx-stroke tx-sb-item" x1="5.2" y1="12.2" x2="7.2" y2="12.2" />
      </g>
      <rect class="tx-stroke" x="3.0" y="4.2" width="18.0" height="15.6" rx="2.8" />
      <line class="tx-stroke tx-sb-seam" x1="9.2" y1="4.5" x2="9.2" y2="19.5" />
    `,
  },
  {
    id: 'layout-modern',
    category: 'shell',
    zh: '现代布局',
    en: 'Modern Layout',
    zone: '顶栏布局切换 · 03-* 默认态',
    prototypeRefs: ['FRAME: layoutModern (18x18 · 59x)', '03-1 · 现代 · 默认富文本'],
    motion: '悬停顶部标签激活条沿标签栏柔滑右移再归位',
    innerSvg: `
      <clipPath id="tx-lm-clip-__UID__"><rect x="3.0" y="4.2" width="18.0" height="15.6" rx="2.8" /></clipPath>
      <g clip-path="url(#tx-lm-clip-__UID__)">
        <rect class="tx-wash" x="3.0" y="4.2" width="18.0" height="5.0" />
        <rect class="tx-accent-fill tx-lm-tab" x="4.8" y="5.9" width="5.2" height="1.8" rx="0.9" />
      </g>
      <rect class="tx-stroke" x="3.0" y="4.2" width="18.0" height="15.6" rx="2.8" />
      <line class="tx-stroke" x1="3.4" y1="9.2" x2="20.6" y2="9.2" />
      <line class="tx-stroke" x1="11.6" y1="4.6" x2="11.6" y2="9.0" />
    `,
  },
  {
    id: 'layout-bookshelf',
    category: 'shell',
    zh: '书架布局',
    en: 'Bookshelf Layout',
    zone: '顶栏布局切换 · 04-* 书架态',
    prototypeRefs: ['FRAME: layoutBookshelf (18x18 · 8x)', '04-1 · 默认与文件夹悬停', '04-2 · 双组文档'],
    motion: '悬停左侧书脊高亮条顺滑下移浏览文档再回位',
    innerSvg: `
      <clipPath id="tx-lb-clip-__UID__"><rect x="3.0" y="4.2" width="18.0" height="15.6" rx="2.8" /></clipPath>
      <g clip-path="url(#tx-lb-clip-__UID__)">
        <rect class="tx-wash" x="3.0" y="4.2" width="6.2" height="15.6" />
        <rect class="tx-accent-fill tx-lb-pill" x="4.9" y="6.8" width="2.4" height="4.2" rx="1.1" />
      </g>
      <rect class="tx-stroke" x="3.0" y="4.2" width="18.0" height="15.6" rx="2.8" />
      <line class="tx-stroke" x1="9.2" y1="4.6" x2="9.2" y2="19.4" />
      <line class="tx-stroke" x1="12.2" y1="9.6" x2="17.8" y2="9.6" />
      <line class="tx-stroke" x1="12.2" y1="13.6" x2="16.2" y2="13.6" />
    `,
  },
  {
    id: 'split-vertical',
    category: 'shell',
    zh: '垂直上下分屏',
    en: 'Split Vertical',
    zone: '顶栏拆分方向菜单 · #78 · 04-2e',
    prototypeRefs: ['04-2e · 书架垂直分屏 · 底焦点', 'workbench_chrome.rs::SPLIT_DOWN_ICON'],
    motion: '悬停水平中缝柔和微调，点击可切换下窗格 / 上窗格焦点态',
    toggleable: true,
    toggleLabel: '点击切换上下焦点窗格 ⇄',
    stateLabels: ['下窗格焦点', '上窗格焦点'],
    innerSvg: `
      <clipPath id="tx-sv-clip-__UID__"><rect x="3.0" y="4.2" width="18.0" height="15.6" rx="2.8" /></clipPath>
      <g clip-path="url(#tx-sv-clip-__UID__)">
        <rect class="tx-wash tx-sv-wash" x="3.0" y="12.0" width="18.0" height="7.8" />
        <rect class="tx-accent-fill tx-sv-ribbon" x="5.6" y="13.8" width="5.8" height="1.8" rx="0.9" />
      </g>
      <rect class="tx-stroke" x="3.0" y="4.2" width="18.0" height="15.6" rx="2.8" />
      <line class="tx-stroke tx-sv-seam" x1="3.4" y1="12.0" x2="20.6" y2="12.0" />
    `,
  },
  {
    id: 'window-minimize',
    category: 'shell',
    zh: '窗口最小化',
    en: 'Window Minimize',
    zone: '原生标题栏右上窗控 · 折纸平折收拢',
    prototypeRefs: ['FRAME: winMin (15x15 · 73x)'],
    motion: '折纸辨识造型：底部水平落位基准线配上方 45° 微折纸页，悬停时纸页顺滑折平贴合底线再展开',
    innerSvg: `
      <g class="tx-wmin-sheet">
        <path class="tx-wash" d="M6.4 16.0 V11.4 C6.4 10.6 7.0 10.0 7.8 10.0 H14.4 L17.6 13.2 V16.0 Z" />
        <path class="tx-stroke" d="M6.4 16.0 V11.4 C6.4 10.6 7.0 10.0 7.8 10.0 H14.4 L17.6 13.2 V16.0" />
        <path class="tx-accent-stroke" d="M14.4 10.0 V12.4 C14.4 12.8 14.8 13.2 15.2 13.2 H17.6" />
      </g>
      <line class="tx-stroke tx-wmin-bar" x1="4.4" y1="16.2" x2="19.6" y2="16.2" />
    `,
  },
  {
    id: 'window-maximize',
    category: 'shell',
    zh: '最大化 ↔ 窗口化',
    en: 'Maximize / Restore',
    zone: '原生标题栏右上窗控 · 双态切换',
    prototypeRefs: ['FRAME: winMax (15x15 · 73x)'],
    motion: '悬停窗框轻盈外扩，点击顺滑变形切换最大化 / 叠窗窗口化（纯线性零透视）',
    toggleable: true,
    toggleLabel: '点击切换最大化 / 窗口化 ⇄',
    stateLabels: ['最大化', '窗口化'],
    innerSvg: `
      <defs>
        <mask id="tx-wmax-mask-__UID__" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="0" y="0" width="24" height="24" fill="#ffffff" />
          <g class="tx-wmax-front-wrap">
            <rect x="4.8" y="4.8" width="14.4" height="14.4" rx="2.6" fill="#000000" stroke="#000000" stroke-width="1.8" />
          </g>
        </mask>
      </defs>
      <g mask="url(#tx-wmax-mask-__UID__)">
        <g class="tx-wmax-back-win">
          <rect class="tx-wash" x="7.8" y="4.4" width="11.8" height="11.8" rx="2.3" />
          <rect class="tx-stroke" x="7.8" y="4.4" width="11.8" height="11.8" rx="2.3" />
        </g>
      </g>
      <g class="tx-wmax-front-wrap">
        <rect class="tx-wash tx-wmax-front-wash" x="4.8" y="4.8" width="14.4" height="14.4" rx="2.6" />
        <rect class="tx-stroke" vector-effect="non-scaling-stroke" x="4.8" y="4.8" width="14.4" height="14.4" rx="2.6" />
        <path class="tx-accent-stroke tx-wmax-corner" d="M13.6 7.8 H16.2 V10.4" />
      </g>
    `,
  },
  {
    id: 'window-restore',
    category: 'shell',
    zh: '窗口化 / 还原',
    en: 'Window Restore',
    zone: '原生标题栏右上窗控 · 最大化后状态',
    prototypeRefs: ['FRAME: winMax (已最大化态 · 窗口化还原)'],
    motion: '悬停前窗与后窗轻盈向中心微收再弹开（动态遮罩纯线性零透视）',
    innerSvg: `
      <defs>
        <mask id="tx-wres-mask-__UID__" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="0" y="0" width="24" height="24" fill="#ffffff" />
          <g class="tx-wres-front">
            <rect x="4.2" y="7.8" width="11.8" height="11.8" rx="2.3" fill="#000000" stroke="#000000" stroke-width="1.6" />
          </g>
        </mask>
      </defs>
      <g mask="url(#tx-wres-mask-__UID__)">
        <g class="tx-wres-back">
          <rect class="tx-wash" x="8.0" y="4.2" width="11.8" height="11.8" rx="2.3" />
          <rect class="tx-stroke" x="8.0" y="4.2" width="11.8" height="11.8" rx="2.3" />
        </g>
      </g>
      <g class="tx-wres-front">
        <rect class="tx-wash" x="4.2" y="7.8" width="11.8" height="11.8" rx="2.3" opacity="0.6" />
        <rect class="tx-stroke" x="4.2" y="7.8" width="11.8" height="11.8" rx="2.3" />
        <line class="tx-accent-stroke" x1="7.0" y1="10.8" x2="13.2" y2="10.8" />
      </g>
    `,
  },
  {
    id: 'window-close',
    category: 'shell',
    zh: '窗口关闭',
    en: 'Window Close',
    zone: '原生标题栏右上窗控 · 双模式变红',
    prototypeRefs: ['FRAME: winClose (15x15 · 73x)'],
    motion: '双色与纯线性模式下均变警示红，四条射线自中心点同步向四角射出绘成',
    innerSvg: `
      <circle class="tx-wash tx-wclose-wash" cx="12" cy="12" r="7.6" opacity="0.65" />
      <path class="tx-stroke tx-wclose-arm" pathLength="100" d="M12 12 L6.6 6.6" />
      <path class="tx-stroke tx-wclose-arm" pathLength="100" d="M12 12 L17.4 6.6" />
      <path class="tx-stroke tx-wclose-arm" pathLength="100" d="M12 12 L6.6 17.4" />
      <path class="tx-stroke tx-wclose-arm" pathLength="100" d="M12 12 L17.4 17.4" />
    `,
  },
];
