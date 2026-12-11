<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/hero-dark.svg">
  <img alt="Origami Icon — Texzi 折纸琉璃 99 枚动态与静态图标系统，展示 24×24 关键线校样与折纸双色/纯线性双样式对照" src="assets/readme/hero-light.svg" width="100%">
</picture>

**Origami Icon** 是为原生 Windows Markdown 与文本工作台 **[Texzi](https://github.com/AiurArtanis/texzi)** 打造的「**折纸琉璃（Origami Glass）**」全量图标系统。

全套覆盖 `Texzi-Review.free` 完整原型（7 页、87 屏画板、47 组件）与 `texzi-app` v0.6.0–v0.6.2 原生工作台的全部 **99 枚图标**（含 v0.6.0 闪写/三写作模式/自动更新/通知横幅、v0.6.1 Spotlight/统一命令面板与独立搜索语义分离（采用 `#28 command`，保留 `#95 command-spotlight` 作备选）/ 设置页「常用・编辑器・文件与恢复」三分组与文件夹/资源管理器纯线性减密、v0.6.2 界面语言 `ui-language` 与富文本/纯文本双图标悬浮配对优化；共 **20 枚统一丝滑弹簧曲线点击状态切换动画**及实景交互案例区），严格统一在 `24×24` 网格与 **折纸双色（`duotone`）/ 纯线性（`outline`）** 2 套定稿样式下，每枚均提供**零顿挫交互悬停动画**与静态导出资产。

[设计规范](#设计规范) · [全量图鉴](#全量-99-枚图标总览) · [快速使用](#快速使用) · [本地构建与质检](#本地构建与质检) · [原型映射表](docs/PROTOTYPE_MAPPING.md)

---

## 设计规范

从 Texzi `DESIGN.md`（v1.3.1）与 `v0.5.0` 主题体系提炼并冻结于 [spec/texzi-origami-style.json](spec/texzi-origami-style.json)：

| 维度 | 规范定稿 |
| :--- | :--- |
| **画布与活性区** | `24×24` 网格，80% 光学活性区（`20×20` 安全框），所有动画帧严格不溢出 `0..24` |
| **两套定稿样式** | **折纸双色（`duotone`）**：深石板墨主描边 > 主色单点语义焦点 > 低权重柔光衬层<br>**纯线性（`outline`）**：纯单色清晰线条（`currentColor`），零衬层与底色残留 |
| **可调线宽** | 默认 `1.85`（支持 `1.5` / `1.85` / `2.2` 随字重调节），全圆头圆角连接 |
| **真遮挡机制** | 文件夹前片掀合、堆叠文档、复制双页等全部采用动态 SVG `<mask>` 几何遮挡，**纯线性动画中零透视** |
| **零顿挫动效与状态切换** | 纯圆弧太阳东升西落、单路径 Bézier 半月变眉月、中心四向变红关闭与动态 `<mask>` 擦写动效，并内置 **20 枚悬停/状态完全解耦的丝滑弹簧切换动画**（含禅模式/聚光灯/打字机三写作模式、太阳↔眉月真实切主题、粗体/斜体/删除线、最大化↔窗口化合一双态、展开↔收起、锁定↔解锁等），完整支持 `prefers-reduced-motion` |
| **5×2 主题联动** | 内置 Texzi 全部 5 套配色 × 浅/深色（柔光缎带 · 靛蓝夜海 · 秋日暖照 · 酒红琥珀 · 素白微岚） |

---

## 全量 99 枚图标总览

> 打开本地交互预览页 [dist/index.html](dist/index.html) 可直接使用顶部 **5×2 官方配色切换条**（柔光缎带 · 靛蓝夜海 · 秋日暖照 · 酒红琥珀 · 素白微岚，实时同步全部 99 枚图标、`--ic-stroke`/`--ic-accent`/`--ic-wash` 令牌与顶部「状态切换实景案例」工具条），并自由组合浅/深色、折纸双色/纯线性、线宽与 `0.4×` 慢速动效。

### 折纸双色（Duotone · 随深浅色主题切换）

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/gallery-duotone-dark.png">
  <img alt="Origami Icon 全量 99 枚图标总览 — 折纸双色（Duotone）" src="assets/readme/gallery-duotone-light.png" width="100%">
</picture>

### 五套官方配色对比（5×2 Duotone 实时主题联动）

以下 12 枚跨 6 大业务分类的代表图标由 HTML 渲染管线基于 `spec/palettes.json`（严格对齐 Texzi `DESIGN.md` 5×2 主题令牌）自动生成，展示全部 5 套官方配色在折纸双色样式下的视觉对照：

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/palette-compare-dark.png">
  <img alt="Origami Icon 五套官方配色折纸双色对比（柔光缎带 · 靛蓝夜海 · 秋日暖照 · 酒红琥珀 · 素白微岚）" src="assets/readme/palette-compare-light.png" width="100%">
</picture>

<details>
<summary>展开查看五套官方配色深色 / 浅色完整双版对照与令牌表</summary>

#### 浅色模式（Light · 5 套配色）
<img alt="Origami Icon 五套官方配色对比 — 浅色（Light）" src="assets/readme/palette-compare-light.png" width="100%">

#### 深色模式（Dark · 5 套配色）
<img alt="Origami Icon 五套官方配色对比 — 深色（Dark）" src="assets/readme/palette-compare-dark.png" width="100%">

| 配色 ID | 中文名 | 英文名 | 浅色令牌（`stroke` / `accent` / `wash`） | 深色令牌（`stroke` / `accent` / `wash`） |
| :--- | :--- | :--- | :--- | :--- |
| `soft-ribbon` | **柔光缎带**（默认） | Soft Ribbon | `#2B3042` / `#5B50E6` / `#D8D1FF` | `#E4E9F4` / `#9B92FF` / `#322D54` |
| `indigo-sea` | **靛蓝夜海** | Indigo Sea | `#1E2D4A` / `#2552B8` / `#C5DCFC` | `#DFEAF9` / `#74A9FF` / `#1C345E` |
| `autumn-glow` | **秋日暖照** | Autumn Glow | `#2C352B` / `#356B52` / `#C9E2D2` | `#E6E8DF` / `#8CC9AC` / `#26382E` |
| `burgundy-amber` | **酒红琥珀** | Burgundy Amber | `#3A232B` / `#8F1D48` / `#EFCAD6` | `#F0E4EA` / `#EC7D9E` / `#452132` |
| `mist-white` | **素白微岚** | Mist White | `#27303D` / `#394B61` / `#D2DCE8` | `#E4E9F1` / `#B8CBE0` / `#2A323D` |

</details>

<details>
<summary>展开查看纯线性（Outline）99 枚对照总览</summary>

<img alt="Origami Icon 全量 99 枚图标总览 — 纯线性（Outline）" src="assets/readme/gallery-outline-light.png" width="100%">

</details>

### 分类覆盖（6 大业务分类 · 99 枚）

| 分类 | 数量 | 覆盖范围与典型图标 | 原型对应 |
| :--- | :-: | :--- | :--- |
| **工作台与窗控** | 17 | `explorer` · `toolbox` · `outline` · `blitz-bolt`（闪写） · `zen-focus`（禅模式） · `spotlight-writing`（聚光灯模式） · `typewriter-mode`（打字机模式） · `sidebar-toggle` · `layout-switch` · `layout-modern` · `layout-bookshelf` · `split-view` · `split-vertical` · `window-minimize` · `window-maximize`（含窗口化还原态） · `window-close` · `context-menu` | 活动栏（含 v0.6.0 闪写入口）、三写作模式（`#48/#109/#110`）、布局与分屏切换、折纸窗控、边框右键菜单 |
| **导航与工作区** | 15 | `workspace-folder` · `refresh` · `plus` · `close` · `chevron-down/right` · `folder-open/plus` · `file-plus` · `trash` · `command`（Spotlight / 统一命令面板） · `command-spotlight`（备选） · `history` · `breadcrumb-path` · `open-docs` | 工作区文件夹、刷新同步、标签栏、面包屑、`#75` 回收站、`#76/#92/#118` Spotlight / 统一命令面板（采用 `#28 command`，`#95` 保留作备选） |
| **富文本与斜线块** | 19 | `markdown-doc` · `rich-mode` · `source-mode` · `bold` · `italic` · `strikethrough` · `inline-code` · `link` · `heading` · `list-ordered/unordered` · `task-checkbox` · `quote` · `code-block` · `divider-hr` · `image` · `formula-math` · `drag-handle` · `yaml-frontmatter` | P1 折纸文档、`#137` 富文本/纯文本双图标悬浮切换、富文本格式工具栏、`05-1` 斜线插入菜单、`#77` YAML 属性 |
| **表格与文字工具箱** | 16 | `table-grid` · `undo` · `redo` · `cut` · `copy` · `paste` · `select-all` · `row-insert-above/below` · `row-delete` · `col-insert-left/right` · `col-delete` · `align-left/center/right` | `#74` 文字工具箱与表格焦点上下文操作 |
| **搜索与替换** | 9 | `search` · `replace` · `match-case` · `whole-word` · `regex` · `selection-filter` · `arrow-up/down` · `goto-line` | `#73/#92` 独立搜索（侧栏搜索/文内查找/设置筛选）、跨文件替换、查找替换、转到行 |
| **设置、外观与状态** | 23 | `settings` · `settings-general` · `settings-editor` · `settings-files` · `ui-language` · `sun-light` · `moon-dark` · `theme-mode-toggle` · `theme-palette` · `keyboard` · `save` · `lock-readonly` · `restore-draft` · `language-code` · `check-confirm` · `info-help` · `warning-draft` · `error-octagon` · `bell-notice` · `update-download` · `update-restart` · `mobile-device` · `file-code` | `03-8` 设置全分组（`#92` 常用/编辑器/文件与恢复）、`#124` 界面语言、5×2 主题、v0.6.0 自动更新/通知栈/错误告警/移动版 |

完整 99 枚逐一原型出处对照表见 [docs/PROTOTYPE_MAPPING.md](docs/PROTOTYPE_MAPPING.md)。

---

## 快速使用

所有图标已预构建为 3 套开箱即用的资产目录（共 **297** 个 SVG）：

| 资产路径 | 适用场景 | 说明 |
| :--- | :--- | :--- |
| `dist/animated/<id>.svg` | Web / Electron / 交互文档 | 独立自包含悬停动效 SVG，默认折纸双色，可通过 CSS 变量动态联动主题与线宽 |
| `dist/static/duotone/<id>.svg` | Lunacy / Figma / Web 静态界面 | 干净静态折纸双色 SVG，无动画样式开销，支持 `--ic-stroke` / `--ic-accent` / `--ic-wash` 覆写 |
| `dist/static/outline/<id>.svg` | Texzi Rust / NSH 原生 UI / 单色工具栏 | 干净静态纯线性 SVG，使用 `currentColor` 继承前景，零衬层残留 |
| `dist/manifest.json` | 自动化工具与构建管线 | 全量 99 枚图标元数据、分类与文件路径清单 |

### 在 HTML / CSS 中使用折纸双色与纯线性样式

```html
<!-- 折纸双色（默认） -->
<div class="icon-host" data-style="duotone" style="--ic-stroke:#2B3042; --ic-accent:#5B50E6; --ic-wash:#D8D1FF; --ic-sw:1.85;">
  <!-- 内联 dist/animated/workspace-folder.svg 或 dist/static/duotone/workspace-folder.svg -->
</div>

<!-- 纯线性（单色继承，零透视遮罩生效） -->
<div class="icon-host" data-style="outline" style="--ic-stroke:#2B3042; --ic-sw:1.85;">
  <!-- 内联 dist/animated/workspace-folder.svg 或 dist/static/outline/workspace-folder.svg -->
</div>
```

---

## 本地构建与质检

需要 Node.js 18+（零 npm 第三方依赖；视觉图鉴渲染可选用本机 Edge / Chrome）：

```bash
# 重新生成全部 297 枚 SVG、dist/manifest.json、dist/index.html 与原型映射表
npm run build

# 运行全量结构校验（297 SVG 零缺失/零占位符/零高对比残留）并重新渲染全量 99 枚图鉴、5 套配色对比图与动效逐帧 QA
npm run qa

# 重新生成并渲染 README 深浅色 SVG 封面（含 830px / 360px GitHub 预览自查）
npm run render-hero
```

---

## 仓库结构

```text
origami-icon/
├── assets/
│   ├── oil-explore/         # 前期 oil-icon 3×3 风格定调原图、透明切片与品红 QA
│   └── readme/              # README 深浅色 SVG 封面、99 枚全量图鉴、5 套配色对比图与设计记录（DESIGN.md）
├── dist/
│   ├── animated/            # 99 枚独立悬停与状态切换动效 SVG
│   ├── static/duotone/      # 99 枚静态折纸双色 SVG
│   ├── static/outline/      # 99 枚静态纯线性 SVG（currentColor）
│   ├── index.html           # 交互式 99 枚折纸琉璃图标浏览器（含 5×2 配色实时切换与状态切换实景案例区）
│   └── manifest.json        # 机器可读全量图标清单
├── docs/
│   └── PROTOTYPE_MAPPING.md # Texzi-Review.free 87 屏 + v0.6.0–v0.6.2 原型 1:1 映射表
├── scripts/
│   ├── build.mjs            # 全量构建管线
│   ├── qa-check.mjs         # 结构、视觉图鉴与动效逐帧 QA
│   └── render-readme-hero.mjs
├── spec/
│   ├── palettes.json        # Texzi 5×2 官方色板 token
│   └── texzi-origami-style.json
└── src/
    ├── motion.css           # 全量 99 枚零顿挫动效与状态切换引擎
    ├── showcase-template.mjs
    └── icons/               # 6 组业务分类图标源定义（含 v0.6.1/v0.6.2 增量模块）
```

---

## 许可证

[MIT](LICENSE) © 2026 AiurArtanis
