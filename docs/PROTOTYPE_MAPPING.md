# Texzi-Review.free 全量原型图标映射表（161 枚 · 线稿版 & 灵动版长期并存）

> 本表由 `scripts/build.mjs` 自动生成，逐一追踪 `Texzi-Review.free`（7 页、87 屏画板、47 组件）与 `texzi-app`（含 v0.6.0–v0.8.0）原生工作台的全部图标槽位，并同时维护**「线稿版」**与**「灵动版」**两套独立资产。

- **两套长期并存体系（互不覆盖）**：
  - **线稿版（Line Edition · 全量 161 枚）**：保持 `#01–#149` 编号稳定，补齐 v0.8.0 文字工具箱 12 枚核心图标 `#150–#161`（`#270`）；默认线宽 `1.85`（支持 `1.5 / 1.85 / 2.2`），资产位于 `dist/static/duotone/`、`dist/static/outline/`、`dist/animated/`。
  - **灵动版（Fluid Edition v2 · 29 枚试点 + 132 枚规划）**：独立维护的琉璃折面（`glass`）与可逆进度动效体系，采用后片→内页→遮挡前片的真实绘制次序（零 `<mask>` / 零滤镜，适配原生 NSH 实色路径）、光学尺寸分级线宽 `1.58u`（12–19 DIP 去渐变）/ `1.16u`（20–31 DIP）/ `0.88u`（≥32 DIP 展示），资产位于 `dist/static/glass/` 与 `dist/v2/{glass,display,flat,poses,reversible,tracks}/`。其余 132 枚在 `spec/migration.csv` 登记并显式回退至线稿版（绝不机械套渐变）。
- **网格与几何**：`24×24` 网格 · `2..22` 活性区（所有中间帧与半线宽严守 `0..24`）· 外圆角 `~2.5` · 45° 折角 · 每枚 ≤ 4 语义部件
- **关键语义区分约定（v0.6.1 – v0.8.0）**：
  - **v0.8.0 文字工具箱 12 枚核心图标（`#270` · `#150–#161`）**：查重现有 149 枚零重复后顺延补齐：`#150 sort-ascending` / `#151 sort-descending`（成对升降序）、`#152 dedupe-lines`（稳定去重）、`#153 join-lines`（合并行，区别于 `#134 group-merge`）、`#154 trim-trailing`（删除行尾空白，区别于 `#138 space-cjk`）、`#155 case-upper` / `#156 case-lower`（大小写转换，区别于 `#69 match-case`）、`#157 match-add-prev`（与 `#124 match-add-next` 严格垂直镜像配对）、`#158 cursor-remove`（与 `#126 cursor-undo` / `#127 cursor-clear` 同族三连）、`#159 affix-lines`（行前后缀）、`#160 wrap-selection`（包裹选区，区别于 `#38 inline-code`）、`#161 minify`（压缩 JSON/结构化文本，区别于 `#89 file-code`）；H1–H6 标题统一复用 `#40 heading` + 色阶，不另增图标。
  - **大纲折叠箭头等腰 90° 光学居中重绘（`#257`）**：`#22 chevron-down`（`M6.5 9.25 L12.0 14.75 L17.5 9.25`）与 `#23 chevron-right`（`M9.25 6.5 L14.75 12.0 L9.25 17.5`）在**线稿版与灵动版双版统一升级**，严格共享同一套等腰直角折线几何（精确 `90.0°` 夹角、臂长 `7.78u`、圆头圆角），包围盒与视觉重心严锁 `(12.0, 12.0)`，`#23` 顺转 `+90°` 与 `#22` 零偏移像素重合，确保在 12/14/16/20 DIP 下与 H1–H4 任意字号标题天然垂直居中。
  - **v0.7.2 三大新功能专用命令图标（`#207` / `#206` / `#205`）**：查重现有 146 枚无语义重叠后，新增 `#147 compare-docs`（主动比较文稿 · 区别于 `#12 split-view` 与 `#139 sync-scroll`）、`#148 blitz-collect`（整理到闪写 · 区别于 `#04 blitz-bolt` 独立入口）、`#149 search-to-doc`（搜索结果打开为文档 · 区别于 `#129 search-folder`），维持统一命令面板 **111/111 (100%)** 零占位符契约。
  - **工作区入口 vs 普通文件夹（折叠/展开）（`#157` / `#192`）**：
    - `#18 workspace-folder`（工作区文件夹）：**线稿版**保留原版 45° 折纸微折角与探出书页；**灵动版**独占 45° 折角与亮纸内页，18 DIP 悬停前片下翻让出约 29–30% 图形宽度、显露亮纸（对齐 F119/F124/F129/F162/F163/F172 节拍）。
    - `#100 folder`（普通文件夹 · 折叠）与 `#24 folder-open`（打开文件夹 · 展开）：v0.7.0 起在**线稿版与灵动版双版同源成对**——共用完全一致的后片页签、底边基线、宽度（`cx=12.0`）与空夹口无内页/无折角特征，目录展开/收起零位移跳动、零风格切换！
  - **闪写静止态纯净闪电（`#196`）**：`#04 blitz-bolt` 在线稿版（`duotone` / `outline` / `animated`）与灵动版（`glass` / `poses/rest`）静止态均已移除右下孤立圆点/笔迹并水平居中（`cx=12.0`），仅保留纯净闪电轮廓（不影响独立状态徽标）。
  - **侧栏展开/收起双态显式方向（`#195`）**：`#08 sidebar-toggle` 升级为线稿版 + 灵动版双版双态图标：`rest (a=0)` 为**侧栏展开态**（宽侧栏 + 向内收起折角 `‹`）；`active (a=1)` 为**侧栏收起态**（贴边窄轨 + 向外展开折角 `›`），在浅/深色与玻璃/双色/纯线性三种样式下均一眼可辨。
  - **设置页全量 10 项导航光学居中对齐与「文件夹」分组（`#187` / `#198`）**：
    - 全部 10 项设置导航现已 **100% 升级为灵动版（Fluid v2）+ 线稿版双版齐备**（补齐 `#96 settings-general`、`#98 settings-files`、`#09 layout-switch`、`#92 update-download`，消除图 6 混用跳变），且全部完成 `cx=12.0, cy=12.0` 光学居中校准（重点修正 `#80 theme-palette` 对称居中色扇、`#97 settings-editor`、`#32 markdown-doc`、`#81 keyboard`、`#101 settings-logs`）。
    - **`#198` 设置页「文件夹」分组去重结论**：直接复用 `#100 folder`（普通文件夹，已双版齐备且 `cx=12.0` 光学居中，不重复造轮子；`#18 workspace-folder` 保持专用于单根工作区入口）。
  - **统一命令面板 91 条可见命令全覆盖（`#197`）**：覆盖率 **111/111 (100%)**，共使用 **103** 枚独立图标（复用既有 43 枚 + 新增专用 60 枚 `#102–#161`），彻底消除大面积回退 `source-mode`（`>_`）占位问题，机器可读真源见 `spec/command-icon-map.json`。
  - **Spotlight / 统一命令面板 vs 独立搜索（`#92/#118`）**：统一命令面板与 Spotlight 为同一面板，入口与面板头统一使用 `#28 command`；`#95 command-spotlight` 保留作备选；独立搜索保持专用于 `#67 search`。
  - **界面语言 vs 文档语法语言（`#124`）**：界面语言使用 `#99 ui-language`；文档语法高亮保持 `#85 language-code`。

## 一、全量 161 枚图标目录（`#01–#161`）

