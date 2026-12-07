// Category 04: Text Toolbox & Table Operations (16 icons)
// Directly traced to Texzi-Review.free 06-3 (文字工具箱), 05-3 (表格操作) & 表格工具 / 列对齐.

export const TABLE_TOOLBOX_ICONS = [
  {
    id: 'table-grid',
    category: 'table-toolbox',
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
    id: 'undo',
    category: 'table-toolbox',
    zh: '撤销',
    en: 'Undo',
    zone: '文字工具箱 · Ctrl+Z',
    prototypeRefs: ['06-3 · 文字工具箱（撤销）', '05-3 · 表格操作撤销'],
    motion: '悬停折返弧线沿逆时针方向柔缓回摆再归位',
    innerSvg: `
      <g class="tx-undo-rock">
        <path class="tx-wash" d="M5.6 9.4 H14.4 C17.4 9.4 19.6 11.4 19.6 14.2 C19.6 16.8 17.6 18.6 14.8 18.6 H9.6 V13.6 H5.6 Z" opacity="0.6" />
        <path class="tx-stroke" d="M8.6 5.6 L4.6 9.4 L8.6 13.2" />
        <path class="tx-stroke" d="M5.2 9.4 H14.4 C17.4 9.4 19.6 11.4 19.6 14.2 C19.6 16.8 17.6 18.6 14.8 18.6 H9.8" />
        <circle class="tx-accent-fill" cx="9.8" cy="18.6" r="1.3" />
      </g>
    `,
  },
  {
    id: 'redo',
    category: 'table-toolbox',
    zh: '重做',
    en: 'Redo',
    zone: '文字工具箱 · Ctrl+Y',
    prototypeRefs: ['06-3 · 文字工具箱（重做）'],
    motion: '悬停折返弧线沿顺时针方向柔缓前摆再归位',
    innerSvg: `
      <g class="tx-redo-rock">
        <path class="tx-wash" d="M18.4 9.4 H9.6 C6.6 9.4 4.4 11.4 4.4 14.2 C4.4 16.8 6.4 18.6 9.2 18.6 H14.4 V13.6 H18.4 Z" opacity="0.6" />
        <path class="tx-stroke" d="M15.4 5.6 L19.4 9.4 L15.4 13.2" />
        <path class="tx-stroke" d="M18.8 9.4 H9.6 C6.6 9.4 4.4 11.4 4.4 14.2 C4.4 16.8 6.4 18.6 9.2 18.6 H14.2" />
        <circle class="tx-accent-fill" cx="14.2" cy="18.6" r="1.3" />
      </g>
    `,
  },
  {
    id: 'cut',
    category: 'table-toolbox',
    zh: '剪切',
    en: 'Cut',
    zone: '文字工具箱 · Ctrl+X',
    prototypeRefs: ['06-3 · 文字工具箱（剪切）'],
    motion: '悬停剪刃绕中枢轴轻巧开合剪裁一次',
    innerSvg: `
      <circle class="tx-wash" cx="6.8" cy="7.2" r="2.8" />
      <circle class="tx-wash" cx="6.8" cy="16.8" r="2.8" />
      <g class="tx-cut-top">
        <circle class="tx-stroke" cx="6.8" cy="7.2" r="2.8" />
        <line class="tx-stroke" x1="9.1" y1="8.8" x2="19.6" y2="16.4" />
      </g>
      <g class="tx-cut-bot">
        <circle class="tx-stroke" cx="6.8" cy="16.8" r="2.8" />
        <line class="tx-stroke" x1="9.1" y1="15.2" x2="19.6" y2="7.6" />
      </g>
      <circle class="tx-accent-fill" cx="13.8" cy="12.0" r="1.35" />
    `,
  },
  {
    id: 'copy',
    category: 'table-toolbox',
    zh: '复制',
    en: 'Copy',
    zone: '文字工具箱 / 代码围栏 · Ctrl+C',
    prototypeRefs: ['06-3 · 文字工具箱（复制）', '05-4 · 代码围栏（复制）'],
    motion: '悬停前层折纸片向右下方轻盈错位复刻再回位（动态遮罩防纯线性透视）',
    innerSvg: `
      <defs>
        <mask id="tx-copy-mask-__UID__" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="0" y="0" width="24" height="24" fill="#ffffff" />
          <g class="tx-copy-front">
            <rect x="8.6" y="8.4" width="11.4" height="11.8" rx="2.4" fill="#000000" stroke="#000000" stroke-width="1.6" />
          </g>
        </mask>
      </defs>
      <g mask="url(#tx-copy-mask-__UID__)">
        <rect class="tx-wash" x="4.0" y="3.8" width="11.4" height="11.8" rx="2.4" />
        <rect class="tx-stroke" x="4.0" y="3.8" width="11.4" height="11.8" rx="2.4" />
      </g>
      <g class="tx-copy-front">
        <rect class="tx-wash" x="8.6" y="8.4" width="11.4" height="11.8" rx="2.4" opacity="0.55" />
        <rect class="tx-stroke" x="8.6" y="8.4" width="11.4" height="11.8" rx="2.4" />
        <line class="tx-accent-stroke" x1="11.6" y1="13.2" x2="17.0" y2="13.2" />
        <line class="tx-stroke" x1="11.6" y1="16.4" x2="15.4" y2="16.4" />
      </g>
    `,
  },
  {
    id: 'paste',
    category: 'table-toolbox',
    zh: '粘贴',
    en: 'Paste',
    zone: '文字工具箱 · Ctrl+V',
    prototypeRefs: ['06-3 · 文字工具箱（粘贴）'],
    motion: '悬停卡片内两行内容线自左向右逐条依次绘出',
    innerSvg: `
      <path class="tx-wash" d="M5.4 6.2 H18.6 C19.5 6.2 20.2 6.9 20.2 7.8 V19.0 C20.2 19.9 19.5 20.6 18.6 20.6 H5.4 C4.5 20.6 3.8 19.9 3.8 19.0 V7.8 C3.8 6.9 4.5 6.2 5.4 6.2 Z" opacity="0.65" />
      <path class="tx-stroke" d="M8.6 5.6 H5.8 C4.7 5.6 3.8 6.5 3.8 7.6 V18.8 C3.8 19.9 4.7 20.8 5.8 20.8 H18.2 C19.3 20.8 20.2 19.9 20.2 18.8 V7.6 C20.2 6.5 19.3 5.6 18.2 5.6 H15.4" />
      <rect class="tx-stroke" x="8.6" y="3.4" width="6.8" height="3.8" rx="1.4" />
      <line class="tx-accent-stroke tx-paste-l1" pathLength="100" x1="8.0" y1="12.2" x2="16.0" y2="12.2" />
      <line class="tx-stroke tx-paste-l2" pathLength="100" x1="8.0" y1="15.8" x2="13.8" y2="15.8" />
    `,
  },
  {
    id: 'select-all',
    category: 'table-toolbox',
    zh: '全选',
    en: 'Select All',
    zone: '文字工具箱 · Ctrl+A',
    prototypeRefs: ['06-3 · 文字工具箱（全选）'],
    motion: '悬停四角选区框微微向内收拢包覆，中间内容块柔光微亮',
    innerSvg: `
      <rect class="tx-wash tx-sel-inner" x="7.4" y="7.4" width="9.2" height="9.2" rx="1.8" />
      <g class="tx-sel-frame">
        <path class="tx-stroke" d="M4.0 8.0 V5.6 C4.0 4.7 4.7 4.0 5.6 4.0 H8.0" />
        <path class="tx-stroke" d="M16.0 4.0 H18.4 C19.3 4.0 20.0 4.7 20.0 5.6 V8.0" />
        <path class="tx-stroke" d="M4.0 16.0 V18.4 C4.0 19.3 4.7 20.0 5.6 20.0 H8.0" />
        <path class="tx-stroke" d="M16.0 20.0 H18.4 C19.3 20.0 20.0 19.3 20.0 18.4 V16.0" />
      </g>
      <line class="tx-accent-stroke" x1="8.6" y1="10.4" x2="15.4" y2="10.4" />
      <line class="tx-accent-stroke" x1="8.6" y1="13.8" x2="13.8" y2="13.8" />
    `,
  },
  {
    id: 'row-insert-above',
    category: 'table-toolbox',
    zh: '前插一行',
    en: 'Insert Row Above',
    zone: '表格上下文 · ＋行 / 前插一行 · #74',
    prototypeRefs: ['05-3 · 表格焦点与侧栏工具箱（前插一行）', '表格工具 / Default (＋行)'],
    motion: '悬停上方新增行自左向右顺滑绘出成型',
    innerSvg: `
      <defs>
        <mask id="tx-ria-mask-__UID__" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect class="tx-wipe-lr" x="2.0" y="2.0" width="20.0" height="9.0" fill="#ffffff" />
        </mask>
      </defs>
      <g mask="url(#tx-ria-mask-__UID__)">
        <rect class="tx-wash" x="3.4" y="3.8" width="17.2" height="5.2" rx="1.8" />
        <rect class="tx-accent-stroke" x="3.4" y="3.8" width="17.2" height="5.2" rx="1.8" />
      </g>
      <rect class="tx-stroke" x="3.4" y="12.0" width="17.2" height="8.2" rx="2.0" />
      <line class="tx-stroke" x1="9.2" y1="12.2" x2="9.2" y2="20.0" />
      <line class="tx-stroke" x1="14.8" y1="12.2" x2="14.8" y2="20.0" />
    `,
  },
  {
    id: 'row-insert-below',
    category: 'table-toolbox',
    zh: '后插一行',
    en: 'Insert Row Below',
    zone: '表格上下文 · 后插一行 · #74',
    prototypeRefs: ['05-3 · 表格焦点与侧栏工具箱（后插一行）'],
    motion: '悬停下方新增行自左向右顺滑绘出成型',
    innerSvg: `
      <defs>
        <mask id="tx-rib-mask-__UID__" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect class="tx-wipe-lr" x="2.0" y="13.0" width="20.0" height="9.0" fill="#ffffff" />
        </mask>
      </defs>
      <rect class="tx-stroke" x="3.4" y="3.8" width="17.2" height="8.2" rx="2.0" />
      <line class="tx-stroke" x1="9.2" y1="4.0" x2="9.2" y2="11.8" />
      <line class="tx-stroke" x1="14.8" y1="4.0" x2="14.8" y2="11.8" />
      <g mask="url(#tx-rib-mask-__UID__)">
        <rect class="tx-wash" x="3.4" y="15.0" width="17.2" height="5.2" rx="1.8" />
        <rect class="tx-accent-stroke" x="3.4" y="15.0" width="17.2" height="5.2" rx="1.8" />
      </g>
    `,
  },
  {
    id: 'row-delete',
    category: 'table-toolbox',
    zh: '删除当前行',
    en: 'Delete Row',
    zone: '表格上下文 · −行 / 删除当前行 · #74',
    prototypeRefs: ['05-3 · 表格焦点与侧栏工具箱（删除当前行）', '表格工具 / Default (−行)'],
    motion: '悬停中段目标行自左向右顺滑擦除删去再复现',
    innerSvg: `
      <defs>
        <mask id="tx-rdel-mask-__UID__" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect class="tx-erase-lr" x="2.0" y="8.4" width="20.0" height="7.2" fill="#ffffff" />
        </mask>
      </defs>
      <rect class="tx-stroke" x="3.4" y="3.8" width="17.2" height="4.4" rx="1.5" />
      <g mask="url(#tx-rdel-mask-__UID__)">
        <rect class="tx-wash" x="3.4" y="9.8" width="17.2" height="4.4" rx="1.5" />
        <rect class="tx-accent-stroke" x="3.4" y="9.8" width="17.2" height="4.4" rx="1.5" />
      </g>
      <rect class="tx-stroke" x="3.4" y="15.8" width="17.2" height="4.4" rx="1.5" />
    `,
  },
  {
    id: 'col-insert-left',
    category: 'table-toolbox',
    zh: '前插一列',
    en: 'Insert Column Left',
    zone: '表格上下文 · ＋列 / 前插一列 · #74',
    prototypeRefs: ['05-3 · 表格焦点与侧栏工具箱（前插一列）', '表格工具 / Default (＋列)'],
    motion: '悬停左侧新增列自上向下顺滑绘出成型',
    innerSvg: `
      <defs>
        <mask id="tx-cil-mask-__UID__" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect class="tx-wipe-tb" x="2.0" y="2.0" width="9.0" height="20.0" fill="#ffffff" />
        </mask>
      </defs>
      <g mask="url(#tx-cil-mask-__UID__)">
        <rect class="tx-wash" x="3.8" y="3.4" width="5.2" height="17.2" rx="1.8" />
        <rect class="tx-accent-stroke" x="3.8" y="3.4" width="5.2" height="17.2" rx="1.8" />
      </g>
      <rect class="tx-stroke" x="12.0" y="3.4" width="8.2" height="17.2" rx="2.0" />
      <line class="tx-stroke" x1="12.2" y1="9.2" x2="20.0" y2="9.2" />
      <line class="tx-stroke" x1="12.2" y1="14.8" x2="20.0" y2="14.8" />
    `,
  },
  {
    id: 'col-insert-right',
    category: 'table-toolbox',
    zh: '后插一列',
    en: 'Insert Column Right',
    zone: '表格上下文 · 后插一列 · #74',
    prototypeRefs: ['05-3 · 表格焦点与侧栏工具箱（后插一列）'],
    motion: '悬停右侧新增列自上向下顺滑绘出成型',
    innerSvg: `
      <defs>
        <mask id="tx-cir-mask-__UID__" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect class="tx-wipe-tb" x="13.0" y="2.0" width="9.0" height="20.0" fill="#ffffff" />
        </mask>
      </defs>
      <rect class="tx-stroke" x="3.8" y="3.4" width="8.2" height="17.2" rx="2.0" />
      <line class="tx-stroke" x1="4.0" y1="9.2" x2="11.8" y2="9.2" />
      <line class="tx-stroke" x1="4.0" y1="14.8" x2="11.8" y2="14.8" />
      <g mask="url(#tx-cir-mask-__UID__)">
        <rect class="tx-wash" x="15.0" y="3.4" width="5.2" height="17.2" rx="1.8" />
        <rect class="tx-accent-stroke" x="15.0" y="3.4" width="5.2" height="17.2" rx="1.8" />
      </g>
    `,
  },
  {
    id: 'col-delete',
    category: 'table-toolbox',
    zh: '删除当前列',
    en: 'Delete Column',
    zone: '表格上下文 · −列 / 删除当前列 · #74',
    prototypeRefs: ['05-3 · 表格焦点与侧栏工具箱（删除当前列）', '表格工具 / Default (−列)'],
    motion: '悬停中段目标列自上向下顺滑擦除删去再复现',
    innerSvg: `
      <defs>
        <mask id="tx-cdel-mask-__UID__" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect class="tx-erase-tb" x="8.4" y="2.0" width="7.2" height="20.0" fill="#ffffff" />
        </mask>
      </defs>
      <rect class="tx-stroke" x="3.8" y="3.4" width="4.4" height="17.2" rx="1.5" />
      <g mask="url(#tx-cdel-mask-__UID__)">
        <rect class="tx-wash" x="9.8" y="3.4" width="4.4" height="17.2" rx="1.5" />
        <rect class="tx-accent-stroke" x="9.8" y="3.4" width="4.4" height="17.2" rx="1.5" />
      </g>
      <rect class="tx-stroke" x="15.8" y="3.4" width="4.4" height="17.2" rx="1.5" />
    `,
  },
  {
    id: 'align-left',
    category: 'table-toolbox',
    zh: '左对齐',
    en: 'Align Left',
    zone: '表格列对齐 · 对齐 ▾',
    prototypeRefs: ['表格工具 / 列对齐'],
    motion: '悬停长短文本行柔和向左贴齐基准线再归位',
    innerSvg: `
      <rect class="tx-wash" x="3.6" y="4.8" width="4.4" height="14.4" rx="1.6" />
      <line class="tx-accent-stroke tx-al-1" x1="4.0" y1="6.4" x2="19.6" y2="6.4" />
      <line class="tx-stroke tx-al-2" x1="4.0" y1="10.2" x2="14.2" y2="10.2" />
      <line class="tx-stroke tx-al-3" x1="4.0" y1="14.0" x2="18.0" y2="14.0" />
      <line class="tx-stroke tx-al-4" x1="4.0" y1="17.8" x2="12.4" y2="17.8" />
    `,
  },
  {
    id: 'align-center',
    category: 'table-toolbox',
    zh: '居中对齐',
    en: 'Align Center',
    zone: '表格列对齐 · 对齐 ▾',
    prototypeRefs: ['表格工具 / 列对齐'],
    motion: '悬停四行水平居中线轻盈向中轴聚拢呼吸再复原',
    innerSvg: `
      <rect class="tx-wash" x="9.6" y="4.8" width="4.8" height="14.4" rx="1.6" />
      <line class="tx-accent-stroke tx-ac-1" x1="4.2" y1="6.4" x2="19.8" y2="6.4" />
      <line class="tx-stroke tx-ac-2" x1="6.8" y1="10.2" x2="17.2" y2="10.2" />
      <line class="tx-stroke tx-ac-3" x1="5.0" y1="14.0" x2="19.0" y2="14.0" />
      <line class="tx-stroke tx-ac-4" x1="7.8" y1="17.8" x2="16.2" y2="17.8" />
    `,
  },
  {
    id: 'align-right',
    category: 'table-toolbox',
    zh: '右对齐',
    en: 'Align Right',
    zone: '表格列对齐 · 对齐 ▾',
    prototypeRefs: ['表格工具 / 列对齐'],
    motion: '悬停长短文本行柔和向右贴齐基准线再归位',
    innerSvg: `
      <rect class="tx-wash" x="16.0" y="4.8" width="4.4" height="14.4" rx="1.6" />
      <line class="tx-accent-stroke tx-ar-1" x1="4.4" y1="6.4" x2="20.0" y2="6.4" />
      <line class="tx-stroke tx-ar-2" x1="9.8" y1="10.2" x2="20.0" y2="10.2" />
      <line class="tx-stroke tx-ar-3" x1="6.0" y1="14.0" x2="20.0" y2="14.0" />
      <line class="tx-stroke tx-ar-4" x1="11.6" y1="17.8" x2="20.0" y2="17.8" />
    `,
  },
];
