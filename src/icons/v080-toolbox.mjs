// Texzi v0.8.0 Text Toolbox Core Icons (#150-#161, AiurArtanis/texzi#270)
// Appended to preserve 100% stability of #01-#149 indices across the 6 clean categories.
// Every icon strictly follows Origami Icon Line Edition spec: 24x24 grid, 2..22 active area,
// stroke 1.85, round caps/joins, <= 4 semantic parts, crisp at 16 DIP in Duotone & Outline,
// and vivid semantic hover motion (all frames strictly within 0..24).

export const V080_TOOLBOX_ICONS = [
  // #150 — 升序排序（与 #151 成对，解决原 #73 arrow-up 撞车）
  {
    id: 'sort-ascending',
    category: 'table-toolbox',
    zh: '升序排序',
    en: 'Sort Ascending',
    zone: '文字工具箱 · 整理与清洗 · texzi.text.sortAsc / sortNatural / sortItems · #270',
    prototypeRefs: ['v0.8.0 #270 文字工具箱核心图标（升序排序 / 自然数排序 / 按分隔符排序去重 · 16 DIP · 与 #151 sort-descending 镜像成对）'],
    motion: '悬停左侧主色上箭头利落上推，右侧由短至长三阶梯行依次舒展呈现升序排列',
    innerSvg: `
      <path class="tx-wash" d="M12.2 5.6 H16.0 L20.4 18.4 H12.2 Z" />
      <g class="tx-sort-up">
        <line class="tx-accent-stroke" x1="6.8" y1="18.6" x2="6.8" y2="5.8" />
        <path class="tx-accent-stroke" d="M4.2 8.4 L6.8 5.8 L9.4 8.4" />
      </g>
      <line class="tx-stroke tx-sort-bar-1" x1="12.6" y1="6.8" x2="15.6" y2="6.8" />
      <line class="tx-stroke tx-sort-bar-2" x1="12.6" y1="12.0" x2="17.8" y2="12.0" />
      <line class="tx-stroke tx-sort-bar-3" x1="12.6" y1="17.2" x2="20.2" y2="17.2" />
    `,
  },
  // #151 — 降序排序（与 #150 镜像成对）
  {
    id: 'sort-descending',
    category: 'table-toolbox',
    zh: '降序排序',
    en: 'Sort Descending',
    zone: '文字工具箱 · 整理与清洗 · texzi.text.sortDesc · #270',
    prototypeRefs: ['v0.8.0 #270 文字工具箱核心图标（降序排序 · 16 DIP · 与 #150 sort-ascending 严格镜像成对）'],
    motion: '悬停左侧主色下箭头利落下推，右侧由长至短三阶梯行依次舒展呈现降序排列',
    innerSvg: `
      <path class="tx-wash" d="M12.2 5.6 H20.4 L16.0 18.4 H12.2 Z" />
      <g class="tx-sort-dn">
        <line class="tx-accent-stroke" x1="6.8" y1="5.4" x2="6.8" y2="18.2" />
        <path class="tx-accent-stroke" d="M4.2 15.6 L6.8 18.2 L9.4 15.6" />
      </g>
      <line class="tx-stroke tx-sort-bar-1" x1="12.6" y1="6.8" x2="20.2" y2="6.8" />
      <line class="tx-stroke tx-sort-bar-2" x1="12.6" y1="12.0" x2="17.8" y2="12.0" />
      <line class="tx-stroke tx-sort-bar-3" x1="12.6" y1="17.2" x2="15.6" y2="17.2" />
    `,
  },
  // #152 — 稳定去重（解决原 #55 copy 反直觉问题）
  {
    id: 'dedupe-lines',
    category: 'table-toolbox',
    zh: '稳定去重',
    en: 'Remove Duplicates',
    zone: '文字工具箱 · 整理与清洗 · texzi.text.dedupe · #270',
    prototypeRefs: ['v0.8.0 #270 文字工具箱核心图标（稳定去重 · 16 DIP · 替代原 #55 copy 占位）'],
    motion: '悬停右侧去重叉号旋亮变红，中段重复行淡隐收拢，底部保留行同步上移合拢',
    innerSvg: `
      <rect class="tx-wash" x="3.2" y="4.6" width="12.8" height="4.2" rx="1.5" />
      <line class="tx-stroke" x1="4.2" y1="6.7" x2="15.0" y2="6.7" />
      <line class="tx-accent-stroke tx-dedupe-dup" x1="4.2" y1="12.0" x2="14.0" y2="12.0" />
      <g class="tx-dedupe-x">
        <line class="tx-accent-stroke tx-danger-stroke" x1="16.4" y1="10.0" x2="20.2" y2="13.8" />
        <line class="tx-accent-stroke tx-danger-stroke" x1="20.2" y1="10.0" x2="16.4" y2="13.8" />
      </g>
      <line class="tx-stroke tx-dedupe-rise" x1="4.2" y1="17.3" x2="18.0" y2="17.3" />
    `,
  },
  // #153 — 合并行（供合并空行 / 分隔符连接复用，区别于 #134 group-merge）
  {
    id: 'join-lines',
    category: 'table-toolbox',
    zh: '合并行',
    en: 'Join Lines',
    zone: '文字工具箱 · 行与段落 / 整理与清洗 / 批量构造 · texzi.edit.joinLines / collapseBlank / joinWith · #270',
    prototypeRefs: ['v0.8.0 #270 文字工具箱核心图标（合并行 / 合并连续空行 / 用分隔符连接 · 16 DIP · 区别于 #134 group-merge 窗格合并）'],
    motion: '悬停上下两行与右侧对向收拢折角同步向中央汇拢，中间主色合并行舒展成单行',
    innerSvg: `
      <rect class="tx-wash tx-jline-mid" x="3.2" y="9.8" width="17.6" height="4.4" rx="1.6" />
      <g class="tx-jline-top">
        <line class="tx-stroke" x1="3.8" y1="6.2" x2="12.6" y2="6.2" />
        <path class="tx-stroke" d="M15.4 5.0 L17.6 7.2 L19.8 5.0" />
      </g>
      <line class="tx-accent-stroke tx-jline-mid" x1="3.8" y1="12.0" x2="20.2" y2="12.0" />
      <g class="tx-jline-bot">
        <line class="tx-stroke" x1="3.8" y1="17.8" x2="12.6" y2="17.8" />
        <path class="tx-stroke" d="M15.4 19.0 L17.6 16.8 L19.8 19.0" />
      </g>
    `,
  },
  // #154 — 删除行尾空白（亦供删除行首尾字符复用，区别于 #138 space-cjk）
  {
    id: 'trim-trailing',
    category: 'table-toolbox',
    zh: '删除行尾空白',
    en: 'Trim Trailing Whitespace',
    zone: '文字工具箱 · 整理与清洗 · texzi.text.trimEnd / trimChars · #270',
    prototypeRefs: ['v0.8.0 #270 文字工具箱核心图标（去除行尾空白 / 删除行首尾字符 · 16 DIP · 替代原 #138 space-cjk）'],
    motion: '悬停中央主色裁切线自上而下利落划过，右侧行尾空白噪点依次右扫擦除收尾',
    innerSvg: `
      <rect class="tx-wash" x="2.8" y="4.8" width="8.6" height="14.4" rx="2.0" />
      <line class="tx-stroke" x1="3.6" y1="7.0" x2="10.4" y2="7.0" />
      <line class="tx-stroke" x1="3.6" y1="12.0" x2="10.4" y2="12.0" />
      <line class="tx-stroke" x1="3.6" y1="17.0" x2="8.8" y2="17.0" />
      <line class="tx-accent-stroke tx-trim-blade" pathLength="100" x1="13.2" y1="4.4" x2="13.2" y2="19.6" />
      <g class="tx-trim-dots-1">
        <circle class="tx-accent-fill" cx="16.6" cy="7.0" r="1.05" />
        <circle class="tx-accent-fill" cx="16.6" cy="12.0" r="1.05" />
        <circle class="tx-accent-fill" cx="16.6" cy="17.0" r="1.05" />
      </g>
      <g class="tx-trim-dots-2">
        <circle class="tx-accent-fill" cx="20.2" cy="7.0" r="1.05" />
        <circle class="tx-accent-fill" cx="20.2" cy="12.0" r="1.05" />
      </g>
    `,
  },
  // #155 — 转为大写（与 #156 成对，消除与 #69 match-case 撞车）
  {
    id: 'case-upper',
    category: 'table-toolbox',
    zh: '转为大写',
    en: 'Convert to Uppercase',
    zone: '文字工具箱 · 字符转换 · texzi.text.upper · #270',
    prototypeRefs: ['v0.8.0 #270 文字工具箱核心图标（转为大写 · 16 DIP · 与 #156 case-lower 成对，区分 #69 match-case）'],
    motion: '悬停大写 A 轻盈上跃放大，右侧主色上箭头同步抬升呼应转大写',
    innerSvg: `
      <g class="tx-cup-glyph">
        <path class="tx-wash" d="M4.2 18.2 L8.8 5.8 L13.4 18.2 Z" opacity="0.85" />
        <path class="tx-stroke" d="M4.2 18.2 L8.8 5.8 L13.4 18.2" />
        <line class="tx-stroke" x1="5.8" y1="14.2" x2="11.8" y2="14.2" />
      </g>
      <g class="tx-cup-arr">
        <line class="tx-accent-stroke" x1="17.8" y1="18.0" x2="17.8" y2="6.0" />
        <path class="tx-accent-stroke" d="M15.2 8.6 L17.8 6.0 L20.4 8.6" />
      </g>
    `,
  },
  // #156 — 转为小写（与 #155 成对）
  {
    id: 'case-lower',
    category: 'table-toolbox',
    zh: '转为小写',
    en: 'Convert to Lowercase',
    zone: '文字工具箱 · 字符转换 · texzi.text.lower · #270',
    prototypeRefs: ['v0.8.0 #270 文字工具箱核心图标（转为小写 · 16 DIP · 与 #155 case-upper 基准线齐平成对）'],
    motion: '悬停小写 a 轻柔下沉收紧，右侧主色下箭头同步下探呼应转小写',
    innerSvg: `
      <g class="tx-clow-glyph">
        <circle class="tx-wash" cx="8.2" cy="14.4" r="3.8" />
        <circle class="tx-stroke" cx="8.2" cy="14.4" r="3.8" />
        <line class="tx-stroke" x1="12.0" y1="10.6" x2="12.0" y2="18.2" />
      </g>
      <g class="tx-clow-arr">
        <line class="tx-accent-stroke" x1="17.8" y1="6.0" x2="17.8" y2="18.0" />
        <path class="tx-accent-stroke" d="M15.2 15.4 L17.8 18.0 L20.4 15.4" />
      </g>
    `,
  },
  // #157 — 选择上一个相同内容（严格与 #124 match-add-next 精准垂直镜像配对）
  {
    id: 'match-add-prev',
    category: 'search',
    zh: '选择上一个相同内容',
    en: 'Add Previous Occurrence',
    zone: '文字工具箱 · 选区与多光标 · texzi.multicursor.addPrevious · #270',
    prototypeRefs: ['v0.8.0 #270 文字工具箱核心图标（选择上一个相同内容 · 16 DIP · 与 #124 match-add-next 严格垂直镜像配对）'],
    motion: '悬停上方新增匹配词囊向上回溯并自左向右扫选弹出，右上主色加号同步逆时针旋转 90°',
    innerSvg: `
      <g class="tx-mprev-sweep">
        <rect class="tx-wash" x="3.6" y="5.0" width="9.8" height="5.2" rx="1.8" />
        <rect class="tx-accent-stroke" x="3.6" y="5.0" width="9.8" height="5.2" rx="1.8" />
      </g>
      <g class="tx-mprev-plus">
        <line class="tx-accent-stroke" x1="18.0" y1="4.8" x2="18.0" y2="10.4" />
        <line class="tx-accent-stroke" x1="15.2" y1="7.6" x2="20.8" y2="7.6" />
      </g>
      <rect class="tx-stroke" x="3.6" y="13.8" width="9.8" height="5.2" rx="1.8" />
      <line class="tx-stroke" x1="16.4" y1="16.4" x2="20.4" y2="16.4" />
    `,
  },
  // #158 — 移除最近添加的光标（与 #126 cursor-undo / #127 cursor-clear 同族三连）
  {
    id: 'cursor-remove',
    category: 'table-toolbox',
    zh: '移除最近添加的光标',
    en: 'Remove Last Cursor',
    zone: '文字工具箱 · 选区与多光标 · texzi.multicursor.removeLast · #270',
    prototypeRefs: ['v0.8.0 #270 文字工具箱核心图标（移除最近添加的光标 · 16 DIP · 与 #126 cursor-undo / #127 cursor-clear 视觉同族三连）'],
    motion: '悬停右上最近新增的辅助光标轻退淡出，下方减号同步渐变为警示红微扩提示移除',
    innerSvg: `
      <rect class="tx-wash" x="4.0" y="5.0" width="5.2" height="14.0" rx="2.0" />
      <line class="tx-stroke" x1="6.6" y1="5.0" x2="6.6" y2="19.0" />
      <line class="tx-stroke" x1="4.6" y1="5.0" x2="8.6" y2="5.0" />
      <line class="tx-stroke" x1="4.6" y1="19.0" x2="8.6" y2="19.0" />
      <g class="tx-crem-extra">
        <line class="tx-accent-stroke" x1="16.4" y1="5.4" x2="16.4" y2="11.0" />
        <line class="tx-accent-stroke" x1="14.8" y1="5.4" x2="18.0" y2="5.4" />
        <line class="tx-accent-stroke" x1="14.8" y1="11.0" x2="18.0" y2="11.0" />
      </g>
      <g class="tx-crem-minus">
        <line class="tx-accent-stroke tx-danger-stroke" x1="13.6" y1="16.4" x2="19.2" y2="16.4" />
      </g>
    `,
  },
  // #159 — 添加/移除行前后缀（区别于 #117 insert-line-below）
  {
    id: 'affix-lines',
    category: 'table-toolbox',
    zh: '添加或移除前后缀',
    en: 'Add or Remove Line Affixes',
    zone: '文字工具箱 · 批量构造 · texzi.text.affix · #270',
    prototypeRefs: ['v0.8.0 #270 文字工具箱核心图标（添加或移除行前后缀 · 16 DIP · 替代原 #117 insert-line-below）'],
    motion: '悬停左右主色前缀与后缀列同步向中间三行正文夹入贴合再回位',
    innerSvg: `
      <g class="tx-affix-l">
        <rect class="tx-wash" x="2.6" y="5.0" width="3.8" height="14.0" rx="1.6" />
        <line class="tx-accent-stroke" x1="3.4" y1="7.0" x2="5.4" y2="7.0" />
        <line class="tx-accent-stroke" x1="3.4" y1="12.0" x2="5.4" y2="12.0" />
        <line class="tx-accent-stroke" x1="3.4" y1="17.0" x2="5.4" y2="17.0" />
      </g>
      <line class="tx-stroke" x1="8.4" y1="7.0" x2="15.6" y2="7.0" />
      <line class="tx-stroke" x1="8.4" y1="12.0" x2="15.6" y2="12.0" />
      <line class="tx-stroke" x1="8.4" y1="17.0" x2="15.6" y2="17.0" />
      <g class="tx-affix-r">
        <rect class="tx-wash" x="17.6" y="5.0" width="3.8" height="14.0" rx="1.6" />
        <line class="tx-accent-stroke" x1="18.6" y1="7.0" x2="20.6" y2="7.0" />
        <line class="tx-accent-stroke" x1="18.6" y1="12.0" x2="20.6" y2="12.0" />
        <line class="tx-accent-stroke" x1="18.6" y1="17.0" x2="20.6" y2="17.0" />
      </g>
    `,
  },
  // #160 — 用指定内容包裹选区（区别于 #38 inline-code）
  {
    id: 'wrap-selection',
    category: 'table-toolbox',
    zh: '用内容包裹选区',
    en: 'Wrap Selection',
    zone: '文字工具箱 · 批量构造 · texzi.text.wrap · #270',
    prototypeRefs: ['v0.8.0 #270 文字工具箱核心图标（用指定内容包裹选区 · 16 DIP · 替代原 #38 inline-code）'],
    motion: '悬停左右主色折纸括弧向内夹紧包裹中央选区词块，选区同步弹性轻收再舒展',
    innerSvg: `
      <path class="tx-accent-stroke tx-wrap-l" d="M6.8 5.4 H5.0 C4.1 5.4 3.6 6.0 3.6 6.9 V17.1 C3.6 18.0 4.1 18.6 5.0 18.6 H6.8" />
      <g class="tx-wrap-core">
        <rect class="tx-wash" x="8.8" y="8.2" width="6.4" height="7.6" rx="1.8" />
        <rect class="tx-stroke" x="8.8" y="8.2" width="6.4" height="7.6" rx="1.8" />
        <line class="tx-stroke" x1="10.6" y1="12.0" x2="13.4" y2="12.0" />
      </g>
      <path class="tx-accent-stroke tx-wrap-r" d="M17.2 5.4 H19.0 C19.9 5.4 20.4 6.0 20.4 6.9 V17.1 C20.4 18.0 19.9 18.6 19.0 18.6 H17.2" />
    `,
  },
  // #161 — 压缩 JSON / XML / TOML（清晰区别于 #89 file-code）
  {
    id: 'minify',
    category: 'table-toolbox',
    zh: '压缩 JSON / 结构化文本',
    en: 'Minify Structured Text',
    zone: '文字工具箱 · 文本格式化 · texzi.text.minifyJson · #270',
    prototypeRefs: ['v0.8.0 #270 文字工具箱核心图标（压缩 JSON / XML / TOML · 16 DIP · 消除与 #89 file-code 撞车）'],
    motion: '悬停上下主色压缩折角相向压紧，中央花括号与内容条同步向心收窄成紧凑单行',
    innerSvg: `
      <rect class="tx-wash tx-min-mid" x="3.4" y="9.0" width="17.2" height="6.0" rx="2.0" />
      <path class="tx-accent-stroke tx-min-top" d="M9.2 3.8 L12.0 6.6 L14.8 3.8" />
      <path class="tx-stroke tx-min-l" d="M7.6 9.0 H6.6 C5.8 9.0 5.4 9.5 5.4 10.3 V11.1 L4.2 12.0 L5.4 12.9 V13.7 C5.4 14.5 5.8 15.0 6.6 15.0 H7.6" />
      <line class="tx-accent-stroke tx-min-mid" x1="9.8" y1="12.0" x2="14.2" y2="12.0" />
      <path class="tx-stroke tx-min-r" d="M16.4 9.0 H17.4 C18.2 9.0 18.6 9.5 18.6 10.3 V11.1 L19.8 12.0 L18.6 12.9 V13.7 C18.6 14.5 18.2 15.0 17.4 15.0 H16.4" />
      <path class="tx-accent-stroke tx-min-bot" d="M9.2 20.2 L12.0 17.4 L14.8 20.2" />
    `,
  },
];
