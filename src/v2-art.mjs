// Origami Icon v2 Parametric Engine — 29 Fluid Edition Pilots
// (20 Design-Pack Pilots + #101 settings-logs + 6 v0.7.0 Parity Pilots + 2 v0.7.2 #257 Isosceles 90deg Chevrons: chevron-down, chevron-right)
// h is a reversible hover track coordinate (0..1), a is committed business state (0..1).
// Zero <mask>, zero <filter>, optical stroke tiering (1.58u compact / 1.16u workbench / 0.88u display),
// painter's order occlusion (back -> inner sheet -> opaque front flap) for browser + native NSH parity.

export const icons = [
 ['workspace-folder','工作区','先开夹口，再见纸页','底边和页签固定。前片让开，亮纸从夹层露出。展开后，纸张进一步升起。',320,250,'展开','合拢'],
 ['folder','普通文件夹','空夹口外翻','底部固定，整个夹口向右下翻。没有内页和折角，是否展开仍由目录树决定。',260,200,'展开','合拢'],
 ['folder-open','打开文件夹','同源空夹口展开','与普通文件夹共用后片页签、底边基线与琉璃层级；静止即为展开空夹口，无内页无折角。',240,190],
 ['chevron-down','下拉展开 / 收起','等腰直角折角居中翻转','精确 90° 等腰折线，视觉重心锁定 (12,12)，悬停利落下探，确认后绕中心翻转 180°。',190,150,'收起','展开'],
 ['chevron-right','折叠 / 展开箭头','等腰直角 90° 精确旋展','精确 90° 等腰折线，视觉重心锁定 (12,12)，悬停利落右推，确认展开后顺转 90° 与展开态零偏移重合。',190,150,'展开','折叠'],
 ['explorer','资源管理器','斜抽后页','前页稳住，后页一边上移一边略微转出。离开沿同一路径归叠。',255,188],
 ['layout-bookshelf','书架','斜册扶正','书脚落在原处，斜册扶正后，书脊上的短签才随之抬高。',270,205],
 ['layout-switch','现代 ↔ 书架','顶栏与书架互换','窗口外框固定。悬停预示布局切面，确认后在顶部标签条与左侧书架栏间切换。',250,190,'书架','现代'],
 ['sidebar-toggle','展开 / 收起侧栏','侧栏双态与方向折角','展开态呈宽侧栏与向内收起折角 ‹；收起态贴边收拢并切为向外展开折角 ›，单色亦可辨。',240,185,'收起','展开'],
 ['search','搜索','镜片探查','握柄末端不动。先探出镜圈，再让短弧沿着镜缘转过一段。',215,170],
 ['command','统一命令','收拢再松开','四环内侧向心轻扣一次，自行回松。打开面板由入口选中条确认。',310,145],
 ['blitz-bolt','闪写','折腰落笔','静止态仅保留居中纯净闪电轮廓（零右下孤立点）；悬停收腰后带出短横，离开先收笔迹。',250,178],
 ['toolbox','工具箱','提把带盖','箱体固定。上盖带着提把提起，内沿被揭开，锁扣仍扣在上盖。',285,205],
 ['markdown-doc','折纸文档','展角露行','右上折角收小，短行随折角展开。文字基线和纸张底部对齐。',240,175],
 ['split-view','左右分屏','两栏让位','中缝先让出空间，右页跟随。只有确认分屏后才等宽并加实分隔线。',225,175,'分屏','合并'],
 ['copy','复制','前后页分离','前页不动，后页从左上展开。复制成功要等应用回执。',220,166],
 ['task-checkbox','任务列表','沿笔顺打勾','悬停只翻起角尖。确认后才从短边起笔，沿长边写完。',210,154,'勾选','取消勾选'],
 ['lock-readonly','只读锁','锁芯应手','悬停只让锁芯轻沉。解锁获准后锁梁才抬起，锁体固定。',238,174,'解锁','锁定'],
 ['bell-notice','通知','铃舌晚半拍','吊点不动，铃身轻摆后停稳，铃舌稍后跟上。移出时不再响一次。',410,140],
 ['settings','设置','齿圈转位','齿圈向前转过一个齿距，内轴不动。停住后不再循环。',312,235],
 ['settings-general','常用设置','双轨滑钮相向微调','两条水平滑轨固定居中。悬停上下琉璃滑钮轻盈相向滑动，移开沿原轨归位。',255,190],
 ['settings-editor','编辑器设置','落笔留下短线','笔尖先触纸，再从接触点向右带出短线。移开时先收线再抬笔。',276,200],
 ['settings-files','文件与恢复设置','折纸文档与回溯环','折纸文档外框稳驻，右下不透明护底恢复环随悬停逆时针轻摆，零遮罩零穿透。',265,195],
 ['theme-palette','主题配色','居中色扇对称展开','三张色样绕正中铆钉对称排布（cx=12.0），悬停左右色卡轻柔外展，中卡稳立。',300,225],
 ['quote','引用块','双引号交错','外框固定。两枚引号前后起落一次，停留时已对齐。移开时波动顺序反转。',330,250],
 ['image','插入图片','山后升日','画框保持稳定，日轮从远山后升起，远峰稍向左移，前景山脊不动。',284,202],
 ['keyboard','快捷键','键帽接力','上排键帽依次轻压，最后空格沉入槽中。移开倒序松开。',388,275],
 ['settings-logs','应用日志','归档微探与日志舒展','日志本外框与时间轴固定居中。后页日志卡微探出，首末条日志线轻展，不冒充未读红点。',270,195],
 ['update-download','检查与下载更新','折纸托盘承接落箭','底部折纸托盘固定，居中主色下载箭头沿纵轴轻盈落入托盘再平缓回升。',245,185]
].map(([id,name,title,detail,enter,exit,on,off]) => {
 const oldMap = {
  'workspace-folder':[280,170],'folder':[190,130],'explorer':[220,150],'layout-bookshelf':[245,165],
  'search':[185,130],'command':[170,120],'blitz-bolt':[155,115],'toolbox':[230,160],
  'markdown-doc':[220,145],'split-view':[210,145],'copy':[205,140],'task-checkbox':[200,145],
  'lock-readonly':[235,155],'bell-notice':[255,175],'settings':[210,150],'theme-palette':[280,175]
 };
 return {
  id, name, title, detail, enter, exit, on, off,
  type: ['command','bell-notice'].includes(id) ? 'pulse' : ['quote','keyboard'].includes(id) ? 'sequence' : 'hold',
  old: oldMap[id]
 };
});

