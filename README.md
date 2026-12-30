<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/hero-dark.svg">
  <img alt="Origami Icon — Texzi 双版本长期并存图标系统：线稿版（161 枚全量）× 灵动版（29 枚 v2 琉璃折面与可逆动效）" src="assets/readme/hero-light.svg" width="100%">
</picture>

**Origami Icon** 是为原生 Windows Markdown 与文本工作台 **[Texzi](https://github.com/AiurArtanis/texzi)** 打造的「**折纸琉璃（Origami Glass）**」全量图标系统。

本仓库遵循**长期双版本并存规范（互不覆盖）**，同时维护两套正式图标体系，共享同一套 `#01–#161` 字符串 ID 与 6 大纯净业务分类：

| 正式版本 | 定位与核心特征 | 覆盖范围 | 资产路径 |
| :--- | :--- | :--- | :--- |
| **线稿版（Line Edition）** | 保持 `#01–#149` 编号稳定并补齐 `v0.8.0` 文字工具箱 12 枚核心图标 `#150–#161`（`#270`，全部 111 条命令 100% 专用覆盖、零占位回退）及 `#257` 等腰 90° 大纲折叠箭头；支持 `1.5 / 1.85 / 2.2` 线宽调节，适合密集编辑区、文字工具箱、命令面板与高对比度 | **全量 161 枚**（`duotone` + `outline` + `animated`，全部通过严格 XML 审计） | `dist/static/duotone/`<br>`dist/static/outline/`<br>`dist/animated/` |
| **灵动版（Fluid Edition v2）** | 独立并存的 v2 琉璃折面（`glass`）与可逆进度动效体系：后片→内页→遮挡前片绘制次序（**零 `<mask>` / 零滤镜**，兼容原生 NSH 实色路径）、光学尺寸分级线宽（`1.58 / 1.16 / 0.88`）、`5×2` 派生角色色（180 组最小对比度 `3.113:1`）、`0 ms` 起动与快扫立即折返 | **29 枚灵动版试点**（含资源管理器开合目录、大纲等腰 90° 折叠箭头 `chevron-down`/`chevron-right`、侧栏双态及**全部 10 项设置页导航**）；其余 132 枚在 `spec/migration.csv` 登记并显式回退至**线稿版**（绝不机械套渐变） | `dist/static/glass/`<br>`dist/v2/{glass,display,flat,poses}/`<br>`dist/v2/{reversible,tracks}/` |

[双版本设计规范](#双版本设计规范) · [灵动版图鉴（29 枚 v2 琉璃折面）](#灵动版fluid-edition-v2--29-枚琉璃折面试点) · [线稿版图鉴（全量 161 枚）](#线稿版line-edition--全量-161-枚) · [快速使用](#快速使用) · [本地构建与质检](#本地构建与质检) · [原型与命令映射表](docs/PROTOTYPE_MAPPING.md)

---

## 双版本设计规范

规范冻结于 [spec/texzi-origami-style.json](spec/texzi-origami-style.json)、[spec/themes.json](spec/themes.json)、[spec/motion.json](spec/motion.json)、[spec/migration.csv](spec/migration.csv) 与 [spec/command-icon-map.json](spec/command-icon-map.json)：

- **画布与几何**：两套版本统一遵守 `24×24` 网格、`2..22` 活性区（所有中间帧与半线宽严守 `0..24`）、外圆角 `~2.5`、45° 折角、每枚 ≤ 4 个语义部件。
- **线稿版（Line Edition · 161 枚）**：保留 `#01–#149` 编号稳定，新增 `v0.8.0` `#270` 文字工具箱 12 枚核心图标 `#150–#161`（升降序、去重、合并行、裁行尾空白、大小写、上一匹配镜像、移除光标、前后缀、包裹选区、压缩 JSON；共 111 条命令 100% 专用映射）；`#04 blitz-bolt` 静止态仅留居中纯净闪电；`#08 sidebar-toggle` 双态显式方向折角。
- **灵动版（Fluid Edition v2 · 29 枚）**：
  - 光学尺寸分级：`12–19 DIP` 去渐变与细高光（`1.58u`）；`20–31 DIP` 工作台版（`1.16u`）；`≥32 DIP` 展示母版（`0.88u`）；
  - 原生安全遮挡：先绘后片 → 再绘内页 → 再绘遮挡前片，**零 `<mask>`、零模糊、零滤镜**；
  - 可逆进度动效：`0 ms` 起动无排队；快扫中断按 `D × √|h₁−h₀|` 当场回转；悬停绝不提前勾选任务、抬起锁梁或误切侧栏方向；减少动效直达业务终态；
  - `#157` / `#192` 工作区 vs 普通目录开合：`#18 workspace-folder` 独占 45° 折角与亮纸内页；`#100 folder` 与 `#24 folder-open` 双版同源成对、空夹口零内页、底边与页签基线完全锁定；
  - `#187` / `#198` 设置页全量 10 项导航统一灵动版与光学居中（`cx=12.0, cy=12.0`），设置页「文件夹」分组直接复用 `#100 folder`（严守去重）。

> 打开离线交互预览页 [dist/index.html](dist/index.html)，点击顶栏 **「灵动版（v2 琉璃）」↔「线稿版（全量）」** 即可实时切换两套版本，并自由组合 5×2 官方配色、浅/深色、15–48 DIP 光学实尺、`1.5/1.85/2.2` 线宽、实色 Flat、`0.25×` 慢放与减少动效。

---

## 灵动版（Fluid Edition v2 · 29 枚琉璃折面试点）

### 全部 29 枚试点总览（浅色 & 深色）

<img alt="Origami Icon 灵动版（Fluid v2）全部 29 枚琉璃折面试点总览 — 浅色与深色" src="assets/readme/gallery-v2-glass-matrix.png" width="100%">

### 灵动版 · 五套官方配色对比（5×2 琉璃折面）

以下 12 枚灵动版试点代表图标由 `src/v2-art.mjs` 基于 `spec/themes.json` 自动派生角色色（`edge / signal / back / pane / fold`，全部 180 组图形色对最小对比度 **`3.113:1`**）并渲染：

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/palette-compare-dark.png">
  <img alt="Origami Icon 灵动版五套官方配色对比（柔光缎带 · 靛蓝夜海 · 秋日暖照 · 酒红琥珀 · 素白微岚）" src="assets/readme/palette-compare-light.png" width="100%">
</picture>

<details>
<summary>展开查看灵动版五套官方配色浅色 / 深色双版完整对照</summary>

#### 灵动版 · 浅色模式（Light · 5 套配色）
<img alt="Origami Icon 灵动版五套官方配色对比 — 浅色（Light）" src="assets/readme/palette-compare-light.png" width="100%">

#### 灵动版 · 深色模式（Dark · 5 套配色）
<img alt="Origami Icon 灵动版五套官方配色对比 — 深色（Dark）" src="assets/readme/palette-compare-dark.png" width="100%">

</details>

---

## 线稿版（Line Edition · 全量 161 枚）

### 线稿版 · 折纸双色（Duotone · 161 枚全量，右上角标「灵动」表示同步提供灵动版）

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/gallery-duotone-dark.png">
  <img alt="Origami Icon 线稿版全量 161 枚图标总览 — 折纸双色（Duotone）" src="assets/readme/gallery-duotone-light.png" width="100%">
</picture>

### 线稿版 · 五套官方配色对比（5×2 折纸双色）

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/palette-compare-line-dark.png">
  <img alt="Origami Icon 线稿版五套官方配色对比（柔光缎带 · 靛蓝夜海 · 秋日暖照 · 酒红琥珀 · 素白微岚）" src="assets/readme/palette-compare-line-light.png" width="100%">
</picture>

<details>
<summary>展开查看线稿版纯线性（Outline）161 枚总览 &amp; 5×2 源色令牌表</summary>

#### 线稿版 · 纯线性（Outline · 161 枚）
<img alt="Origami Icon 线稿版全量 161 枚图标总览 — 纯线性（Outline）" src="assets/readme/gallery-outline-light.png" width="100%">

#### 线稿版 · 五套配色浅色 / 深色双版
<img alt="Origami Icon 线稿版五套官方配色对比 — 浅色（Light）" src="assets/readme/palette-compare-line-light.png" width="100%">
<img alt="Origami Icon 线稿版五套官方配色对比 — 深色（Dark）" src="assets/readme/palette-compare-line-dark.png" width="100%">

| 配色 ID | 中文名 | 英文名 | 浅色源色（`stroke` / `accent` / `wash`） | 深色源色（`stroke` / `accent` / `wash`） |
| :--- | :--- | :--- | :--- | :--- |
| `soft-ribbon` | **柔光缎带**（默认） | Soft Ribbon | `#2B3042` / `#5B50E6` / `#D8D1FF` | `#E4E9F4` / `#9B92FF` / `#322D54` |
| `indigo-sea` | **靛蓝夜海** | Indigo Sea | `#1E2D4A` / `#2552B8` / `#C5DCFC` | `#DFEAF9` / `#74A9FF` / `#1C345E` |
| `autumn-glow` | **秋日暖照** | Autumn Glow | `#2C352B` / `#356B52` / `#C9E2D2` | `#E6E8DF` / `#8CC9AC` / `#26382E` |
| `burgundy-amber` | **酒红琥珀** | Burgundy Amber | `#3A232B` / `#8F1D48` / `#EFCAD6` | `#F0E4EA` / `#EC7D9E` / `#452132` |
| `mist-white` | **素白微岚** | Mist White | `#27303D` / `#394B61` / `#D2DCE8` | `#E4E9F1` / `#B8CBE0` / `#2A323D` |

</details>

### 分类覆盖（6 大纯净业务分类 · 161 枚）

| 分类 | 数量 | 覆盖范围与典型图标 | 原型与命令对应 |
| :--- | :-: | :--- | :--- |
| **工作台与窗控** | 23 | `explorer` · `toolbox` · `outline` · `blitz-bolt`（`#196` 静止纯净闪电） · `blitz-collect`（`#206` 整理到闪写） · `zen-focus/exit` · `fullscreen` · `spotlight-writing` · `typewriter-mode` · `sidebar-toggle`（`#195` 双态） · `layout-switch/modern/bookshelf` · `split-view/vertical` · `group-focus/merge` · `window-new/minimize/maximize/close` · `context-menu` | 活动栏、三写作模式、布局与分屏切换、折纸窗控、闪写整理与窗口/编辑组命令 |
| **导航与工作区** | 22 | `workspace-folder` · `folder`（`#100` 普通文件夹 & `#198` 设置「文件夹」） · `folder-open`（`#192` 双版成对） · `folder-close` · `folder-plus` · `file-open` · `file-plus` · `tab-close/reopen/next/prev` · `refresh` · `plus` · `close` · `chevron-down/right`（`#257` 等腰 90° 居中重绘） · `trash` · `command` · `command-spotlight`（备选） · `history` · `breadcrumb-path` · `open-docs` | `#157/#192` 工作区与普通目录分离成对、`#257` 大纲折叠箭头、标签栏命令、面包屑、`#75` 回收站、`#197` 统一命令面板 |
| **富文本与斜线块** | 27 | `markdown-doc` · `compare-docs`（`#207` 主动比较文稿） · `rich-mode` · `source-mode` · `bold` · `italic` · `strikethrough` · `inline-code` · `link` · `external-link` · `heading` · `list-ordered/unordered` · `task-checkbox` · `quote` · `code-block` · `exit-code-block` · `divider-hr` · `image` · `formula-math` · `drag-handle` · `yaml-frontmatter` · `word-wrap` · `space-cjk` · `sync-scroll` · `paste-markdown` · `copy-markdown` | P1 折纸文档、`#137` 双图标悬浮切换、`#207` 双稿对比、格式工具栏、斜线插入菜单、Markdown 命令 |
| **表格与文字工具箱** | 43 | `table-grid` · `undo/redo` · `cut/copy/paste/paste-plain` · `select-all/select-line` · `indent-increase/decrease` · `move-line-up/down` · `duplicate-line-up/down` · `delete-line` · `insert-line-above/below` · `cursor-add-above/below/undo/remove/clear` · `sort-ascending/descending` · `dedupe-lines` · `join-lines` · `trim-trailing` · `case-upper/lower` · `affix-lines` · `wrap-selection` · `minify` · `text-transform` · 表格行列增删与对齐 | `#74/#270` 文字工具箱全组（排序/清洗/字符转换/批量构造/压缩/多光标）、表格上下文操作 |
| **搜索与替换** | 17 | `search` · `search-folder` · `search-to-doc`（`#205` 搜索结果打开为文档） · `replace` · `match-case` · `whole-word` · `regex` · `selection-filter` · `match-add-next/prev`（`#124/#157` 镜像成对） · `match-select-all` · `arrow-up/down` · `goto-line` · `zoom-in/out/reset` | `#73/#92/#270` 独立搜索、跨文件夹搜索、`#205` 搜索结果转文档、匹配多选、正文缩放与转到行 |
| **设置、外观与状态** | 29 | `settings` · `settings-general/editor/files/logs` · `ui-language` · `sun-light/moon-dark/theme-mode-toggle` · `theme-palette`（`#187` 对称居中） · `keyboard` · `save/save-as/save-all` · `line-ending` · `lock-readonly` · `restore-draft` · `language-code` · `check-confirm` · `info-help` · `book-guide` · `paged-preview` · `warning-draft` · `error-octagon` · `bell-notice` · `update-download/restart` · `mobile-device` · `file-code` | `03-8` 设置全 10 项导航（100% 灵动版对齐）、`#124` 界面语言、5×2 主题、v0.6.0–v0.8.0 文件/帮助/分页预览 |

完整 161 枚逐一原型出处、双版本状态与 111 条可见命令映射见 [docs/PROTOTYPE_MAPPING.md](docs/PROTOTYPE_MAPPING.md)、[spec/migration.csv](spec/migration.csv) 与 [spec/command-icon-map.json](spec/command-icon-map.json)。

---

## 快速使用

| 版本 | 资产路径 | 数量 | 说明 |
| :--- | :--- | :---: | :--- |
| **线稿版** | `dist/static/duotone/<id>.svg` | 161 | 静态折纸双色 SVG（支持 `--ic-stroke` / `--ic-accent` / `--ic-wash` 覆写，严格 XML 合规） |
| **线稿版** | `dist/static/outline/<id>.svg` | 161 | 静态纯线性 SVG（`currentColor` 继承前景，零衬层残留，严格 XML 合规） |
| **线稿版** | `dist/animated/<id>.svg` | 161 | 独立悬停动效 SVG（`<![CDATA[...]]>` 严格 XML 合规） |
| **灵动版** | `dist/static/glass/<id>.svg` | 29 | 29 枚灵动版试点默认 24 DIP 琉璃折面 SVG（零 `<mask>` / 零滤镜） |
| **灵动版** | `dist/v2/{glass,display,flat,poses}/*` | 850 | 29 枚试点 × 5×2 主题工作台/48 DIP 展示母版、15/18/24 DIP NSH 实色回退与关键姿态 |
| **灵动版** | `dist/v2/reversible/<id>.json` | 29 | 33 档可逆进度采样（`schema: "reversible-2"`），供可逆进度控制器查表 |
| **灵动版** | `dist/v2/tracks/<id>-glass.frames` | 29 | 60 Hz 烘焙实色 `.frames` 联调样本 |
| **双版本与命令真源** | `dist/manifest.json` · `spec/command-icon-map.json` | 2 | 声明 `editions.line`（161 枚）、`editions.fluid`（29 枚）及 111 条统一命令映射 |

---

## 本地构建与质检

需要 Node.js 18+（零 npm 第三方依赖；视觉图鉴渲染可选用本机 Edge / Chrome）：

```bash
# 1. 全量生成线稿版 483 份 SVG + 灵动版 29 枚全量资产 + spec/resolved.json + spec/motion.json + dist/index.html + 映射表
npm run build

# 2. 运行结构校验、F119-F172 时序与 33/117/550 ms 快扫中断、180 组 5×2 对比度审计及双版本视觉 QA 图鉴渲染
npm run qa

# 3. 单独运行灵动版数学时序/对比度/资产完整性核验
npm run verify-v2

# 4. 重新生成并渲染 README 双版本深浅色 SVG 封面（含 830px / 360px GitHub 预览自查）
npm run render-hero
```

---

## 许可证

[MIT](LICENSE) © 2026 AiurArtanis
