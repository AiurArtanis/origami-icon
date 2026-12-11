// Category 05: Search, Replace & Navigation Tools (9 icons)
// Directly traced to Texzi-Review.free 06-1/06-2/06-5 (#73), 查找替换 & 转到行. (Spotlight / unified command panel uses #28 command.)

export const SEARCH_ICONS = [
  {
    id: 'search',
    category: 'search',
    zh: '搜索',
    en: 'Search',
    zone: '独立搜索 · 侧栏跨文件搜索 / 文内查找 / 设置筛选 · Ctrl+F · #73',
    prototypeRefs: ['FRAME: search (20x20/18x18/16x16/15x15)', '06-1 · 侧栏搜索', '03-8 · 设置搜索', 'v0.6.1 #92 专用于独立搜索（Spotlight / 统一命令面板入口与面板头统一采用 #28 command）'],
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
    id: 'replace',
    category: 'search',
    zh: '查找替换',
    en: 'Replace',
    zone: '侧栏跨文件替换 / 文内替换 · Ctrl+H · #73',
    prototypeRefs: ['06-2 · 侧栏搜索 · 文件夹与替换', '06-3 · 替换 Ctrl+H', '查找替换 / 替换'],
    motion: '悬停上下反向替换箭头错身轻滑交换再平稳回位',
    innerSvg: `
      <rect class="tx-wash" x="4.6" y="7.6" width="14.8" height="8.8" rx="2.6" opacity="0.65" />
      <g class="tx-rep-top">
        <path class="tx-accent-stroke" d="M4.6 8.6 H18.8" />
        <path class="tx-accent-stroke" d="M15.4 5.2 L19.0 8.6 L15.4 12.0" />
      </g>
      <g class="tx-rep-bot">
        <path class="tx-stroke" d="M19.4 15.4 H5.2" />
        <path class="tx-stroke" d="M8.6 12.0 L5.0 15.4 L8.6 18.8" />
      </g>
    `,
  },
  {
    id: 'match-case',
    category: 'search',
    zh: '区分大小写',
    en: 'Match Case',
    zone: '搜索选项 · Aa',
    prototypeRefs: ['06-1 · 侧栏搜索 (Aa)', '06-2 · 文件夹与替换 (Aa)', '查找替换 / Default (Aa)'],
    motion: '悬停大写 A 轻盈上提强调，点击可切换大小写锁定启用态',
    toggleable: true,
    toggleLabel: '点击切换启用态 ⇄',
    stateLabels: ['未启用', '已启用 Aa'],
    innerSvg: `
      <g class="tx-hover-breathe">
        <g class="tx-case-upper">
          <path class="tx-wash" d="M3.4 17.6 L7.6 6.4 L11.8 17.6 Z" opacity="0.85" />
          <path class="tx-accent-stroke" d="M3.4 17.6 L7.6 6.4 L11.8 17.6" />
          <line class="tx-accent-stroke" x1="5.0" y1="14.0" x2="10.2" y2="14.0" />
        </g>
        <line class="tx-stroke" x1="19.8" y1="12.0" x2="19.8" y2="17.6" />
        <circle class="tx-stroke" cx="17.0" cy="14.8" r="2.8" />
      </g>
    `,
  },
  {
    id: 'whole-word',
    category: 'search',
    zh: '全词匹配',
    en: 'Whole Word',
    zone: '搜索选项 · ab',
    prototypeRefs: ['06-1 · 侧栏搜索 (ab)', '06-2 · 文件夹与替换 (ab)', '查找替换 / Default (ab)'],
    motion: '悬停底部边界托架轻柔贴合词尾，点击可切换全词启用态',
    toggleable: true,
    toggleLabel: '点击切换启用态 ⇄',
    stateLabels: ['未启用', '已启用 ab'],
    innerSvg: `
      <g class="tx-hover-breathe">
        <rect class="tx-wash" x="4.6" y="6.8" width="14.8" height="8.0" rx="2.0" />
        <circle class="tx-stroke" cx="7.4" cy="11.2" r="2.5" />
        <line class="tx-stroke" x1="9.9" y1="8.8" x2="9.9" y2="13.7" />
        <line class="tx-stroke" x1="14.0" y1="6.4" x2="14.0" y2="13.7" />
        <circle class="tx-stroke" cx="16.5" cy="11.2" r="2.5" />
        <path class="tx-accent-stroke tx-ww-bracket" d="M3.6 15.8 V18.2 H20.4 V15.8" />
      </g>
    `,
  },
  {
    id: 'regex',
    category: 'search',
    zh: '正则表达式',
    en: 'Regular Expression',
    zone: '搜索选项 · .*',
    prototypeRefs: ['06-1 · 侧栏搜索 (.*)', '06-2 · 文件夹与替换 (.*)', '查找替换 / Default (.*)'],
    motion: '悬停星号单弧平稳旋转 60°，点击可切换正则启用态',
    toggleable: true,
    toggleLabel: '点击切换启用态 ⇄',
    stateLabels: ['未启用', '已启用 .*'],
    innerSvg: `
      <g class="tx-hover-breathe">
        <circle class="tx-wash" cx="15.2" cy="10.0" r="5.0" opacity="0.75" />
        <circle class="tx-accent-fill tx-regex-dot" cx="6.2" cy="16.8" r="1.9" />
        <g class="tx-regex-spin">
          <line class="tx-stroke" x1="15.2" y1="5.2" x2="15.2" y2="14.8" />
          <line class="tx-stroke" x1="11.0" y1="7.6" x2="19.4" y2="12.4" />
          <line class="tx-stroke" x1="19.4" y1="7.6" x2="11.0" y2="12.4" />
        </g>
      </g>
    `,
  },
  {
    id: 'selection-filter',
    category: 'search',
    zh: '在选区中查找',
    en: 'Find in Selection',
    zone: '当前文件搜索过滤 · 06-1 选区',
    prototypeRefs: ['06-1 · 侧栏搜索 · 当前文件（选区）'],
    motion: '悬停中间选区高亮带自左向右平滑扫亮',
    innerSvg: `
      <rect class="tx-wash tx-selfilt-band" x="3.6" y="9.2" width="16.8" height="5.6" rx="1.8" />
      <line class="tx-stroke" x1="4.4" y1="6.0" x2="16.4" y2="6.0" />
      <line class="tx-accent-stroke" x1="6.4" y1="12.0" x2="17.6" y2="12.0" />
      <line class="tx-stroke" x1="4.4" y1="18.0" x2="14.8" y2="18.0" />
      <line class="tx-accent-stroke" x1="19.2" y1="9.2" x2="19.2" y2="14.8" />
    `,
  },
  {
    id: 'arrow-up',
    category: 'search',
    zh: '上一个匹配',
    en: 'Previous Match',
    zone: '查找替换导航 · ↑',
    prototypeRefs: ['查找替换 / Default (↑)', '06-1 · ↑↓ 切换命中'],
    motion: '悬停箭头轻盈向上轻推再柔和回落',
    innerSvg: `
      <circle class="tx-wash" cx="12" cy="12" r="7.2" opacity="0.65" />
      <g class="tx-arr-up">
        <line class="tx-stroke" x1="12" y1="18.4" x2="12" y2="6.0" />
        <path class="tx-stroke" d="M6.8 11.0 L12 5.8 L17.2 11.0" />
      </g>
    `,
  },
  {
    id: 'arrow-down',
    category: 'search',
    zh: '下一个匹配',
    en: 'Next Match',
    zone: '查找替换导航 · ↓',
    prototypeRefs: ['查找替换 / Default (↓)', '06-1 · ↑↓ 切换命中'],
    motion: '悬停箭头轻盈向下轻推再柔和回升',
    innerSvg: `
      <circle class="tx-wash" cx="12" cy="12" r="7.2" opacity="0.65" />
      <g class="tx-arr-down">
        <line class="tx-stroke" x1="12" y1="5.6" x2="12" y2="18.0" />
        <path class="tx-stroke" d="M6.8 13.0 L12 18.2 L17.2 13.0" />
      </g>
    `,
  },
  {
    id: 'goto-line',
    category: 'search',
    zh: '转到行 / 列',
    en: 'Go to Line',
    zone: '转到行浮层 · Ctrl+G · 06-5b',
    prototypeRefs: ['转到行 / Default·输入', '06-5b · 转到行与列'],
    motion: '悬停定位箭头先上移至首行、再下扫至末行，最后精准定格至目标高亮行',
    innerSvg: `
      <rect class="tx-wash tx-goto-target" x="11.0" y="9.4" width="9.6" height="5.2" rx="1.6" />
      <g class="tx-goto-scan">
        <line class="tx-accent-stroke" x1="3.8" y1="12.0" x2="10.2" y2="12.0" />
        <path class="tx-accent-stroke" d="M7.6 9.4 L10.4 12.0 L7.6 14.6" />
      </g>
      <line class="tx-stroke" x1="12.8" y1="6.4" x2="19.8" y2="6.4" />
      <line class="tx-accent-stroke" x1="12.8" y1="12.0" x2="19.8" y2="12.0" />
      <line class="tx-stroke" x1="12.8" y1="17.6" x2="18.0" y2="17.6" />
    `,
  },
];
