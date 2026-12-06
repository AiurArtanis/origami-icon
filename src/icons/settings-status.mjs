// Category 07: Settings, Appearance, Files, Recovery & Status (12 icons)
// Directly traced to Texzi-Review.free 03-8*, 06-6/06-7/06-8, 03-2, 03-10c/d & tab_actions.rs.

export const SETTINGS_STATUS_ICONS = [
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
    motion: '悬停弯月柔缓轻摇，伴星主色圆点同步闪烁呼吸',
    innerSvg: `
      <g class="tx-moon-rock">
        <path class="tx-wash" d="M19.2 14.4 A7.4 7.4 0 1 1 9.6 4.8 A5.8 5.8 0 0 0 19.2 14.4 Z" />
        <path class="tx-stroke" d="M19.2 14.4 A7.4 7.4 0 1 1 9.6 4.8 A5.8 5.8 0 0 0 19.2 14.4 Z" />
      </g>
      <circle class="tx-accent-fill tx-gear-hub" cx="17.4" cy="6.6" r="1.5" />
    `,
  },
  {
    id: 'theme-palette',
    category: 'settings-status',
    zh: '主题配色',
    en: 'Theme Palette',
    zone: '设置 · 5×2 主题色板',
    prototypeRefs: ['01-1 · 五套主题与材质', '03-8 · 主题配色', '主题预览 / 5套'],
    motion: '悬停折纸色卡扇叶柔和轻展再合拢，主色圆点微亮',
    innerSvg: `
      <g class="tx-pal-fan">
        <path class="tx-wash" d="M12 4.0 C7.4 4.0 3.8 7.4 3.8 11.8 C3.8 16.2 7.4 19.8 11.8 19.8 C13.2 19.8 14.2 18.8 14.2 17.5 C14.2 16.8 13.9 16.2 13.6 15.8 C13.3 15.4 13.6 14.6 14.4 14.6 H16.4 C18.6 14.6 20.2 13.0 20.2 10.8 C20.2 7.0 16.5 4.0 12 4.0 Z" />
        <path class="tx-stroke" d="M12 4.0 C7.4 4.0 3.8 7.4 3.8 11.8 C3.8 16.2 7.4 19.8 11.8 19.8 C13.2 19.8 14.2 18.8 14.2 17.5 C14.2 16.8 13.9 16.2 13.6 15.8 C13.3 15.4 13.6 14.6 14.4 14.6 H16.4 C18.6 14.6 20.2 13.0 20.2 10.8 C20.2 7.0 16.5 4.0 12 4.0 Z" />
        <circle class="tx-accent-fill" cx="8.6" cy="9.6" r="1.4" />
        <circle class="tx-stroke-dot" cx="12.6" cy="7.8" r="1.2" />
        <circle class="tx-stroke-dot" cx="16.2" cy="10.4" r="1.2" />
      </g>
    `,
  },
  {
    id: 'keyboard',
    category: 'settings-status',
    zh: '快捷键',
    en: 'Keyboard Shortcuts',
    zone: '设置分类 · 快捷键 · 03-8j',
    prototypeRefs: ['03-8 · 设置分类（快捷键）', '03-8j · 快捷键 · 用户范围'],
    motion: '悬停底部空格键轻按回弹，按键阵列微亮反馈',
    innerSvg: `
      <rect class="tx-wash" x="3.0" y="5.6" width="18.0" height="12.8" rx="2.8" />
      <rect class="tx-stroke" x="3.0" y="5.6" width="18.0" height="12.8" rx="2.8" />
      <line class="tx-stroke" x1="6.6" y1="9.6" x2="8.2" y2="9.6" />
      <line class="tx-stroke" x1="11.2" y1="9.6" x2="12.8" y2="9.6" />
      <line class="tx-stroke" x1="15.8" y1="9.6" x2="17.4" y2="9.6" />
      <line class="tx-accent-stroke tx-key-space" x1="7.6" y1="14.4" x2="16.4" y2="14.4" />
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
    motion: '悬停锁梁轻盈向下按扣落锁再柔和回位',
    innerSvg: `
      <path class="tx-stroke tx-lock-shackle" d="M8.0 10.6 V7.8 C8.0 5.6 9.8 3.8 12.0 3.8 C14.2 3.8 16.0 5.6 16.0 7.8 V10.6" />
      <rect class="tx-wash" x="5.0" y="10.6" width="14.0" height="9.6" rx="2.6" />
      <rect class="tx-stroke" x="5.0" y="10.6" width="14.0" height="9.6" rx="2.6" />
      <circle class="tx-accent-fill tx-gear-hub" cx="12.0" cy="15.2" r="1.6" />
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
    motion: '悬停圆环柔光呼吸，主色对勾顺滑一笔勾成',
    innerSvg: `
      <circle class="tx-wash" cx="12" cy="12" r="8.4" />
      <circle class="tx-stroke" cx="12" cy="12" r="8.4" />
      <path class="tx-accent-stroke tx-chk-draw" d="M8.2 12.2 L10.9 14.9 L16.0 9.4" />
    `,
  },
  {
    id: 'info-help',
    category: 'settings-status',
    zh: '帮助与说明',
    en: 'Info / Help',
    zone: '侧栏搜索正则说明 · ? / ℹ',
    prototypeRefs: ['06-1 / 06-2 · 帮助图标 (?)', '02 · Component Library (info circle)'],
    motion: '悬停信息圆点轻盈上弹微亮再柔和归位',
    innerSvg: `
      <circle class="tx-wash" cx="12" cy="12" r="8.4" />
      <circle class="tx-stroke" cx="12" cy="12" r="8.4" />
      <line class="tx-stroke" x1="12" y1="11.4" x2="12" y2="16.2" />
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
];