| # | Icon ID | 中文名 | 分类 | 双版本覆盖状态 | 位置 / 语义 | 原型出处（Texzi-Review.free / 实码） |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- |
| 01 | `explorer` | 资源管理器 | 工作台与窗控 | 线稿版 + **灵动版** (`glass`) | 活动栏 · 文件树 | FRAME: explorer (20x20 · 78x) · 活动栏按钮 / Default·选中 · app_shell.rs::FILES_ICON · v0.6.1 #92 纯线性减密优化 |
| 02 | `toolbox` | 文字工具箱 | 工作台与窗控 | 线稿版 + **灵动版** (`glass`) | 活动栏 · #74 / 06-3 | FRAME: toolbox (20x20 · 75x) · 06-3 · 文字工具箱 · 05-3 · 表格焦点与侧栏工具箱 · app_shell.rs::TOOLBOX_ICON |
| 03 | `outline` | 文档大纲 | 工作台与窗控 | 线稿版（灵动版回退 `duotone`） | 活动栏 · 标题层级树 | FRAME: docs (20x20) · 活动栏按钮 / 文档徽章 · app_shell.rs::OUTLINE_ICON |
| 04 | `blitz-bolt` | 闪写 | 工作台与窗控 | 线稿版 + **灵动版** (`glass`) | 活动栏第 4 位常驻入口 · 20 DIP · Win+B · #69 / #91 / #196 | v0.6.0 #69 闪写（活动栏 20 DIP / 独立窗顶栏 16 DIP） · v0.6.0 #91 边框右键菜单 (16 DIP) · v0.7.0 #196 静止态纯净闪电轮廓（移除右下孤立圆点/笔迹） |
| 05 | `zen-focus` | 禅模式 | 工作台与窗控 | 线稿版（灵动版回退 `duotone`） | 模式菜单 / 边框右键 / 活动栏 · F11 / Esc · 03-9 | FRAME: zen (20x20 · 68x) · 03-9 · 禅模式 · #110 禅模式平滑全屏过渡 |
| 06 | `spotlight-writing` | 聚光灯模式 | 工作台与窗控 | 线稿版（灵动版回退 `duotone`） | 模式菜单 / 边框右键 / 设置 · #109 · 写作模式卡 · 命令面板 | v0.6.0 #109 聚光灯模式重做（模式菜单 16 DIP / 边框右键 16 DIP / 设置写作模式卡 18 DIP / 命令面板 16 DIP） |
| 07 | `typewriter-mode` | 打字机模式 | 工作台与窗控 | 线稿版（灵动版回退 `duotone`） | 模式菜单 / 边框右键 / 设置 · #48 · 写作模式卡 · 命令面板 | v0.6.0 #48 打字机模式（活动行恒定居中锁定 · 模式菜单 16 DIP / 边框右键 16 DIP / 设置写作模式卡 18 DIP / 命令面板 16 DIP） |
| 08 | `sidebar-toggle` | 展开 / 收起侧栏 | 工作台与窗控 | 线稿版 + **灵动版** (`glass`) | 工作区槽位 · 03-4 / 03-10b / #195（rest=侧栏展开态 ‹ · active=侧栏收起态 ›） | FRAME: sidebar (20x20/18x18 · 20x) · 工作区槽位 / Default·收起 · 03-4 · 收起侧栏 · v0.7.0 #195 展开/收起双态显式方向标识（灵动版+线稿版同步） |
| 09 | `layout-switch` | 现代 ↔ 书架 | 工作台与窗控 | 线稿版 + **灵动版** (`glass`) | 右上角快速切布局 · workbench.layout | FRAME: layoutModern (18x18) · FRAME: layoutBookshelf (18x18) |
| 10 | `layout-modern` | 现代布局 | 工作台与窗控 | 线稿版（灵动版回退 `duotone`） | 顶栏布局切换 · 03-* 默认态 | FRAME: layoutModern (18x18 · 59x) · 03-1 · 现代 · 默认富文本 |
| 11 | `layout-bookshelf` | 书架布局 | 工作台与窗控 | 线稿版 + **灵动版** (`glass`) | 顶栏布局切换 · 04-* 书架态 | FRAME: layoutBookshelf (18x18 · 8x) · 04-1 · 默认与文件夹悬停 · 04-2 · 双组文档 |
| 12 | `split-view` | 左右分屏 | 工作台与窗控 | 线稿版 + **灵动版** (`glass`) | 路径导航 / 顶栏 · Ctrl+\ · #78 | FRAME: split (18x18/17x17 · 64x) · 03-3 · 左右分屏 · 04-2 · 双组文档 |
| 13 | `split-vertical` | 垂直上下分屏 | 工作台与窗控 | 线稿版（灵动版回退 `duotone`） | 顶栏拆分方向菜单 · #78 · 04-2e | 04-2e · 书架垂直分屏 · 底焦点 · workbench_chrome.rs::SPLIT_DOWN_ICON |
| 14 | `window-minimize` | 窗口最小化 | 工作台与窗控 | 线稿版（灵动版回退 `outline`） | 原生标题栏右上窗控 · 折纸平折收拢 | FRAME: winMin (15x15 · 73x) |
| 15 | `window-maximize` | 最大化 ↔ 窗口化 | 工作台与窗控 | 线稿版（灵动版回退 `outline`） | 原生标题栏右上窗控 · 双态合一 | FRAME: winMax (15x15 · 73x · 最大化 / 窗口化还原双态) |
| 16 | `window-close` | 窗口关闭 | 工作台与窗控 | 线稿版（灵动版回退 `outline`） | 原生标题栏右上窗控 · 双模式变红 | FRAME: winClose (15x15 · 73x) |
| 17 | `context-menu` | 边框右键菜单 | 工作台与窗控 | 线稿版（灵动版回退 `duotone`） | 窗口边框右键常用命令菜单 · #91 | v0.6.0 #91 窗口边框右键常用命令菜单 (16·20 DIP) |
| 18 | `workspace-folder` | 工作区文件夹 | 导航与工作区 | 线稿版 + **灵动版** (`glass`) | 单根工作区切换器 · #16/#75 | FRAME: folder (18x18 · 258x) · 工作区槽位 / Default · 03-6 · 切换工作区 · v0.6.1 #92 纯线性减密与消除双描边 |
| 19 | `refresh` | 刷新 / 同步 | 导航与工作区 | 线稿版（灵动版回退 `outline`） | 工作区与文件树 · F5 | 03-1 · 资源管理器 · 03-6 · 切换工作区 |
| 20 | `plus` | 新建文档 / 标签 | 导航与工作区 | 线稿版（灵动版回退 `outline`） | 标签栏 / 书架新建 · Ctrl+N | FRAME: plus (18x18 · 67x) · app_shell.rs::ADD_ICON |
| 21 | `close` | 关闭 / 清除 | 导航与工作区 | 线稿版（灵动版回退 `outline`） | 标签关闭 / 搜索清除 / 抽屉关闭 | FRAME: close (17x17/13x13) · FRAME: 关闭当前标签 (24x24 · 56x) · 查找替换 × · app_shell.rs::CLOSE_ICON |
| 22 | `chevron-down` | 下拉展开 / 收起 | 导航与工作区 | 线稿版 + **灵动版** (`glass`) | 大纲展开态 / 工作区菜单 / 树展开 / 对齐下拉 · #257（等腰 90° · 视觉重心锁定 12,12） | FRAME: chevD (13x13/12x12/11x11/8x8 · 416x) · 06-2 展开替换 ▾ · app_shell.rs::CHEVRON_DOWN_ICON · v0.7.2 #257 大纲折叠箭头等腰 90° 光学居中重绘（与 #23 chevron-right 零偏移成对） |
| 23 | `chevron-right` | 折叠 / 展开箭头 | 导航与工作区 | 线稿版 + **灵动版** (`glass`) | 大纲折叠态 / 路径导航面包屑 / 子菜单 / 折叠树 · #257（等腰 90° · 视觉重心锁定 12,12） | breadcrumbs.rs::CHEVRON_RIGHT · workspace_menu.rs · 03-6 切换工作区 › · v0.7.2 #257 大纲折叠箭头等腰 90° 光学居中重绘（+90° 旋转精确重合 #22 chevron-down） |
| 24 | `folder-open` | 打开文件夹 | 导航与工作区 | 线稿版 + **灵动版** (`glass`) | 目录树展开目录 / 工作区下拉 / 空状态 · #192（与 #100 folder 同源成对） | 03-6 · 打开文件夹… · 03-5 · 未打开文件夹 · 04-4 · 无文件夹 · v0.7.0 #192 资源管理器展开目录与 #100 folder 双版成对对齐 |
| 25 | `folder-plus` | 新建文件夹 | 导航与工作区 | 线稿版（灵动版回退 `duotone`） | 书架文件夹行悬停新建 | 书架行 / 悬停新建 · 04-1 · 默认与文件夹悬停 |
| 26 | `file-plus` | 新建文件 | 导航与工作区 | 线稿版（灵动版回退 `duotone`） | 资源管理器 / 书架悬停新建 | 书架行 / 悬停新建 · 04-1 · 默认与文件夹悬停 |
| 27 | `trash` | 移入回收站 | 导航与工作区 | 线稿版（灵动版回退 `outline`） | 工作区删除确认 · #75 · 03-6b | 03-6 · 删除文件夹 · 03-6b · 删除文件夹 · 移入回收站确认 |
| 28 | `command` | 统一命令 | 导航与工作区 | 线稿版 + **灵动版** (`glass`) | Spotlight / 统一命令面板入口与面板头 · Ctrl+K · #76/#92/#118 | 03-7 · 统一命令（Spotlight 与命令面板为同一面板，顶栏入口与面板头统一使用本图标） · 03-7b · 命令 · 结果及键帽 · v0.6.1 #92 / #118 统一命令入口与面板头 |
| 29 | `history` | 历史记录 | 导航与工作区 | 线稿版（灵动版回退 `duotone`） | Ctrl+K 历史范围 · #76 · 03-7d | 03-7d · 历史 · 完整路径 · 统一命令 / Default |
| 30 | `breadcrumb-path` | 路径导航 | 导航与工作区 | 线稿版（灵动版回退 `outline`） | 编辑器顶栏分段路径 · #78 | 路径导航 / Default · 路径导航 / 目录菜单 · 04-2 · 顶栏焦点路径 |
| 31 | `open-docs` | 已打开文档 | 导航与工作区 | 线稿版（灵动版回退 `duotone`） | 书架顶部打开文档组 · 04-1 / 04-3 | 04-1 · 打开的文档 4 · 04-3 · 收起侧栏 · 打开文档 |
| 32 | `markdown-doc` | 折纸文档 | 富文本与斜线块 | 线稿版 + **灵动版** (`glass`) | P1 纸面 / 富文本正文 · 05-1 文本 | 03-1 · 默认富文本 · 05-1 · 斜线插入菜单（文本） · 书架行 / Default |
| 33 | `rich-mode` | 富文本模式 | 富文本与斜线块 | 线稿版（灵动版回退 `outline`） | 正文模式双图标悬浮切换 · A≡ · #137 | FRAME: richIco (17x17/15x15 · 8x) · 正文模式 / Default·窄窗 · app_shell.rs::FORMAT_ICON · v0.6.2 #137 双图标悬浮切换配对优化 |
| 34 | `source-mode` | 纯文本源码 | 富文本与斜线块 | 线稿版（灵动版回退 `outline`） | 正文模式双图标悬浮切换 · >_ · #137 | FRAME: srcIco (17x17/15x15 · 8x) · 正文模式 / 源码·窄窗 · app_shell.rs::SOURCE_ICON · v0.6.2 #137 去框中框与 rich-mode 光学齐平 |
| 35 | `bold` | 粗体 | 富文本与斜线块 | 线稿版（灵动版回退 `outline`） | 富文本工具栏 · Ctrl+B | rich_toolbar.rs::bold · 03-1 · 现代 · 默认富文本 · 05-1 · 斜线插入菜单 |
| 36 | `italic` | 斜体 | 富文本与斜线块 | 线稿版（灵动版回退 `outline`） | 富文本工具栏 · Ctrl+I | rich_toolbar.rs::italic |
| 37 | `strikethrough` | 删除线 | 富文本与斜线块 | 线稿版（灵动版回退 `outline`） | 富文本工具栏 · 删除线 | rich_toolbar.rs::strikethrough |
| 38 | `inline-code` | 行内代码 | 富文本与斜线块 | 线稿版（灵动版回退 `outline`） | 富文本工具栏 · `code` | rich_toolbar.rs::inlineCode |
| 39 | `link` | 链接 / Wiki 跳转 | 富文本与斜线块 | 线稿版（灵动版回退 `outline`） | 富文本 / 斜线菜单 / 05-6 URL 与 Wiki | rich_toolbar.rs::LINK_GLYPH · 05-1 · 斜线插入菜单（链接） · 05-6 · URL 与 Wiki 跳转 |
| 40 | `heading` | 标题块 | 富文本与斜线块 | 线稿版（灵动版回退 `outline`） | 斜线插入菜单 · # 标题 | 05-1 · 斜线插入菜单（标题） |
| 41 | `list-ordered` | 有序列表 | 富文本与斜线块 | 线稿版（灵动版回退 `outline`） | 斜线插入菜单 · 1. 有序列表 | 05-1 · 斜线插入菜单（有序列表） |
| 42 | `list-unordered` | 无序列表 | 富文本与斜线块 | 线稿版（灵动版回退 `outline`） | 斜线插入菜单 · 无序列表 | 05-1 · 斜线插入菜单（无序列表） |
| 43 | `task-checkbox` | 任务列表 | 富文本与斜线块 | 线稿版 + **灵动版** (`glass`) | 斜线菜单 / 03-1d 任务 / 06-2 勾选 | 03-1d · 任务 · 已取消完成 · 05-1 · 斜线插入菜单（任务） · 06-2 · 复选框·选中 |
| 44 | `quote` | 引用块 | 富文本与斜线块 | 线稿版 + **灵动版** (`outline`) | 斜线插入菜单 · > 引用 | 05-1 · 斜线插入菜单（引用） · 03-1 · 引用块正文 |
| 45 | `code-block` | 代码围栏 | 富文本与斜线块 | 线稿版（灵动版回退 `outline`） | 斜线菜单 / 05-4 代码围栏 | 05-1 · 斜线插入菜单（代码块） · 05-4 · 块手柄与公式、代码围栏 |
| 46 | `divider-hr` | 分隔线 | 富文本与斜线块 | 线稿版（灵动版回退 `outline`） | 斜线插入菜单 · --- 分隔线 | 05-1 · 斜线插入菜单（分隔线） |
| 47 | `image` | 插入图片 | 富文本与斜线块 | 线稿版 + **灵动版** (`duotone`) | 斜线菜单 / 05-5 图片宽度 | 05-1 · 斜线插入菜单（图片） · 05-5 · 图片宽度与未命名草稿 |
| 48 | `formula-math` | 数学公式 | 富文本与斜线块 | 线稿版（灵动版回退 `outline`） | 05-4 公式编辑 · Σ | 05-4 · 块手柄与公式、代码围栏 · 05-4b · 公式 · 已收起编辑 · 05-4c · 公式 · 已提交修改 |
| 49 | `drag-handle` | 块拖拽手柄 | 富文本与斜线块 | 线稿版（灵动版回退 `outline`） | 05-4 块级悬停手柄 · ⋮⋮ | 05-4 · 块手柄与公式、代码围栏 (⋮⋮) |
| 50 | `yaml-frontmatter` | 笔记属性 YAML | 富文本与斜线块 | 线稿版（灵动版回退 `duotone`） | 笔记属性切换 · #77 · {} YAML | 03-1c · 笔记属性 · 折叠 · 03-1e · 笔记属性 · 单列 · 03-1f · 笔记属性 · YAML 原文 |
| 51 | `table-grid` | 表格操作 | 表格与文字工具箱 | 线稿版（灵动版回退 `duotone`） | 文字工具箱上下文 · #74 | 05-2 · 表格命令 · 05-3 · 表格焦点与侧栏工具箱 · 表格工具 / Default |
| 52 | `undo` | 撤销 | 表格与文字工具箱 | 线稿版（灵动版回退 `outline`） | 文字工具箱 · Ctrl+Z | 06-3 · 文字工具箱（撤销） · 05-3 · 表格操作撤销 |
| 53 | `redo` | 重做 | 表格与文字工具箱 | 线稿版（灵动版回退 `outline`） | 文字工具箱 · Ctrl+Y | 06-3 · 文字工具箱（重做） |
| 54 | `cut` | 剪切 | 表格与文字工具箱 | 线稿版（灵动版回退 `outline`） | 文字工具箱 · Ctrl+X | 06-3 · 文字工具箱（剪切） |
| 55 | `copy` | 复制 | 表格与文字工具箱 | 线稿版 + **灵动版** (`glass`) | 文字工具箱 / 代码围栏 · Ctrl+C | 06-3 · 文字工具箱（复制） · 05-4 · 代码围栏（复制） |
| 56 | `paste` | 粘贴 | 表格与文字工具箱 | 线稿版（灵动版回退 `outline`） | 文字工具箱 · Ctrl+V | 06-3 · 文字工具箱（粘贴） |
| 57 | `select-all` | 全选 | 表格与文字工具箱 | 线稿版（灵动版回退 `outline`） | 文字工具箱 · Ctrl+A | 06-3 · 文字工具箱（全选） |
| 58 | `row-insert-above` | 前插一行 | 表格与文字工具箱 | 线稿版（灵动版回退 `duotone`） | 表格上下文 · ＋行 / 前插一行 · #74 | 05-3 · 表格焦点与侧栏工具箱（前插一行） · 表格工具 / Default (＋行) |
| 59 | `row-insert-below` | 后插一行 | 表格与文字工具箱 | 线稿版（灵动版回退 `duotone`） | 表格上下文 · 后插一行 · #74 | 05-3 · 表格焦点与侧栏工具箱（后插一行） |
| 60 | `row-delete` | 删除当前行 | 表格与文字工具箱 | 线稿版（灵动版回退 `duotone`） | 表格上下文 · −行 / 删除当前行 · #74 | 05-3 · 表格焦点与侧栏工具箱（删除当前行） · 表格工具 / Default (−行) |
| 61 | `col-insert-left` | 前插一列 | 表格与文字工具箱 | 线稿版（灵动版回退 `duotone`） | 表格上下文 · ＋列 / 前插一列 · #74 | 05-3 · 表格焦点与侧栏工具箱（前插一列） · 表格工具 / Default (＋列) |
| 62 | `col-insert-right` | 后插一列 | 表格与文字工具箱 | 线稿版（灵动版回退 `duotone`） | 表格上下文 · 后插一列 · #74 | 05-3 · 表格焦点与侧栏工具箱（后插一列） |
| 63 | `col-delete` | 删除当前列 | 表格与文字工具箱 | 线稿版（灵动版回退 `duotone`） | 表格上下文 · −列 / 删除当前列 · #74 | 05-3 · 表格焦点与侧栏工具箱（删除当前列） · 表格工具 / Default (−列) |
| 64 | `align-left` | 左对齐 | 表格与文字工具箱 | 线稿版（灵动版回退 `outline`） | 表格列对齐 · 对齐 ▾ | 表格工具 / 列对齐 |
| 65 | `align-center` | 居中对齐 | 表格与文字工具箱 | 线稿版（灵动版回退 `outline`） | 表格列对齐 · 对齐 ▾ | 表格工具 / 列对齐 |
| 66 | `align-right` | 右对齐 | 表格与文字工具箱 | 线稿版（灵动版回退 `outline`） | 表格列对齐 · 对齐 ▾ | 表格工具 / 列对齐 |
| 67 | `search` | 搜索 | 搜索与替换 | 线稿版 + **灵动版** (`glass`) | 独立搜索 · 侧栏跨文件搜索 / 文内查找 / 设置筛选 · Ctrl+F · #73 | FRAME: search (20x20/18x18/16x16/15x15) · 06-1 · 侧栏搜索 · 03-8 · 设置搜索 · v0.6.1 #92 专用于独立搜索（Spotlight / 统一命令面板入口与面板头统一采用 #28 command） |
| 68 | `replace` | 查找替换 | 搜索与替换 | 线稿版（灵动版回退 `duotone`） | 侧栏跨文件替换 / 文内替换 · Ctrl+H · #73 | 06-2 · 侧栏搜索 · 文件夹与替换 · 06-3 · 替换 Ctrl+H · 查找替换 / 替换 |
| 69 | `match-case` | 区分大小写 | 搜索与替换 | 线稿版（灵动版回退 `outline`） | 搜索选项 · Aa | 06-1 · 侧栏搜索 (Aa) · 06-2 · 文件夹与替换 (Aa) · 查找替换 / Default (Aa) |
| 70 | `whole-word` | 全词匹配 | 搜索与替换 | 线稿版（灵动版回退 `outline`） | 搜索选项 · ab | 06-1 · 侧栏搜索 (ab) · 06-2 · 文件夹与替换 (ab) · 查找替换 / Default (ab) |
| 71 | `regex` | 正则表达式 | 搜索与替换 | 线稿版（灵动版回退 `outline`） | 搜索选项 · .* | 06-1 · 侧栏搜索 (.*) · 06-2 · 文件夹与替换 (.*) · 查找替换 / Default (.*) |
| 72 | `selection-filter` | 在选区中查找 | 搜索与替换 | 线稿版（灵动版回退 `duotone`） | 当前文件搜索过滤 · 06-1 选区 | 06-1 · 侧栏搜索 · 当前文件（选区） |
| 73 | `arrow-up` | 上一个匹配 | 搜索与替换 | 线稿版（灵动版回退 `outline`） | 查找替换导航 · ↑ | 查找替换 / Default (↑) · 06-1 · ↑↓ 切换命中 |
| 74 | `arrow-down` | 下一个匹配 | 搜索与替换 | 线稿版（灵动版回退 `outline`） | 查找替换导航 · ↓ | 查找替换 / Default (↓) · 06-1 · ↑↓ 切换命中 |
| 75 | `goto-line` | 转到行 / 列 | 搜索与替换 | 线稿版（灵动版回退 `duotone`） | 转到行浮层 · Ctrl+G · 06-5b | 转到行 / Default·输入 · 06-5b · 转到行与列 |
| 76 | `settings` | 设置与主题 | 设置、外观与状态 | 线稿版 + **灵动版** (`glass`) | 活动栏底端 · Ctrl+, · 5×2 主题 | FRAME: gear (20x20 · 68x) · FRAME: gearSm (15x15/16x16 · 60x) · 03-8 · 设置 |
| 77 | `sun-light` | 浅色外观 | 设置、外观与状态 | 线稿版（灵动版回退 `duotone`） | 设置 · 外观模式 · 浅色 | 03-8 · 设置（浅色） · 03-8f · 外观 · 用户 · 07 · 5×2 主题对照墙 |
| 78 | `moon-dark` | 深色外观 | 设置、外观与状态 | 线稿版（灵动版回退 `duotone`） | 设置 · 外观模式 · 深色 | 03-8 · 设置（深色） · 03-8f · 外观 · 用户 · 07 · 5×2 主题对照墙 |
| 79 | `theme-mode-toggle` | 浅色 ↔ 深色切换 | 设置、外观与状态 | 线稿版（灵动版回退 `duotone`） | 设置 / 顶栏快捷外观切换 · 太阳 ↔ 眉月 | 03-8 · 外观模式（浅色 / 深色切换） · 07 · 5×2 主题对照墙 |
| 80 | `theme-palette` | 主题配色 | 设置、外观与状态 | 线稿版 + **灵动版** (`glass`) | 设置 · 5×2 主题色板 | 01-1 · 五套主题与材质 · 03-8 · 主题配色 · 主题预览 / 5套 |
| 81 | `keyboard` | 快捷键 | 设置、外观与状态 | 线稿版 + **灵动版** (`glass`) | 设置分类 · 快捷键 · 03-8j | 03-8 · 设置分类（快捷键） · 03-8j · 快捷键 · 用户范围 |
| 82 | `save` | 保存文档 | 设置、外观与状态 | 线稿版（灵动版回退 `duotone`） | 文档保存 / 另存为 · Ctrl+S | 05-5b · 保存文档… · 06-6 · 另存为… · 03-8j · Ctrl+S |
| 83 | `lock-readonly` | 只读 / 锁定 | 设置、外观与状态 | 线稿版 + **灵动版** (`glass`) | 只读分页预览 / 锁定标签 · 06-6 | 06-6 · 只读分页与恢复 · tab_actions.rs::lock |
| 84 | `restore-draft` | 恢复草稿 / 默认 | 设置、外观与状态 | 线稿版（灵动版回退 `duotone`） | 文件与恢复 / 恢复默认 · 06-6 / 03-8 | 06-6 · 恢复上次会话的草稿 · 06-7b · 已保留恢复草稿 · 03-8 · 恢复默认 |
| 85 | `language-code` | 语言模式 | 设置、外观与状态 | 线稿版（灵动版回退 `outline`） | 底栏语言选择器 · 03-10c / 06-8 | 语言选择器 / Default·无结果 · 03-10c/d · 最小窗口语言筛选 · 06-8a/b · 语言模式 |
| 86 | `check-confirm` | 确认 / 回执 | 设置、外观与状态 | 线稿版（灵动版回退 `duotone`） | 替换回执 / 当前选中 · ✓ | 06-2b · 替换完成回执 (✓) · 03-6 · 当前勾选 (✓) · 03-8 · 柔光缎带 (✓) |
| 87 | `info-help` | 信息提示与帮助 | 设置、外观与状态 | 线稿版（灵动版回退 `duotone`） | 信息通知横幅（#94 复用） / 侧栏搜索说明 · ? / ℹ | 06-1 / 06-2 · 帮助图标 (?) · 02 · Component Library (info circle) · v0.6.0 #94 信息严重度通知横幅 (16 DIP · 复用去重原拟 info-circle) |
| 88 | `warning-draft` | 未保存提醒 | 设置、外观与状态 | 线稿版（灵动版回退 `duotone`） | 关闭未保存草稿 / 回收站确认 · 06-7 | 草稿确认 / Default·保存前 · 06-7 · 关闭未保存草稿 · 03-6b · 移入回收站确认 |
| 89 | `file-code` | 代码源码文件 | 设置、外观与状态 | 线稿版（灵动版回退 `duotone`） | 文件树 RS/代码文档 · 03-2 | 03-2 · 代码源码与多选 · 03-1 · highlight.rs (RS) |
| 90 | `error-octagon` | 错误告警 | 设置、外观与状态 | 线稿版（灵动版回退 `duotone`） | 错误持久通知横幅 / 校验失败 · #94 / #20 | v0.6.0 #94 错误持久通知横幅 (16 DIP) · v0.6.0 #20 SHA-256 校验失败 / #19 权限丢失错误卡 (16·20 DIP) |
| 91 | `bell-notice` | 通知队列 | 设置、外观与状态 | 线稿版 + **灵动版** (`glass`) | 右下角通知栈折叠胶囊 · 14 / 16 DIP · #94 | v0.6.0 #94 通知横幅（右下角通知栈折叠胶囊 14·16 DIP） |
| 92 | `update-download` | 检查与下载更新 | 设置、外观与状态 | 线稿版 + **灵动版** (`glass`) | 设置 · 关于与更新 · 发现新版本 · #20 | v0.6.0 #20 自动更新（设置侧栏导航 16 DIP / 发现新版本卡片头与下载按钮 16·20 DIP） |
| 93 | `update-restart` | 重启并完成更新 | 设置、外观与状态 | 线稿版（灵动版回退 `duotone`） | 更新就绪通知横幅 / P3 重启弹窗 · #20 | v0.6.0 #20 自动更新（更新已就绪横幅 16 DIP / P3 重启确认弹窗 20·24 DIP） |
| 94 | `mobile-device` | 移动版与原件同步 | 设置、外观与状态 | 线稿版（灵动版回退 `duotone`） | 移动版探索原型 / 原件直写标识 · #19 | v0.6.0 #19 移动版探索原型与原件直写标识 (16·20·24 DIP) |
| 95 | `command-spotlight` | 统一命令入口 | 导航与工作区 | 线稿版（灵动版回退 `duotone`） | 备选命令入口图标（当前 Spotlight / 统一命令面板采用 #28 command） | 备选命令入口图标（保留于 99 枚库中，当前 Spotlight / 统一命令面板入口与面板头统一采用 #28 command） |
| 96 | `settings-general` | 常用设置 | 设置、外观与状态 | 线稿版 + **灵动版** (`glass`) | 设置页左侧分组 · 常用 · #92 | v0.6.1 #92 设置页「常用」分组导航图标 (16 DIP) · 03-8 · 设置 |
| 97 | `settings-editor` | 编辑器设置 | 设置、外观与状态 | 线稿版 + **灵动版** (`glass`) | 设置页左侧分组 · 编辑器 · #92 / #187 | v0.6.1 #92 设置页「编辑器」分组导航图标 (16 DIP) · 03-8 · 设置 · v0.7.0 #187 设置导航光学居中校准 |
| 98 | `settings-files` | 文件与恢复设置 | 设置、外观与状态 | 线稿版 + **灵动版** (`glass`) | 设置页左侧分组 · 文件与恢复 · #92 | v0.6.1 #92 设置页「文件与恢复」分组导航图标 (16 DIP · 与页内恢复默认按钮 #84 restore-draft 区分) · 03-8 · 设置 |
| 99 | `ui-language` | 界面语言 | 设置、外观与状态 | 线稿版（灵动版回退 `duotone`） | 设置页 · 切换 Texzi 界面语言（简中 / EN） · #124 | v0.6.2 #124 支持切换 Texzi 界面语言（16 DIP · 与文档语法高亮 #85 language-code 区分） |
| 100 | `folder` | 普通文件夹 | 导航与工作区 | 线稿版 + **灵动版** (`glass`) | 目录树 / 书架普通文件夹 / 设置页「文件夹」分组（#157 / #192 / #198 复用去重） | v0.6.4 #157 普通目录与工作区入口分离（15 DIP 现代文件树 & 书架目录行，空夹口不带纸不带折角） · v0.7.0 #192 与 #24 folder-open 双版成对对齐 · v0.7.0 #198 设置页「文件夹」分组导航复用 (16 DIP · 严守去重规范) |
| 101 | `settings-logs` | 应用日志 | 设置、外观与状态 | 线稿版 + **灵动版** (`glass`) | 设置页左侧分组 · 应用日志（报错 / 更新 / 应用内提示）· #158 / #187 | v0.6.3 #158 设置页新增「应用日志」分组导航与日志面板标题（16 DIP · 与 #96/#97/#98/#99 齐平，区别于 #91 实时通知） · v0.7.0 #187 设置导航垂直光学居中校准 |
| 102 | `file-open` | 打开文件 | 导航与工作区 | 线稿版（灵动版回退 `duotone`） | 统一命令面板 · texzi.file.open · #197 | v0.7.0 #197 命令面板专用图标 (texzi.file.open · 16 DIP) |
| 103 | `folder-close` | 关闭文件夹 | 导航与工作区 | 线稿版（灵动版回退 `duotone`） | 统一命令面板 · texzi.folder.close · #197 | v0.7.0 #197 命令面板专用图标 (texzi.folder.close · 16 DIP) |
| 104 | `save-as` | 另存为 | 设置、外观与状态 | 线稿版（灵动版回退 `duotone`） | 统一命令面板 · texzi.file.saveAs · #197 | v0.7.0 #197 命令面板专用图标 (texzi.file.saveAs · 16 DIP) |
| 105 | `save-all` | 全部保存 | 设置、外观与状态 | 线稿版（灵动版回退 `duotone`） | 统一命令面板 · texzi.file.saveAll · #197 | v0.7.0 #197 命令面板专用图标 (texzi.file.saveAll · 16 DIP) |
| 106 | `line-ending` | 转换换行符 | 设置、外观与状态 | 线稿版（灵动版回退 `duotone`） | 统一命令面板 · texzi.file.changeEol · #197 | v0.7.0 #197 命令面板专用图标 (texzi.file.changeEol · 16 DIP) |
| 107 | `window-new` | 新建窗口 | 工作台与窗控 | 线稿版（灵动版回退 `duotone`） | 统一命令面板 · texzi.window.new · #197 | v0.7.0 #197 命令面板专用图标 (texzi.window.new · 16 DIP) |
| 108 | `paste-plain` | 原样粘贴文本 | 表格与文字工具箱 | 线稿版（灵动版回退 `duotone`） | 统一命令面板 · texzi.edit.pastePlain · #197 | v0.7.0 #197 命令面板专用图标 (texzi.edit.pastePlain · 16 DIP) |
| 109 | `indent-increase` | 增加缩进 | 表格与文字工具箱 | 线稿版（灵动版回退 `outline`） | 统一命令面板 · texzi.edit.indent · #197 | v0.7.0 #197 命令面板专用图标 (texzi.edit.indent · 16 DIP) |
| 110 | `indent-decrease` | 减少缩进 | 表格与文字工具箱 | 线稿版（灵动版回退 `outline`） | 统一命令面板 · texzi.edit.outdent · #197 | v0.7.0 #197 命令面板专用图标 (texzi.edit.outdent · 16 DIP) |
| 111 | `move-line-up` | 上移行 / 块 | 表格与文字工具箱 | 线稿版（灵动版回退 `duotone`） | 统一命令面板 · texzi.edit.moveLineUp / texzi.markdown.moveBlockUp · #197 | v0.7.0 #197 命令面板专用图标（行/块垂直上移共享组 · 16 DIP） |
| 112 | `move-line-down` | 下移行 / 块 | 表格与文字工具箱 | 线稿版（灵动版回退 `duotone`） | 统一命令面板 · texzi.edit.moveLineDown / texzi.markdown.moveBlockDown · #197 | v0.7.0 #197 命令面板专用图标（行/块垂直下移共享组 · 16 DIP） |
| 113 | `duplicate-line-up` | 向上复制行 | 表格与文字工具箱 | 线稿版（灵动版回退 `duotone`） | 统一命令面板 · texzi.edit.copyLineUp · #197 | v0.7.0 #197 命令面板专用图标 (texzi.edit.copyLineUp · 16 DIP) |
| 114 | `duplicate-line-down` | 向下复制行 | 表格与文字工具箱 | 线稿版（灵动版回退 `duotone`） | 统一命令面板 · texzi.edit.copyLineDown · #197 | v0.7.0 #197 命令面板专用图标 (texzi.edit.copyLineDown · 16 DIP) |
| 115 | `delete-line` | 删除整行 | 表格与文字工具箱 | 线稿版（灵动版回退 `duotone`） | 统一命令面板 · texzi.edit.deleteLine · #197 | v0.7.0 #197 命令面板专用图标 (texzi.edit.deleteLine · 16 DIP · 区别于表格 #60 row-delete) |
| 116 | `insert-line-above` | 在上方插入行 | 表格与文字工具箱 | 线稿版（灵动版回退 `duotone`） | 统一命令面板 · texzi.edit.insertLineAbove · #197 | v0.7.0 #197 命令面板专用图标 (texzi.edit.insertLineAbove · 16 DIP · 区别于表格 #58 row-insert-above) |
| 117 | `insert-line-below` | 在下方插入行 | 表格与文字工具箱 | 线稿版（灵动版回退 `duotone`） | 统一命令面板 · texzi.edit.insertLineBelow · #197 | v0.7.0 #197 命令面板专用图标 (texzi.edit.insertLineBelow · 16 DIP · 区别于表格 #59 row-insert-below) |
| 118 | `select-line` | 选择当前行 | 表格与文字工具箱 | 线稿版（灵动版回退 `duotone`） | 统一命令面板 · texzi.selection.line · #197 | v0.7.0 #197 命令面板专用图标 (texzi.selection.line · 16 DIP) |
| 119 | `zoom-in` | 放大正文 | 搜索与替换 | 线稿版（灵动版回退 `duotone`） | 统一命令面板 · texzi.view.pageZoomIn · #197 | v0.7.0 #197 命令面板专用图标 (texzi.view.pageZoomIn · 16 DIP) |
| 120 | `zoom-out` | 缩小正文 | 搜索与替换 | 线稿版（灵动版回退 `duotone`） | 统一命令面板 · texzi.view.pageZoomOut · #197 | v0.7.0 #197 命令面板专用图标 (texzi.view.pageZoomOut · 16 DIP) |
| 121 | `zoom-reset` | 恢复正文缩放 | 搜索与替换 | 线稿版（灵动版回退 `duotone`） | 统一命令面板 · texzi.view.pageZoomReset · #197 | v0.7.0 #197 命令面板专用图标 (texzi.view.pageZoomReset · 16 DIP) |
| 122 | `cursor-add-above` | 在上方添加光标 | 表格与文字工具箱 | 线稿版（灵动版回退 `duotone`） | 统一命令面板 · texzi.multicursor.above · #197 | v0.7.0 #197 命令面板专用图标 (texzi.multicursor.above · 16 DIP) |
| 123 | `cursor-add-below` | 在下方添加光标 | 表格与文字工具箱 | 线稿版（灵动版回退 `duotone`） | 统一命令面板 · texzi.multicursor.below · #197 | v0.7.0 #197 命令面板专用图标 (texzi.multicursor.below · 16 DIP) |
| 124 | `match-add-next` | 选择下一个相同内容 | 搜索与替换 | 线稿版（灵动版回退 `duotone`） | 统一命令面板 · texzi.multicursor.addNext · #197 | v0.7.0 #197 命令面板专用图标 (texzi.multicursor.addNext · 16 DIP) |
| 125 | `match-select-all` | 选中全部相同匹配 | 搜索与替换 | 线稿版（灵动版回退 `duotone`） | 统一命令面板 · texzi.multicursor.selectAllOccurrences / texzi.find.selectAllMatches · #197 | v0.7.0 #197 命令面板专用图标（全部相同匹配多选共享组 · 16 DIP） |
| 126 | `cursor-undo` | 撤销光标操作 | 表格与文字工具箱 | 线稿版（灵动版回退 `duotone`） | 统一命令面板 · texzi.multicursor.undo · #197 | v0.7.0 #197 命令面板专用图标 (texzi.multicursor.undo · 16 DIP) |
| 127 | `cursor-clear` | 清除额外选区 | 表格与文字工具箱 | 线稿版（灵动版回退 `duotone`） | 统一命令面板 · texzi.multicursor.clear · #197 | v0.7.0 #197 命令面板专用图标 (texzi.multicursor.clear · 16 DIP) |
| 128 | `tab-close` | 关闭标签 | 导航与工作区 | 线稿版（灵动版回退 `duotone`） | 统一命令面板 · texzi.tab.close · #197 | v0.7.0 #197 命令面板专用图标 (texzi.tab.close · 16 DIP · 区别于查找关闭 #21 close) |
| 129 | `search-folder` | 在文件夹中查找 | 搜索与替换 | 线稿版（灵动版回退 `duotone`） | 统一命令面板 · texzi.find.inFolder · #197 | v0.7.0 #197 命令面板专用图标 (texzi.find.inFolder · 16 DIP) |
| 130 | `tab-reopen` | 重新打开已关闭标签 | 导航与工作区 | 线稿版（灵动版回退 `duotone`） | 统一命令面板 · texzi.tab.reopenClosed · #197 | v0.7.0 #197 命令面板专用图标 (texzi.tab.reopenClosed · 16 DIP) |
| 131 | `tab-next` | 下一个标签 | 导航与工作区 | 线稿版（灵动版回退 `duotone`） | 统一命令面板 · texzi.tab.next · #197 | v0.7.0 #197 命令面板专用图标 (texzi.tab.next · 16 DIP) |
| 132 | `tab-prev` | 上一个标签 | 导航与工作区 | 线稿版（灵动版回退 `duotone`） | 统一命令面板 · texzi.tab.previous · #197 | v0.7.0 #197 命令面板专用图标 (texzi.tab.previous · 16 DIP) |
| 133 | `group-focus` | 聚焦编辑组 | 工作台与窗控 | 线稿版（灵动版回退 `duotone`） | 统一命令面板 · texzi.group.focusIndex · #197 | v0.7.0 #197 命令面板专用图标 (texzi.group.focusIndex · 16 DIP) |
| 134 | `group-merge` | 合并为单一编辑组 | 工作台与窗控 | 线稿版（灵动版回退 `duotone`） | 统一命令面板 · texzi.group.joinAll · #197 | v0.7.0 #197 命令面板专用图标 (texzi.group.joinAll · 16 DIP) |
| 135 | `zen-exit` | 退出禅模式 | 工作台与窗控 | 线稿版（灵动版回退 `duotone`） | 统一命令面板 · texzi.view.exitZen · #197 | v0.7.0 #197 命令面板专用图标 (texzi.view.exitZen · 16 DIP · 与 #05 zen-focus 反向呼应) |
| 136 | `fullscreen` | 切换全屏 | 工作台与窗控 | 线稿版（灵动版回退 `duotone`） | 统一命令面板 · texzi.view.toggleFullScreen · #197 | v0.7.0 #197 命令面板专用图标 (texzi.view.toggleFullScreen · 16 DIP) |
| 137 | `word-wrap` | 自动换行 | 富文本与斜线块 | 线稿版（灵动版回退 `duotone`） | 统一命令面板 · texzi.editor.toggleWrap · #197 | v0.7.0 #197 命令面板专用图标 (texzi.editor.toggleWrap · 16 DIP) |
| 138 | `space-cjk` | 整理中英文空格 | 富文本与斜线块 | 线稿版（灵动版回退 `duotone`） | 统一命令面板 · texzi.markdown.spaceCjk · #197 | v0.7.0 #197 命令面板专用图标 (texzi.markdown.spaceCjk · 16 DIP) |
| 139 | `sync-scroll` | 同步滚动 | 富文本与斜线块 | 线稿版（灵动版回退 `duotone`） | 统一命令面板 · texzi.markdown.toggleSyncScroll · #197 | v0.7.0 #197 命令面板专用图标 (texzi.markdown.toggleSyncScroll · 16 DIP) |
| 140 | `paste-markdown` | 粘贴 Markdown | 富文本与斜线块 | 线稿版（灵动版回退 `duotone`） | 统一命令面板 · texzi.markdown.pasteMarkdown · #197 | v0.7.0 #197 命令面板专用图标 (texzi.markdown.pasteMarkdown · 16 DIP) |
| 141 | `copy-markdown` | 复制为 Markdown | 富文本与斜线块 | 线稿版（灵动版回退 `duotone`） | 统一命令面板 · texzi.markdown.copyMarkdown · #197 | v0.7.0 #197 命令面板专用图标 (texzi.markdown.copyMarkdown · 16 DIP) |
| 142 | `exit-code-block` | 退出代码块 | 富文本与斜线块 | 线稿版（灵动版回退 `duotone`） | 统一命令面板 · texzi.markdown.exitCodeBlock · #197 | v0.7.0 #197 命令面板专用图标 (texzi.markdown.exitCodeBlock · 16 DIP) |
| 143 | `external-link` | 打开当前链接 | 富文本与斜线块 | 线稿版（灵动版回退 `duotone`） | 统一命令面板 · texzi.markdown.openCurrentLink · #197 | v0.7.0 #197 命令面板专用图标 (texzi.markdown.openCurrentLink · 16 DIP) |
| 144 | `book-guide` | 使用说明 | 设置、外观与状态 | 线稿版（灵动版回退 `duotone`） | 统一命令面板 · texzi.help.guide · #197 | v0.7.0 #197 命令面板专用图标 (texzi.help.guide · 16 DIP · 与 #87 info-help 关于区分) |
| 145 | `paged-preview` | 只读分页查看 | 设置、外观与状态 | 线稿版（灵动版回退 `duotone`） | 统一命令面板 · texzi.view.openPagedPreview · #197 | v0.7.0 #197 命令面板专用图标 (texzi.view.openPagedPreview · 16 DIP) |
| 146 | `text-transform` | 文本批量转换 | 表格与文字工具箱 | 线稿版（灵动版回退 `duotone`） | 统一命令面板 · texzi.text.transform · #197 | v0.7.0 #197 命令面板专用图标 (texzi.text.transform · 16 DIP) |
| 147 | `compare-docs` | 主动比较文稿 | 富文本与斜线块 | 线稿版（灵动版回退 `duotone`） | 统一命令面板 / 标签菜单 / 文件多选 · texzi.compare.open · #207 | v0.7.2 #207 主动比较文稿（对比剪贴板 / 上次保存 / 另一标签 / 两文件 · 16 DIP · 清晰区别于 #12 split-view 普通分屏） |
| 148 | `blitz-collect` | 整理到闪写 | 工作台与窗控 | 线稿版（灵动版回退 `duotone`） | 统一命令面板 / 文件树多选 / 正文选区 / 搜索结果 · texzi.blitz.collect · #206 | v0.7.2 #206 整理到闪写（多源素材汇集至闪写 · 16 DIP · 清晰区别于 #04 blitz-bolt 独立闪电入口） |
| 149 | `search-to-doc` | 搜索结果打开为文档 | 搜索与替换 | 线稿版（灵动版回退 `duotone`） | 侧栏搜索工具栏 / 统一命令面板 · texzi.find.openResultsAsDocument · #205 | v0.7.2 #205 将搜索结果固定为带来源的只读文档标签页（16 DIP · 清晰区别于 #129 search-folder 目录查找） |
| 150 | `sort-ascending` | 升序排序 | 表格与文字工具箱 | 线稿版（灵动版回退 `duotone`） | 文字工具箱 · 整理与清洗 · texzi.text.sortAsc / sortNatural / sortItems · #270 | v0.8.0 #270 文字工具箱核心图标（升序排序 / 自然数排序 / 按分隔符排序去重 · 16 DIP · 与 #151 sort-descending 镜像成对） |
| 151 | `sort-descending` | 降序排序 | 表格与文字工具箱 | 线稿版（灵动版回退 `duotone`） | 文字工具箱 · 整理与清洗 · texzi.text.sortDesc · #270 | v0.8.0 #270 文字工具箱核心图标（降序排序 · 16 DIP · 与 #150 sort-ascending 严格镜像成对） |
| 152 | `dedupe-lines` | 稳定去重 | 表格与文字工具箱 | 线稿版（灵动版回退 `duotone`） | 文字工具箱 · 整理与清洗 · texzi.text.dedupe · #270 | v0.8.0 #270 文字工具箱核心图标（稳定去重 · 16 DIP · 替代原 #55 copy 占位） |
| 153 | `join-lines` | 合并行 | 表格与文字工具箱 | 线稿版（灵动版回退 `duotone`） | 文字工具箱 · 行与段落 / 整理与清洗 / 批量构造 · texzi.edit.joinLines / collapseBlank / joinWith · #270 | v0.8.0 #270 文字工具箱核心图标（合并行 / 合并连续空行 / 用分隔符连接 · 16 DIP · 区别于 #134 group-merge 窗格合并） |
| 154 | `trim-trailing` | 删除行尾空白 | 表格与文字工具箱 | 线稿版（灵动版回退 `duotone`） | 文字工具箱 · 整理与清洗 · texzi.text.trimEnd / trimChars · #270 | v0.8.0 #270 文字工具箱核心图标（去除行尾空白 / 删除行首尾字符 · 16 DIP · 替代原 #138 space-cjk） |
| 155 | `case-upper` | 转为大写 | 表格与文字工具箱 | 线稿版（灵动版回退 `duotone`） | 文字工具箱 · 字符转换 · texzi.text.upper · #270 | v0.8.0 #270 文字工具箱核心图标（转为大写 · 16 DIP · 与 #156 case-lower 成对，区分 #69 match-case） |
| 156 | `case-lower` | 转为小写 | 表格与文字工具箱 | 线稿版（灵动版回退 `duotone`） | 文字工具箱 · 字符转换 · texzi.text.lower · #270 | v0.8.0 #270 文字工具箱核心图标（转为小写 · 16 DIP · 与 #155 case-upper 基准线齐平成对） |
| 157 | `match-add-prev` | 选择上一个相同内容 | 搜索与替换 | 线稿版（灵动版回退 `duotone`） | 文字工具箱 · 选区与多光标 · texzi.multicursor.addPrevious · #270 | v0.8.0 #270 文字工具箱核心图标（选择上一个相同内容 · 16 DIP · 与 #124 match-add-next 严格垂直镜像配对） |
| 158 | `cursor-remove` | 移除最近添加的光标 | 表格与文字工具箱 | 线稿版（灵动版回退 `duotone`） | 文字工具箱 · 选区与多光标 · texzi.multicursor.removeLast · #270 | v0.8.0 #270 文字工具箱核心图标（移除最近添加的光标 · 16 DIP · 与 #126 cursor-undo / #127 cursor-clear 视觉同族三连） |
| 159 | `affix-lines` | 添加或移除前后缀 | 表格与文字工具箱 | 线稿版（灵动版回退 `duotone`） | 文字工具箱 · 批量构造 · texzi.text.affix · #270 | v0.8.0 #270 文字工具箱核心图标（添加或移除行前后缀 · 16 DIP · 替代原 #117 insert-line-below） |
| 160 | `wrap-selection` | 用内容包裹选区 | 表格与文字工具箱 | 线稿版（灵动版回退 `duotone`） | 文字工具箱 · 批量构造 · texzi.text.wrap · #270 | v0.8.0 #270 文字工具箱核心图标（用指定内容包裹选区 · 16 DIP · 替代原 #38 inline-code） |
| 161 | `minify` | 压缩 JSON / 结构化文本 | 表格与文字工具箱 | 线稿版（灵动版回退 `duotone`） | 文字工具箱 · 文本格式化 · texzi.text.minifyJson · #270 | v0.8.0 #270 文字工具箱核心图标（压缩 JSON / XML / TOML · 16 DIP · 消除与 #89 file-code 撞车） |