export const V2_PILOT_IDS = new Set(icons.map(x => x.id));

export const clamp = x => Math.min(1, Math.max(0, x));

// Exact time-domain law shared by the studio, exports and side-by-side tests.
export function curve(x, t, out = false) {
 t = clamp(t);
 if (x.type === 'sequence') return t;
 if (out) return 1 - (1 - t) ** 2.35;
 if (x.id === 'workspace-folder') return (1 - Math.exp(-4.25 * t)) / (1 - Math.exp(-4.25));
 return 1 - (1 - t) ** 3;
}

export function impulse(x, t) {
 t = clamp(t);
 const k = x.id === 'command' ? 0.31 : 0.25;
 return t <= k ? 1 - (1 - t / k) ** 2 : 1 - (t - k) / (1 - k);
}

export function sample(id, elapsedMs, leaveAtMs = Infinity, version = 2) {
 const x = icons.find(g => g.id === id), old = version === 1;
 if (!x || (old && !x.old)) return 0;
 const gate = old ? 52 : 0, [enter, exit] = old ? x.old : [x.enter, x.exit];
 if (elapsedMs <= gate || leaveAtMs <= gate) return 0;
 if (!old && x.type === 'pulse') return impulse(x, elapsedMs / enter);
 const t = clamp((Math.min(elapsedMs, leaveAtMs) - gate) / enter);
 const h = old ? 1 - (1 - t) ** 3 : curve(x, t);
 if (elapsedMs <= leaveAtMs || h === 0) return h;
 const u = clamp((elapsedMs - leaveAtMs) / (exit * Math.sqrt(h)));
 return h * (old ? (1 - u) ** 3 : 1 - curve(x, u, true));
}

export function rgb(h) { return [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); }
export function mix(a, b, t) {
 const y = rgb(b);
 return '#' + rgb(a).map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('').toUpperCase();
}
const lum = h => rgb(h).map(v => v / 255).reduce((s, c, i) => s + [0.2126, 0.7152, 0.0722][i] * (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4), 0);
export function contrast(a, b) { const x = lum(a) + 0.05, y = lum(b) + 0.05; return Math.max(x, y) / Math.min(x, y); }

export function resolve(base, seed = null) {
 const b = { ...base }, dark = lum(b.paper) < 0.25;
 const grounds = [b.paper, b.paperSubtle, b.recessed, b.washStart, b.washMid, b.washEnd];
 const norm = (c, targets, min) => {
  for (let i = 0; i <= 100; i++) {
   const w = mix(c, b.stroke, i / 100);
   if (targets.every(x => contrast(w, x) >= min)) return w;
  }
  return b.stroke;
 };
 if (seed) {
  b.accent = norm(seed, grounds, 4.5); b.accentHover = mix(b.accent, b.stroke, 0.20);
  b.wash = mix(b.paper, b.accent, dark ? 0.21 : 0.16); b.washStrong = mix(b.paper, b.accent, dark ? 0.34 : 0.28);
  b.ribbonMid = mix(seed, b.accent, 0.46); b.ribbonStart = mix(b.ribbonStart, seed, 0.23); b.ribbonEnd = mix(b.ribbonEnd, seed, 0.25);
  b.activeBg = mix(b.paper, b.accent, dark ? 0.15 : 0.11);
 }
 const paneA = mix(b.paper, b.ribbonEnd, dark ? 0.30 : 0.27);
 const paneB = mix(b.paper, b.ribbonMid, dark ? 0.42 : 0.48);
 const paneC = mix(b.paper, b.accent, dark ? 0.38 : 0.34);
 const edge = norm(mix(mix(b.stroke, b.accent, 0.34), b.paper, 0.17), [...grounds, paneA, paneB, paneC], 3.2);
 const signal = norm(b.accent, [...grounds, paneA, paneB, paneC], 3.1);
 return {
  ...b, dark, paneA, paneB, paneC, edge, signal,
  back: mix(mix(b.accent, b.ribbonMid, 0.36), b.ink2, 0.19),
  fold: mix(b.ribbonStart, b.secondary, 0.06),
  glint: mix(b.paper, '#FFFFFF', dark ? 0.74 : 1),
  tint: mix(b.ribbonEnd, b.secondary, 0.26)
 };
}

const round = v => +v.toFixed(3);
const smooth = t => { t = clamp(t); return t * t * (3 - 2 * t); };
const late = p => smooth((p - 0.27) / 0.73);
const bump = t => (t > 0 && t < 1 ? Math.sin(t * Math.PI) ** 2 : 0);

