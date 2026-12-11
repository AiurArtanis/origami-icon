// Category 03: View Mode, Rich Markdown Formatting & Slash Insert Blocks (19 icons)
// Directly traced to Texzi-Review.free 03-1/03-1b/05-1..05-6, 正文模式 & rich_toolbar.rs.

export const MARKDOWN_ICONS = [
  {
    id: 'markdown-doc',
    category: 'markdown',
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
    id: 'rich-mode',
    category: 'markdown',
    zh: '富文本模式',
    en: 'Rich Text Mode',
    zone: '正文模式双图标悬浮切换 · A≡ · #137',
    prototypeRefs: ['FRAME: richIco (17x17/15x15 · 8x)', '正文模式 / Default·窄窗', 'app_shell.rs::FORMAT_ICON', 'v0.6.2 #137 双图标悬浮切换配对优化'],
    motion: '悬停右侧排版三行依次轻柔绘出，字母 A 稳驻清晰（与 source-mode 光学齐平）',
    innerSvg: `
      <path class="tx-wash" d="M3.4 18.2 L7.8 5.8 L12.2 18.2 Z" opacity="0.85" />
      <path class="tx-stroke" d="M3.4 18.2 L7.8 5.8 L12.2 18.2" />
      <line class="tx-stroke" x1="5.1" y1="14.2" x2="10.5" y2="14.2" />
      <line class="tx-accent-stroke tx-rm-l1" x1="14.8" y1="7.4" x2="20.6" y2="7.4" />
      <line class="tx-stroke tx-rm-l2" x1="14.8" y1="12.0" x2="20.6" y2="12.0" />
      <line class="tx-stroke tx-rm-l3" x1="14.8" y1="16.6" x2="19.0" y2="16.6" />
    `,
  },
  {
    id: 'source-mode',
    category: 'markdown',
    zh: '纯文本源码',
    en: 'Source Code Mode',
    zone: '正文模式双图标悬浮切换 · >_ · #137',
    prototypeRefs: ['FRAME: srcIco (17x17/15x15 · 8x)', '正文模式 / 源码·窄窗', 'app_shell.rs::SOURCE_ICON', 'v0.6.2 #137 去框中框与 rich-mode 光学齐平'],
    motion: '悬停提示符 > 轻推右移，下划线光标柔缓呼吸闪烁（无外框 14–16 DIP 高清晰配对）',
    innerSvg: `
      <rect class="tx-wash" x="3.6" y="5.8" width="16.8" height="12.4" rx="2.6" opacity="0.72" />
      <path class="tx-stroke tx-src-chev" d="M4.8 7.0 L11.0 12.0 L4.8 17.0" />
      <line class="tx-accent-stroke tx-src-cur" x1="12.8" y1="17.0" x2="19.8" y2="17.0" />
    `,
  },
  {
    id: 'bold',
    category: 'markdown',
    zh: '粗体',
    en: 'Bold',
    zone: '富文本工具栏 · Ctrl+B',
    prototypeRefs: ['rich_toolbar.rs::bold', '03-1 · 现代 · 默认富文本', '05-1 · 斜线插入菜单'],
    motion: '悬停整体微息，点击重墨描边顺滑浮现并锁定加粗激活态',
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
    id: 'italic',
    category: 'markdown',
    zh: '斜体',
    en: 'Italic',
    zone: '富文本工具栏 · Ctrl+I',
    prototypeRefs: ['rich_toolbar.rs::italic'],
    motion: '悬停字干顺滑右倾倾斜强调，点击可切换斜体激活锁定态',
    toggleable: true,
    toggleLabel: '点击切换斜体态 ⇄',
    stateLabels: ['常规', '已斜体'],
    innerSvg: `
      <g class="tx-hover-breathe">
        <g class="tx-italic-lean">
          <path class="tx-wash" d="M12.2 5.2 H15.8 L11.8 18.8 H8.2 Z" opacity="0.85" />
          <line class="tx-stroke" x1="10.2" y1="5.2" x2="17.6" y2="5.2" />
          <line class="tx-stroke" x1="6.4" y1="18.8" x2="13.8" y2="18.8" />
          <line class="tx-accent-stroke" x1="14.0" y1="5.2" x2="10.0" y2="18.8" />
        </g>
      </g>
    `,
  },
  {
    id: 'strikethrough',
    category: 'markdown',
    zh: '删除线',
    en: 'Strikethrough',
    zone: '富文本工具栏 · 删除线',
    prototypeRefs: ['rich_toolbar.rs::strikethrough'],
    motion: '悬停整体微息，点击主色删除线与衬底自左向右顺滑划过切换开关态',
    toggleable: true,
    toggleLabel: '点击切换删除线 ⇄',
    stateLabels: ['常规', '已划线'],
    innerSvg: `
      <g class="tx-hover-breathe">
        <rect class="tx-wash tx-strike-wash" x="4.0" y="10.4" width="16.0" height="3.2" rx="1.6" />
        <g class="tx-strike-s">
          <path class="tx-stroke" d="M16.2 7.6 C15.5 5.8 13.8 4.8 11.8 4.8 C9.2 4.8 7.6 6.2 7.6 8.0 C7.6 9.1 8.1 9.9 9.0 10.4" />
          <path class="tx-stroke" d="M15.6 13.8 C16.3 14.4 16.6 15.2 16.6 16.2 C16.6 18.0 14.8 19.2 12.0 19.2 C9.6 19.2 7.9 18.2 7.2 16.4" />
        </g>
        <line class="tx-stroke tx-strike-base" x1="4.8" y1="12.0" x2="19.2" y2="12.0" />
        <line class="tx-accent-stroke tx-strike-active" x1="3.8" y1="12.0" x2="20.2" y2="12.0" />
      </g>
    `,
  },
  {
    id: 'inline-code',
    category: 'markdown',
    zh: '行内代码',
    en: 'Inline Code',
    zone: '富文本工具栏 · `code`',
    prototypeRefs: ['rich_toolbar.rs::inlineCode'],
    motion: '悬停左右尖括号 < > 向两侧柔缓张开再平滑合拢',
    innerSvg: `
      <rect class="tx-wash" x="8.6" y="6.2" width="6.8" height="11.6" rx="2.0" />
      <path class="tx-stroke tx-code-l" d="M8.0 7.6 L3.6 12.0 L8.0 16.4" />
      <path class="tx-stroke tx-code-r" d="M16.0 7.6 L20.4 12.0 L16.0 16.4" />
      <line class="tx-accent-stroke" x1="13.6" y1="5.6" x2="10.4" y2="18.4" />
    `,
  },
  {
    id: 'link',
    category: 'markdown',
    zh: '链接 / Wiki 跳转',
    en: 'Link',
    zone: '富文本 / 斜线菜单 / 05-6 URL 与 Wiki',
    prototypeRefs: ['rich_toolbar.rs::LINK_GLYPH', '05-1 · 斜线插入菜单（链接）', '05-6 · URL 与 Wiki 跳转'],
    motion: '悬停双链环沿对角轴轻盈拉近咬合再柔和松回',
    innerSvg: `
      <rect class="tx-wash" x="7.6" y="9.2" width="8.8" height="5.6" rx="2.8" transform="rotate(-45 12 12)" />
      <g class="tx-link-a">
        <path class="tx-stroke" d="M10.4 13.6 A3.6 3.6 0 0 1 9.8 8.8 L12.4 6.2 A3.6 3.6 0 0 1 17.5 11.3 L16.0 12.8" />
      </g>
      <g class="tx-link-b">
        <path class="tx-stroke" d="M13.6 10.4 A3.6 3.6 0 0 1 14.2 15.2 L11.6 17.8 A3.6 3.6 0 0 1 6.5 12.7 L8.0 11.2" />
      </g>
      <line class="tx-accent-stroke" x1="9.8" y1="14.2" x2="14.2" y2="9.8" />
    `,
  },
  {
    id: 'heading',
    category: 'markdown',
    zh: '标题块',
    en: 'Heading',
    zone: '斜线插入菜单 · # 标题',
    prototypeRefs: ['05-1 · 斜线插入菜单（标题）'],
    motion: '悬停横梁自左向右平稳绘出，整体轻盈上提强调',
    innerSvg: `
      <g class="tx-lift-subtle">
        <rect class="tx-wash" x="5.4" y="4.8" width="13.2" height="7.2" rx="1.6" />
        <line class="tx-stroke" x1="6.4" y1="4.8" x2="6.4" y2="19.2" />
        <line class="tx-stroke" x1="17.6" y1="4.8" x2="17.6" y2="19.2" />
        <line class="tx-accent-stroke tx-head-bar" x1="6.4" y1="12.0" x2="17.6" y2="12.0" />
      </g>
    `,
  },
  {
    id: 'list-ordered',
    category: 'markdown',
    zh: '有序列表',
    en: 'Ordered List',
    zone: '斜线插入菜单 · 1. 有序列表',
    prototypeRefs: ['05-1 · 斜线插入菜单（有序列表）'],
    motion: '悬停三条列表行自上而下顺次轻描显现',
    innerSvg: `
      <rect class="tx-wash" x="3.6" y="4.8" width="4.4" height="14.4" rx="1.6" />
      <path class="tx-accent-stroke" d="M4.8 6.8 L6.0 5.8 V9.2" />
      <path class="tx-stroke" d="M4.6 14.4 H7.0 L4.6 17.8 H7.2" />
      <line class="tx-stroke tx-rm-l1" x1="10.6" y1="7.2" x2="20.0" y2="7.2" />
      <line class="tx-stroke tx-rm-l2" x1="10.6" y1="12.0" x2="20.0" y2="12.0" />
      <line class="tx-stroke tx-rm-l3" x1="10.6" y1="16.8" x2="20.0" y2="16.8" />
    `,
  },
  {
    id: 'list-unordered',
    category: 'markdown',
    zh: '无序列表',
    en: 'Unordered List',
    zone: '斜线插入菜单 · 无序列表',
    prototypeRefs: ['05-1 · 斜线插入菜单（无序列表）'],
    motion: '悬停三个项目圆点依次轻弹，正文横线顺次轻描',
    innerSvg: `
      <circle class="tx-accent-fill tx-bul-1" cx="5.4" cy="7.2" r="1.5" />
      <circle class="tx-wash" cx="5.4" cy="12.0" r="2.2" />
      <circle class="tx-stroke tx-bul-2" cx="5.4" cy="12.0" r="1.1" />
      <circle class="tx-stroke tx-bul-3" cx="5.4" cy="16.8" r="1.1" />
      <line class="tx-stroke tx-rm-l1" x1="10.0" y1="7.2" x2="20.0" y2="7.2" />
      <line class="tx-stroke tx-rm-l2" x1="10.0" y1="12.0" x2="20.0" y2="12.0" />
      <line class="tx-stroke tx-rm-l3" x1="10.0" y1="16.8" x2="20.0" y2="16.8" />
    `,
  },
  {
    id: 'task-checkbox',
    category: 'markdown',
    zh: '任务列表',
    en: 'Task Checkbox',
    zone: '斜线菜单 / 03-1d 任务 / 06-2 勾选',
    prototypeRefs: ['03-1d · 任务 · 已取消完成', '05-1 · 斜线插入菜单（任务）', '06-2 · 复选框·选中'],
    motion: '悬停从零完整一笔绘出对勾（先落短笔再扫长笔），点击可切换已完成 / 待办态',
    toggleable: true,
    toggleLabel: '点击切换勾选 / 未选 ⇄',
    stateLabels: ['已完成 ☑', '待办 ☐'],
    innerSvg: `
      <g class="tx-hover-breathe">
        <g class="tx-tchk-box">
          <rect class="tx-wash tx-tchk-wash" x="3.8" y="3.8" width="16.4" height="16.4" rx="3.4" />
          <rect class="tx-stroke" x="3.8" y="3.8" width="16.4" height="16.4" rx="3.4" />
          <path class="tx-accent-stroke tx-tchk-mark" pathLength="100" d="M7.6 12.2 L10.7 15.2 L16.6 9.0" />
        </g>
      </g>
    `,
  },
  {
    id: 'quote',
    category: 'markdown',
    zh: '引用块',
    en: 'Blockquote',
    zone: '斜线插入菜单 · > 引用',
    prototypeRefs: ['05-1 · 斜线插入菜单（引用）', '03-1 · 引用块正文'],
    motion: '悬停左侧主色引线轻柔舒展，右侧引文横线平稳右滑入位',
    innerSvg: `
      <rect class="tx-wash" x="4.4" y="5.0" width="15.6" height="14.0" rx="2.2" opacity="0.65" />
      <line class="tx-accent-stroke tx-quote-bar" x1="4.8" y1="5.4" x2="4.8" y2="18.6" />
      <line class="tx-stroke tx-rm-l1" x1="9.2" y1="7.8" x2="19.2" y2="7.8" />
      <line class="tx-stroke tx-rm-l2" x1="9.2" y1="12.0" x2="17.8" y2="12.0" />
      <line class="tx-stroke tx-rm-l3" x1="9.2" y1="16.2" x2="15.0" y2="16.2" />
    `,
  },
  {
    id: 'code-block',
    category: 'markdown',
    zh: '代码围栏',
    en: 'Code Block',
    zone: '斜线菜单 / 05-4 代码围栏',
    prototypeRefs: ['05-1 · 斜线插入菜单（代码块）', '05-4 · 块手柄与公式、代码围栏'],
    motion: '悬停框内 < > 代码符号柔缓张开呼吸再合拢',
    innerSvg: `
      <clipPath id="tx-cb-clip-__UID__"><rect x="3.0" y="4.0" width="18.0" height="16.0" rx="2.8" /></clipPath>
      <g clip-path="url(#tx-cb-clip-__UID__)">
        <rect class="tx-wash" x="3.0" y="4.0" width="18.0" height="4.4" />
      </g>
      <rect class="tx-stroke" x="3.0" y="4.0" width="18.0" height="16.0" rx="2.8" />
      <line class="tx-stroke" x1="3.4" y1="8.4" x2="20.6" y2="8.4" />
      <path class="tx-accent-stroke tx-code-l" d="M9.6 11.6 L6.8 14.2 L9.6 16.8" />
      <path class="tx-accent-stroke tx-code-r" d="M14.4 11.6 L17.2 14.2 L14.4 16.8" />
    `,
  },
  {
    id: 'divider-hr',
    category: 'markdown',
    zh: '分隔线',
    en: 'Horizontal Rule',
    zone: '斜线插入菜单 · --- 分隔线',
    prototypeRefs: ['05-1 · 斜线插入菜单（分隔线）'],
    motion: '悬停中央主色分隔线从中心向左右柔缓伸展再微收',
    innerSvg: `
      <rect class="tx-wash" x="5.6" y="4.8" width="12.8" height="3.0" rx="1.5" />
      <rect class="tx-wash" x="5.6" y="16.2" width="12.8" height="3.0" rx="1.5" />
      <line class="tx-stroke" x1="6.4" y1="6.4" x2="17.6" y2="6.4" />
      <line class="tx-accent-stroke tx-hr-sweep" x1="3.4" y1="12.0" x2="20.6" y2="12.0" />
      <line class="tx-stroke" x1="6.4" y1="17.6" x2="17.6" y2="17.6" />
    `,
  },
  {
    id: 'image',
    category: 'markdown',
    zh: '插入图片',
    en: 'Image',
    zone: '斜线菜单 / 05-5 图片宽度',
    prototypeRefs: ['05-1 · 斜线插入菜单（图片）', '05-5 · 图片宽度与未命名草稿'],
    motion: '悬停太阳沿纯圆弧轨道平滑向西落下山后，再自东山脊缓缓升起归位（山体清障遮罩零重叠）',
    innerSvg: `
      <defs>
        <clipPath id="tx-img-clip-__UID__"><rect x="4.1" y="5.1" width="15.8" height="13.8" rx="1.9" /></clipPath>
        <mask id="tx-img-sky-__UID__" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="0" y="0" width="24" height="24" fill="#ffffff" />
          <path d="M3.2 17.6 L8.6 13.0 L12.4 16.0 L15.6 13.4 L20.8 17.8 V21.0 H3.2 Z" fill="#000000" stroke="#000000" stroke-width="2.8" stroke-linejoin="round" />
        </mask>
      </defs>
      <g clip-path="url(#tx-img-clip-__UID__)">
        <g mask="url(#tx-img-sky-__UID__)">
          <g class="tx-img-sun-orbit">
            <circle class="tx-accent-fill" cx="15.4" cy="8.4" r="1.5" />
          </g>
        </g>
        <path class="tx-wash" d="M3.2 17.6 L8.6 13.0 L12.4 16.0 L15.6 13.4 L20.8 17.8 V20.0 H3.2 Z" />
      </g>
      <rect class="tx-stroke" x="3.2" y="4.2" width="17.6" height="15.6" rx="2.8" />
      <path class="tx-stroke" d="M3.8 17.4 L8.6 13.0 L12.4 16.0 L15.6 13.4 L20.2 17.4" />
    `,
  },
  {
    id: 'formula-math',
    category: 'markdown',
    zh: '数学公式',
    en: 'Formula / Math',
    zone: '05-4 公式编辑 · Σ',
    prototypeRefs: ['05-4 · 块手柄与公式、代码围栏', '05-4b · 公式 · 已收起编辑', '05-4c · 公式 · 已提交修改'],
    motion: '悬停 Σ 折线顺畅重描一遍并微微缩放强调',
    innerSvg: `
      <path class="tx-wash" d="M17.6 5.2 H6.4 L12.2 12.0 L6.4 18.8 H17.6 Z" opacity="0.7" />
      <path class="tx-stroke tx-math-sig" d="M17.8 6.4 V5.0 H6.4 L12.4 12.0 L6.4 19.0 H17.8 V17.6" />
      <circle class="tx-accent-fill tx-gear-hub" cx="16.8" cy="12.0" r="1.4" />
    `,
  },
  {
    id: 'drag-handle',
    category: 'markdown',
    zh: '块拖拽手柄',
    en: 'Block Drag Handle',
    zone: '05-4 块级悬停手柄 · ⋮⋮',
    prototypeRefs: ['05-4 · 块手柄与公式、代码围栏 (⋮⋮)'],
    motion: '悬停六枚圆点分三排按不同幅度向两侧左右对称微扩散再柔和收回',
    innerSvg: `
      <rect class="tx-wash" x="6.4" y="3.8" width="11.2" height="16.4" rx="2.8" opacity="0.65" />
      <circle class="tx-accent-fill tx-dh-l1" cx="9.2" cy="7.2" r="1.4" />
      <circle class="tx-accent-fill tx-dh-r1" cx="14.8" cy="7.2" r="1.4" />
      <circle class="tx-stroke-dot tx-dh-l2" cx="9.2" cy="12.0" r="1.4" />
      <circle class="tx-stroke-dot tx-dh-r2" cx="14.8" cy="12.0" r="1.4" />
      <circle class="tx-stroke-dot tx-dh-l3" cx="9.2" cy="16.8" r="1.4" />
      <circle class="tx-stroke-dot tx-dh-r3" cx="14.8" cy="16.8" r="1.4" />
    `,
  },
  {
    id: 'yaml-frontmatter',
    category: 'markdown',
    zh: '笔记属性 YAML',
    en: 'YAML Frontmatter',
    zone: '笔记属性切换 · #77 · {} YAML',
    prototypeRefs: ['03-1c · 笔记属性 · 折叠', '03-1e · 笔记属性 · 单列', '03-1f · 笔记属性 · YAML 原文'],
    motion: '悬停左右花括号 { } 轻盈外展，内部属性条目顺势浮现',
    innerSvg: `
      <rect class="tx-wash" x="8.6" y="6.6" width="6.8" height="10.8" rx="1.8" />
      <path class="tx-stroke tx-code-l" d="M8.4 4.8 C6.8 4.8 6.4 5.8 6.4 7.0 V9.8 C6.4 11.0 5.6 11.8 4.4 12.0 C5.6 12.2 6.4 13.0 6.4 14.2 V17.0 C6.4 18.2 6.8 19.2 8.4 19.2" />
      <path class="tx-stroke tx-code-r" d="M15.6 4.8 C17.2 4.8 17.6 5.8 17.6 7.0 V9.8 C17.6 11.0 18.4 11.8 19.6 12.0 C18.4 12.2 17.6 13.0 17.6 14.2 V17.0 C17.6 18.2 17.2 19.2 15.6 19.2" />
      <line class="tx-accent-stroke" x1="10.2" y1="10.0" x2="13.8" y2="10.0" />
      <line class="tx-stroke" x1="10.2" y1="14.0" x2="13.8" y2="14.0" />
    `,
  },
];
