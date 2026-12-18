// Texzi v0.6.1 & v0.6.2 Functional Icon Additions (#95-#99)
// Appended to preserve 100% stability of existing #01-#94 indices while belonging strictly to the 6 clean categories.

export const V061_062_ICONS = [
  {
    id: 'command-spotlight',
    category: 'navigation',
    zh: '统一命令入口',
    en: 'Command Spotlight',
    zone: '备选命令入口图标（当前 Spotlight / 统一命令面板采用 #28 command）',
    prototypeRefs: ['备选命令入口图标（保留于 99 枚库中，当前 Spotlight / 统一命令面板入口与面板头统一采用 #28 command）'],
    motion: '悬停左侧 Spotlight 四芒星平滑轻旋点亮，右侧指令横线自左向右顺滑绘出',
    innerSvg: `
      <rect class="tx-wash" x="3.0" y="5.4" width="18.0" height="13.2" rx="3.4" />
      <rect class="tx-stroke" x="3.0" y="5.4" width="18.0" height="13.2" rx="3.4" />
      <path class="tx-accent-fill tx-spot-spark" d="M8.8 8.8 L9.85 10.95 L12.0 12.0 L9.85 13.05 L8.8 15.2 L7.75 13.05 L5.6 12.0 L7.75 10.95 Z" />
      <line class="tx-stroke tx-spot-bar" pathLength="100" x1="14.0" y1="12.0" x2="18.0" y2="12.0" />
    `,
  },
  {
    id: 'settings-general',
    category: 'settings-status',
    zh: '常用设置',
    en: 'General Settings',
    zone: '设置页左侧分组 · 常用 · #92',
    prototypeRefs: ['v0.6.1 #92 设置页「常用」分组导航图标 (16 DIP)', '03-8 · 设置'],
    motion: '悬停上下两枚折纸微调滑钮沿轨道相向轻滑再平滑归位（动态遮罩纯线性零穿透）',
    innerSvg: `
      <defs>
        <mask id="tx-sgen-mask-__UID__" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="0" y="0" width="24" height="24" fill="#ffffff" />
          <g class="tx-sgen-k1"><circle cx="15.0" cy="8.0" r="3.1" fill="#000000" /></g>
          <g class="tx-sgen-k2"><circle cx="9.0" cy="16.0" r="3.1" fill="#000000" /></g>
        </mask>
      </defs>
      <g mask="url(#tx-sgen-mask-__UID__)">
        <line class="tx-stroke" x1="3.8" y1="8.0" x2="20.2" y2="8.0" />
        <line class="tx-stroke" x1="3.8" y1="16.0" x2="20.2" y2="16.0" />
      </g>
      <g class="tx-sgen-k1">
        <circle class="tx-wash" cx="15.0" cy="8.0" r="2.6" />
        <circle class="tx-accent-stroke" cx="15.0" cy="8.0" r="2.6" />
      </g>
      <g class="tx-sgen-k2">
        <circle class="tx-wash" cx="9.0" cy="16.0" r="2.6" opacity="0.55" />
        <circle class="tx-stroke" cx="9.0" cy="16.0" r="2.6" />
      </g>
    `,
  },
  {
    id: 'settings-editor',
    category: 'settings-status',
    zh: '编辑器设置',
    en: 'Editor Settings',
    zone: '设置页左侧分组 · 编辑器 · #92 / #187',
    prototypeRefs: ['v0.6.1 #92 设置页「编辑器」分组导航图标 (16 DIP)', '03-8 · 设置', 'v0.7.0 #187 设置导航光学居中校准'],
    motion: '悬停 45° 折纸主色笔尖轻盈落笔书写再柔和抬回（动态遮罩防纸角透视）',
    innerSvg: `
      <defs>
        <mask id="tx-sedit-mask-__UID__" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="0" y="0" width="24" height="24" fill="#ffffff" />
          <g class="tx-sedit-pen">
            <path d="M18.2 9.8 L20.4 12.0 L14.0 18.4 L11.0 19.2 L11.8 16.2 Z" fill="#000000" stroke="#000000" stroke-width="2.4" stroke-linejoin="round" />
          </g>
        </mask>
      </defs>
      <g mask="url(#tx-sedit-mask-__UID__)">
        <rect class="tx-wash" x="3.6" y="3.8" width="13.2" height="16.4" rx="2.6" opacity="0.65" />
        <rect class="tx-stroke" x="3.6" y="3.8" width="13.2" height="16.4" rx="2.6" />
        <line class="tx-stroke" x1="6.8" y1="8.6" x2="13.2" y2="8.6" />
        <line class="tx-stroke" x1="6.8" y1="12.4" x2="11.2" y2="12.4" />
      </g>
      <g class="tx-sedit-pen">
        <path class="tx-wash" d="M18.2 9.8 L20.4 12.0 L14.0 18.4 L11.0 19.2 L11.8 16.2 Z" />
        <path class="tx-accent-stroke" d="M18.2 9.8 L20.4 12.0 L14.0 18.4 L11.0 19.2 L11.8 16.2 Z" />
      </g>
    `,
  },
  {
    id: 'settings-files',
    category: 'settings-status',
    zh: '文件与恢复设置',
    en: 'Files & Recovery',
    zone: '设置页左侧分组 · 文件与恢复 · #92',
    prototypeRefs: ['v0.6.1 #92 设置页「文件与恢复」分组导航图标 (16 DIP · 与页内恢复默认按钮 #84 restore-draft 区分)', '03-8 · 设置'],
    motion: '悬停右下主色恢复环逆时针轻摆回溯，折纸文档主体稳驻清晰（遮罩隔离零透视）',
    innerSvg: `
      <defs>
        <mask id="tx-sfiles-mask-__UID__" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="0" y="0" width="24" height="24" fill="#ffffff" />
          <circle cx="16.2" cy="16.4" r="5.2" fill="#000000" />
        </mask>
      </defs>
      <g mask="url(#tx-sfiles-mask-__UID__)">
        <path class="tx-stroke" d="M6.0 3.0 H13.0 L18.2 8.2 V18.8 C18.2 19.9 17.3 20.8 16.2 20.8 H6.0 C4.9 20.8 4.0 19.9 4.0 18.8 V5.0 C4.0 3.9 4.9 3.0 6.0 3.0 Z" />
        <path class="tx-wash" d="M13.0 3.0 V6.8 C13.0 7.6 13.6 8.2 14.4 8.2 H18.2 Z" />
        <path class="tx-stroke" d="M13.0 3.0 V6.8 C13.0 7.6 13.6 8.2 14.4 8.2 H18.2" />
        <line class="tx-stroke" x1="7.2" y1="11.2" x2="12.0" y2="11.2" />
      </g>
      <circle class="tx-wash" cx="16.2" cy="16.4" r="4.0" opacity="0.85" />
      <g class="tx-sfiles-arc">
        <path class="tx-accent-stroke" d="M12.3 15.4 A4.0 4.0 0 1 1 13.8 19.6" />
        <path class="tx-accent-stroke" d="M12.3 13.0 V15.5 H14.8" />
      </g>
    `,
  },
  {
    id: 'ui-language',
    category: 'settings-status',
    zh: '界面语言',
    en: 'Interface Language',
    zone: '设置页 · 切换 Texzi 界面语言（简中 / EN） · #124',
    prototypeRefs: ['v0.6.2 #124 支持切换 Texzi 界面语言（16 DIP · 与文档语法高亮 #85 language-code 区分）'],
    motion: '悬停中央主色经线优雅水平自转呼吸半拍，三笔极简地球轮廓在 14–16 DIP 依然清澈',
    innerSvg: `
      <path class="tx-wash" d="M12.0 3.8 A8.2 8.2 0 0 1 12.0 20.2 Z" opacity="0.75" />
      <circle class="tx-stroke" cx="12" cy="12" r="8.2" />
      <line class="tx-stroke" x1="3.9" y1="12.0" x2="20.1" y2="12.0" />
      <ellipse class="tx-accent-stroke tx-uilang-meridian" cx="12" cy="12" rx="3.7" ry="8.2" />
    `,
  },
];
