// Origami Icon v2 Parametric Engine — 21 Batch-1 Pilot Icons (20 Design-Pack Pilots + #101 settings-logs)
// h is a reversible hover track coordinate (0..1), a is committed business state (0..1).
// Zero <mask>, zero <filter>, optical stroke tiering (1.58u compact / 1.16u workbench / 0.88u display),
// painter's order occlusion (back -> inner sheet -> opaque front flap) for browser + native NSH parity.

export const icons = [
 ['workspace-folder','工作区','先开夹口，再见纸页','底边和页签固定。前片让开，亮纸从夹层露出。展开后，纸张进一步升起。',320,250,'展开','合拢'],
 ['folder','普通文件夹','空夹口外翻','底部固定，整个夹口向右下翻。没有内页和折角，是否展开仍由目录树决定。',260,200,'展开','合拢'],
 ['explorer','资源管理器','斜抽后页','前页稳住，后页一边上移一边略微转出。离开沿同一路径归叠。',255,188],
 ['layout-bookshelf','书架','斜册扶正','书脚落在原处，斜册扶正后，书脊上的短签才随之抬高。',270,205],
 ['search','搜索','镜片探查','握柄末端不动。先探出镜圈，再让短弧沿着镜缘转过一段。',215,170],
 ['command','统一命令','收拢再松开','四环内侧向心轻扣一次，自行回松。打开面板由入口选中条确认。',310,145],
 ['blitz-bolt','闪写','折腰落笔','闪电先收腰，右下角从一点带出短横。离开时先收笔迹。',250,178],
 ['toolbox','工具箱','提把带盖','箱体固定。上盖带着提把提起，内沿被揭开，锁扣仍扣在上盖。',285,205],
 ['markdown-doc','折纸文档','展角露行','右上折角收小，短行随折角展开。文字基线和纸张底部对齐。',240,175],
 ['split-view','左右分屏','两栏让位','中缝先让出空间，右页跟随。只有确认分屏后才等宽并加实分隔线。',225,175,'分屏','合并'],
 ['copy','复制','前后页分离','前页不动，后页从左上展开。复制成功要等应用回执。',220,166],
 ['task-checkbox','任务列表','沿笔顺打勾','悬停只翻起角尖。确认后才从短边起笔，沿长边写完。',210,154,'勾选','取消勾选'],
 ['lock-readonly','只读锁','锁芯应手','悬停只让锁芯轻沉。解锁获准后锁梁才抬起，锁体固定。',238,174,'解锁','锁定'],
 ['bell-notice','通知','铃舌晚半拍','吊点不动，铃身轻摆后停稳，铃舌稍后跟上。移出时不再响一次。',410,140],
 ['settings','设置','齿圈转位','齿圈向前转过一个齿距，内轴不动。停住后不再循环。',312,235],
 ['theme-palette','主题配色','逐张展开','三张色样共用一个铆钉。背片打开后中片跟随，最前片保持竖直。',300,225],
 ['settings-editor','编辑器设置','落笔留下短线','笔尖先触纸，再从接触点向右带出短线。移开时先收线再抬笔。',276,200],
 ['quote','引用块','双引号交错','外框固定。两枚引号前后起落一次，停留时已对齐。移开时波动顺序反转。',330,250],
 ['image','插入图片','山后升日','画框保持稳定，日轮从远山后升起，远峰稍向左移，前景山脊不动。',284,202],
 ['keyboard','快捷键','键帽接力','上排键帽依次轻压，最后空格沉入槽中。移开倒序松开。',388,275],
 ['settings-logs','应用日志','归档微探与日志舒展','日志本外框与时间轴固定。后页日志卡微探出，首末条日志线轻展，不冒充未读红点。',270,195]
].map(([id,name,title,detail,enter,exit,on,off],i)=>({id,name,title,detail,enter,exit,on,off,
 type:['command','bell-notice'].includes(id)?'pulse':['quote','keyboard'].includes(id)?'sequence':'hold',
 old:[[280,170],[190,130],[220,150],[245,165],[185,130],[170,120],[155,115],[230,160],[220,145],[210,145],[205,140],[200,145],[235,155],[255,175],[210,150],[280,175]][i]}));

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
 const p = item.on ? a + (1 - a) * h * (id === 'workspace-folder' ? 0.82 : id === 'folder' ? 0.76 : 0.54) : h;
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
 case 'folder': {
  const work = id === 'workspace-folder', corner = work;
  const y = 6.8 + (work ? 6.82 : 6.25) * p, shift = p * 1.52;
  const L = 2.75 + shift, R = 20.8 + shift * 0.94;
  const back = 'M2.75 17V6.5Q2.75 4 5.25 4H9Q9.7 4 10.35 4.65L12 6.3H18.25Q20.65 6.3 20.65 8.7V17Q20.65 19 18.65 19H5Q2.75 19 2.75 17Z';
  path(back, work ? rear : glass ? G('k', [c.fold, c.back], c.back) : rear);
  if (work && !tiny && p > 0.4) {
   const Y = (compact ? 11.45 : 11.96) - 3.15 * f - 1.94 * a;
   rot(-1 - 2.4 * f, 12.6, 14, () => {
    rect(5.68, Y, 13.32, 6.8, 1.12, glass && c.dark ? c.glint : paper, glass ? N : E, 0.89);
    if (!compact && a > 0) stroke('M8.5 ' + (Y + 3.6) + 'h5.65', glass && c.dark ? c.paper : S, 0.94);
   });
  }
  const q = corner ? (compact ? 3.65 : 3.38) : 1.97;
  const d = 'M' + L + ' ' + (y + q) + (corner ? 'L' : 'Q' + L + ' ' + y + ' ') + (L + q) + ' ' + y + 'H' + (R - 2) + 'Q' + R + ' ' + y + ' ' + R + ' ' + (y + 2) + 'L20.8 17.8Q20.65 20.1 18.6 20.1H5.25Q2.75 20.1 2.75 17.65Z';
  path(d, face, N);
  facet('M3.6 17.95L' + (R - 1.2) + ' ' + (y + 0.32) + 'L19.98 17.4Q20.2 19.45 18.2 19.45H5Q4 19.45 3.6 17.95Z', lux ? G('x', [mix(c.tint, c.paper, 0.21), mix(c.accent, c.ribbonEnd, 0.41), deep], deep) : mix(c.paneC, c.tint, 0.36));
  if (grad) {
   const ray = G('r', [mix(c.paneA, c.glint, 0.58), mix(c.paneB, c.glint, 0.15), c.paneB], c.paneB);
   const start = L + q + 0.55 + f * 1.25, stop = start + 3.25;
   facet('M' + start + ' ' + (y + 0.73) + 'H' + stop + 'L' + (stop - 3.55) + ' ' + (y + 4.28) + 'L' + (start - 2.08) + ' ' + (y + 2.81) + 'Z', ray);
  }
  shine('M' + (L + q + 1.08) + ' ' + (y + 1.24) + 'H' + (R - 2.5 - 1.4 * f), 0.48);
  if (lux) {
   const x = L + q + 6.5 + f * 0.65;
   facet('M' + x + ' ' + (y + 0.52) + 'h1.4l-3.25 3.25h-1.4Z', mix(icy, c.glint, 0.51));
   shine('M4.15 17.4Q4.15 18.75 5.6 18.75H9', 0.35);
  }
  if (corner && !tiny) path('M' + L + ' ' + (y + q) + 'H' + (L + q - 0.9) + 'Q' + (L + q) + ' ' + (y + q) + ' ' + (L + q) + ' ' + (y + q - 0.9) + 'V' + y + 'Z', warm, E, compact ? 1.08 : 0.82);
  path(d, N);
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
  const y = 12.93 - 1.18 * p, z = 10.8 + 0.56 * p;
  const d = 'M13.85 2.7L4.45 ' + y + 'H10.65L9.65 21.3L19.05 ' + z + 'H12.75Z';
  path(d, face, N);
  if (glass) { path('M13.85 2.7L4.45 ' + y + 'L12.75 ' + z + 'Z', warm, N); path('M10.65 ' + y + 'L9.65 21.3L19.05 ' + z + 'Z', rear, N); }
  path(d, N); if (!tiny) stroke('M15.9 19.9H' + (16.8 + 4.4 * f), S, 1.6); break;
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
  const x = 12.7 + 3.12 * p, y = 22 - x;
  path('M6.8 2.8H' + x + 'L19.2 ' + y + 'V18.9Q19.2 21.2 16.9 21.2H6.8Q4.5 21.2 4.5 18.9V5.1Q4.5 2.8 6.8 2.8Z', face);
  path('M' + x + ' 2.8V' + (y - 1.4) + 'q0 1.4 1.4 1.4H19.2Z', warm, E, W * 0.85);
  shine('M6.3 5.5V16'); stroke('M8.4 12.25H15.35', S, 1.64); if (!tiny) stroke('M8.4 16.1H' + (11.2 + 3.84 * f), ink, 1.45); break;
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
 case 'settings-editor': {
  const lift = 1.95 * (1 - smooth(h / 0.47)), q = smooth((h - 0.38) / 0.62);
  if (q > 0) stroke('M4.24 20.5H' + (4.24 + 12.18 * q), S, compact ? 1.9 : 1.48);
  group('translate(' + (lift * 0.62) + ' ' + (-lift) + ')', () => {
   path('M4.2 20.2L5.75 14.28L15.55 4.48Q17.12 2.92 18.75 4.55L20.03 5.83Q21.64 7.44 20.02 9.02L10.08 18.78Z', face);
   path('M4.2 20.2L5.75 14.28L10.08 18.78Z', warm, E, W * 0.82);
   path('M13.84 6.21L15.55 4.48Q17.12 2.92 18.75 4.55L20.03 5.83Q21.64 7.44 20.02 9.02L18.36 10.67Z', rear, E, W * 0.82);
   shine('M8 14.14L13.27 8.87', 0.82);
  }); break;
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
  rect(1.95, 5.06, 20.1, 13.88, 2.85, face);
  for (let i = 0; i < 3; i++) {
   const kick = bump((h - i * 0.135) / 0.36), z = 5.35 + 4.97 * i;
   rect(z, 8.12 + 1.31 * kick, 3.36, 2.36 - 0.4 * kick, 0.65, glass ? mix(c.edge, c.fold, kick) : S, N);
  }
  const down = smooth((h - 0.19) / 0.36);
  if (glass && !tiny) rect(6.8, 12.98, 10.4, 3.48, 0.93, c.paneC, N);
  rect(7.06 + 0.73 * down, 12.86 + 1.25 * down, 9.88 - 1.46 * down, 2.3, 0.78, glass ? mix(c.back, c.edge, down) : S, N);
  break;
 }
 case 'theme-palette':
  for (const [angle, color] of [[51 + 37 * p, warm], [24 + 22 * f, rear], [0, face]]) {
   rot(angle, 6.45, 17.45, () => { rect(3.1, 3.25, 6.7, 17.55, 2.05, color, E, compact ? 1.65 : 1.4); shine('M4.6 5.45V10.8'); });
  }
  circle(6.45, 17.45, 1.18, S, N); if (!tiny) stroke('M3.55 9.6H9.45', E, 1.19); break;
 case 'settings-logs': {
  // #158 App Logs (v2 Origami Glass): back archive log sheet peeks upward behind fixed logbook;
  // left vertical timeline rail + 3 chronological entries; zero <mask>/<filter>, native NSH safe.
  if (!tiny && p > 0.01) {
   rect(6.2, 4.15 - 1.55 * p, 11.6, 4.2, 1.4, rear, E, compact ? 1.25 : 0.95);
  }
  rect(4.15, 4.15, 15.7, 16.7, 2.55, face);
  if (glass && !tiny) {
   path('M6.65 4.85H9.15V20.15H6.65Q4.85 20.15 4.85 18.35V6.65Q4.85 4.85 6.65 4.85Z', lux ? G('x', [mix(c.tint, c.paper, 0.25), mix(c.accent, c.ribbonEnd, 0.35)], c.paneC) : mix(c.paneC, c.tint, 0.32), N);
  }
  if (rich) {
   facet('M14.6 20.15L19.15 15.6V18.35Q19.15 20.15 17.35 20.15Z', warm);
   shine('M6.55 5.65H17.2', 0.52);
  }
  if (!compact) stroke('M7.45 10.05V10.95 M7.45 14.05V14.95', E, 0.78);
  circle(7.45, 8.4, compact ? 1.18 : 1.12 + 0.16 * p, S, N);
  stroke('M10.5 8.4H' + (15.1 + 1.85 * f), S, compact ? 1.62 : 1.46);
  circle(7.45, 12.5, compact ? 1.12 : 1.04, ink, N);
  stroke('M10.5 12.5H' + (16.85 - 0.85 * p), ink, compact ? 1.54 : 1.40);
  circle(7.45, 16.6, compact ? 1.12 : 1.04, ink, N);
  stroke('M10.5 16.6H' + (14.5 + 1.9 * f), ink, compact ? 1.54 : 1.40);
  break;
 }
 }
 const used = defs.split('</linearGradient>').filter(d => d && body.includes('#' + d.split('"')[1] + ')')).map(d => d + '</linearGradient>').join('');
 const inner = ((used ? '<defs>' + used + '</defs>' : '') + body).replace(/-?\d+\.\d{4,}/g, x => round(+x));
 if (raw) return inner;
 return '<svg xmlns="http://www.w3.org/2000/svg" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="' + item.name + '">' + inner + '</svg>';
}
