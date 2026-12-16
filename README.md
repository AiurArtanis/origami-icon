<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/hero-dark.svg">
  <img alt="Origami Icon v2 — Texzi 折纸琉璃 101 枚动态与静态图标系统，展示 24×24 琉璃折面关键线校样与三样式对照" src="assets/readme/hero-light.svg" width="100%">
</picture>

**Origami Icon v2** 是为原生 Windows Markdown 与文本工作台 **[Texzi](https://github.com/AiurArtanis/texzi)** 打造的「**折纸琉璃（Origami Glass）**」全量图标系统。

全套保留既有 `#01–#99` 字符串 ID 与编号顺序不变，并正式纳入 **`#100 folder`（普通文件夹）** 与 **`#101 settings-logs`（应用日志）**，共覆盖 **101 枚图标 / 6 大纯净业务分类**。在完整保留 `duotone`（折纸双色）与 `outline`（纯线性）兼容资产的同时，v2 正式引入第三种样式 **「琉璃折面（`glass`）」**、**光学尺寸分级线宽（`1.58 / 1.16 / 0.88`）**、**零 `<mask>` / 零滤镜原生 NSH 实色路径**、**5×2 派生角色色（180 组最小对比度 `3.113:1`）** 与 **可逆进度动效控制器**。当前已完成 **首批 21 枚 v2 试点**（20 枚设计包试点 + `#101 settings-logs`），其余 80 枚在 [spec/migration.csv](spec/migration.csv) 中逐项登记并显式回退至 `duotone` / `outline`（绝不机械套渐变）。

[设计规范 v2](#设计规范-v2) · [首批 21 枚琉璃折面试点](#首批-21-枚琉璃折面-glass-试点) · [全量 101 枚总览](#全量-101-枚图标总览) · [快速使用](#快速使用) · [本地构建与质检](#本地构建与质检) · [原型映射表](docs/PROTOTYPE_MAPPING.md)

---

## 设计规范 v2

核心规范冻结于 [spec/texzi-origami-style.json](spec/texzi-origami-style.json)、[spec/themes.json](spec/themes.json)、[spec/motion.json](spec/motion.json) 与 [spec/migration.csv](spec/migration.csv)：

| 维度 | v2 规范定稿 |
| :--- | :--- |
| **画布与几何** | `24×24` 网格、`2..22` 活性区（所有中间帧与半线宽严守 `0..24`）、外圆角 `~2.5`、45° 切角、每枚 ≤ 4 个语义部件 |
| **三套样式体系** | **琉璃折面（`glass` · v2）**：以明度分前后、以同主题色带分材质，首批 21 枚试点<br>**折纸双色（`duotone`）**：保留全量 101 枚，适配密集编辑区与紧凑目录行<br>**纯线性（`outline`）**：保留全量 101 枚 `currentColor` 轮廓，适配高对比度（走宿主系统色）与面包屑 |
| **光学尺寸分级线宽** | `12–19 DIP` 去渐变与细高光（`glass` 主线 `1.58u`）；`20–31 DIP` 工作台版 `1.16u`；`≥32 DIP` 展示母版 `0.88u`；旧样式保持 `1.85u` |
| **真遮挡与原生兼容** | v2 采用「先绘后片 → 再绘内页 → 再绘遮挡前片」的真实绘制次序，**零 `<mask>`、零模糊、零滤镜**，直接兼容原生 NSH 实色路径；全部导出通过严格 XML 解析校验 |
| **可逆进度动效** | `0 ms` 起动无排队；快扫中断按 `D × √|h₁−h₀|` 当场回转；无整枚放大/漂起/循环呼吸/外发光；悬停绝不提前勾选任务或抬起锁梁；减少动效直达业务终态 |
| **#157 工作区 vs 普通目录** | `#18 workspace-folder` **独占 45° 折角与亮纸内页**（18 DIP 悬停前片下翻让出 ~30% 宽度并露纸，点击展开后纸再抬高）；`#100 folder` / `#24 folder-open` / `#25 folder-plus` 共用页签、背板与底边基线、**空夹口不带纸不带折角** |
| **5×2 派生角色色** | 由 `spec/themes.json` 自动派生 `edge / signal / back / tint / paneA/B/C / fold / glint`，10 套明暗组合 × 9 种背景共 180 组图形色对最小对比度 **`3.113:1`**（≥ 3:1） |

---

## 首批 21 枚琉璃折面（Glass）试点

> 打开离线交互页 [dist/index.html](dist/index.html) 可在 **琉璃折面 v2 / 折纸双色 / 纯线性**、**5×2 官方配色**、**15 / 18 / 20 / 24 / 48 DIP 实尺**、**实色 Flat**、**`0.25×` 慢放** 与 **减少动效** 之间实时对比，并在顶部现代/书架联调侧栏体验可逆悬停与快扫折返。

<img alt="Origami Icon v2 首批 21 枚琉璃折面（Glass）试点总览 — 浅色与深色" src="assets/readme/gallery-v2-glass-matrix.png" width="100%">

### 五套官方配色对比（5×2 琉璃折面 Glass）

以下 12 枚跨分类 v2 试点代表图标由 `src/v2-art.mjs` 基于 `spec/themes.json`（严格对齐 Texzi `DESIGN.md` 5×2 主题令牌）自动派生角色色并渲染：

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/palette-compare-dark.png">
  <img alt="Origami Icon v2 五套官方配色琉璃折面对比（柔光缎带 · 靛蓝夜海 · 秋日暖照 · 酒红琥珀 · 素白微岚）" src="assets/readme/palette-compare-light.png" width="100%">
</picture>

<details>
<summary>展开查看五套官方配色浅色 / 深色双版对照与源色令牌表</summary>

#### 浅色模式（Light · 5 套配色）
<img alt="Origami Icon v2 五套官方配色对比 — 浅色（Light）" src="assets/readme/palette-compare-light.png" width="100%">

#### 深色模式（Dark · 5 套配色）
<img alt="Origami Icon v2 五套官方配色对比 — 深色（Dark）" src="assets/readme/palette-compare-dark.png" width="100%">

| 配色 ID | 中文名 | 英文名 | 浅色源色（`stroke` / `accent` / `wash`） | 深色源色（`stroke` / `accent` / `wash`） |
| :--- | :--- | :--- | :--- | :--- |
| `soft-ribbon` | **柔光缎带**（默认） | Soft Ribbon | `#2B3042` / `#5B50E6` / `#D8D1FF` | `#E4E9F4` / `#9B92FF` / `#322D54` |
| `indigo-sea` | **靛蓝夜海** | Indigo Sea | `#1E2D4A` / `#2552B8` / `#C5DCFC` | `#DFEAF9` / `#74A9FF` / `#1C345E` |
| `autumn-glow` | **秋日暖照** | Autumn Glow | `#2C352B` / `#356B52` / `#C9E2D2` | `#E6E8DF` / `#8CC9AC` / `#26382E` |
| `burgundy-amber` | **酒红琥珀** | Burgundy Amber | `#3A232B` / `#8F1D48` / `#EFCAD6` | `#F0E4EA` / `#EC7D9E` / `#452132` |
| `mist-white` | **素白微岚** | Mist White | `#27303D` / `#394B61` / `#D2DCE8` | `#E4E9F1` / `#B8CBE0` / `#2A323D` |

</details>

---

## 全量 101 枚图标总览

### 折纸双色（Duotone · 101 枚全量兼容，右上角标 `v2` 为首批试点）

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/readme/gallery-duotone-dark.png">
  <img alt="Origami Icon 全量 101 枚图标总览 — 折纸双色（Duotone）" src="assets/readme/gallery-duotone-light.png" width="100%">
</picture>

<details>
<summary>展开查看纯线性（Outline）101 枚对照总览</summary>

<img alt="Origami Icon 全量 101 枚图标总览 — 纯线性（Outline）" src="assets/readme/gallery-outline-light.png" width="100%">

</details>

### 分类覆盖（6 大纯净业务分类 · 101 枚）

| 分类 | 数量 | 覆盖范围与典型图标 | 原型对应 |
| :--- | :-: | :--- | :--- |
| **工作台与窗控** | 17 | `explorer` · `toolbox` · `outline` · `blitz-bolt`（闪写） · `zen-focus` · `spotlight-writing` · `typewriter-mode` · `sidebar-toggle` · `layout-switch/modern/bookshelf` · `split-view/vertical` · `window-minimize/maximize/close` · `context-menu` | 活动栏、三写作模式、布局与分屏切换、折纸窗控、边框右键菜单 |
| **导航与工作区** | 16 | `workspace-folder`（工作区独占折角与内页） · `folder`（`#100` 普通文件夹空夹口） · `folder-open` · `folder-plus` · `refresh` · `plus` · `close` · `chevron-down/right` · `file-plus` · `trash` · `command`（Spotlight / 统一命令面板） · `command-spotlight`（备选） · `history` · `breadcrumb-path` · `open-docs` | `#157` 工作区与普通目录分离、标签栏、面包屑、`#75` 回收站、`#76/#92/#118` 统一命令面板 |
| **富文本与斜线块** | 19 | `markdown-doc` · `rich-mode` · `source-mode` · `bold` · `italic` · `strikethrough` · `inline-code` · `link` · `heading` · `list-ordered/unordered` · `task-checkbox` · `quote` · `code-block` · `divider-hr` · `image` · `formula-math` · `drag-handle` · `yaml-frontmatter` | P1 折纸文档、`#137` 双图标悬浮切换、格式工具栏、斜线插入菜单、`#77` YAML |
| **表格与文字工具箱** | 16 | `table-grid` · `undo` · `redo` · `cut` · `copy` · `paste` · `select-all` · `row-insert-above/below/delete` · `col-insert-left/right/delete` · `align-left/center/right` | `#74` 文字工具箱与表格上下文操作 |
| **搜索与替换** | 9 | `search` · `replace` · `match-case` · `whole-word` · `regex` · `selection-filter` · `arrow-up/down` · `goto-line` | `#73/#92` 独立搜索、跨文件替换、查找替换、转到行 |
| **设置、外观与状态** | 24 | `settings` · `settings-general` · `settings-editor` · `settings-files` · `settings-logs`（`#101` 应用日志） · `ui-language` · `sun-light` · `moon-dark` · `theme-mode-toggle` · `theme-palette` · `keyboard` · `save` · `lock-readonly` · `restore-draft` · `language-code` · `check-confirm` · `info-help` · `warning-draft` · `error-octagon` · `bell-notice` · `update-download` · `update-restart` · `mobile-device` · `file-code` | `03-8` 设置全分组（含 `#158` 应用日志）、`#124` 界面语言、5×2 主题、v0.6.0 更新与通知 |

完整 101 枚逐一原型出处与 v2 迁移状态见 [docs/PROTOTYPE_MAPPING.md](docs/PROTOTYPE_MAPPING.md) 与 [spec/migration.csv](spec/migration.csv)。

---

## 快速使用

| 资产路径 | 数量 | 适用场景与说明 |
| :--- | :---: | :--- |
| `dist/static/glass/<id>.svg` | 21 | v2 首批试点默认「琉璃折面」24 DIP 工作台 SVG（零 `<mask>` / 零滤镜） |
| `dist/v2/{glass,display,flat,poses}/*` | 614 | 21 枚试点 × 5×2 主题工作台/48 DIP 展示母版、15/18/24 DIP NSH 实色回退与关键姿态 |
| `dist/v2/reversible/<id>.json` | 21 | 33 档可逆进度采样（`schema: "reversible-2"`），供可逆进度控制器实时查表 |
| `dist/v2/tracks/<id>-glass.frames` | 21 | 60 Hz 烘焙实色 `.frames` 联调样本（兼容既有原生四轨结构） |
| `dist/static/duotone/<id>.svg` | 101 | 全量静态折纸双色 SVG（支持 `--ic-stroke` / `--ic-accent` / `--ic-wash` 覆写，严格 XML 合规） |
| `dist/static/outline/<id>.svg` | 101 | 全量静态纯线性 SVG（`currentColor` 继承前景，零衬层残留，严格 XML 合规） |
| `dist/animated/<id>.svg` | 101 | 全量独立悬停动效 SVG（`<![CDATA[...]]>` 严格 XML 合规） |
| `dist/manifest.json` | 1 | 101 枚全量元数据、v2 试点与显式回退声明清单 |

### 在 JS / 构建管线中调用 v2 参数化绘制引擎

```js
import fs from 'node:fs';
import { resolve, render } from './src/v2-art.mjs';

const themes = JSON.parse(fs.readFileSync('./spec/themes.json', 'utf8'));
const color = resolve(themes['indigo-sea'].dark);
const svg = render('workspace-folder', color, {
  uid: 'nav-workspace-1',
  size: 18,       // <20 自动切换紧凑 1.58u 实色；20-31 为 1.16u；>=32 display 为 0.88u
  progress: 0,    // 可逆悬停进度 h ∈ [0, 1]
  value: 1,       // 真实业务提交态 a ∈ [0, 1]
  flat: false,    // 设为 true 输出 NSH 原生零渐变实色路径
});
```

---

## 本地构建与质检

需要 Node.js 18+（零 npm 第三方依赖；视觉图鉴渲染可选用本机 Edge / Chrome）：

```bash
# 1. 全量生成 303 份兼容 SVG + 21 枚 v2 试点全量资产 + spec/resolved.json + spec/motion.json + dist/index.html + 映射表
npm run build

# 2. 运行结构校验、F119-F172 时序与 33/117/550 ms 快扫中断、180 组 5×2 对比度审计及视觉 QA 图鉴渲染
npm run qa

# 3. 单独运行 v2 数学时序/对比度/资产完整性核验
npm run verify-v2

# 4. 重新生成并渲染 README v2 深浅色 SVG 封面（含 830px / 360px GitHub 预览自查）
npm run render-hero
```

---

## 许可证

[MIT](LICENSE) © 2026 AiurArtanis
