// Texzi v0.7.0 Unified Command Palette Dedicated Line Icons (#102-#146)
// Appended to preserve 100% stability of #01-#101 indices across the 6 clean categories.
// Every icon strictly follows Origami Icon Line Edition spec: 24x24 grid, 2..22 active area,
// stroke 1.85, round caps/joins, dynamic <mask> for zero-bleed pure outline, crisp at 16 DIP,
// and every icon has a distinct, unmistakable semantic hover motion (zero faint placeholders).

export const V070_COMMANDS_ICONS = [
  // #102
  {
    id: 'file-open',
    category: 'navigation',
    zh: '打开文件',
    en: 'Open File',
    zone: '统一命令面板 · texzi.file.open · #197',
    prototypeRefs: ['v0.7.0 #197 命令面板专用图标 (texzi.file.open · 16 DIP)'],
    motion: '悬停主色导入箭头明显向右推入折纸文档再回位，右上折角同步微展呼应',
    innerSvg: `
      <defs>
        <mask id="tx-fopenf-mask-__UID__" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="0" y="0" width="24" height="24" fill="#ffffff" />
          <g class="tx-nudge-r">
            <path d="M2.4 13.0 H13.6 V19.6 H2.4 Z" fill="#000000" />
          </g>
        </mask>
      </defs>
      <g mask="url(#tx-fopenf-mask-__UID__)">
        <path class="tx-stroke" d="M7.0 3.0 H14.0 L19.4 8.4 V18.8 C19.4 20.0 18.4 21.0 17.2 21.0 H7.0 C5.8 21.0 4.8 20.0 4.8 18.8 V5.2 C4.8 4.0 5.8 3.0 7.0 3.0 Z" />
        <g class="tx-doc-fold">
          <path class="tx-wash" d="M14.0 3.0 V7.0 C14.0 7.8 14.6 8.4 15.4 8.4 H19.4 Z" />
          <path class="tx-stroke" d="M14.0 3.0 V7.0 C14.0 7.8 14.6 8.4 15.4 8.4 H19.4" />
        </g>
      </g>
      <g class="tx-nudge-r">
        <line class="tx-accent-stroke" x1="3.4" y1="16.2" x2="12.2" y2="16.2" />
        <path class="tx-accent-stroke" d="M9.0 13.2 L12.2 16.2 L9.0 19.2" />
      </g>
    `,
  },
  // #103
  {
    id: 'folder-close',
    category: 'navigation',
    zh: '关闭文件夹',
    en: 'Close Folder',
    zone: '统一命令面板 · texzi.folder.close · #197',
    prototypeRefs: ['v0.7.0 #197 命令面板专用图标 (texzi.folder.close · 16 DIP)'],
    motion: '悬停右下关闭叉号顺时针旋转 90° 同时渐变为警示红，折纸目录主体稳驻清晰',
    innerSvg: `
      <defs>
        <mask id="tx-fclose-mask-__UID__" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="0" y="0" width="24" height="24" fill="#ffffff" />
          <circle cx="17.2" cy="16.8" r="4.8" fill="#000000" />
        </mask>
      </defs>
      <g mask="url(#tx-fclose-mask-__UID__)">
        <path class="tx-wash" d="M3.0 9.6 H21.0 V17.4 C21.0 18.6 20.0 19.6 18.8 19.6 H5.2 C4.0 19.6 3.0 18.6 3.0 17.4 Z" />
        <path class="tx-stroke" d="M3.0 6.6 C3.0 5.4 4.0 4.4 5.2 4.4 H9.1 C9.8 4.4 10.4 4.7 10.8 5.3 L11.9 6.8 H18.8 C20.0 6.8 21.0 7.8 21.0 9.0 V17.4 C21.0 18.6 20.0 19.6 18.8 19.6 H5.2 C4.0 19.6 3.0 18.6 3.0 17.4 Z" />
      </g>
      <g class="tx-fclose-x">
        <line class="tx-accent-stroke tx-danger-stroke" x1="14.8" y1="14.4" x2="19.6" y2="19.2" />
        <line class="tx-accent-stroke tx-danger-stroke" x1="19.6" y1="14.4" x2="14.8" y2="19.2" />
      </g>
    `,
  },
  // #104
  {
    id: 'save-as',
    category: 'settings-status',
    zh: '另存为',
    en: 'Save As',
    zone: '统一命令面板 · texzi.file.saveAs · #197',
    prototypeRefs: ['v0.7.0 #197 命令面板专用图标 (texzi.file.saveAs · 16 DIP)'],
    motion: '悬停右下主色另存笔尖明显落笔书写再回弹，存盘外框稳驻零穿透',
    innerSvg: `
      <defs>
        <mask id="tx-saveas-mask-__UID__" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="0" y="0" width="24" height="24" fill="#ffffff" />
          <g class="tx-sedit-pen">
            <path d="M18.6 11.4 L21.4 14.2 L15.2 20.4 L11.6 21.2 L12.4 17.6 Z" fill="#000000" stroke="#000000" stroke-width="2.2" stroke-linejoin="round" />
          </g>
        </mask>
      </defs>
      <g mask="url(#tx-saveas-mask-__UID__)">
        <path class="tx-stroke" d="M5.2 3.8 H15.4 L19.8 8.2 V18.6 C19.8 19.6 19.0 20.4 18.0 20.4 H5.2 C4.2 20.4 3.4 19.6 3.4 18.6 V5.6 C3.4 4.6 4.2 3.8 5.2 3.8 Z" />
        <rect class="tx-wash" x="6.8" y="13.2" width="9.6" height="7.2" rx="1.2" />
        <rect class="tx-stroke" x="6.8" y="13.2" width="9.6" height="7.2" rx="1.2" />
        <path class="tx-stroke" d="M7.6 3.8 V8.6 H14.4 V3.8" />
      </g>
      <g class="tx-sedit-pen">
        <path class="tx-wash" d="M18.6 12.2 L20.8 14.4 L15.2 20.0 L12.4 20.6 L13.0 17.8 Z" />
        <path class="tx-accent-stroke" d="M18.6 12.2 L20.8 14.4 L15.2 20.0 L12.4 20.6 L13.0 17.8 Z" />
      </g>
    `,
  },
  // #105
  {
    id: 'save-all',
    category: 'settings-status',
    zh: '全部保存',
    en: 'Save All',
    zone: '统一命令面板 · texzi.file.saveAll · #197',
    prototypeRefs: ['v0.7.0 #197 命令面板专用图标 (texzi.file.saveAll · 16 DIP)'],
    motion: '悬停后层折纸存盘背卡清晰向右上方揭开分离，前卡主色槽同步下压落位',
    innerSvg: `
      <g class="tx-stack-peel">
        <path class="tx-stroke" d="M7.4 3.0 H16.2 L20.4 7.2 V16.4 C20.4 17.3 19.7 18.0 18.8 18.0" />
      </g>
      <path class="tx-stroke" d="M5.2 6.0 H13.8 L17.6 9.8 V19.2 C17.6 20.1 16.9 20.8 16.0 20.8 H5.2 C4.3 20.8 3.6 20.1 3.6 19.2 V7.6 C3.6 6.7 4.3 6.0 5.2 6.0 Z" />
      <rect class="tx-wash" x="6.4" y="14.4" width="8.4" height="6.4" rx="1.0" />
      <rect class="tx-stroke" x="6.4" y="14.4" width="8.4" height="6.4" rx="1.0" />
      <path class="tx-accent-stroke tx-save-slot" d="M7.4 6.0 V10.2 H13.0 V6.0" />
    `,
  },
  // #106
  {
    id: 'line-ending',
    category: 'settings-status',
    zh: '转换换行符',
    en: 'Line Ending (CRLF/LF)',
    zone: '统一命令面板 · texzi.file.changeEol · #197',
    prototypeRefs: ['v0.7.0 #197 命令面板专用图标 (texzi.file.changeEol · 16 DIP)'],
    motion: '悬停回车折返箭头沿折线一笔绘出并向左利落推进回弹',
    innerSvg: `
      <rect class="tx-wash" x="3.2" y="4.8" width="17.6" height="14.4" rx="3.0" />
      <rect class="tx-stroke" x="3.2" y="4.8" width="17.6" height="14.4" rx="3.0" />
      <g class="tx-nudge-l">
        <path class="tx-accent-stroke tx-pmd-draw" pathLength="100" d="M16.8 8.4 V11.4 C16.8 12.6 15.8 13.6 14.6 13.6 H7.6" />
        <path class="tx-accent-stroke" d="M10.4 10.8 L7.6 13.6 L10.4 16.4" />
      </g>
    `,
  },
  // #107
  {
    id: 'window-new',
    category: 'shell',
    zh: '新建窗口',
    en: 'New Window',
    zone: '统一命令面板 · texzi.window.new · #197',
    prototypeRefs: ['v0.7.0 #197 命令面板专用图标 (texzi.window.new · 16 DIP)'],
    motion: '悬停窗内主色加号平滑旋转 90° 并轻盈微弹放大，折纸窗框稳驻清晰',
    innerSvg: `
      <clipPath id="tx-wnew-clip-__UID__"><rect x="3.0" y="4.0" width="18.0" height="16.0" rx="2.8" /></clipPath>
      <g clip-path="url(#tx-wnew-clip-__UID__)">
        <rect class="tx-wash" x="3.0" y="4.0" width="18.0" height="4.8" />
      </g>
      <rect class="tx-stroke" x="3.0" y="4.0" width="18.0" height="16.0" rx="2.8" />
      <line class="tx-stroke" x1="3.4" y1="8.8" x2="20.6" y2="8.8" />
      <g class="tx-wnew-plus">
        <line class="tx-accent-stroke" x1="12.0" y1="11.6" x2="12.0" y2="17.2" />
        <line class="tx-accent-stroke" x1="9.2" y1="14.4" x2="14.8" y2="14.4" />
      </g>
    `,
  },
  // #108
  {
    id: 'paste-plain',
    category: 'table-toolbox',
    zh: '原样粘贴文本',
    en: 'Paste Plain Text',
    zone: '统一命令面板 · texzi.edit.pastePlain · #197',
    prototypeRefs: ['v0.7.0 #197 命令面板专用图标 (texzi.edit.pastePlain · 16 DIP)'],
    motion: '悬停剪贴板内纯文本 T 字标先横后竖一气呵成清晰绘出',
    innerSvg: `
      <rect class="tx-wash" x="5.0" y="5.4" width="14.0" height="15.2" rx="2.4" />
      <rect class="tx-stroke" x="5.0" y="5.4" width="14.0" height="15.2" rx="2.4" />
      <rect class="tx-stroke" x="8.6" y="3.2" width="6.8" height="3.8" rx="1.2" />
      <line class="tx-accent-stroke tx-draw-1" pathLength="100" x1="8.6" y1="11.0" x2="15.4" y2="11.0" />
      <line class="tx-accent-stroke tx-draw-2" pathLength="100" x1="12.0" y1="11.0" x2="12.0" y2="17.2" />
    `,
  },
  // #109
  {
    id: 'indent-increase',
    category: 'table-toolbox',
    zh: '增加缩进',
    en: 'Increase Indent',
    zone: '统一命令面板 · texzi.edit.indent · #197',
    prototypeRefs: ['v0.7.0 #197 命令面板专用图标 (texzi.edit.indent · 16 DIP)'],
    motion: '悬停左侧主色右箭头连同中段缩进段落行明显向右推进再归位',
    innerSvg: `
      <line class="tx-stroke" x1="4.0" y1="5.6" x2="20.0" y2="5.6" />
      <g class="tx-indent-r">
        <rect class="tx-wash" x="10.2" y="8.8" width="10.0" height="6.4" rx="1.6" />
        <line class="tx-stroke" x1="11.2" y1="10.2" x2="19.4" y2="10.2" />
        <line class="tx-stroke" x1="11.2" y1="14.0" x2="19.4" y2="14.0" />
      </g>
      <line class="tx-stroke" x1="4.0" y1="18.4" x2="20.0" y2="18.4" />
      <g class="tx-nudge-r">
        <path class="tx-accent-stroke" d="M4.2 9.2 L7.6 12.1 L4.2 15.0" />
      </g>
    `,
  },
  // #110
  {
    id: 'indent-decrease',
    category: 'table-toolbox',
    zh: '减少缩进',
    en: 'Decrease Indent',
    zone: '统一命令面板 · texzi.edit.outdent · #197',
    prototypeRefs: ['v0.7.0 #197 命令面板专用图标 (texzi.edit.outdent · 16 DIP)'],
    motion: '悬停左侧主色左箭头连同中段缩进段落行明显向左拉回再归位',
    innerSvg: `
      <line class="tx-stroke" x1="4.0" y1="5.6" x2="20.0" y2="5.6" />
      <g class="tx-indent-l">
        <rect class="tx-wash" x="10.2" y="8.8" width="10.0" height="6.4" rx="1.6" />
        <line class="tx-stroke" x1="11.2" y1="10.2" x2="19.4" y2="10.2" />
        <line class="tx-stroke" x1="11.2" y1="14.0" x2="19.4" y2="14.0" />
      </g>
      <line class="tx-stroke" x1="4.0" y1="18.4" x2="20.0" y2="18.4" />
      <g class="tx-nudge-l">
        <path class="tx-accent-stroke" d="M7.6 9.2 L4.2 12.1 L7.6 15.0" />
      </g>
    `,
  },
  // #111
  {
    id: 'move-line-up',
    category: 'table-toolbox',
    zh: '上移行 / 块',
    en: 'Move Line / Block Up',
    zone: '统一命令面板 · texzi.edit.moveLineUp / texzi.markdown.moveBlockUp · #197',
    prototypeRefs: ['v0.7.0 #197 命令面板专用图标（行/块垂直上移共享组 · 16 DIP）'],
    motion: '悬停上移箭头与首行高亮条明显上浮换位，邻行同步微降让位',
    innerSvg: `
      <g class="tx-nudge-u">
        <rect class="tx-wash" x="10.6" y="4.8" width="9.8" height="4.4" rx="1.6" />
        <line class="tx-accent-stroke" x1="6.4" y1="17.8" x2="6.4" y2="6.2" />
        <path class="tx-accent-stroke" d="M3.6 9.0 L6.4 6.2 L9.2 9.0" />
        <line class="tx-accent-stroke" x1="11.8" y1="7.0" x2="19.6" y2="7.0" />
      </g>
      <line class="tx-stroke tx-yield-d" x1="11.8" y1="12.0" x2="19.6" y2="12.0" />
      <line class="tx-stroke" x1="11.8" y1="17.0" x2="17.4" y2="17.0" />
    `,
  },
  // #112
  {
    id: 'move-line-down',
    category: 'table-toolbox',
    zh: '下移行 / 块',
    en: 'Move Line / Block Down',
    zone: '统一命令面板 · texzi.edit.moveLineDown / texzi.markdown.moveBlockDown · #197',
    prototypeRefs: ['v0.7.0 #197 命令面板专用图标（行/块垂直下移共享组 · 16 DIP）'],
    motion: '悬停下移箭头与末行高亮条明显下探换位，邻行同步微升让位',
    innerSvg: `
      <line class="tx-stroke" x1="11.8" y1="7.0" x2="19.6" y2="7.0" />
      <line class="tx-stroke tx-yield-u" x1="11.8" y1="12.0" x2="19.6" y2="12.0" />
      <g class="tx-nudge-d">
        <rect class="tx-wash" x="10.6" y="14.8" width="9.8" height="4.4" rx="1.6" />
        <line class="tx-accent-stroke" x1="6.4" y1="6.2" x2="6.4" y2="17.8" />
        <path class="tx-accent-stroke" d="M3.6 15.0 L6.4 17.8 L9.2 15.0" />
        <line class="tx-accent-stroke" x1="11.8" y1="17.0" x2="19.6" y2="17.0" />
      </g>
    `,
  },
  // #113
  {
    id: 'duplicate-line-up',
    category: 'table-toolbox',
    zh: '向上复制行',
    en: 'Duplicate Line Up',
    zone: '统一命令面板 · texzi.edit.copyLineUp · #197',
    prototypeRefs: ['v0.7.0 #197 命令面板专用图标 (texzi.edit.copyLineUp · 16 DIP)'],
    motion: '悬停上方副本行卡与向上箭头清晰向上弹出分离再落稳',
    innerSvg: `
      <g class="tx-dup-u">
        <rect class="tx-wash" x="10.4" y="4.8" width="9.8" height="5.4" rx="1.6" />
        <rect class="tx-accent-stroke" x="10.4" y="4.8" width="9.8" height="5.4" rx="1.6" />
      </g>
      <rect class="tx-stroke" x="10.4" y="13.8" width="9.8" height="5.4" rx="1.6" />
      <g class="tx-nudge-u">
        <path class="tx-accent-stroke" d="M3.8 11.4 L6.4 8.6 L9.0 11.4" />
        <line class="tx-accent-stroke" x1="6.4" y1="8.8" x2="6.4" y2="16.2" />
      </g>
    `,
  },
  // #114
  {
    id: 'duplicate-line-down',
    category: 'table-toolbox',
    zh: '向下复制行',
    en: 'Duplicate Line Down',
    zone: '统一命令面板 · texzi.edit.copyLineDown · #197',
    prototypeRefs: ['v0.7.0 #197 命令面板专用图标 (texzi.edit.copyLineDown · 16 DIP)'],
    motion: '悬停下方副本行卡与向下箭头清晰向下弹出落位再归稳',
    innerSvg: `
      <rect class="tx-stroke" x="10.4" y="4.8" width="9.8" height="5.4" rx="1.6" />
      <g class="tx-dup-d">
        <rect class="tx-wash" x="10.4" y="13.8" width="9.8" height="5.4" rx="1.6" />
        <rect class="tx-accent-stroke" x="10.4" y="13.8" width="9.8" height="5.4" rx="1.6" />
      </g>
      <g class="tx-nudge-d">
        <path class="tx-accent-stroke" d="M3.8 12.6 L6.4 15.4 L9.0 12.6" />
        <line class="tx-accent-stroke" x1="6.4" y1="7.8" x2="6.4" y2="15.2" />
      </g>
    `,
  },
  // #115
  {
    id: 'delete-line',
    category: 'table-toolbox',
    zh: '删除整行',
    en: 'Delete Line',
    zone: '统一命令面板 · texzi.edit.deleteLine · #197',
    prototypeRefs: ['v0.7.0 #197 命令面板专用图标 (texzi.edit.deleteLine · 16 DIP · 区别于表格 #60 row-delete)'],
    motion: '悬停中段目标行自左向右擦除同时右侧叉号旋转 90° 并渐变为警示红',
    innerSvg: `
      <rect class="tx-wash tx-tcls-wash" x="3.4" y="9.8" width="10.2" height="4.4" rx="1.6" />
      <line class="tx-stroke" x1="4.0" y1="6.4" x2="17.6" y2="6.4" />
      <line class="tx-accent-stroke tx-delline-bar" pathLength="100" x1="4.0" y1="12.0" x2="12.6" y2="12.0" />
      <line class="tx-stroke" x1="4.0" y1="17.6" x2="15.6" y2="17.6" />
      <g class="tx-delline-x">
        <line class="tx-accent-stroke tx-danger-stroke" x1="15.4" y1="9.6" x2="20.2" y2="14.4" />
        <line class="tx-accent-stroke tx-danger-stroke" x1="20.2" y1="9.6" x2="15.4" y2="14.4" />
      </g>
    `,
  },
  // #116
  {
    id: 'insert-line-above',
    category: 'table-toolbox',
    zh: '在上方插入行',
    en: 'Insert Line Above',
    zone: '统一命令面板 · texzi.edit.insertLineAbove · #197',
    prototypeRefs: ['v0.7.0 #197 命令面板专用图标 (texzi.edit.insertLineAbove · 16 DIP · 区别于表格 #58 row-insert-above)'],
    motion: '悬停上方加号顺时针旋转 90° 且新行自左向右绘出，下方旧行同步微降让位',
    innerSvg: `
      <rect class="tx-wash" x="10.2" y="4.8" width="10.2" height="4.4" rx="1.6" />
      <g class="tx-ins-plus-u">
        <line class="tx-accent-stroke" x1="6.4" y1="4.6" x2="6.4" y2="9.4" />
        <line class="tx-accent-stroke" x1="4.0" y1="7.0" x2="8.8" y2="7.0" />
      </g>
      <line class="tx-accent-stroke tx-pmd-draw" pathLength="100" x1="11.6" y1="7.0" x2="19.6" y2="7.0" />
      <g class="tx-yield-d">
        <line class="tx-stroke" x1="4.2" y1="13.2" x2="19.6" y2="13.2" />
        <line class="tx-stroke" x1="4.2" y1="18.0" x2="16.4" y2="18.0" />
      </g>
    `,
  },
  // #117
  {
    id: 'insert-line-below',
    category: 'table-toolbox',
    zh: '在下方插入行',
    en: 'Insert Line Below',
    zone: '统一命令面板 · texzi.edit.insertLineBelow · #197',
    prototypeRefs: ['v0.7.0 #197 命令面板专用图标 (texzi.edit.insertLineBelow · 16 DIP · 区别于表格 #59 row-insert-below)'],
    motion: '悬停下方加号顺时针旋转 90° 且新行自左向右绘出，上方旧行同步微升让位',
    innerSvg: `
      <rect class="tx-wash" x="10.2" y="14.8" width="10.2" height="4.4" rx="1.6" />
      <g class="tx-yield-u">
        <line class="tx-stroke" x1="4.2" y1="6.0" x2="19.6" y2="6.0" />
        <line class="tx-stroke" x1="4.2" y1="10.8" x2="16.4" y2="10.8" />
      </g>
      <g class="tx-ins-plus-d">
        <line class="tx-accent-stroke" x1="6.4" y1="14.6" x2="6.4" y2="19.4" />
        <line class="tx-accent-stroke" x1="4.0" y1="17.0" x2="8.8" y2="17.0" />
      </g>
      <line class="tx-accent-stroke tx-pmd-draw" pathLength="100" x1="11.6" y1="17.0" x2="19.6" y2="17.0" />
    `,
  },
  // #118
  {
    id: 'select-line',
    category: 'table-toolbox',
    zh: '选择当前行',
    en: 'Select Line',
    zone: '统一命令面板 · texzi.selection.line · #197',
    prototypeRefs: ['v0.7.0 #197 命令面板专用图标 (texzi.selection.line · 16 DIP)'],
    motion: '悬停中段选中高亮框自左向右扫选展开，行内主色线条同步绘出',
    innerSvg: `
      <line class="tx-stroke" x1="4.4" y1="5.6" x2="16.8" y2="5.6" />
      <g class="tx-sel-sweep">
        <rect class="tx-wash" x="3.2" y="9.0" width="17.6" height="6.0" rx="2.0" />
        <rect class="tx-accent-stroke" x="3.2" y="9.0" width="17.6" height="6.0" rx="2.0" />
      </g>
      <line class="tx-accent-stroke tx-pmd-draw" pathLength="100" x1="6.2" y1="12.0" x2="17.8" y2="12.0" />
      <line class="tx-stroke" x1="4.4" y1="18.4" x2="14.8" y2="18.4" />
    `,
  },
  // #119
  {
    id: 'zoom-in',
    category: 'search',
    zh: '放大正文',
    en: 'Zoom In',
    zone: '统一命令面板 · texzi.view.pageZoomIn · #197',
    prototypeRefs: ['v0.7.0 #197 命令面板专用图标 (texzi.view.pageZoomIn · 16 DIP)'],
    motion: '悬停放大镜明显放大弹起，镜内主色加号同步顺时针旋转 90°',
    innerSvg: `
      <g class="tx-zoom-in-pop">
        <circle class="tx-wash" cx="10.6" cy="10.6" r="6.8" />
        <circle class="tx-stroke" cx="10.6" cy="10.6" r="6.8" />
        <line class="tx-stroke" x1="15.6" y1="15.6" x2="20.4" y2="20.4" />
        <g class="tx-zoom-plus">
          <line class="tx-accent-stroke" x1="10.6" y1="7.8" x2="10.6" y2="13.4" />
          <line class="tx-accent-stroke" x1="7.8" y1="10.6" x2="13.4" y2="10.6" />
        </g>
      </g>
    `,
  },
  // #120
  {
    id: 'zoom-out',
    category: 'search',
    zh: '缩小正文',
    en: 'Zoom Out',
    zone: '统一命令面板 · texzi.view.pageZoomOut · #197',
    prototypeRefs: ['v0.7.0 #197 命令面板专用图标 (texzi.view.pageZoomOut · 16 DIP)'],
    motion: '悬停镜片清晰向内微缩回弹，直观呼应缩小正文',
    innerSvg: `
      <g class="tx-zoom-out-pop">
        <circle class="tx-wash" cx="10.6" cy="10.6" r="6.8" />
        <circle class="tx-stroke" cx="10.6" cy="10.6" r="6.8" />
        <line class="tx-stroke" x1="15.6" y1="15.6" x2="20.4" y2="20.4" />
        <line class="tx-accent-stroke" x1="7.8" y1="10.6" x2="13.4" y2="10.6" />
      </g>
    `,
  },
  // #121
  {
    id: 'zoom-reset',
    category: 'search',
    zh: '恢复正文缩放',
    en: 'Reset Zoom',
    zone: '统一命令面板 · texzi.view.pageZoomReset · #197',
    prototypeRefs: ['v0.7.0 #197 命令面板专用图标 (texzi.view.pageZoomReset · 16 DIP)'],
    motion: '悬停镜内 100% 归位圆环由外向内清晰回弹定格，镜身同步复位',
    innerSvg: `
      <g class="tx-zoom-reset-lens">
        <circle class="tx-wash" cx="10.6" cy="10.6" r="6.8" />
        <circle class="tx-stroke" cx="10.6" cy="10.6" r="6.8" />
        <line class="tx-stroke" x1="15.6" y1="15.6" x2="20.4" y2="20.4" />
        <circle class="tx-accent-stroke tx-zoom-reset-ring" cx="10.6" cy="10.6" r="2.4" />
      </g>
    `,
  },
  // #122
  {
    id: 'cursor-add-above',
    category: 'table-toolbox',
    zh: '在上方添加光标',
    en: 'Add Cursor Above',
    zone: '统一命令面板 · texzi.multicursor.above · #197',
    prototypeRefs: ['v0.7.0 #197 命令面板专用图标 (texzi.multicursor.above · 16 DIP)'],
    motion: '悬停上方新增主色 I 形光标与上折角清晰向上弹出显现再归位',
    innerSvg: `
      <g class="tx-cur-pop-u">
        <rect class="tx-wash" x="11.6" y="4.2" width="8.6" height="6.2" rx="1.6" />
        <line class="tx-accent-stroke" x1="8.0" y1="4.4" x2="8.0" y2="10.6" />
        <line class="tx-accent-stroke" x1="6.4" y1="4.4" x2="9.6" y2="4.4" />
        <line class="tx-accent-stroke" x1="6.4" y1="10.6" x2="9.6" y2="10.6" />
        <path class="tx-accent-stroke" d="M13.8 8.4 L16.2 6.0 L18.6 8.4" />
      </g>
      <line class="tx-stroke" x1="8.0" y1="13.6" x2="8.0" y2="19.6" />
      <line class="tx-stroke" x1="6.4" y1="13.6" x2="9.6" y2="13.6" />
      <line class="tx-stroke" x1="6.4" y1="19.6" x2="9.6" y2="19.6" />
      <line class="tx-stroke" x1="13.0" y1="16.6" x2="19.4" y2="16.6" />
    `,
  },
  // #123
  {
    id: 'cursor-add-below',
    category: 'table-toolbox',
    zh: '在下方添加光标',
    en: 'Add Cursor Below',
    zone: '统一命令面板 · texzi.multicursor.below · #197',
    prototypeRefs: ['v0.7.0 #197 命令面板专用图标 (texzi.multicursor.below · 16 DIP)'],
    motion: '悬停下方新增主色 I 形光标与下折角清晰向下弹出显现再归位',
    innerSvg: `
      <line class="tx-stroke" x1="8.0" y1="4.4" x2="8.0" y2="10.4" />
      <line class="tx-stroke" x1="6.4" y1="4.4" x2="9.6" y2="4.4" />
      <line class="tx-stroke" x1="6.4" y1="10.4" x2="9.6" y2="10.4" />
      <line class="tx-stroke" x1="13.0" y1="7.4" x2="19.4" y2="7.4" />
      <g class="tx-cur-pop-d">
        <rect class="tx-wash" x="11.6" y="13.6" width="8.6" height="6.2" rx="1.6" />
        <line class="tx-accent-stroke" x1="8.0" y1="13.4" x2="8.0" y2="19.6" />
        <line class="tx-accent-stroke" x1="6.4" y1="13.4" x2="9.6" y2="13.4" />
        <line class="tx-accent-stroke" x1="6.4" y1="19.6" x2="9.6" y2="19.6" />
        <path class="tx-accent-stroke" d="M13.8 15.6 L16.2 18.0 L18.6 15.6" />
      </g>
    `,
  },
  // #124
  {
    id: 'match-add-next',
    category: 'search',
    zh: '选择下一个相同内容',
    en: 'Add Next Occurrence',
    zone: '统一命令面板 · texzi.multicursor.addNext · #197',
    prototypeRefs: ['v0.7.0 #197 命令面板专用图标 (texzi.multicursor.addNext · 16 DIP)'],
    motion: '悬停下方新增匹配词囊自左向右扫选弹出，右侧加号同步旋转 90°',
    innerSvg: `
      <rect class="tx-stroke" x="3.6" y="5.0" width="9.8" height="5.2" rx="1.8" />
      <g class="tx-sel-sweep">
        <rect class="tx-wash" x="3.6" y="13.8" width="9.8" height="5.2" rx="1.8" />
        <rect class="tx-accent-stroke" x="3.6" y="13.8" width="9.8" height="5.2" rx="1.8" />
      </g>
      <g class="tx-mnext-plus">
        <line class="tx-accent-stroke" x1="18.0" y1="13.6" x2="18.0" y2="19.2" />
        <line class="tx-accent-stroke" x1="15.2" y1="16.4" x2="20.8" y2="16.4" />
      </g>
      <line class="tx-stroke" x1="16.4" y1="7.6" x2="20.4" y2="7.6" />
    `,
  },
  // #125
  {
    id: 'match-select-all',
    category: 'search',
    zh: '选中全部相同匹配',
    en: 'Select All Matches',
    zone: '统一命令面板 · texzi.multicursor.selectAllOccurrences / texzi.find.selectAllMatches · #197',
    prototypeRefs: ['v0.7.0 #197 命令面板专用图标（全部相同匹配多选共享组 · 16 DIP）'],
    motion: '悬停三枚交错匹配词囊自上而下依次接力弹亮选中',
    innerSvg: `
      <g class="tx-mall-1">
        <rect class="tx-wash" x="3.6" y="4.2" width="9.2" height="4.2" rx="1.5" />
        <rect class="tx-accent-stroke" x="3.6" y="4.2" width="9.2" height="4.2" rx="1.5" />
      </g>
      <g class="tx-mall-2">
        <rect class="tx-wash" x="11.2" y="9.9" width="9.2" height="4.2" rx="1.5" />
        <rect class="tx-accent-stroke" x="11.2" y="9.9" width="9.2" height="4.2" rx="1.5" />
      </g>
      <g class="tx-mall-3">
        <rect class="tx-wash" x="3.6" y="15.6" width="9.2" height="4.2" rx="1.5" />
        <rect class="tx-accent-stroke" x="3.6" y="15.6" width="9.2" height="4.2" rx="1.5" />
      </g>
      <line class="tx-stroke" x1="15.4" y1="6.3" x2="20.2" y2="6.3" />
      <line class="tx-stroke" x1="3.8" y1="12.0" x2="8.4" y2="12.0" />
      <line class="tx-stroke" x1="15.4" y1="17.7" x2="20.2" y2="17.7" />
    `,
  },
  // #126
  {
    id: 'cursor-undo',
    category: 'table-toolbox',
    zh: '撤销光标操作',
    en: 'Undo Cursor Operation',
    zone: '统一命令面板 · texzi.multicursor.undo · #197',
    prototypeRefs: ['v0.7.0 #197 命令面板专用图标 (texzi.multicursor.undo · 16 DIP)'],
    motion: '悬停右侧光标回溯弧逆时针利落摆动回撤，直观表达撤销选区',
    innerSvg: `
      <rect class="tx-wash" x="4.0" y="5.0" width="5.2" height="14.0" rx="2.0" />
      <line class="tx-stroke" x1="6.6" y1="5.0" x2="6.6" y2="19.0" />
      <line class="tx-stroke" x1="4.6" y1="5.0" x2="8.6" y2="5.0" />
      <line class="tx-stroke" x1="4.6" y1="19.0" x2="8.6" y2="19.0" />
      <g class="tx-cundo-rock">
        <path class="tx-accent-stroke" d="M12.2 10.6 H16.4 C18.4 10.6 20.0 12.2 20.0 14.2 C20.0 16.2 18.4 17.8 16.4 17.8 H13.0" />
        <path class="tx-accent-stroke" d="M14.8 8.0 L12.0 10.6 L14.8 13.2" />
      </g>
    `,
  },
  // #127
  {
    id: 'cursor-clear',
    category: 'table-toolbox',
    zh: '清除额外选区',
    en: 'Clear Extra Cursors',
    zone: '统一命令面板 · texzi.multicursor.clear · #197',
    prototypeRefs: ['v0.7.0 #197 命令面板专用图标 (texzi.multicursor.clear · 16 DIP)'],
    motion: '悬停右侧清除叉号顺时针旋转 90° 同时渐变为警示红，左侧主光标稳驻',
    innerSvg: `
      <rect class="tx-wash" x="4.0" y="5.0" width="5.2" height="14.0" rx="2.0" />
      <line class="tx-stroke" x1="6.6" y1="5.0" x2="6.6" y2="19.0" />
      <line class="tx-stroke" x1="4.6" y1="5.0" x2="8.6" y2="5.0" />
      <line class="tx-stroke" x1="4.6" y1="19.0" x2="8.6" y2="19.0" />
      <g class="tx-cclear-x">
        <line class="tx-accent-stroke tx-danger-stroke" x1="13.4" y1="9.2" x2="19.0" y2="14.8" />
        <line class="tx-accent-stroke tx-danger-stroke" x1="19.0" y1="9.2" x2="13.4" y2="14.8" />
      </g>
    `,
  },
  // #128
  {
    id: 'tab-close',
    category: 'navigation',
    zh: '关闭标签',
    en: 'Close Tab',
    zone: '统一命令面板 · texzi.tab.close · #197',
    prototypeRefs: ['v0.7.0 #197 命令面板专用图标 (texzi.tab.close · 16 DIP · 区别于查找关闭 #21 close)'],
    motion: '悬停标签内关闭叉号绕中心顺滑旋转 90° 同时渐变为警示红（双色/纯线性同步生效）',
    innerSvg: `
      <path class="tx-wash tx-tcls-wash" d="M3.2 17.6 V8.6 C3.2 7.2 4.3 6.2 5.6 6.2 H14.8 C16.0 6.2 17.0 7.1 17.3 8.3 L18.6 13.0 H20.8 V17.6 Z" />
      <path class="tx-stroke" d="M3.2 17.6 V8.6 C3.2 7.2 4.3 6.2 5.6 6.2 H14.8 C16.0 6.2 17.0 7.1 17.3 8.3 L18.6 13.0 H20.8" />
      <line class="tx-stroke" x1="3.2" y1="17.6" x2="20.8" y2="17.6" />
      <g class="tx-tcls-x">
        <line class="tx-accent-stroke tx-danger-stroke" x1="8.4" y1="10.0" x2="12.8" y2="14.4" />
        <line class="tx-accent-stroke tx-danger-stroke" x1="12.8" y1="10.0" x2="8.4" y2="14.4" />
      </g>
    `,
  },
  // #129
  {
    id: 'search-folder',
    category: 'search',
    zh: '在文件夹中查找',
    en: 'Find in Folder',
    zone: '统一命令面板 · texzi.find.inFolder · #197',
    prototypeRefs: ['v0.7.0 #197 命令面板专用图标 (texzi.find.inFolder · 16 DIP)'],
    motion: '悬停右下主色放大镜明显放大并向目录内侧斜向探查再回位（动态遮罩同步随动零穿透）',
    innerSvg: `
      <defs>
        <mask id="tx-sfold-mask-__UID__" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="0" y="0" width="24" height="24" fill="#ffffff" />
          <g class="tx-sfold-lens">
            <circle cx="15.8" cy="15.8" r="5.0" fill="#000000" />
            <line x1="18.6" y1="18.6" x2="21.4" y2="21.4" stroke="#000000" stroke-width="3.6" stroke-linecap="round" />
          </g>
        </mask>
      </defs>
      <g mask="url(#tx-sfold-mask-__UID__)">
        <path class="tx-wash" d="M3.0 9.6 H20.6 V17.2 C20.6 18.4 19.6 19.4 18.4 19.4 H5.2 C4.0 19.4 3.0 18.4 3.0 17.2 Z" />
        <path class="tx-stroke" d="M3.0 6.6 C3.0 5.4 4.0 4.4 5.2 4.4 H9.0 C9.7 4.4 10.3 4.7 10.7 5.3 L11.8 6.8 H18.4 C19.6 6.8 20.6 7.8 20.6 9.0 V17.2 C20.6 18.4 19.6 19.4 18.4 19.4 H5.2 C4.0 19.4 3.0 18.4 3.0 17.2 Z" />
      </g>
      <g class="tx-sfold-lens">
        <circle class="tx-wash" cx="15.8" cy="15.8" r="3.4" />
        <circle class="tx-accent-stroke" cx="15.8" cy="15.8" r="3.4" />
        <line class="tx-accent-stroke" x1="18.4" y1="18.4" x2="20.8" y2="20.8" />
      </g>
    `,
  },
  // #130
  {
    id: 'tab-reopen',
    category: 'navigation',
    zh: '重新打开已关闭标签',
    en: 'Reopen Closed Tab',
    zone: '统一命令面板 · texzi.tab.reopenClosed · #197',
    prototypeRefs: ['v0.7.0 #197 命令面板专用图标 (texzi.tab.reopenClosed · 16 DIP)'],
    motion: '悬停上方逆时针唤回弧利落回甩，下方折纸标签同步上浮弹出',
    innerSvg: `
      <g class="tx-tab-rise">
        <path class="tx-wash" d="M3.2 18.2 V11.4 C3.2 10.2 4.2 9.2 5.4 9.2 H15.4 C16.5 9.2 17.4 10.0 17.7 11.1 L18.6 14.4 H20.8 V18.2 Z" />
        <path class="tx-stroke" d="M3.2 18.2 V11.4 C3.2 10.2 4.2 9.2 5.4 9.2 H15.4 C16.5 9.2 17.4 10.0 17.7 11.1 L18.6 14.4 H20.8" />
      </g>
      <line class="tx-stroke" x1="3.2" y1="18.2" x2="20.8" y2="18.2" />
      <g class="tx-treopen-arc">
        <path class="tx-accent-stroke" d="M10.4 5.4 H15.2 C17.0 5.4 18.4 6.8 18.4 8.4" />
        <path class="tx-accent-stroke" d="M12.6 3.4 L10.2 5.4 L12.6 7.4" />
      </g>
    `,
  },
  // #131
  {
    id: 'tab-next',
    category: 'navigation',
    zh: '下一个标签',
    en: 'Next Tab',
    zone: '统一命令面板 · texzi.tab.next · #197',
    prototypeRefs: ['v0.7.0 #197 命令面板专用图标 (texzi.tab.next · 16 DIP)'],
    motion: '悬停主色右切换箭头明显右推，顶部标签高亮同步向右侧标签切换',
    innerSvg: `
      <clipPath id="tx-tnext-clip-__UID__"><rect x="3.2" y="4.6" width="17.6" height="4.8" rx="1.6" /></clipPath>
      <g clip-path="url(#tx-tnext-clip-__UID__)">
        <rect class="tx-wash tx-tab-slide-r" x="3.2" y="4.6" width="9.0" height="4.8" />
      </g>
      <rect class="tx-stroke" x="3.2" y="4.6" width="17.6" height="14.8" rx="2.6" />
      <line class="tx-stroke" x1="3.6" y1="9.4" x2="20.4" y2="9.4" />
      <line class="tx-stroke" x1="11.2" y1="5.0" x2="11.2" y2="9.2" />
      <g class="tx-nudge-r">
        <line class="tx-accent-stroke" x1="7.8" y1="14.4" x2="16.0" y2="14.4" />
        <path class="tx-accent-stroke" d="M13.2 11.8 L16.0 14.4 L13.2 17.0" />
      </g>
    `,
  },
  // #132
  {
    id: 'tab-prev',
    category: 'navigation',
    zh: '上一个标签',
    en: 'Previous Tab',
    zone: '统一命令面板 · texzi.tab.previous · #197',
    prototypeRefs: ['v0.7.0 #197 命令面板专用图标 (texzi.tab.previous · 16 DIP)'],
    motion: '悬停主色左切换箭头明显左推，顶部标签高亮同步向左侧标签切换',
    innerSvg: `
      <clipPath id="tx-tprev-clip-__UID__"><rect x="3.2" y="4.6" width="17.6" height="4.8" rx="1.6" /></clipPath>
      <g clip-path="url(#tx-tprev-clip-__UID__)">
        <rect class="tx-wash tx-tab-slide-l" x="11.8" y="4.6" width="9.0" height="4.8" />
      </g>
      <rect class="tx-stroke" x="3.2" y="4.6" width="17.6" height="14.8" rx="2.6" />
      <line class="tx-stroke" x1="3.6" y1="9.4" x2="20.4" y2="9.4" />
      <line class="tx-stroke" x1="12.8" y1="5.0" x2="12.8" y2="9.2" />
      <g class="tx-nudge-l">
        <line class="tx-accent-stroke" x1="16.2" y1="14.4" x2="8.0" y2="14.4" />
        <path class="tx-accent-stroke" d="M10.8 11.8 L8.0 14.4 L10.8 17.0" />
      </g>
    `,
  },
  // #133
  {
    id: 'group-focus',
    category: 'shell',
    zh: '聚焦编辑组',
    en: 'Focus Editor Group',
    zone: '统一命令面板 · texzi.group.focusIndex · #197',
    prototypeRefs: ['v0.7.0 #197 命令面板专用图标 (texzi.group.focusIndex · 16 DIP)'],
    motion: '悬停右侧编辑组焦点圆环先外张再收紧锁定，中心焦点圆点同步弹出点亮',
    innerSvg: `
      <clipPath id="tx-gfocus-clip-__UID__"><rect x="3.0" y="4.2" width="18.0" height="15.6" rx="2.8" /></clipPath>
      <g clip-path="url(#tx-gfocus-clip-__UID__)">
        <rect class="tx-wash tx-gfocus-wash" x="11.4" y="4.2" width="9.6" height="15.6" />
      </g>
      <rect class="tx-stroke" x="3.0" y="4.2" width="18.0" height="15.6" rx="2.8" />
      <line class="tx-stroke" x1="11.4" y1="4.6" x2="11.4" y2="19.4" />
      <circle class="tx-accent-stroke tx-gfocus-ring" cx="16.2" cy="12.0" r="2.35" />
      <circle class="tx-accent-fill tx-gfocus-dot" cx="16.2" cy="12.0" r="1.05" />
    `,
  },
  // #134
  {
    id: 'group-merge',
    category: 'shell',
    zh: '合并为单一编辑组',
    en: 'Join All Groups',
    zone: '统一命令面板 · texzi.group.joinAll · #197',
    prototypeRefs: ['v0.7.0 #197 命令面板专用图标 (texzi.group.joinAll · 16 DIP)'],
    motion: '悬停左右两枚对向折角同步大幅向中心轴夹紧靠拢，中缝收隐再舒展归位',
    innerSvg: `
      <rect class="tx-wash" x="3.0" y="4.2" width="18.0" height="15.6" rx="2.8" />
      <rect class="tx-stroke" x="3.0" y="4.2" width="18.0" height="15.6" rx="2.8" />
      <path class="tx-accent-stroke tx-gmerge-l" d="M6.4 9.4 L9.2 12.0 L6.4 14.6" />
      <path class="tx-accent-stroke tx-gmerge-r" d="M17.6 9.4 L14.8 12.0 L17.6 14.6" />
      <line class="tx-accent-stroke tx-gmerge-mid" x1="12.0" y1="8.2" x2="12.0" y2="15.8" />
    `,
  },
  // #135
  {
    id: 'zen-exit',
    category: 'shell',
    zh: '退出禅模式',
    en: 'Exit Zen Mode',
    zone: '统一命令面板 · texzi.view.exitZen · #197',
    prototypeRefs: ['v0.7.0 #197 命令面板专用图标 (texzi.view.exitZen · 16 DIP · 与 #05 zen-focus 反向呼应)'],
    motion: '悬停四角向内折角清晰沿对角线向中心收拢，中心焦点同步微缩回弹',
    innerSvg: `
      <rect class="tx-wash" x="7.8" y="7.8" width="8.4" height="8.4" rx="2.0" />
      <path class="tx-stroke tx-zexit-tl" d="M4.2 8.8 H7.2 C8.1 8.8 8.8 8.1 8.8 7.2 V4.2" />
      <path class="tx-stroke tx-zexit-tr" d="M19.8 8.8 H16.8 C15.9 8.8 15.2 8.1 15.2 7.2 V4.2" />
      <path class="tx-stroke tx-zexit-bl" d="M4.2 15.2 H7.2 C8.1 15.2 8.8 15.9 8.8 16.8 V19.8" />
      <path class="tx-stroke tx-zexit-br" d="M19.8 15.2 H16.8 C15.9 15.2 15.2 15.9 15.2 16.8 V19.8" />
      <circle class="tx-accent-fill tx-zexit-dot" cx="12.0" cy="12.0" r="1.6" />
    `,
  },
  // #136
  {
    id: 'fullscreen',
    category: 'shell',
    zh: '切换全屏',
    en: 'Toggle Fullscreen',
    zone: '统一命令面板 · texzi.view.toggleFullScreen · #197',
    prototypeRefs: ['v0.7.0 #197 命令面板专用图标 (texzi.view.toggleFullScreen · 16 DIP)'],
    motion: '悬停右上与左下两枚对角展开箭头同步向外角清晰迸展再归位',
    innerSvg: `
      <rect class="tx-wash tx-fs-wash" x="6.4" y="6.4" width="11.2" height="11.2" rx="2.4" />
      <g class="tx-fs-ur">
        <path class="tx-accent-stroke" d="M14.4 4.2 H19.8 V9.6" />
        <line class="tx-accent-stroke" x1="19.4" y1="4.6" x2="14.0" y2="10.0" />
      </g>
      <g class="tx-fs-bl">
        <path class="tx-stroke" d="M9.6 19.8 H4.2 V14.4" />
        <line class="tx-stroke" x1="4.6" y1="19.4" x2="10.0" y2="14.0" />
      </g>
    `,
  },
  // #137
  {
    id: 'word-wrap',
    category: 'markdown',
    zh: '自动换行',
    en: 'Word Wrap',
    zone: '统一命令面板 · texzi.editor.toggleWrap · #197',
    prototypeRefs: ['v0.7.0 #197 命令面板专用图标 (texzi.editor.toggleWrap · 16 DIP)'],
    motion: '悬停中行 U 形折返折行路径流畅一笔绘出并向左利落推进',
    innerSvg: `
      <rect class="tx-wash" x="3.6" y="10.4" width="16.8" height="6.8" rx="2.6" />
      <line class="tx-stroke" x1="3.8" y1="6.0" x2="20.2" y2="6.0" />
      <g class="tx-nudge-l">
        <path class="tx-accent-stroke tx-pmd-draw" pathLength="100" d="M3.8 11.4 H17.2 C18.9 11.4 20.2 12.7 20.2 14.3 C20.2 15.9 18.9 17.2 17.2 17.2 H12.4" />
        <path class="tx-accent-stroke" d="M14.8 14.8 L12.2 17.2 L14.8 19.6" />
      </g>
      <line class="tx-stroke" x1="3.8" y1="17.2" x2="8.4" y2="17.2" />
    `,
  },
  // #138
  {
    id: 'space-cjk',
    category: 'markdown',
    zh: '整理中英文空格',
    en: 'Space CJK & Latin',
    zone: '统一命令面板 · texzi.markdown.spaceCjk · #197',
    prototypeRefs: ['v0.7.0 #197 命令面板专用图标 (texzi.markdown.spaceCjk · 16 DIP)'],
    motion: '悬停左侧汉字块与右侧拉丁 A 清晰向两侧让开间距，底部主色空格托槽同步撑宽点亮',
    innerSvg: `
      <g class="tx-cjk-l">
        <rect class="tx-wash" x="3.2" y="6.8" width="5.8" height="8.4" rx="1.5" />
        <rect class="tx-stroke" x="3.2" y="6.8" width="5.8" height="8.4" rx="1.5" />
        <line class="tx-stroke" x1="6.1" y1="5.0" x2="6.1" y2="17.2" />
      </g>
      <g class="tx-cjk-r">
        <path class="tx-stroke" d="M14.8 15.2 L17.6 6.8 L20.4 15.2" />
        <line class="tx-stroke" x1="15.8" y1="12.6" x2="19.4" y2="12.6" />
      </g>
      <path class="tx-accent-stroke tx-cjk-gap" d="M9.6 16.4 V18.6 H14.4 V16.4" />
    `,
  },
  // #139
  {
    id: 'sync-scroll',
    category: 'markdown',
    zh: '同步滚动',
    en: 'Sync Scroll',
    zone: '统一命令面板 · texzi.markdown.toggleSyncScroll · #197',
    prototypeRefs: ['v0.7.0 #197 命令面板专用图标 (texzi.markdown.toggleSyncScroll · 16 DIP)'],
    motion: '悬停中央双向滚轴连同双栏衬底清晰先上后下联动滚动再归位',
    innerSvg: `
      <g class="tx-sync-panes">
        <rect class="tx-wash" x="3.2" y="4.8" width="5.8" height="14.4" rx="2.0" />
        <rect class="tx-stroke" x="3.2" y="4.8" width="5.8" height="14.4" rx="2.0" />
        <rect class="tx-wash" x="15.0" y="4.8" width="5.8" height="14.4" rx="2.0" />
        <rect class="tx-stroke" x="15.0" y="4.8" width="5.8" height="14.4" rx="2.0" />
      </g>
      <g class="tx-sync-axis">
        <line class="tx-accent-stroke" x1="12.0" y1="6.8" x2="12.0" y2="17.2" />
        <path class="tx-accent-stroke" d="M10.4 8.6 L12.0 6.8 L13.6 8.6" />
        <path class="tx-accent-stroke" d="M10.4 15.4 L12.0 17.2 L13.6 15.4" />
      </g>
    `,
  },
  // #140
  {
    id: 'paste-markdown',
    category: 'markdown',
    zh: '粘贴 Markdown',
    en: 'Paste Markdown',
    zone: '统一命令面板 · texzi.markdown.pasteMarkdown · #197',
    prototypeRefs: ['v0.7.0 #197 命令面板专用图标 (texzi.markdown.pasteMarkdown · 16 DIP)'],
    motion: '悬停剪贴板稳驻，板内主色 M 字标自左向右一气呵成清晰绘出',
    innerSvg: `
      <rect class="tx-wash" x="4.8" y="5.4" width="14.4" height="15.2" rx="2.4" />
      <rect class="tx-stroke" x="4.8" y="5.4" width="14.4" height="15.2" rx="2.4" />
      <rect class="tx-stroke" x="8.6" y="3.2" width="6.8" height="3.8" rx="1.2" />
      <path class="tx-accent-stroke tx-pmd-draw" pathLength="100" d="M8.4 16.8 V11.0 L12.0 14.4 L15.6 11.0 V16.8" />
    `,
  },
  // #141
  {
    id: 'copy-markdown',
    category: 'markdown',
    zh: '复制为 Markdown',
    en: 'Copy as Markdown',
    zone: '统一命令面板 · texzi.markdown.copyMarkdown · #197',
    prototypeRefs: ['v0.7.0 #197 命令面板专用图标 (texzi.markdown.copyMarkdown · 16 DIP)'],
    motion: '悬停后层折纸卡清晰向右上方分离，前卡主色 M 字标同步自左向右绘出',
    innerSvg: `
      <g class="tx-stack-peel">
        <path class="tx-stroke" d="M6.8 6.4 V5.0 C6.8 3.9 7.7 3.0 8.8 3.0 H18.2 C19.3 3.0 20.2 3.9 20.2 5.0 V14.6 C20.2 15.7 19.3 16.6 18.2 16.6 H16.8" />
      </g>
      <rect class="tx-wash" x="3.8" y="7.4" width="13.0" height="13.6" rx="2.4" />
      <rect class="tx-stroke" x="3.8" y="7.4" width="13.0" height="13.6" rx="2.4" />
      <path class="tx-accent-stroke tx-pmd-draw" pathLength="100" d="M7.0 17.0 V11.6 L10.3 14.8 L13.6 11.6 V17.0" />
    `,
  },
  // #142
  {
    id: 'exit-code-block',
    category: 'markdown',
    zh: '退出代码块',
    en: 'Exit Code Block',
    zone: '统一命令面板 · texzi.markdown.exitCodeBlock · #197',
    prototypeRefs: ['v0.7.0 #197 命令面板专用图标 (texzi.markdown.exitCodeBlock · 16 DIP)'],
    motion: '悬停底部出口主色箭头明显向下步出代码围栏再归位',
    innerSvg: `
      <rect class="tx-wash" x="3.6" y="3.8" width="16.8" height="11.4" rx="2.4" />
      <path class="tx-stroke" d="M7.8 15.2 H6.0 C4.7 15.2 3.6 14.1 3.6 12.8 V6.2 C3.6 4.9 4.7 3.8 6.0 3.8 H18.0 C19.3 3.8 20.4 4.9 20.4 6.2 V12.8 C20.4 14.1 19.3 15.2 18.0 15.2 H16.2" />
      <path class="tx-stroke" d="M9.0 7.4 L6.8 9.5 L9.0 11.6" />
      <path class="tx-stroke" d="M15.0 7.4 L17.2 9.5 L15.0 11.6" />
      <g class="tx-nudge-d">
        <line class="tx-accent-stroke" x1="12.0" y1="12.4" x2="12.0" y2="20.2" />
        <path class="tx-accent-stroke" d="M9.4 17.6 L12.0 20.2 L14.6 17.6" />
      </g>
    `,
  },
  // #143
  {
    id: 'external-link',
    category: 'markdown',
    zh: '打开当前链接',
    en: 'Open Current Link',
    zone: '统一命令面板 · texzi.markdown.openCurrentLink · #197',
    prototypeRefs: ['v0.7.0 #197 命令面板专用图标 (texzi.markdown.openCurrentLink · 16 DIP)'],
    motion: '悬停右上主色跳转箭头沿 45° 对角明显探出再归位',
    innerSvg: `
      <rect class="tx-wash" x="4.0" y="6.6" width="13.4" height="13.4" rx="2.6" />
      <path class="tx-stroke" d="M11.6 6.6 H6.6 C5.2 6.6 4.0 7.8 4.0 9.2 V17.4 C4.0 18.8 5.2 20.0 6.6 20.0 H14.8 C16.2 20.0 17.4 18.8 17.4 17.4 V12.4" />
      <g class="tx-nudge-ur">
        <path class="tx-accent-stroke" d="M14.2 4.0 H20.0 V9.8" />
        <line class="tx-accent-stroke" x1="19.6" y1="4.4" x2="11.8" y2="12.2" />
      </g>
    `,
  },
  // #144
  {
    id: 'book-guide',
    category: 'settings-status',
    zh: '使用说明',
    en: 'User Guide',
    zone: '统一命令面板 · texzi.help.guide · #197',
    prototypeRefs: ['v0.7.0 #197 命令面板专用图标 (texzi.help.guide · 16 DIP · 与 #87 info-help 关于区分)'],
    motion: '悬停左右折纸书页绕书脊清晰翻展再合拢，右侧主色导览行依次自左向右绘出',
    innerSvg: `
      <g class="tx-book-l">
        <path class="tx-wash" d="M12.0 6.4 C10.0 5.0 7.0 4.6 4.4 5.2 C3.7 5.4 3.2 6.0 3.2 6.8 V17.2 C3.2 18.0 4.0 18.6 4.8 18.4 C7.4 17.8 10.0 18.2 12.0 19.6 Z" />
        <path class="tx-stroke" d="M12.0 6.4 C10.0 5.0 7.0 4.6 4.4 5.2 C3.7 5.4 3.2 6.0 3.2 6.8 V17.2 C3.2 18.0 4.0 18.6 4.8 18.4 C7.4 17.8 10.0 18.2 12.0 19.6" />
      </g>
      <g class="tx-book-r">
        <path class="tx-stroke" d="M12.0 6.4 C14.0 5.0 17.0 4.6 19.6 5.2 C20.3 5.4 20.8 6.0 20.8 6.8 V17.2 C20.8 18.0 20.0 18.6 19.2 18.4 C16.6 17.8 14.0 18.2 12.0 19.6" />
        <path class="tx-accent-stroke tx-draw-1" pathLength="100" d="M14.8 9.8 H18.2" />
        <path class="tx-accent-stroke tx-draw-2" pathLength="100" d="M14.8 13.2 H18.2" />
      </g>
      <line class="tx-stroke" x1="12.0" y1="6.4" x2="12.0" y2="19.6" />
    `,
  },
  // #145
  {
    id: 'paged-preview',
    category: 'settings-status',
    zh: '只读分页查看',
    en: 'Paged Preview',
    zone: '统一命令面板 · texzi.view.openPagedPreview · #197',
    prototypeRefs: ['v0.7.0 #197 命令面板专用图标 (texzi.view.openPagedPreview · 16 DIP)'],
    motion: '悬停页内正文微抬换页，主色分页横线自左向右清晰扫过，底部页码点弹出点亮',
    innerSvg: `
      <rect class="tx-wash" x="4.6" y="3.4" width="14.8" height="17.2" rx="2.4" />
      <rect class="tx-stroke" x="4.6" y="3.4" width="14.8" height="17.2" rx="2.4" />
      <g class="tx-paged-text">
        <line class="tx-stroke" x1="8.0" y1="7.8" x2="16.0" y2="7.8" />
        <line class="tx-stroke" x1="8.0" y1="11.2" x2="13.8" y2="11.2" />
      </g>
      <line class="tx-accent-stroke tx-paged-rule" pathLength="100" x1="4.8" y1="15.4" x2="19.2" y2="15.4" />
      <circle class="tx-accent-fill tx-paged-dot" cx="12.0" cy="18.0" r="1.25" />
    `,
  },
  // #146
  {
    id: 'text-transform',
    category: 'table-toolbox',
    zh: '文本批量转换',
    en: 'Text Transform',
    zone: '统一命令面板 · texzi.text.transform · #197',
    prototypeRefs: ['v0.7.0 #197 命令面板专用图标 (texzi.text.transform · 16 DIP)'],
    motion: '悬停左上主色四芒星顺时针旋过 90° 并放大闪亮，右侧文本行顺次绘出，底部箭头同步右推',
    innerSvg: `
      <rect class="tx-wash" x="3.2" y="4.8" width="8.6" height="8.6" rx="2.6" />
      <path class="tx-accent-fill tx-xform-star" d="M7.5 4.8 L8.7 7.9 L11.8 9.1 L8.7 10.3 L7.5 13.4 L6.3 10.3 L3.2 9.1 L6.3 7.9 Z" />
      <line class="tx-stroke tx-draw-1" pathLength="100" x1="13.8" y1="7.6" x2="20.4" y2="7.6" />
      <line class="tx-stroke tx-draw-2" pathLength="100" x1="13.8" y1="12.0" x2="20.4" y2="12.0" />
      <g class="tx-xform-arrow">
        <line class="tx-accent-stroke" x1="4.6" y1="17.2" x2="16.4" y2="17.2" />
        <path class="tx-accent-stroke" d="M14.2 15.0 L16.6 17.2 L14.2 19.4" />
      </g>
    `,
  },
];
