// Category 06: Settings, Appearance, Updates, Notifications & Status (24 icons with incremental additions)
// Directly traced to Texzi-Review.free 03-8*, 06-6/06-7/06-8, 03-2, 03-10c/d, tab_actions.rs & v0.6.0-v0.6.3 (#19/#20/#94/#158).
const GEAR_PATH = 'M9.87 5.25 Q10.4 5.03 10.49 4.5 L10.67 3.36 Q10.76 2.83 11.36 2.83 L12.64 2.83 Q13.24 2.83 13.33 3.36 L13.51 4.5 Q13.6 5.03 14.13 5.25 L15.27 5.72 Q15.8 5.94 16.23 5.63 L17.17 4.95 Q17.6 4.64 18.02 5.06 L18.94 5.98 Q19.36 6.4 19.05 6.83 L18.37 7.77 Q18.06 8.2 18.28 8.73 L18.75 9.87 Q18.97 10.4 19.5 10.49 L20.64 10.67 Q21.17 10.76 21.17 11.36 L21.17 12.64 Q21.17 13.24 20.64 13.33 L19.5 13.51 Q18.97 13.6 18.75 14.13 L18.28 15.27 Q18.06 15.8 18.37 16.23 L19.05 17.17 Q19.36 17.6 18.94 18.02 L18.02 18.94 Q17.6 19.36 17.17 19.05 L16.23 18.37 Q15.8 18.06 15.27 18.28 L14.13 18.75 Q13.6 18.97 13.51 19.5 L13.33 20.64 Q13.24 21.17 12.64 21.17 L11.36 21.17 Q10.76 21.17 10.67 20.64 L10.49 19.5 Q10.4 18.97 9.87 18.75 L8.73 18.28 Q8.2 18.06 7.77 18.37 L6.83 19.05 Q6.4 19.36 5.98 18.94 L5.06 18.02 Q4.64 17.6 4.95 17.17 L5.63 16.23 Q5.94 15.8 5.72 15.27 L5.25 14.13 Q5.03 13.6 4.5 13.51 L3.36 13.33 Q2.83 13.24 2.83 12.64 L2.83 11.36 Q2.83 10.76 3.36 10.67 L4.5 10.49 Q5.03 10.4 5.25 9.87 L5.72 8.73 Q5.94 8.2 5.63 7.77 L4.95 6.83 Q4.64 6.4 5.06 5.98 L5.98 5.06 Q6.4 4.64 6.83 4.95 L7.77 5.63 Q8.2 5.94 8.73 5.72 Z';

// Explicit rest artwork so static Duotone/Outline exports never strip nested groups via regex.
const THEME_MODE_SUN = `<g class="tx-tm-sun">
        <circle class="tx-wash" cx="12" cy="12" r="4.1" />
        <circle class="tx-stroke" cx="12" cy="12" r="3.9" />
        <g class="tx-tm-rays">
          <line class="tx-accent-stroke" x1="12" y1="3.4" x2="12" y2="5.1" />
          <line class="tx-accent-stroke" x1="12" y1="18.9" x2="12" y2="20.6" />
          <line class="tx-accent-stroke" x1="3.4" y1="12" x2="5.1" y2="12" />
          <line class="tx-accent-stroke" x1="18.9" y1="12" x2="20.6" y2="12" />
          <line class="tx-stroke" x1="5.9" y1="5.9" x2="7.1" y2="7.1" />
          <line class="tx-stroke" x1="16.9" y1="16.9" x2="18.1" y2="18.1" />
          <line class="tx-stroke" x1="18.1" y1="5.9" x2="16.9" y2="7.1" />
          <line class="tx-stroke" x1="7.1" y1="16.9" x2="5.9" y2="18.1" />
        </g>
      </g>`;

