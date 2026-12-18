// Category 01: Workbench Shell, Activity Rail & Window Controls (17 icons)
// Directly traced to Texzi-Review.free activity rail, titlebar, writing modes (#48/#109/#110), split groups, window chrome & v0.6.0 Blitz / Frame Menu.

export const SHELL_ICONS = [
  {
    id: 'explorer',
    category: 'shell',
    zh: '资源管理器',
    en: 'Explorer',
    zone: '活动栏 · 文件树',
    prototypeRefs: ['FRAME: explorer (20x20 · 78x)', '活动栏按钮 / Default·选中', 'app_shell.rs::FILES_ICON', 'v0.6.1 #92 纯线性减密优化'],
    motion: '悬停后层折纸页轻盈向右上方展开再回位（动态遮罩防纯线性透视，疏朗减密）',
    innerSvg: `
      <defs>
        <mask id="tx-exp-mask-__UID__" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="0" y="0" width="24" height="24" fill="#ffffff" />
          <path d="M5.2 6.8 H12.4 L16.4 10.8 V19.0 C16.4 20.1 15.5 21.0 14.4 21.0 H5.2 C4.1 21.0 3.2 20.1 3.2 19.0 V8.8 C3.2 7.7 4.1 6.8 5.2 6.8 Z" fill="#000000" stroke="#000000" stroke-width="2.2" stroke-linejoin="round" />
        </mask>
      </defs>
      <g mask="url(#tx-exp-mask-__UID__)">
        <g class="tx-exp-back">
          <path class="tx-wash" d="M9.0 3.2 H17.4 C18.6 3.2 19.6 4.2 19.6 5.4 V15.4 C19.6 16.5 18.7 17.4 17.6 17.4 H9.0 C7.9 17.4 7.0 16.5 7.0 15.4 V5.2 C7.0 4.1 7.9 3.2 9.0 3.2 Z" />
          <path class="tx-stroke" d="M9.0 3.2 H17.4 C18.6 3.2 19.6 4.2 19.6 5.4 V15.4 C19.6 16.5 18.7 17.4 17.6 17.4 H9.0 C7.9 17.4 7.0 16.5 7.0 15.4 V5.2 C7.0 4.1 7.9 3.2 9.0 3.2 Z" />
        </g>
      </g>
      <g class="tx-exp-front">
        <path class="tx-wash" d="M5.2 6.8 H12.4 L16.4 10.8 V19.0 C16.4 20.1 15.5 21.0 14.4 21.0 H5.2 C4.1 21.0 3.2 20.1 3.2 19.0 V8.8 C3.2 7.7 4.1 6.8 5.2 6.8 Z" opacity="0.55" />
        <path class="tx-stroke" d="M5.2 6.8 H12.4 L16.4 10.8 V19.0 C16.4 20.1 15.5 21.0 14.4 21.0 H5.2 C4.1 21.0 3.2 20.1 3.2 19.0 V8.8 C3.2 7.7 4.1 6.8 5.2 6.8 Z" />
        <path class="tx-stroke" d="M12.4 6.8 V9.8 C12.4 10.4 12.8 10.8 13.4 10.8 H16.4" />
        <line class="tx-accent-stroke" x1="6.6" y1="15.2" x2="12.6" y2="15.2" />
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
    id: 'blitz-bolt',
    category: 'shell',
    zh: '闪写',
    en: 'Blitz',
    zone: '活动栏第 4 位常驻入口 · 20 DIP · Win+B · #69 / #91 / #196',
    prototypeRefs: ['v0.6.0 #69 闪写（活动栏 20 DIP / 独立窗顶栏 16 DIP）', 'v0.6.0 #91 边框右键菜单 (16 DIP)', 'v0.7.0 #196 静止态纯净闪电轮廓（移除右下孤立圆点/笔迹）'],
    motion: '悬停闪电左右两条等长折线同步自顶点向下疾速绘成汇合（静止态仅保留居中纯净闪电轮廓）',
    innerSvg: `
      <path class="tx-wash tx-blitz-wash" d="M13.6 3.0 L5.4 12.6 H11.4 L10.4 21.0 L18.6 11.4 H12.6 Z" />
      <path class="tx-stroke tx-blitz-l" pathLength="100" d="M13.6 3.0 L5.4 12.6 H11.4 L10.4 21.0" />
      <path class="tx-stroke tx-blitz-r" pathLength="100" d="M13.6 3.0 L12.6 11.4 H18.6 L10.4 21.0" />
    `,
  },
  {
    id: 'zen-focus',
    category: 'shell',
    zh: '禅模式',
    en: 'Zen Mode',
    zone: '模式菜单 / 边框右键 / 活动栏 · F11 / Esc · 03-9',
    prototypeRefs: ['FRAME: zen (20x20 · 68x)', '03-9 · 禅模式', '#110 禅模式平滑全屏过渡'],
    motion: '悬停四角微息，点击顺滑展开四角并点亮中心焦点切换禅模式全屏态',
    toggleable: true,
    toggleLabel: '点击切换禅模式展开态 ⇄',
    stateLabels: ['常规视窗', '禅模式已开启'],
    innerSvg: `
      <g class="tx-hover-breathe">
        <rect class="tx-wash tx-zen-core" x="7.4" y="7.4" width="9.2" height="9.2" rx="2.4" />
        <path class="tx-stroke tx-zen-tl" d="M4.2 8.4 V5.8 C4.2 4.9 4.9 4.2 5.8 4.2 H8.4" />
        <path class="tx-stroke tx-zen-tr" d="M15.6 4.2 H18.2 C19.1 4.2 19.8 4.9 19.8 5.8 V8.4" />
        <path class="tx-stroke tx-zen-bl" d="M4.2 15.6 V18.2 C4.2 19.1 4.9 19.8 5.8 19.8 H8.4" />
        <path class="tx-stroke tx-zen-br" d="M15.6 19.8 H18.2 C19.1 19.8 19.8 19.1 19.8 18.2 V15.6" />
        <circle class="tx-accent-fill tx-zen-dot" cx="12" cy="12" r="2.0" />
      </g>
    `,
  },
  {
    id: 'spotlight-writing',
    category: 'shell',
    zh: '聚光灯模式',
    en: 'Spotlight Writing',
    zone: '模式菜单 / 边框右键 / 设置 · #109 · 写作模式卡 · 命令面板',
    prototypeRefs: ['v0.6.0 #109 聚光灯模式重做（模式菜单 16 DIP / 边框右键 16 DIP / 设置写作模式卡 18 DIP / 命令面板 16 DIP）'],
    motion: '悬停轻柔微息，点击左侧鸢尾紫细竖条与中段柔光平稳亮起，上下上下文线柔和微收',
    toggleable: true,
    toggleLabel: '点击切换聚光灯聚焦态 ⇄',
    stateLabels: ['常规上下文', '聚光灯已开启'],
    innerSvg: `
      <g class="tx-hover-breathe">
        <g class="tx-spot-top" opacity="0.42">
          <line class="tx-stroke" x1="7.8" y1="4.6" x2="16.2" y2="4.6" />
        </g>
        <rect class="tx-wash tx-spot-band" x="6.2" y="7.8" width="14.2" height="8.4" rx="2.0" />
        <line class="tx-accent-stroke tx-spot-rail" x1="4.2" y1="8.4" x2="4.2" y2="15.6" />
        <g class="tx-spot-mid">
          <line class="tx-stroke tx-spot-m1" x1="7.8" y1="10.1" x2="19.4" y2="10.1" />
          <line class="tx-stroke tx-spot-m2" x1="7.8" y1="13.9" x2="16.8" y2="13.9" />
        </g>
        <g class="tx-spot-bot" opacity="0.42">
          <line class="tx-stroke" x1="7.8" y1="19.4" x2="14.8" y2="19.4" />
        </g>
      </g>
    `,
  },
  {
    id: 'typewriter-mode',
    category: 'shell',
    zh: '打字机模式',
    en: 'Typewriter Mode',
    zone: '模式菜单 / 边框右键 / 设置 · #48 · 写作模式卡 · 命令面板',
    prototypeRefs: ['v0.6.0 #48 打字机模式（活动行恒定居中锁定 · 模式菜单 16 DIP / 边框右键 16 DIP / 设置写作模式卡 18 DIP / 命令面板 16 DIP）'],
    motion: '悬停轻柔微息，点击居中活动编辑行与主色光标稳锁高亮、上下对称折角标记向中心轻收对齐',
    toggleable: true,
    toggleLabel: '点击切换居中锁定态 ⇄',
    stateLabels: ['自由滚动', '居中已锁定'],
    innerSvg: `
      <g class="tx-hover-breathe">
        <g class="tx-tw-top" opacity="0.62">
          <path class="tx-stroke tx-tw-chev-t" d="M9.6 3.8 L12.0 6.2 L14.4 3.8" />
        </g>
        <rect class="tx-wash tx-tw-band" x="3.2" y="9.0" width="17.6" height="6.0" rx="2.0" />
        <g class="tx-tw-mid">
          <line class="tx-stroke tx-tw-line" x1="5.2" y1="12.0" x2="15.2" y2="12.0" />
          <line class="tx-accent-stroke tx-tw-caret" x1="18.6" y1="9.6" x2="18.6" y2="14.4" />
        </g>
        <g class="tx-tw-bot" opacity="0.62">
          <path class="tx-stroke tx-tw-chev-b" d="M9.6 20.2 L12.0 17.8 L14.4 20.2" />
        </g>
      </g>
    `,
  },
  {
    id: 'sidebar-toggle',
    category: 'shell',
    zh: '展开 / 收起侧栏',
    en: 'Sidebar Toggle',
    zone: '工作区槽位 · 03-4 / 03-10b / #195（rest=侧栏展开态 ‹ · active=侧栏收起态 ›）',
    prototypeRefs: ['FRAME: sidebar (20x20/18x18 · 20x)', '工作区槽位 / Default·收起', '03-4 · 收起侧栏', 'v0.7.0 #195 展开/收起双态显式方向标识（灵动版+线稿版同步）'],
    motion: '悬停整体轻息，点击左侧栏面板收拢并切换主色方向折角（展开态 ‹ ↔ 收起态 ›），纯线性亦一眼可辨',
    toggleable: true,
    toggleLabel: '点击切换展开 / 收起 ⇄',
    stateLabels: ['侧栏展开 ‹', '侧栏收起 ›'],
    innerSvg: `
      <g class="tx-hover-breathe">
        <clipPath id="tx-sb-clip-__UID__"><rect x="3.0" y="4.2" width="18.0" height="15.6" rx="2.8" /></clipPath>
        <g clip-path="url(#tx-sb-clip-__UID__)">
          <rect class="tx-wash tx-sb-pane" x="3.0" y="4.2" width="6.6" height="15.6" />
          <line class="tx-accent-stroke tx-sb-item" x1="5.2" y1="9.2" x2="7.4" y2="9.2" />
          <line class="tx-stroke tx-sb-item" x1="5.2" y1="12.6" x2="7.4" y2="12.6" />
        </g>
        <rect class="tx-stroke" x="3.0" y="4.2" width="18.0" height="15.6" rx="2.8" />
        <line class="tx-stroke tx-sb-seam" x1="9.6" y1="4.5" x2="9.6" y2="19.5" />
        <path class="tx-accent-stroke tx-sb-chev-in" d="M16.4 9.6 L13.8 12.0 L16.4 14.4" />
        <path class="tx-accent-stroke tx-sb-chev-out" d="M12.2 9.6 L14.8 12.0 L12.2 14.4" />
      </g>
    `,
  },
  {
    id: 'layout-switch',
    category: 'shell',
    zh: '现代 ↔ 书架',
    en: 'Layout Switch',
    zone: '右上角快速切布局 · workbench.layout',
    prototypeRefs: ['FRAME: layoutModern (18x18)', 'FRAME: layoutBookshelf (18x18)'],
    motion: '悬停整体微息，点击顶部标签条与左侧书架栏顺滑互换常驻形态',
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
    id: 'split-view',
    category: 'shell',
    zh: '左右分屏',
    en: 'Split View',
    zone: '路径导航 / 顶栏 · Ctrl+\\ · #78',
    prototypeRefs: ['FRAME: split (18x18/17x17 · 64x)', '03-3 · 左右分屏', '04-2 · 双组文档'],
    motion: '悬停整体轻息，点击 #78 顶部 2px 焦点彩条与柔光衬底顺滑切向另一窗格',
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
      <g class="tx-hover-breathe">
        <clipPath id="tx-sv-clip-__UID__"><rect x="3.0" y="4.2" width="18.0" height="15.6" rx="2.8" /></clipPath>
        <g clip-path="url(#tx-sv-clip-__UID__)">
          <rect class="tx-wash tx-sv-wash" x="3.0" y="12.0" width="18.0" height="7.8" />
          <rect class="tx-accent-fill tx-sv-ribbon" x="5.6" y="13.8" width="5.8" height="1.8" rx="0.9" />
        </g>
        <rect class="tx-stroke" x="3.0" y="4.2" width="18.0" height="15.6" rx="2.8" />
        <line class="tx-stroke tx-sv-seam" x1="3.4" y1="12.0" x2="20.6" y2="12.0" />
      </g>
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
    zone: '原生标题栏右上窗控 · 双态合一',
    prototypeRefs: ['FRAME: winMax (15x15 · 73x · 最大化 / 窗口化还原双态)'],
    motion: '合并最大化与窗口化还原：点击顺滑变形为叠窗还原态（带标题栏主色条，纯线性零透视）',
    toggleable: true,
    toggleLabel: '点击切换最大化 / 窗口化 ⇄',
    stateLabels: ['最大化', '窗口化'],
    innerSvg: `
      <defs>
        <mask id="tx-wmax-mask-__UID__" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="0" y="0" width="24" height="24" fill="#ffffff" />
          <g class="tx-wmax-front">
            <rect x="4.8" y="4.8" width="14.4" height="14.4" rx="2.6" fill="#000000" stroke="#000000" stroke-width="2.2" />
          </g>
        </mask>
      </defs>
      <g class="tx-wmax-hover">
        <g mask="url(#tx-wmax-mask-__UID__)">
          <g class="tx-wmax-back">
            <rect class="tx-wash" x="8.0" y="4.2" width="11.8" height="11.8" rx="2.3" />
            <rect class="tx-stroke" x="8.0" y="4.2" width="11.8" height="11.8" rx="2.3" />
          </g>
        </g>
        <g class="tx-wmax-front">
          <rect class="tx-wash tx-wmax-front-wash" x="4.8" y="4.8" width="14.4" height="14.4" rx="2.6" />
          <rect class="tx-stroke" vector-effect="non-scaling-stroke" x="4.8" y="4.8" width="14.4" height="14.4" rx="2.6" />
          <path class="tx-accent-stroke tx-wmax-corner" d="M13.6 7.8 H16.2 V10.4" />
        </g>
        <line class="tx-accent-stroke tx-wmax-restore-bar" x1="7.0" y1="10.8" x2="13.2" y2="10.8" />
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
  {
    id: 'context-menu',
    category: 'shell',
    zh: '边框右键菜单',
    en: 'Frame Context Menu',
    zone: '窗口边框右键常用命令菜单 · #91',
    prototypeRefs: ['v0.6.0 #91 窗口边框右键常用命令菜单 (16·20 DIP)'],
    motion: '悬停菜单中段高亮选区柔光扫亮，当前主色选中项轻盈微移聚焦',
    innerSvg: `
      <clipPath id="tx-cmenu-clip-__UID__"><rect x="4.0" y="3.6" width="16.0" height="16.8" rx="2.8" /></clipPath>
      <g clip-path="url(#tx-cmenu-clip-__UID__)">
        <rect class="tx-wash tx-cmenu-hl" x="4.0" y="9.6" width="16.0" height="4.8" />
      </g>
      <rect class="tx-stroke" x="4.0" y="3.6" width="16.0" height="16.8" rx="2.8" />
      <line class="tx-stroke" x1="7.2" y1="7.4" x2="14.2" y2="7.4" />
      <g class="tx-cmenu-active">
        <circle class="tx-accent-fill" cx="7.4" cy="12.0" r="1.25" />
        <line class="tx-accent-stroke" x1="10.4" y1="12.0" x2="16.8" y2="12.0" />
      </g>
      <line class="tx-stroke" x1="7.2" y1="16.6" x2="13.2" y2="16.6" />
    `,
  },
];