## 二、`#197` 统一命令面板全量 111 条可见命令 → 图标映射表（100% 覆盖）

> 机器可读真源：`spec/command-icon-map.json`（追踪自 `crates/texzi-app/src/native_menu.rs` + `spotlight.rs` + `app_shell.rs::supported`）。

### 语义共享说明（仅 6 组近义命令共享图标）

| 共享图标 | 共享命令 ID | 共享合理性说明 |
| :--- | :--- | :--- |
| `#111 move-line-up` | `texzi.edit.moveLineUp` · `texzi.markdown.moveBlockUp` | 二者均为将当前编辑单元（纯文本行或 Markdown 块）向上移动一位的垂直重排动作，视觉语义完全一致。 |
| `#112 move-line-down` | `texzi.edit.moveLineDown` · `texzi.markdown.moveBlockDown` | 二者均为将当前编辑单元（纯文本行或 Markdown 块）向下移动一位的垂直重排动作，视觉语义完全一致。 |
| `#125 match-select-all` | `texzi.multicursor.selectAllOccurrences` · `texzi.find.selectAllMatches` | 二者均将文档中全部相同匹配项一键转为多选区，操作目标与视觉反馈高度一致。 |
| `#150 sort-ascending` | `texzi.text.sortAsc` · `texzi.text.sortNatural` · `texzi.text.sortItems` | 三者均为按升序递增规则重排行或分隔项的排序整理动作（v0.8.0 #270 精简复用约定）。 |
| `#153 join-lines` | `texzi.edit.joinLines` · `texzi.text.collapseBlank` · `texzi.text.joinWith` | 三者均为将多行或连续空行收拢合并为紧凑行/分隔连接的合并行动作（v0.8.0 #270 精简复用约定）。 |
| `#154 trim-trailing` | `texzi.text.trimEnd` · `texzi.text.trimChars` | 二者均为裁除行尾多余空白或首尾指定字符的清洗动作（v0.8.0 #270 精简复用约定）。 |