export const SETTINGS_STATUS_ICONS = [
  {
    id: 'settings',
    category: 'settings-status',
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
  {
    id: 'sun-light',
    category: 'settings-status',
    zh: '浅色外观',
    en: 'Light Mode',
    zone: '设置 · 外观模式 · 浅色',
    prototypeRefs: ['03-8 · 设置（浅色）', '03-8f · 外观 · 用户', '07 · 5×2 主题对照墙'],
    motion: '悬停八道光芒单弧平稳旋转 45°（完全对称零跳帧），日芯柔光微亮',
    innerSvg: `
      <circle class="tx-wash" cx="12" cy="12" r="4.2" />
      <circle class="tx-stroke" cx="12" cy="12" r="4.0" />
      <g class="tx-sun-spin">
        <line class="tx-accent-stroke" x1="12" y1="3.2" x2="12" y2="5.0" />
        <line class="tx-accent-stroke" x1="12" y1="19.0" x2="12" y2="20.8" />
        <line class="tx-accent-stroke" x1="3.2" y1="12" x2="5.0" y2="12" />
        <line class="tx-accent-stroke" x1="19.0" y1="12" x2="20.8" y2="12" />
        <line class="tx-stroke" x1="5.8" y1="5.8" x2="7.1" y2="7.1" />
        <line class="tx-stroke" x1="16.9" y1="16.9" x2="18.2" y2="18.2" />
        <line class="tx-stroke" x1="18.2" y1="5.8" x2="16.9" y2="7.1" />
        <line class="tx-stroke" x1="7.1" y1="16.9" x2="5.8" y2="18.2" />
      </g>
    `,
  },
  {
    id: 'moon-dark',
    category: 'settings-status',
    zh: '深色外观',
    en: 'Dark Mode',
    zone: '设置 · 外观模式 · 深色',
    prototypeRefs: ['03-8 · 设置（深色）', '03-8f · 外观 · 用户', '07 · 5×2 主题对照墙'],
    motion: '悬停单路径圆润月相从半月顺滑演变为眉月，同时星点于月弯浮现（零拼缝洁净线条）',
    innerSvg: `
      <path class="tx-wash tx-moon-path" d="M10.4 4.8 A7.4 7.4 0 1 0 19.2 14.4 C14.0 15.6 9.4 10.6 10.4 4.8 Z" />
      <path class="tx-stroke tx-moon-path" d="M10.4 4.8 A7.4 7.4 0 1 0 19.2 14.4 C14.0 15.6 9.4 10.6 10.4 4.8 Z" />
      <circle class="tx-accent-fill tx-moon-star" cx="17.6" cy="6.6" r="1.45" />
    `,
  },
  {
    id: 'theme-mode-toggle',
    staticInnerSvg: THEME_MODE_SUN,
    category: 'settings-status',
    zh: '浅色 ↔ 深色切换',
    en: 'Theme Mode Toggle',
    zone: '设置 / 顶栏快捷外观切换 · 太阳 ↔ 眉月',
    prototypeRefs: ['03-8 · 外观模式（浅色 / 深色切换）', '07 · 5×2 主题对照墙'],
    motion: '点击顺滑切换太阳（浅色）↔ 眉月与星点（深色），悬停播放当前态呼吸动效',
    toggleable: true,
    toggleLabel: '点击切换浅色 / 深色 ⇄',
    stateLabels: ['浅色 ☀', '深色 🌙'],
    innerSvg: `
      ${THEME_MODE_SUN}
      <g class="tx-tm-moon">
        <g class="tx-tm-moon-inner">
          <path class="tx-wash" d="M10.4 4.8 A7.4 7.4 0 1 0 19.2 14.4 C14.0 15.6 9.4 10.6 10.4 4.8 Z" />
          <path class="tx-stroke" d="M10.4 4.8 A7.4 7.4 0 1 0 19.2 14.4 C14.0 15.6 9.4 10.6 10.4 4.8 Z" />
          <circle class="tx-accent-fill tx-tm-star" cx="17.6" cy="6.6" r="1.45" />
        </g>
      </g>
    `,
  },
  {
    id: 'theme-palette',
    category: 'settings-status',
    zh: '主题配色',
    en: 'Theme Palette',
    zone: '设置 · 5×2 主题色板',
    prototypeRefs: ['01-1 · 五套主题与材质', '03-8 · 主题配色', '主题预览 / 5套'],
    motion: '悬停画板稳驻，三枚色点自左向右依次柔和浮现',
    innerSvg: `
      <path class="tx-wash" d="M12 4.0 C7.4 4.0 3.8 7.4 3.8 11.8 C3.8 16.2 7.4 19.8 11.8 19.8 C13.2 19.8 14.2 18.8 14.2 17.5 C14.2 16.8 13.9 16.2 13.6 15.8 C13.3 15.4 13.6 14.6 14.4 14.6 H16.4 C18.6 14.6 20.2 13.0 20.2 10.8 C20.2 7.0 16.5 4.0 12 4.0 Z" />
      <path class="tx-stroke" d="M12 4.0 C7.4 4.0 3.8 7.4 3.8 11.8 C3.8 16.2 7.4 19.8 11.8 19.8 C13.2 19.8 14.2 18.8 14.2 17.5 C14.2 16.8 13.9 16.2 13.6 15.8 C13.3 15.4 13.6 14.6 14.4 14.6 H16.4 C18.6 14.6 20.2 13.0 20.2 10.8 C20.2 7.0 16.5 4.0 12 4.0 Z" />
      <circle class="tx-accent-fill tx-pal-d1" cx="8.6" cy="9.6" r="1.45" />
      <circle class="tx-stroke-dot tx-pal-d2" cx="12.6" cy="7.8" r="1.3" />
      <circle class="tx-stroke-dot tx-pal-d3" cx="16.2" cy="10.4" r="1.3" />
    `,
  },
  {
    id: 'keyboard',
    category: 'settings-status',
    zh: '快捷键',
    en: 'Keyboard Shortcuts',
    zone: '设置分类 · 快捷键 · 03-8j',
    prototypeRefs: ['03-8 · 设置分类（快捷键）', '03-8j · 快捷键 · 用户范围'],
    motion: '悬停上方三枚键位圆点依次浮现，同时底部空格长条对称缩短再伸长',
    innerSvg: `
      <rect class="tx-wash" x="3.0" y="5.6" width="18.0" height="12.8" rx="2.8" />
      <rect class="tx-stroke" x="3.0" y="5.6" width="18.0" height="12.8" rx="2.8" />
      <circle class="tx-stroke-dot tx-kb-d1" cx="7.4" cy="9.8" r="1.2" />
      <circle class="tx-stroke-dot tx-kb-d2" cx="12.0" cy="9.8" r="1.2" />
      <circle class="tx-stroke-dot tx-kb-d3" cx="16.6" cy="9.8" r="1.2" />
      <path class="tx-accent-stroke tx-kb-bar" pathLength="100" d="M12.0 14.4 H7.4" />
      <path class="tx-accent-stroke tx-kb-bar" pathLength="100" d="M12.0 14.4 H16.6" />
    `,
  },
  {
    id: 'save',
    category: 'settings-status',
    zh: '保存文档',
    en: 'Save Document',
    zone: '文档保存 / 另存为 · Ctrl+S',
    prototypeRefs: ['05-5b · 保存文档…', '06-6 · 另存为…', '03-8j · Ctrl+S'],
    motion: '悬停上方折纸存盘卡轻柔下压落槽再平缓回弹',
    innerSvg: `
      <path class="tx-stroke" d="M5.4 3.8 H15.6 L20.2 8.4 V18.6 C20.2 19.6 19.4 20.4 18.4 20.4 H5.4 C4.4 20.4 3.6 19.6 3.6 18.6 V5.6 C3.6 4.6 4.4 3.8 5.4 3.8 Z" />
      <rect class="tx-wash" x="7.0" y="13.2" width="10.0" height="7.2" rx="1.2" />
      <rect class="tx-stroke" x="7.0" y="13.2" width="10.0" height="7.2" rx="1.2" />
      <g class="tx-save-slot">
        <path class="tx-stroke" d="M7.8 3.8 V8.8 H14.8 V3.8" />
        <line class="tx-accent-stroke" x1="12.4" y1="5.6" x2="12.4" y2="7.2" />
      </g>
    `,
  },
  {
    id: 'lock-readonly',
    category: 'settings-status',
    zh: '只读 / 锁定',
    en: 'Read-Only Lock',
    zone: '只读分页预览 / 锁定标签 · 06-6',
    prototypeRefs: ['06-6 · 只读分页与恢复', 'tab_actions.rs::lock'],
    motion: '悬停锁梁轻扣微压，点击可顺滑抬起锁梁切换锁定 / 解锁态',
    toggleable: true,
    toggleLabel: '点击切换锁定 / 解锁 ⇄',
    stateLabels: ['已锁定 🔒', '已解锁 🔓'],
    innerSvg: `
      <defs>
        <mask id="tx-lock-mask-__UID__" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="0" y="0" width="24" height="24" fill="#ffffff" />
          <rect x="5.0" y="10.6" width="14.0" height="9.6" rx="2.6" fill="#000000" stroke="#000000" stroke-width="1.2" />
        </mask>
      </defs>
      <g class="tx-hover-breathe">
        <g mask="url(#tx-lock-mask-__UID__)">
          <path class="tx-stroke tx-lock-shackle" d="M8.0 10.6 V7.8 C8.0 5.6 9.8 3.8 12.0 3.8 C14.2 3.8 16.0 5.6 16.0 7.8 V13.2" />
        </g>
        <g class="tx-lock-body">
          <rect class="tx-wash" x="5.0" y="10.6" width="14.0" height="9.6" rx="2.6" />
          <rect class="tx-stroke" x="5.0" y="10.6" width="14.0" height="9.6" rx="2.6" />
          <circle class="tx-accent-fill tx-lock-key" cx="12.0" cy="15.2" r="1.6" />
        </g>
      </g>
    `,
  },
  {
    id: 'restore-draft',
    category: 'settings-status',
    zh: '恢复草稿 / 默认',
    en: 'Restore Draft',
    zone: '文件与恢复 / 恢复默认 · 06-6 / 03-8',
    prototypeRefs: ['06-6 · 恢复上次会话的草稿', '06-7b · 已保留恢复草稿', '03-8 · 恢复默认'],
    motion: '悬停逆时针恢复弧单弧轻摆，中心书页微抬唤回',
    innerSvg: `
      <circle class="tx-wash" cx="12.2" cy="12.2" r="6.4" opacity="0.65" />
      <g class="tx-hist-arc">
        <path class="tx-stroke" d="M4.8 11.4 A7.4 7.4 0 1 1 7.6 18.0" />
        <path class="tx-stroke" d="M4.6 7.4 V11.4 H8.6" />
      </g>
      <path class="tx-accent-stroke tx-chk-draw" d="M9.8 12.4 L11.8 14.4 L15.6 10.2" />
    `,
  },
  {
    id: 'language-code',
    category: 'settings-status',
    zh: '语言模式',
    en: 'Language Selector',
    zone: '底栏语言选择器 · 03-10c / 06-8',
    prototypeRefs: ['语言选择器 / Default·无结果', '03-10c/d · 最小窗口语言筛选', '06-8a/b · 语言模式'],
    motion: '悬停折纸标签内 < > 轻盈张合呼应语法高亮切换',
    innerSvg: `
      <rect class="tx-wash" x="3.2" y="4.6" width="17.6" height="14.8" rx="3.0" />
      <rect class="tx-stroke" x="3.2" y="4.6" width="17.6" height="14.8" rx="3.0" />
      <path class="tx-accent-stroke tx-code-l" d="M9.4 9.0 L6.4 12.0 L9.4 15.0" />
      <path class="tx-accent-stroke tx-code-r" d="M14.6 9.0 L17.6 12.0 L14.6 15.0" />
      <line class="tx-stroke" x1="12.8" y1="8.4" x2="11.2" y2="15.6" />
    `,
  },
  {
    id: 'check-confirm',
    category: 'settings-status',
    zh: '确认 / 回执',
    en: 'Confirm / Done',
    zone: '替换回执 / 当前选中 · ✓',
    prototypeRefs: ['06-2b · 替换完成回执 (✓)', '03-6 · 当前勾选 (✓)', '03-8 · 柔光缎带 (✓)'],
    motion: '悬停圆环柔光轻呼吸，主色对勾从零完整一笔绘成',
    innerSvg: `
      <g class="tx-chk-box">
        <circle class="tx-wash" cx="12" cy="12" r="8.4" />
        <circle class="tx-stroke" cx="12" cy="12" r="8.4" />
        <path class="tx-accent-stroke tx-chk-draw" pathLength="100" d="M7.6 12.2 L10.7 15.2 L16.6 9.0" />
      </g>
    `,
  },
  {
    id: 'info-help',
    category: 'settings-status',
    zh: '信息提示与帮助',
    en: 'Info / Help',
    zone: '信息通知横幅（#94 复用） / 侧栏搜索说明 · ? / ℹ',
    prototypeRefs: ['06-1 / 06-2 · 帮助图标 (?)', '02 · Component Library (info circle)', 'v0.6.0 #94 信息严重度通知横幅 (16 DIP · 复用去重原拟 info-circle)'],
    motion: '悬停信息圆点轻盈上弹，同时下方竖线同步柔缓缩短再恢复（圆头端点零畸变）',
    innerSvg: `
      <circle class="tx-wash" cx="12" cy="12" r="8.4" />
      <circle class="tx-stroke" cx="12" cy="12" r="8.4" />
      <path class="tx-stroke tx-info-stem" pathLength="100" d="M12 16.2 V11.4" />
      <circle class="tx-accent-fill tx-info-dot" cx="12" cy="8.0" r="1.35" />
    `,
  },
  {
    id: 'warning-draft',
    category: 'settings-status',
    zh: '未保存提醒',
    en: 'Unsaved Warning',
    zone: '关闭未保存草稿 / 回收站确认 · 06-7',
    prototypeRefs: ['草稿确认 / Default·保存前', '06-7 · 关闭未保存草稿', '03-6b · 移入回收站确认'],
    motion: '悬停折纸三角警示框轻柔微震提醒，惊叹号圆点同步点亮',
    innerSvg: `
      <g class="tx-warn-pulse">
        <path class="tx-wash" d="M10.4 4.8 L3.6 17.2 C3.0 18.4 3.8 19.8 5.2 19.8 H18.8 C20.2 19.8 21.0 18.4 20.4 17.2 L13.6 4.8 C12.9 3.6 11.1 3.6 10.4 4.8 Z" />
        <path class="tx-stroke" d="M10.4 4.8 L3.6 17.2 C3.0 18.4 3.8 19.8 5.2 19.8 H18.8 C20.2 19.8 21.0 18.4 20.4 17.2 L13.6 4.8 C12.9 3.6 11.1 3.6 10.4 4.8 Z" />
        <line class="tx-accent-stroke" x1="12" y1="9.2" x2="12" y2="13.8" />
        <circle class="tx-accent-fill" cx="12" cy="16.8" r="1.25" />
      </g>
    `,
  },
  {
    id: 'file-code',
    category: 'settings-status',
    zh: '代码源码文件',
    en: 'Source File',
    zone: '文件树 RS/代码文档 · 03-2',
    prototypeRefs: ['03-2 · 代码源码与多选', '03-1 · highlight.rs (RS)'],
    motion: '悬停右上折纸角微折回弹，页内 < > 代码尖括号轻盈张合',
    innerSvg: `
      <path class="tx-stroke" d="M6.8 2.8 H13.8 L19.2 8.2 V19.0 C19.2 20.2 18.2 21.2 17.0 21.2 H6.8 C5.6 21.2 4.6 20.2 4.6 19.0 V5.0 C4.6 3.8 5.6 2.8 6.8 2.8 Z" />
      <g class="tx-doc-fold">
        <path class="tx-wash" d="M13.8 2.8 V6.8 C13.8 7.6 14.4 8.2 15.2 8.2 H19.2 Z" />
        <path class="tx-stroke" d="M13.8 2.8 V6.8 C13.8 7.6 14.4 8.2 15.2 8.2 H19.2" />
      </g>
      <path class="tx-accent-stroke tx-code-l" d="M10.0 12.2 L7.6 14.6 L10.0 17.0" />
      <path class="tx-accent-stroke tx-code-r" d="M14.0 12.2 L16.4 14.6 L14.0 17.0" />
    `,
  },
  {
    id: 'error-octagon',
    category: 'settings-status',
    zh: '错误告警',
    en: 'Error Notice',
    zone: '错误持久通知横幅 / 校验失败 · #94 / #20',
    prototypeRefs: ['v0.6.0 #94 错误持久通知横幅 (16 DIP)', 'v0.6.0 #20 SHA-256 校验失败 / #19 权限丢失错误卡 (16·20 DIP)'],
    motion: '45° 折纸正八边形与中心叉号形成色盲友好几何区分，悬停轻柔微震并闪亮警示红',
    innerSvg: `
      <g class="tx-err-shake">
        <path class="tx-wash tx-err-wash" d="M8.4 3.6 H15.6 L20.4 8.4 V15.6 L15.6 20.4 H8.4 L3.6 15.6 V8.4 Z" />
        <path class="tx-stroke" d="M8.4 3.6 H15.6 L20.4 8.4 V15.6 L15.6 20.4 H8.4 L3.6 15.6 V8.4 Z" />
        <g class="tx-err-x">
          <line class="tx-accent-stroke tx-err-arm" x1="9.2" y1="9.2" x2="14.8" y2="14.8" />
          <line class="tx-accent-stroke tx-err-arm" x1="14.8" y1="9.2" x2="9.2" y2="14.8" />
        </g>
      </g>
    `,
  },
  {
    id: 'bell-notice',
    category: 'settings-status',
    zh: '通知队列',
    en: 'Notification Stack',
    zone: '右下角通知栈折叠胶囊 · 14 / 16 DIP · #94',
    prototypeRefs: ['v0.6.0 #94 通知横幅（右下角通知栈折叠胶囊 14·16 DIP）'],
    motion: '悬停铃铛绕顶挂点阻尼轻摇，右上主色未读点同步轻弹呼吸（遮罩防 14 DIP 粘连）',
    innerSvg: `
      <defs>
        <mask id="tx-bell-mask-__UID__" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="0" y="0" width="24" height="24" fill="#ffffff" />
          <circle cx="17.8" cy="6.2" r="3.4" fill="#000000" />
        </mask>
      </defs>
      <g mask="url(#tx-bell-mask-__UID__)">
        <g class="tx-bell-swing">
          <line class="tx-stroke" x1="11.4" y1="4.0" x2="11.4" y2="5.8" />
          <path class="tx-wash" d="M16.8 16.2 H6.0 C7.1 14.9 7.4 13.0 7.4 10.8 C7.4 8.0 9.2 6.0 11.4 6.0 C13.6 6.0 15.4 8.0 15.4 10.8 C15.4 13.0 15.7 14.9 16.8 16.2 Z" />
          <path class="tx-stroke" d="M16.8 16.2 H6.0 C7.1 14.9 7.4 13.0 7.4 10.8 C7.4 8.0 9.2 6.0 11.4 6.0 C13.6 6.0 15.4 8.0 15.4 10.8 C15.4 13.0 15.7 14.9 16.8 16.2 Z" />
          <path class="tx-stroke" d="M9.6 18.8 A2.0 2.0 0 0 0 13.2 18.8" />
        </g>
      </g>
      <circle class="tx-accent-fill tx-bell-dot" cx="17.8" cy="6.2" r="2.0" />
    `,
  },
  {
    id: 'update-download',
    category: 'settings-status',
    zh: '检查与下载更新',
    en: 'Check Update',
    zone: '设置 · 关于与更新 · 发现新版本 · #20',
    prototypeRefs: ['v0.6.0 #20 自动更新（设置侧栏导航 16 DIP / 发现新版本卡片头与下载按钮 16·20 DIP）'],
    motion: '悬停主色下载箭头轻盈落入折纸托盘再平缓回升，托盘底座柔缓承接',
    innerSvg: `
      <g class="tx-updl-tray">
        <rect class="tx-wash" x="4.0" y="15.0" width="16.0" height="4.8" rx="2.0" />
        <path class="tx-stroke" d="M4.0 14.8 V17.4 C4.0 18.7 5.1 19.8 6.4 19.8 H17.6 C18.9 19.8 20.0 18.7 20.0 17.4 V14.8" />
      </g>
      <g class="tx-updl-arrow">
        <line class="tx-accent-stroke" x1="12.0" y1="3.8" x2="12.0" y2="14.4" />
        <path class="tx-accent-stroke" d="M8.2 10.6 L12.0 14.4 L15.8 10.6" />
      </g>
    `,
  },
  {
    id: 'update-restart',
    category: 'settings-status',
    zh: '重启并完成更新',
    en: 'Restart to Update',
    zone: '更新就绪通知横幅 / P3 重启弹窗 · #20',
    prototypeRefs: ['v0.6.0 #20 自动更新（更新已就绪横幅 16 DIP / P3 重启确认弹窗 20·24 DIP）'],
    motion: '悬停单向顺时针重启环一气呵成平滑旋转 360°，中心折纸菱星同步柔和点亮',
    innerSvg: `
      <circle class="tx-wash" cx="12" cy="12" r="7.4" opacity="0.65" />
      <g class="tx-upres-arc">
        <path class="tx-stroke" d="M18.4 15.6 A7.4 7.4 0 1 1 18.4 8.4" />
        <path class="tx-stroke" d="M18.4 4.2 V8.4 H14.2" />
      </g>
      <path class="tx-accent-fill tx-upres-star" d="M12.0 9.1 L14.9 12.0 L12.0 14.9 L9.1 12.0 Z" />
    `,
  },
  {
    id: 'mobile-device',
    category: 'settings-status',
    zh: '移动版与原件同步',
    en: 'Mobile Workbench',
    zone: '移动版探索原型 / 原件直写标识 · #19',
    prototypeRefs: ['v0.6.0 #19 移动版探索原型与原件直写标识 (16·20·24 DIP)'],
    motion: '悬停折纸机身轻盈微抬，屏内主副两行原件书写笔迹自左向右依次绘出',
    innerSvg: `
      <g class="tx-mob-lift">
        <clipPath id="tx-mob-clip-__UID__"><rect x="6.2" y="3.0" width="11.6" height="18.0" rx="2.6" /></clipPath>
        <g clip-path="url(#tx-mob-clip-__UID__)">
          <rect class="tx-wash" x="6.2" y="6.2" width="11.6" height="11.4" />
        </g>
        <rect class="tx-stroke" x="6.2" y="3.0" width="11.6" height="18.0" rx="2.6" />
        <line class="tx-accent-stroke tx-mob-l1" pathLength="100" x1="9.0" y1="9.8" x2="15.0" y2="9.8" />
        <line class="tx-stroke tx-mob-l2" pathLength="100" x1="9.0" y1="13.2" x2="13.2" y2="13.2" />
        <line class="tx-stroke" x1="10.4" y1="18.0" x2="13.6" y2="18.0" />
      </g>
    `,
  },
];