export function render(id, c, { uid = 'oi', size = 24, progress = 0, value = 0, style = 'glass', flat = false, display = false, sw, compact = size < 20, tiny = size < 16, raw = false } = {}) {
 if (!/^[a-zA-Z][\w-]*$/.test(uid)) throw new Error('Invalid uid');
 const item = icons.find(x => x.id === id);
 if (!item) throw new Error(id);
 const h = clamp(progress), a = clamp(value);
 const gain = id === 'workspace-folder' ? 0.82
  : id === 'folder' ? 0.76
  : id === 'sidebar-toggle' ? 0.34
  : id === 'layout-switch' ? 0.42
  : (id === 'chevron-down' || id === 'chevron-right') ? 0.35
  : 0.54;
 const p = item.on ? a + (1 - a) * h * gain : h;
 const f = late(p);
 const line = style === 'outline', glass = style === 'glass', rich = glass && !compact, grad = rich && !flat;
 const lux = display && grad && size >= 32;
 const S = line ? c.stroke : lux ? c.stroke : glass ? c.signal : c.accent, N = 'none';
 const W = sw ?? (compact ? (glass ? 1.58 : 1.85) : lux ? 0.88 : glass ? 1.16 : 1.85);
 // Back surfaces are opaque in the native-safe profile. Highlights are geometry.
 let defs = '', body = '';
 const G = (tag, colors, fallback) => {
  if (!grad) return fallback;
  defs += '<linearGradient id="' + uid + tag + '" x1="0" y1="0" x2=".9004" y2="1">' + colors.map((v, i) => '<stop offset="' + i / (colors.length - 1) + '" stop-color="' + v + '"/>').join('') + '</linearGradient>';
  return 'url(#' + uid + tag + ')';
 };
 const E = lux ? G('e', [c.signal, mix(c.signal, c.edge, 0.45), c.edge], c.edge) : glass ? c.edge : c.stroke;
 const icy = mix(c.paper, c.tint, c.dark ? 0.38 : 0.35);
 const satin = mix(c.paper, c.ribbonMid, c.dark ? 0.42 : 0.66);
 const deep = mix(c.paper, c.accent, c.dark ? 0.46 : 0.50);
 const face = lux ? G('a', [mix(icy, c.glint, 0.36), icy, satin, deep], satin) : line ? c.paper : glass ? G('a', [mix(c.paneA, c.glint, 0.2), c.paneB, c.paneC], c.paneB) : c.wash;
 const rear = lux ? G('b', [c.tint, c.accent, c.edge], c.back) : line ? c.paper : glass ? G('b', [c.tint, c.back, c.accent], c.back) : c.washStrong;
 const warm = lux ? G('c', [mix(c.paper, c.ribbonStart, 0.38), c.ribbonStart, mix(c.ribbonStart, c.secondary, 0.25)], c.fold) : line ? c.paper : glass ? G('c', [mix(c.fold, c.paper, 0.45), c.fold], c.fold) : c.wash;
 const paper = line ? c.paper : glass ? G('d', [c.paper, mix(c.paper, c.ribbonEnd, 0.14)], c.paper) : c.paper;
 const ink = lux ? c.edge : line ? E : glass ? c.edge : c.stroke;
 const attrs = (fill, stroke, w) => ' fill="' + fill + '"' + (stroke === N ? '' : ' stroke="' + stroke + '" stroke-width="' + w + '"');
 const path = (d, fill = N, stroke = E, w = W) => { body += '<path d="' + d + '"' + attrs(fill, stroke, w) + '/>'; };
 const rect = (x, y, w, l, r, fill = face, s = E, swv = W) => { body += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + l + '" rx="' + r + '"' + attrs(fill, s, swv) + '/>'; };
 const circle = (x, y, r, fill = face, s = E, swv = W) => { body += '<circle cx="' + x + '" cy="' + y + '" r="' + r + '"' + attrs(fill, s, swv) + '/>'; };
 const group = (tr, draw) => { body += '<g transform="' + tr + '">'; draw(); body += '</g>'; };
 const rot = (v, x, y, draw) => group('rotate(' + v + ' ' + x + ' ' + y + ')', draw);
 const shine = (d, w = 0.65) => { if (rich) path(d, N, c.glint, w); };
 const facet = (d, col = warm) => { if (rich) path(d, col, N); };
 const stroke = (d, s = S, w = W) => path(d, N, s, w);

 switch (id) {
 case 'workspace-folder':
 case 'folder':
 case 'folder-open': {
  // Exact shared backplate, tab, bottom baseline & optical cx=12.0 across workspace-folder, folder & folder-open (#157/#192)
  const work = id === 'workspace-folder', isOpen = id === 'folder-open', corner = work;
  const openP = isOpen ? (0.72 + 0.28 * p) : p;
  const openF = isOpen ? late(openP) : f;
  const y = 6.8 + (work ? 6.82 : 6.25) * openP;
  const shift = openP * (isOpen ? 1.35 : 1.52);
  const bx = 2.975, rx = 21.025; // width = 18.05 exact, centered cx = 12.000
  const L = bx + shift, R = rx + shift * 0.94;
  const back = 'M2.975 17V6.5Q2.975 4 5.475 4H9.225Q9.925 4 10.575 4.65L12.225 6.3H18.475Q20.875 6.3 20.875 8.7V17Q20.875 19 18.875 19H5.225Q2.975 19 2.975 17Z';
  path(back, work ? rear : glass ? G('k', [c.fold, c.back], c.back) : rear);
  if (work && !tiny && p > 0.4) {
   const Y = (compact ? 11.45 : 11.96) - 3.15 * f - 1.94 * a;
   rot(-1 - 2.4 * f, 12.825, 14, () => {
    rect(5.905, Y, 13.32, 6.8, 1.12, glass && c.dark ? c.glint : paper, glass ? N : E, 0.89);
    if (!compact && a > 0) stroke('M8.725 ' + (Y + 3.6) + 'h5.65', glass && c.dark ? c.paper : S, 0.94);
   });
  }
  const q = corner ? (compact ? 3.65 : 3.38) : 1.97;
  const d = 'M' + L + ' ' + (y + q) + (corner ? 'L' : 'Q' + L + ' ' + y + ' ') + (L + q) + ' ' + y + 'H' + (R - 2) + 'Q' + R + ' ' + y + ' ' + R + ' ' + (y + 2) + 'L21.025 17.8Q20.875 20.1 18.825 20.1H5.475Q2.975 20.1 2.975 17.65Z';
  path(d, face, N);
  facet('M3.825 17.95L' + (R - 1.2) + ' ' + (y + 0.32) + 'L20.205 17.4Q20.425 19.45 18.425 19.45H5.225Q4.225 19.45 3.825 17.95Z', lux ? G('x', [mix(c.tint, c.paper, 0.21), mix(c.accent, c.ribbonEnd, 0.41), deep], deep) : mix(c.paneC, c.tint, 0.36));
  if (grad) {
   const ray = G('r', [mix(c.paneA, c.glint, 0.58), mix(c.paneB, c.glint, 0.15), c.paneB], c.paneB);
   const start = L + q + 0.55 + openF * 1.25, stop = start + 3.25;
   facet('M' + start + ' ' + (y + 0.73) + 'H' + stop + 'L' + (stop - 3.55) + ' ' + (y + 4.28) + 'L' + (start - 2.08) + ' ' + (y + 2.81) + 'Z', ray);
  }
  shine('M' + (L + q + 1.08) + ' ' + (y + 1.24) + 'H' + (R - 2.5 - 1.4 * openF), 0.48);
  if (lux) {
   const x = L + q + 6.5 + openF * 0.65;
   facet('M' + x + ' ' + (y + 0.52) + 'h1.4l-3.25 3.25h-1.4Z', mix(icy, c.glint, 0.51));
   shine('M4.375 17.4Q4.375 18.75 5.825 18.75H9.225', 0.35);
  }
  if (corner && !tiny) path('M' + L + ' ' + (y + q) + 'H' + (L + q - 0.9) + 'Q' + (L + q) + ' ' + (y + q) + ' ' + (L + q) + ' ' + (y + q - 0.9) + 'V' + y + 'Z', warm, E, compact ? 1.08 : 0.82);
  path(d, N);
  break;
 }
 case 'chevron-down': {
  // #22/#257 Exact 90deg isosceles chevron locked strictly at optical center (12.0, 12.0)
  // Rest (a=0): pointing down (6.5,9.25)-(12,14.75)-(17.5,9.25); Active (a=1): rotated 180deg up.
  const ang = 180 * a;
  const nudge = (1 - a) * h * 1.9 - a * h * 1.9;
  const swc = compact ? (glass ? 1.85 : 1.95) : lux ? 1.35 : glass ? 1.65 : 1.85;
  group('translate(0 ' + nudge + ') rotate(' + ang + ' 12 12)', () => {
   if (glass && !compact) path('M6.5 9.25L12 14.75L17.5 9.25Z', face, N);
   stroke('M6.5 9.25L12 14.75L17.5 9.25', a > 0.5 ? S : E, swc);
  });
  break;
 }
 case 'chevron-right': {
  // #23/#257 Exact 90deg isosceles chevron locked strictly at optical center (12.0, 12.0)
  // Rest (a=0): pointing right (9.25,6.5)-(14.75,12)-(9.25,17.5); Active (a=1): rotated +90deg -> pixel-identical to chevron-down!
  const ang = 90 * a;
  const dx = (1 - a) * h * 1.9;
  const dy = a * h * 1.9;
  const swc = compact ? (glass ? 1.85 : 1.95) : lux ? 1.35 : glass ? 1.65 : 1.85;
  group('translate(' + dx + ' ' + dy + ') rotate(' + ang + ' 12 12)', () => {
   if (glass && !compact) path('M9.25 6.5L14.75 12L9.25 17.5Z', face, N);
   stroke('M9.25 6.5L14.75 12L9.25 17.5', a > 0.5 ? S : E, swc);
  });
  break;
 }
 case 'explorer':
  group('translate(' + (p * 1.2) + ' ' + (-p * 1.62) + ') rotate(' + (5 * f) + ' 14 12)', () => { rect(7.35, 4.42, 12.55, 14.05, 2.35, rear); shine('M10 5.6H17.4'); });
  path('M5.2 7H12.5L16.55 11.05V19Q16.55 21.1 14.45 21.1H5.25Q3.2 21.1 3.2 19V9.15Q3.2 7 5.2 7Z', face);
  path('M12.5 7V10Q12.5 11.05 13.55 11.05H16.55Z', warm, E, 1.22);
  shine('M5.2 8.5H10.5'); stroke('M6.65 15.25H12.5'); break;
 case 'layout-bookshelf':
  rect(2.75, 4, 5.45, 15.9, 1.35, face); rect(8.2, 6, 5.1, 13.9, 1.25, rear);
  if (!tiny) { stroke('M4.55 8H6.45', ink, 1.2); shine('M10.1 16.6H11.5', 1.15); }
  rot(-13.2 * (1 - p), 19.85, 19.55, () => { rect(16.15, 4.65, 5.25, 15.25, 1.4, warm); if (!tiny) stroke('M17.9 ' + (15.8 - 1.32 * f) + 'H19.65', ink, 1.2); shine('M17.5 6.8v5.55'); }); break;
 case 'layout-switch': {
  // #09 Modern <-> Bookshelf (Fluid v2, centered cx=12.0 cy=12.0, Settings nav parity #187)
  rect(2.9, 4.2, 18.2, 15.6, 2.65, paper);
  const shelf = a >= 0.5;
  if (!shelf) {
   const barH = 5.0 - 0.65 * p;
   path('M2.9 ' + (4.2 + barH) + 'V6.85Q2.9 4.2 5.55 4.2H18.45Q21.1 4.2 21.1 6.85V' + (4.2 + barH) + 'Z', face);
   facet('M14.2 4.9H18.4Q20.3 4.9 20.3 6.8V' + (4.2 + barH - 0.5) + 'H14.2Z', warm);
   if (!tiny) rect(4.9 + 1.8 * f, 5.85, 5.2, 1.8, 0.9, S, N);
   stroke('M3.2 ' + (4.2 + barH) + 'H20.8', E, W);
   if (!tiny) { stroke('M5.4 12.8H14.8', ink, compact ? 1.4 : 1.18); stroke('M5.4 16.0H11.6', ink, compact ? 1.4 : 1.18); }
  } else {
   const railW = 6.5 - 0.6 * (1 - p);
   path('M' + (2.9 + railW) + ' 4.2H5.55Q2.9 4.2 2.9 6.85V17.15Q2.9 19.8 5.55 19.8H' + (2.9 + railW) + 'Z', face);
   if (!tiny) rect(4.75, 6.9 + 1.5 * f, 2.5, 4.4, 1.0, S, N);
   stroke('M' + (2.9 + railW) + ' 4.5V19.5', E, W);
   if (!tiny) { stroke('M11.9 10.0H18.2', ink, compact ? 1.4 : 1.18); stroke('M11.9 13.8H16.2', ink, compact ? 1.4 : 1.18); }
  }
  shine('M5.2 5.4H18.8', 0.48);
  break;
 }
 case 'sidebar-toggle': {
  // #08 Sidebar Toggle (Fluid v2, #195 unmistakable open ‹ vs collapsed › dual-state)
  rect(2.9, 4.2, 18.2, 15.6, 2.65, paper);
  const collapsed = a >= 0.5;
  const seam = collapsed ? (5.7 + 1.1 * h) : (9.7 - 2.3 * p);
  path('M' + seam + ' 4.2H5.55Q2.9 4.2 2.9 6.85V17.15Q2.9 19.8 5.55 19.8H' + seam + 'Z', collapsed ? warm : face);
  if (!collapsed && !tiny) {
   stroke('M5.0 9.0H' + (seam - 2.1), S, compact ? 1.48 : 1.24);
   stroke('M5.0 12.4H' + (seam - 2.4), ink, compact ? 1.42 : 1.18);
  }
  stroke('M' + seam + ' 4.5V19.5', E, W);
  if (!collapsed) {
   // Inward collapse chevron ‹ pointing left toward sidebar
   const cx = 15.6 - 0.9 * p;
   stroke('M' + (cx + 1.25) + ' 9.6L' + (cx - 1.35) + ' 12L' + (cx + 1.25) + ' 14.4', S, compact ? 1.65 : 1.48);
  } else {
   // Outward expand chevron › pointing right into open canvas
   const cx = 13.5 + 0.9 * h;
   stroke('M' + (cx - 1.25) + ' 9.6L' + (cx + 1.35) + ' 12L' + (cx - 1.25) + ' 14.4', S, compact ? 1.65 : 1.48);
  }
  shine('M4.4 7.6V16.4', 0.48);
  break;
 }
 case 'search': {
  const x = 10.15 - 1.14 * p, r = 6.55 + 0.52 * p;
  stroke('M' + (x + 4.1) + ' ' + (x + 4.1) + 'L20.7 20.7', ink, compact ? 2.4 : 2.15);
  if (rich) stroke('M17.25 17.25L20.3 20.3', c.back, 1.09);
  circle(x, x, r, face, E, W + 0.22);
  if (rich) path('M' + (x - r + 0.75) + ' ' + x + 'a' + (r - 0.75) + ' ' + (r - 0.75) + ' 0 0 0 ' + (r - 0.75) + ' ' + (r - 0.75) + 'Z', warm, N);
  rot(46 * f, x, x, () => { stroke('M' + (x - 3.45) + ' ' + (x - 0.6) + 'q.6 -2.45 3.12 -2.85', S, 1.5); shine('M' + (x + 1.65) + ' ' + (x - 3.15) + 'l.32 .21', 1.03); }); break;
 }
 case 'command': {
  const u = 8.7 + 1.46 * p, v = 24 - u, r = (u - 3.25) / 2;
  rect(u, u, v - u, v - u, 0.3, face, N);
  facet('M' + u + ' ' + v + 'L' + v + ' ' + u + 'V' + v + 'Z');
  const arc = 'a' + r + ' ' + r + ' 0 1 0 ';
  stroke('M' + u + ' ' + u + 'V' + (u - r) + arc + (-r) + ' ' + r + 'H' + (v + r) + arc + (-r) + ' ' + (-r) + 'V' + (v + r) + arc + r + ' ' + (-r) + 'H' + (u - r) + arc + r + ' ' + r + 'Z', E, lux ? 1.85 : W + 0.27);
  if (glass && !tiny) stroke('M' + u + ' ' + u + 'H' + v, S, lux ? 1.85 : W + 0.27); break;
 }
 case 'blitz-bolt': {
  // #196 Rest state keeps ONLY pure centered lightning silhouette (zero bottom-right stray dot!)
  const y = 12.93 - 1.18 * p, z = 10.8 + 0.56 * p;
  const d = 'M14.1 2.7L4.7 ' + y + 'H10.9L9.9 21.3L19.3 ' + z + 'H13.0Z';
  path(d, face, N);
  if (glass) { path('M14.1 2.7L4.7 ' + y + 'L13.0 ' + z + 'Z', warm, N); path('M10.9 ' + y + 'L9.9 21.3L19.3 ' + z + 'Z', rear, N); }
  path(d, N);
  if (!tiny && f > 0.02) stroke('M16.1 19.9H' + (16.1 + 4.9 * f), S, 1.6);
  break;
 }
 case 'toolbox': {
  rect(3, 8.5, 18, 11.6, 2.45, face);
  const y = 8.3 - 2.72 * p;
  if (glass) rect(4.16, 9.45, 15.68, 3.65, 1.3, c.back, N);
  path('M8.5 ' + y + 'v-1.6q0 -2 2 -2h3q2 0 2 2v1.6', N);
  path('M3 ' + (y + 5) + 'v-2.85q0 -2.15 2.15 -2.15h13.7q2.15 0 2.15 2.15v2.85Z', rear);
  shine('M5.25 ' + (y + 1.4) + 'H18.5'); rect(10, y + 3.6 + 0.35 * (p - f), 4, 3.48, 0.88, warm, E, 1.22); break;
 }
 case 'markdown-doc': {
  // Optically centered cx=12.0 (#187)
  const x = 12.85 + 3.12 * p, y = 22.15 - x;
  path('M6.95 2.8H' + x + 'L19.35 ' + y + 'V18.9Q19.35 21.2 17.05 21.2H6.95Q4.65 21.2 4.65 18.9V5.1Q4.65 2.8 6.95 2.8Z', face);
  path('M' + x + ' 2.8V' + (y - 1.4) + 'q0 1.4 1.4 1.4H19.35Z', warm, E, W * 0.85);
  shine('M6.45 5.5V16'); stroke('M8.55 12.25H15.5', S, 1.64); if (!tiny) stroke('M8.55 16.1H' + (11.35 + 3.84 * f), ink, 1.45); break;
 }
 case 'split-view': {
  const x = 9.25 + 2.75 * a + (1 - a) * h * 1.87;
  rect(2.85, 4.35, 18.3, 15.3, 2.6, paper);
  path('M' + x + ' 4.35H5.45Q2.85 4.35 2.85 6.95V17.05Q2.85 19.65 5.45 19.65H' + x + 'Z', face);
  if (!tiny) rect(x + 1.4, 5.8, 18.35 - x, 12.4, 1.15, glass ? mix(c.paper, c.fold, 0.18 + 0.28 * f + 0.25 * a) : line ? c.paper : c.wash, N);
  stroke('M' + x + ' 4.65V19.3', S, W + 0.38 * a); shine('M4.45 8V15.5'); break;
 }
 case 'copy':
  rect(5.25 - p * 2.76, 5.45 - p * 2.84, 12.15, 12.65, 2.25, rear);
  rect(8, 7.85, 12.75, 13.1, 2.15, face); facet('M15 20.16L20 15.16V18.6Q20 20.16 18.45 20.16Z');
  shine('M10.6 9.5H17.5'); if (!tiny) stroke('M11.85 13H16.85', S, 1.45); break;
 case 'task-checkbox': {
  rect(3.5, 3.5, 17, 17, 3.9, face);
  const l = 3.5 + 2.95 * h;
  if (glass && !tiny) path('M' + (19.7 - l) + ' 19.7L19.7 ' + (19.7 - l) + 'V16.5Q19.7 19.7 16.5 19.7Z', warm, N);
  shine('M7 5H16');
  if (a > 0.0001) stroke(a < 0.34 ? 'M7.7 12.2l' + (2.9 * a / 0.34) + ' ' + (2.9 * a / 0.34) : 'M7.7 12.2l2.9 2.9L' + (10.6 + 5.85 * (a - 0.34) / 0.66) + ' ' + (15.1 - 6.3 * (a - 0.34) / 0.66), S, 2.18);
  break;
 }
 case 'lock-readonly':
  path('M7.65 11.8V7.95a4.35 4.35 0 0 1 8.7 0V' + (11.2 - a * 4.3), N, E, W + 0.23);
  rect(4.15, 10.45, 15.7, 10.45, 2.6, face);
  facet('M5.15 17.4L10.8 11.25H6.8Q4.95 11.25 4.95 13Z'); shine('M8 12H16');
  circle(12, 14.42 + 1.36 * h, 1.54 + 0.21 * h, S, N); stroke('M12 ' + (15.15 + 1.18 * h) + 'V17.75', S, 1.65); break;
 case 'bell-notice':
  rot(14 * p, 12, 4, () => {
   rot(-19 * p * p, 12, 9, () => circle(12, 18.45, 2.45, warm, E, 1.45));
   stroke('M12 3v2', ink, 2.3);
   path('M4.4 15.45C8 12.5 3.2 5 12 5C20.8 5 16 12.5 19.6 15.45Q21 17.35 18.2 17.35H5.8Q3 17.35 4.4 15.45Z', face);
   shine('M8.55 11Q8.6 8.6 10.8 7.55', 0.95); if (!tiny) stroke('M7.2 14.8H16.8', S, 1.1);
  }); break;
 case 'settings': {
  const n = compact ? 6 : 8, pts = [];
  for (let i = 0; i < n; i++) for (const [t, r] of [[-0.5, 7.29], [-0.3, 7.37], [-0.2, 9.22], [0.2, 9.22], [0.3, 7.37]]) {
   const v = (i + t) * Math.PI * 2 / n; pts.push([12 + Math.cos(v) * r, 12 + Math.sin(v) * r]);
  }
  const avg = (x, y) => x.map((e, i) => (e + y[i]) / 2).join(' ');
  let d = 'M' + avg(pts[0], pts[pts.length - 1]);
  pts.forEach((pt, i) => { d += 'Q' + pt.join(' ') + ' ' + avg(pt, pts[(i + 1) % pts.length]); });
  rot(360 / n * p, 12, 12, () => path(d + 'Z', face)); facet('M12 12L18.85 12Q18.3 17.65 12 18.85Z', rear);
  circle(12, 12, 3.6, paper, E, W); if (!compact) circle(12, 12, 1.68, warm, N); break;
 }
 case 'settings-general': {
  // #96 General Settings (Fluid v2, centered cx=12.0 cy=12.0, painter's order zero <mask>, #187)
  const k1 = 15.0 - 3.6 * p, k2 = 9.0 + 3.6 * f;
  stroke('M3.4 8.0H20.6', ink, compact ? 1.72 : 1.52);
  stroke('M3.4 16.0H20.6', ink, compact ? 1.72 : 1.52);
  stroke('M3.4 8.0H' + k1, S, compact ? 1.72 : 1.52);
  circle(k1, 8.0, 2.85, face, E, W);
  if (!tiny) circle(k1, 8.0, 1.15, S, N);
  circle(k2, 16.0, 2.85, warm, E, W);
  if (!tiny) circle(k2, 16.0, 1.05, ink, N);
  break;
 }
 case 'settings-editor': {
  // Optically centered cx=12.0 (#187)
  const lift = 1.95 * (1 - smooth(h / 0.47)), q = smooth((h - 0.38) / 0.62);
  if (q > 0) stroke('M3.84 20.5H' + (3.84 + 12.18 * q), S, compact ? 1.9 : 1.48);
  group('translate(' + (lift * 0.62) + ' ' + (-lift) + ')', () => {
   path('M3.8 20.2L5.35 14.28L15.15 4.48Q16.72 2.92 18.35 4.55L19.63 5.83Q21.24 7.44 19.62 9.02L9.68 18.78Z', face);
   path('M3.8 20.2L5.35 14.28L9.68 18.78Z', warm, E, W * 0.82);
   path('M13.44 6.21L15.15 4.48Q16.72 2.92 18.35 4.55L19.63 5.83Q21.24 7.44 19.62 9.02L17.96 10.67Z', rear, E, W * 0.82);
   shine('M7.6 14.14L12.87 8.87', 0.82);
  }); break;
 }
 case 'settings-files': {
  // #98 Files & Recovery Settings (Fluid v2, centered cx=12.0 cy=12.0, painter's order opaque badge zero <mask>, #187)
  path('M6.0 3.2H12.9L17.9 8.2V18.4Q17.9 20.4 15.9 20.4H6.0Q4.0 20.4 4.0 18.4V5.2Q4.0 3.2 6.0 3.2Z', face);
  path('M12.9 3.2V6.9Q12.9 8.2 14.2 8.2H17.9Z', warm, E, W * 0.85);
  shine('M5.8 5.6V14.8', 0.55);
  if (!tiny) stroke('M7.2 11.4H12.0', ink, compact ? 1.45 : 1.25);
  circle(16.2, 16.2, 4.45, paper, E, W * 0.92);
  if (glass && !tiny) circle(16.2, 16.2, 3.6, warm, N);
  rot(-34 * p, 16.2, 16.2, () => {
   stroke('M13.5 15.6A2.85 2.85 0 1 1 14.7 18.5', S, compact ? 1.45 : 1.28);
   stroke('M13.5 13.7V15.7H15.5', S, compact ? 1.45 : 1.28);
  });
  break;
 }
 case 'quote': {
  rect(2.95, 3.9, 18.1, 16.2, 3, face);
  facet('M5.8 19.35L20.28 5.95V17.15Q20.28 19.35 18 19.35Z', c.paneC);
  const wave = i => bump((h - 0.15 * i) / 0.51);
  for (let i = 0; i < 2; i++) {
   const y = 14.52 - 3.18 * wave(i), x = 8.42 + i * 6.7;
   path('M' + (x - 1.95) + ' ' + y + 'q0 -4.37 3.9 -5.92l.69 1.49q-2.24 1.12 -2.27 2.59a1.99 1.99 0 1 1 -2.32 1.84Z', S, N);
  } break;
 }
 case 'image': {
  rect(2.55, 4.25, 18.9, 15.5, 2.52, face);
  circle(15.74 + 0.39 * f, 11.42 - 3.12 * p, 2.06, warm, E, compact ? 1.05 : 0.74);
  path('M3.15 15.34L' + (8.86 - 1.38 * f) + ' 10.42L18.5 18.9H5.9Q3.15 18.9 3.15 16.78Z', glass ? c.tint : c.wash, N);
  path('M6.65 19.64L14.78 12.57Q15.96 11.45 17.22 12.51L21.45 15.97V17.23Q21.45 19.75 18.93 19.75Z', rear, E, W * 0.81);
  shine('M4.36 7.52Q4.36 5.97 5.97 5.97H11.25');
  break;
 }
 case 'keyboard': {
  // Optically balanced width 18.8u (x=2.6..21.4, cx=12.0, cy=12.0) to match Fig 6 Settings column (#187)
  rect(2.6, 5.1, 18.8, 13.8, 2.8, face);
  for (let i = 0; i < 3; i++) {
   const kick = bump((h - i * 0.135) / 0.36), z = 5.75 + 4.65 * i;
   rect(z, 8.15 + 1.25 * kick, 3.2, 2.3 - 0.38 * kick, 0.65, glass ? mix(c.edge, c.fold, kick) : S, N);
  }
  const down = smooth((h - 0.19) / 0.36);
  if (glass && !tiny) rect(7.1, 12.95, 9.8, 3.4, 0.9, c.paneC, N);
  rect(7.35 + 0.68 * down, 12.85 + 1.2 * down, 9.3 - 1.36 * down, 2.25, 0.78, glass ? mix(c.back, c.edge, down) : S, N);
  break;
 }
 case 'theme-palette': {
  // #80 Theme Palette (Symmetric centered 3-card Origami swatch fan at cx=12.0 cy=12.0, fixes Fig 6 left-shift #187)
  for (const [angle, color] of [[-23 - 11 * p, warm], [23 + 11 * f, rear], [0, face]]) {
   rot(angle, 12.0, 17.5, () => {
    rect(8.9, 3.8, 6.2, 16.4, 1.9, color, E, compact ? 1.55 : 1.32);
    shine('M10.35 5.8V10.6', 0.55);
   });
  }
  circle(12.0, 17.5, 1.15, S, N);
  if (!tiny) stroke('M9.4 9.7H14.6', E, 1.18);
  break;
 }
 case 'settings-logs': {
  // #158/#187 App Logs (v2 Origami Glass, vertically recentered cy=12.0, cx=12.0)
  if (!tiny && p > 0.01) {
   rect(6.2, 3.65 - 1.45 * p, 11.6, 4.2, 1.4, rear, E, compact ? 1.25 : 0.95);
  }
  rect(4.15, 3.65, 15.7, 16.7, 2.55, face);
  if (glass && !tiny) {
   path('M6.65 4.35H9.15V19.65H6.65Q4.85 19.65 4.85 17.85V6.15Q4.85 4.35 6.65 4.35Z', lux ? G('x', [mix(c.tint, c.paper, 0.25), mix(c.accent, c.ribbonEnd, 0.35)], c.paneC) : mix(c.paneC, c.tint, 0.32), N);
  }
  if (rich) {
   facet('M14.6 19.65L19.15 15.1V17.85Q19.15 19.65 17.35 19.65Z', warm);
   shine('M6.55 5.15H17.2', 0.52);
  }
  if (!compact) stroke('M7.45 9.55V10.45 M7.45 13.55V14.45', E, 0.78);
  circle(7.45, 7.9, compact ? 1.18 : 1.12 + 0.16 * p, S, N);
  stroke('M10.5 7.9H' + (15.1 + 1.85 * f), S, compact ? 1.62 : 1.46);
  circle(7.45, 12.0, compact ? 1.12 : 1.04, ink, N);
  stroke('M10.5 12.0H' + (16.85 - 0.85 * p), ink, compact ? 1.54 : 1.40);
  circle(7.45, 16.1, compact ? 1.12 : 1.04, ink, N);
  stroke('M10.5 16.1H' + (14.5 + 1.9 * f), ink, compact ? 1.54 : 1.40);
  break;
 }
 case 'update-download': {
  // #92 Check & Download Update (Fluid v2, centered cx=12.0 cy=12.0, Settings nav parity #187)
  const ty = 14.4 + 0.45 * f;
  path('M3.8 ' + ty + 'V17.5Q3.8 20.0 6.3 20.0H17.7Q20.2 20.0 20.2 17.5V' + ty + 'H16.8V16.8Q16.8 17.6 16.0 17.6H8.0Q7.2 17.6 7.2 16.8V' + ty + 'Z', face);
  if (rich) facet('M7.2 ' + (ty + 2.2) + 'H16.8V18.8Q16.8 19.3 16.0 19.3H8.0Q7.2 19.3 7.2 18.8Z', warm);
  shine('M5.4 18.6H18.6', 0.48);
  const ay = 1.9 * p;
  stroke('M12.0 ' + (3.8 + ay) + 'V' + (13.8 + ay), S, compact ? 1.72 : 1.54);
  stroke('M8.3 ' + (10.2 + ay) + 'L12.0 ' + (13.9 + ay) + 'L15.7 ' + (10.2 + ay), S, compact ? 1.72 : 1.54);
  break;
 }
 }
 const used = defs.split('</linearGradient>').filter(d => d && body.includes('#' + d.split('"')[1] + ')')).map(d => d + '</linearGradient>').join('');
 const inner = ((used ? '<defs>' + used + '</defs>' : '') + body).replace(/-?\d+\.\d{4,}/g, x => round(+x));
 if (raw) return inner;
 return '<svg xmlns="http://www.w3.org/2000/svg" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="' + item.name + '">' + inner + '</svg>';
}