### 全部 111 条可见命令逐一映射

| # | Command ID | 分组 | 命令名称 | 对应 Origami Icon | 状态 |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 01 | `texzi.file.new` | 文件 | 新建文本 | `#026 file-plus` (新建文件) | 复用既有 |
| 02 | `texzi.file.open` | 文件 | 打开文件 | `#102 file-open` (打开文件) | 新增专用 |
| 03 | `texzi.folder.open` | 文件 | 打开文件夹 | `#024 folder-open` (打开文件夹) | 复用既有 |
| 04 | `texzi.folder.close` | 文件 | 关闭文件夹 | `#103 folder-close` (关闭文件夹) | 新增专用 |
| 05 | `texzi.file.save` | 文件 | 保存 | `#082 save` (保存文档) | 复用既有 |
| 06 | `texzi.file.saveAs` | 文件 | 另存为 | `#104 save-as` (另存为) | 新增专用 |
| 07 | `texzi.file.saveAll` | 文件 | 全部保存 | `#105 save-all` (全部保存) | 新增专用 |
| 08 | `texzi.file.changeEol` | 文件 | 转换换行符 | `#106 line-ending` (转换换行符) | 新增专用 |
| 09 | `texzi.window.new` | 窗口 | 新建窗口 | `#107 window-new` (新建窗口) | 新增专用 |
| 10 | `texzi.window.close` | 窗口 | 关闭窗口 | `#016 window-close` (窗口关闭) | 复用既有 |
| 11 | `texzi.edit.undo` | 编辑 | 撤销 | `#052 undo` (撤销) | 复用既有 |
| 12 | `texzi.edit.redo` | 编辑 | 重做 | `#053 redo` (重做) | 复用既有 |
| 13 | `texzi.edit.cut` | 编辑 | 剪切 | `#054 cut` (剪切) | 复用既有 |
| 14 | `texzi.edit.copy` | 编辑 | 复制 | `#055 copy` (复制) | 复用既有 |
| 15 | `texzi.edit.paste` | 编辑 | 粘贴 | `#056 paste` (粘贴) | 复用既有 |
| 16 | `texzi.edit.pastePlain` | 编辑 | 原样粘贴文本 | `#108 paste-plain` (原样粘贴文本) | 新增专用 |
| 17 | `texzi.edit.selectAll` | 编辑 | 全选 | `#057 select-all` (全选) | 复用既有 |
| 18 | `texzi.edit.indent` | 编辑 | 增加缩进 | `#109 indent-increase` (增加缩进) | 新增专用 |
| 19 | `texzi.edit.outdent` | 编辑 | 减少缩进 | `#110 indent-decrease` (减少缩进) | 新增专用 |
| 20 | `texzi.edit.moveLineUp` | 编辑 | 上移行 | `#111 move-line-up` (上移行 / 块) | 新增（语义共享组） |
| 21 | `texzi.edit.moveLineDown` | 编辑 | 下移行 | `#112 move-line-down` (下移行 / 块) | 新增（语义共享组） |
| 22 | `texzi.edit.copyLineUp` | 编辑 | 向上复制行 | `#113 duplicate-line-up` (向上复制行) | 新增专用 |
| 23 | `texzi.edit.copyLineDown` | 编辑 | 向下复制行 | `#114 duplicate-line-down` (向下复制行) | 新增专用 |
| 24 | `texzi.edit.deleteLine` | 编辑 | 删除整行 | `#115 delete-line` (删除整行) | 新增专用 |
| 25 | `texzi.edit.insertLineAbove` | 编辑 | 在上方插入行 | `#116 insert-line-above` (在上方插入行) | 新增专用 |
| 26 | `texzi.edit.insertLineBelow` | 编辑 | 在下方插入行 | `#117 insert-line-below` (在下方插入行) | 新增专用 |
| 27 | `texzi.selection.line` | 选择 | 选择当前行 | `#118 select-line` (选择当前行) | 新增专用 |
| 28 | `texzi.view.pageZoomIn` | 视图 | 放大正文 | `#119 zoom-in` (放大正文) | 新增专用 |
| 29 | `texzi.view.pageZoomOut` | 视图 | 缩小正文 | `#120 zoom-out` (缩小正文) | 新增专用 |
| 30 | `texzi.view.pageZoomReset` | 视图 | 恢复正文缩放 | `#121 zoom-reset` (恢复正文缩放) | 新增专用 |
| 31 | `texzi.navigation.toggleOutline` | 导航 | 切换组内大纲或缩略图 | `#003 outline` (文档大纲) | 复用既有 |
| 32 | `texzi.view.toggleTypewriter` | 视图 | 打字机模式 | `#007 typewriter-mode` (打字机模式) | 复用既有 |
| 33 | `texzi.view.toggleWritingSpotlight` | 视图 | 聚光灯模式 | `#006 spotlight-writing` (聚光灯模式) | 复用既有 |
| 34 | `texzi.navigation.gotoLine` | 导航 | 转到行/列 | `#075 goto-line` (转到行 / 列) | 复用既有 |
| 35 | `texzi.multicursor.above` | 多光标 | 在上方添加光标 | `#122 cursor-add-above` (在上方添加光标) | 新增专用 |
| 36 | `texzi.multicursor.below` | 多光标 | 在下方添加光标 | `#123 cursor-add-below` (在下方添加光标) | 新增专用 |
| 37 | `texzi.multicursor.addNext` | 多光标 | 选择下一个相同内容 | `#124 match-add-next` (选择下一个相同内容) | 新增专用 |
| 38 | `texzi.multicursor.selectAllOccurrences` | 多光标 | 选择所有相同内容 | `#125 match-select-all` (选中全部相同匹配) | 新增（语义共享组） |
| 39 | `texzi.multicursor.undo` | 多光标 | 撤销上次光标操作 | `#126 cursor-undo` (撤销光标操作) | 新增专用 |
| 40 | `texzi.find.open` | 查找 | 查找 | `#067 search` (搜索) | 复用既有 |
| 41 | `texzi.find.next` | 查找 | 下一个匹配 | `#074 arrow-down` (下一个匹配) | 复用既有 |
| 42 | `texzi.find.previous` | 查找 | 上一个匹配 | `#073 arrow-up` (上一个匹配) | 复用既有 |
| 43 | `texzi.find.toggleCase` | 查找 | 区分大小写 | `#069 match-case` (区分大小写) | 复用既有 |
| 44 | `texzi.find.toggleWholeWord` | 查找 | 全字/部分匹配 | `#070 whole-word` (全词匹配) | 复用既有 |
| 45 | `texzi.find.toggleRegex` | 查找 | 正则表达式 | `#071 regex` (正则表达式) | 复用既有 |
| 46 | `texzi.find.toggleSelection` | 查找 | 仅在选区中查找 | `#072 selection-filter` (在选区中查找) | 复用既有 |
| 47 | `texzi.find.selectAllMatches` | 查找 | 选中全部查找匹配 | `#125 match-select-all` (选中全部相同匹配) | 新增（语义共享组） |
| 48 | `texzi.find.close` | 查找 | 关闭查找栏 | `#021 close` (关闭 / 清除) | 复用既有 |
| 49 | `texzi.find.inFolder` | 查找 | 在文件夹中查找 | `#129 search-folder` (在文件夹中查找) | 新增专用 |
| 50 | `texzi.tab.close` | 标签 | 关闭标签 | `#128 tab-close` (关闭标签) | 新增专用 |
| 51 | `texzi.tab.reopenClosed` | 标签 | 重新打开已关闭标签 | `#130 tab-reopen` (重新打开已关闭标签) | 新增专用 |
| 52 | `texzi.tab.next` | 标签 | 下一个标签 | `#131 tab-next` (下一个标签) | 新增专用 |
| 53 | `texzi.tab.previous` | 标签 | 上一个标签 | `#132 tab-prev` (上一个标签) | 新增专用 |
| 54 | `texzi.group.splitRight` | 分屏分窗 | 向右拆分 | `#012 split-view` (左右分屏) | 复用既有 |
| 55 | `texzi.group.splitDown` | 分屏分窗 | 向下拆分 | `#013 split-vertical` (垂直上下分屏) | 复用既有 |
| 56 | `texzi.group.focusIndex` | 分屏分窗 | 聚焦编辑组 | `#133 group-focus` (聚焦编辑组) | 新增专用 |
| 57 | `texzi.group.joinAll` | 分屏分窗 | 合并为单一编辑组 | `#134 group-merge` (合并为单一编辑组) | 新增专用 |
| 58 | `texzi.sidebar.toggle` | 界面 | 显示／隐藏侧边栏 | `#008 sidebar-toggle` (展开 / 收起侧栏) | 复用既有 |
| 59 | `texzi.view.toggleZen` | 界面 | 切换禅模式 | `#005 zen-focus` (禅模式) | 复用既有 |
| 60 | `texzi.view.exitZen` | 界面 | 退出禅模式 | `#135 zen-exit` (退出禅模式) | 新增专用 |
| 61 | `texzi.view.toggleFullScreen` | 界面 | 切换全屏 | `#136 fullscreen` (切换全屏) | 新增专用 |
| 62 | `texzi.editor.toggleWrap` | 界面 | 切换自动换行 | `#137 word-wrap` (自动换行) | 新增专用 |
| 63 | `texzi.settings.open` | 界面 | 外观主题设置 | `#076 settings` (设置与主题) | 复用既有 |
| 64 | `texzi.markdown.toggleSource` | Markdown | 切换富文本／纯文本 | `#034 source-mode` (纯文本源码) | 复用既有 |
| 65 | `texzi.markdown.bold` | Markdown | 切换加粗 | `#035 bold` (粗体) | 复用既有 |
| 66 | `texzi.markdown.italic` | Markdown | 切换斜体 | `#036 italic` (斜体) | 复用既有 |
| 67 | `texzi.markdown.spaceCjk` | Markdown | 整理本文中英文空格 | `#138 space-cjk` (整理中英文空格) | 新增专用 |
| 68 | `texzi.markdown.moveBlockUp` | Markdown | 上移 Markdown 块 | `#111 move-line-up` (上移行 / 块) | 新增（语义共享组） |
| 69 | `texzi.markdown.moveBlockDown` | Markdown | 下移 Markdown 块 | `#112 move-line-down` (下移行 / 块) | 新增（语义共享组） |
| 70 | `texzi.markdown.insertLink` | Markdown | 插入或编辑链接 | `#039 link` (链接 / Wiki 跳转) | 复用既有 |
| 71 | `texzi.markdown.toggleSyncScroll` | Markdown | 切换关联区域同步滚动 | `#139 sync-scroll` (同步滚动) | 新增专用 |
| 72 | `texzi.markdown.pasteMarkdown` | Markdown | 粘贴 Markdown | `#140 paste-markdown` (粘贴 Markdown) | 新增专用 |
| 73 | `texzi.markdown.copyMarkdown` | Markdown | 复制为 Markdown | `#141 copy-markdown` (复制为 Markdown) | 新增专用 |
| 74 | `texzi.markdown.exitCodeBlock` | Markdown | 退出代码块 | `#142 exit-code-block` (退出代码块) | 新增专用 |
| 75 | `texzi.markdown.strikethrough` | Markdown | 切换删除线 | `#037 strikethrough` (删除线) | 复用既有 |
| 76 | `texzi.markdown.inlineCode` | Markdown | 切换行内代码 | `#038 inline-code` (行内代码) | 复用既有 |
| 77 | `texzi.markdown.toggleTask` | Markdown | 切换任务完成状态 | `#043 task-checkbox` (任务列表) | 复用既有 |
| 78 | `texzi.markdown.setCodeLanguage` | Markdown | 设置代码块语言 | `#085 language-code` (语言模式) | 复用既有 |
| 79 | `texzi.markdown.table.insertRow` | Markdown | 插入表格行 | `#059 row-insert-below` (后插一行) | 复用既有 |
| 80 | `texzi.markdown.table.deleteRow` | Markdown | 删除表格行 | `#060 row-delete` (删除当前行) | 复用既有 |
| 81 | `texzi.markdown.table.insertColumn` | Markdown | 插入表格列 | `#062 col-insert-right` (后插一列) | 复用既有 |
| 82 | `texzi.markdown.table.deleteColumn` | Markdown | 删除表格列 | `#063 col-delete` (删除当前列) | 复用既有 |
| 83 | `texzi.markdown.table.alignColumn` | Markdown | 设置表格列对齐 | `#065 align-center` (居中对齐) | 复用既有 |
| 84 | `texzi.help.guide` | 帮助与外观 | 使用说明 | `#144 book-guide` (使用说明) | 新增专用 |
| 85 | `texzi.help.about` | 帮助与外观 | 关于 texzi | `#087 info-help` (信息提示与帮助) | 复用既有 |
| 86 | `texzi.appearance.light` | 帮助与外观 | 浅色主题 | `#077 sun-light` (浅色外观) | 复用既有 |
| 87 | `texzi.appearance.dark` | 帮助与外观 | 深色主题 | `#078 moon-dark` (深色外观) | 复用既有 |
| 88 | `texzi.multicursor.clear` | 帮助与外观 | 清除额外选区 | `#127 cursor-clear` (清除额外选区) | 新增专用 |
| 89 | `texzi.view.openPagedPreview` | 帮助与外观 | 只读分页查看 | `#145 paged-preview` (只读分页查看) | 新增专用 |
| 90 | `texzi.text.transform` | 文本处理 | 文本处理：预览批量更改 | `#146 text-transform` (文本批量转换) | 新增专用 |
| 91 | `texzi.markdown.openCurrentLink` | 富文本 | 打开当前链接 | `#143 external-link` (打开当前链接) | 新增专用 |
| 92 | `texzi.compare.open` | 文档比对 | 主动比较文稿 | `#147 compare-docs` (主动比较文稿) | 新增专用 |
| 93 | `texzi.blitz.collect` | 闪写 | 整理到闪写 | `#148 blitz-collect` (整理到闪写) | 新增专用 |
| 94 | `texzi.find.openResultsAsDocument` | 查找 | 将搜索结果打开为文档 | `#149 search-to-doc` (搜索结果打开为文档) | 新增专用 |
| 95 | `texzi.text.sortAsc` | 文字工具箱 | 升序排序 | `#150 sort-ascending` (升序排序) | 新增（语义共享组） |
| 96 | `texzi.text.sortNatural` | 文字工具箱 | 自然数排序 | `#150 sort-ascending` (升序排序) | 新增（语义共享组） |
| 97 | `texzi.text.sortItems` | 文字工具箱 | 按分隔符排序去重 | `#150 sort-ascending` (升序排序) | 新增（语义共享组） |
| 98 | `texzi.text.sortDesc` | 文字工具箱 | 降序排序 | `#151 sort-descending` (降序排序) | 新增专用 |
| 99 | `texzi.text.dedupe` | 文字工具箱 | 稳定去重 | `#152 dedupe-lines` (稳定去重) | 新增专用 |
| 100 | `texzi.edit.joinLines` | 文字工具箱 | 合并行 | `#153 join-lines` (合并行) | 新增（语义共享组） |
| 101 | `texzi.text.collapseBlank` | 文字工具箱 | 合并连续空行 | `#153 join-lines` (合并行) | 新增（语义共享组） |
| 102 | `texzi.text.joinWith` | 文字工具箱 | 用分隔符连接 | `#153 join-lines` (合并行) | 新增（语义共享组） |
| 103 | `texzi.text.trimEnd` | 文字工具箱 | 去除行尾空白 | `#154 trim-trailing` (删除行尾空白) | 新增（语义共享组） |
| 104 | `texzi.text.trimChars` | 文字工具箱 | 删除行首尾字符 | `#154 trim-trailing` (删除行尾空白) | 新增（语义共享组） |
| 105 | `texzi.text.upper` | 文字工具箱 | 转为大写 | `#155 case-upper` (转为大写) | 新增专用 |
| 106 | `texzi.text.lower` | 文字工具箱 | 转为小写 | `#156 case-lower` (转为小写) | 新增专用 |
| 107 | `texzi.multicursor.addPrevious` | 多光标 | 选择上一个相同内容 | `#157 match-add-prev` (选择上一个相同内容) | 新增专用 |
| 108 | `texzi.multicursor.removeLast` | 多光标 | 移除最近添加的光标 | `#158 cursor-remove` (移除最近添加的光标) | 新增专用 |
| 109 | `texzi.text.affix` | 文字工具箱 | 添加或移除前后缀 | `#159 affix-lines` (添加或移除前后缀) | 新增专用 |
| 110 | `texzi.text.wrap` | 文字工具箱 | 用内容包裹 | `#160 wrap-selection` (用内容包裹选区) | 新增专用 |
| 111 | `texzi.text.minifyJson` | 文字工具箱 | 压缩 JSON | `#161 minify` (压缩 JSON / 结构化文本) | 新增专用 |
