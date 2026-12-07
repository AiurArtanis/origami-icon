// Texzi v0.6.0 New Functional Icons (7 net-new icons, #86-#92)
// Reviewed & refactored strictly to Origami Glass spec; proposed #90 info-circle deduplicated into #83 info-help.

export const V060_ICONS = [
  {
    id: 'blitz-bolt',
    category: 'shell',
    zh: '闪写',
    en: 'Blitz',
    zone: '活动栏第 4 位常驻入口 · 20 DIP · Win+B · #69 / #91',
    prototypeRefs: ['v0.6.0 #69 闪写（活动栏 20 DIP / 独立窗顶栏 16 DIP）', 'v0.6.0 #91 边框右键菜单 (16 DIP)'],
    motion: '悬停饱满折纸闪电轻盈蓄势回正，右下主色速写笔迹自左向右一笔飞快划出',
    innerSvg: `
      <g class="tx-blitz-strike">
        <path class="tx-wash" d="M13.1 3.0 L4.9 12.6 H10.9 L9.9 21.0 L18.1 11.4 H12.1 Z" />
        <path class="tx-stroke" d="M13.1 3.0 L4.9 12.6 H10.9 L9.9 21.0 L18.1 11.4 H12.1 Z" />
      </g>
      <line class="tx-accent-stroke tx-blitz-pen" pathLength="100" x1="15.0" y1="19.6" x2="19.6" y2="19.6" />
    `,
  },
  {
    id: 'update-download',
    category: 'settings-status',
    zh: '检查与下载更新',
    en: 'Check Update',
    zone: '设置 · 关于与更新 · 发现新版本 · #20',
    prototypeRefs: ['v0.6.0 #20 自动更新（设置侧栏导航 16 DIP / 发现新版本卡片头与下载按钮 16·20 DIP）'],
    motion: '悬停主色下载箭头轻盈落入折纸托盘再平缓回升，托盘底座柔缓承接',
    innerSvg: `
      <g class="tx-updl-tray">
        <rect class="tx-wash" x="4.0" y="15.0" width="16.0" height="4.8" rx="2.0" />
        <path class="tx-stroke" d="M4.0 14.8 V17.4 C4.0 18.7 5.1 19.8 6.4 19.8 H17.6 C18.9 19.8 20.0 18.7 20.0 17.4 V14.8" />
      </g>
      <g class="tx-updl-arrow">
        <line class="tx-accent-stroke" x1="12.0" y1="3.8" x2="12.0" y2="14.4" />
        <path class="tx-accent-stroke" d="M8.2 10.6 L12.0 14.4 L15.8 10.6" />
      </g>
    `,
  },
  {
    id: 'update-restart',
    category: 'settings-status',
    zh: '重启并完成更新',
    en: 'Restart to Update',
    zone: '更新就绪通知横幅 / P3 重启弹窗 · #20',
    prototypeRefs: ['v0.6.0 #20 自动更新（更新已就绪横幅 16 DIP / P3 重启确认弹窗 20·24 DIP）'],
    motion: '悬停单向顺时针重启环一气呵成平滑旋转 360°，中心折纸菱星同步柔和点亮',
    innerSvg: `
      <circle class="tx-wash" cx="12" cy="12" r="7.4" opacity="0.65" />
      <g class="tx-upres-arc">
        <path class="tx-stroke" d="M18.4 15.6 A7.4 7.4 0 1 1 18.4 8.4" />
        <path class="tx-stroke" d="M18.4 4.2 V8.4 H14.2" />
      </g>
      <path class="tx-accent-fill tx-upres-star" d="M12.0 9.1 L14.9 12.0 L12.0 14.9 L9.1 12.0 Z" />
    `,
  },
  {
    id: 'bell-notice',
    category: 'settings-status',
    zh: '通知队列',
    en: 'Notification Stack',
    zone: '右下角通知栈折叠胶囊 · 14 / 16 DIP · #94',
    prototypeRefs: ['v0.6.0 #94 通知横幅（右下角通知栈折叠胶囊 14·16 DIP）'],
    motion: '悬停铃铛绕顶挂点阻尼轻摇，右上主色未读点同步轻弹呼吸（遮罩防 14 DIP 粘连）',
    innerSvg: `
      <defs>
        <mask id="tx-bell-mask-__UID__" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="0" y="0" width="24" height="24" fill="#ffffff" />
          <circle cx="17.8" cy="6.2" r="3.4" fill="#000000" />
        </mask>
      </defs>
      <g mask="url(#tx-bell-mask-__UID__)">
        <g class="tx-bell-swing">
          <line class="tx-stroke" x1="11.4" y1="4.0" x2="11.4" y2="5.8" />
          <path class="tx-wash" d="M16.8 16.2 H6.0 C7.1 14.9 7.4 13.0 7.4 10.8 C7.4 8.0 9.2 6.0 11.4 6.0 C13.6 6.0 15.4 8.0 15.4 10.8 C15.4 13.0 15.7 14.9 16.8 16.2 Z" />
          <path class="tx-stroke" d="M16.8 16.2 H6.0 C7.1 14.9 7.4 13.0 7.4 10.8 C7.4 8.0 9.2 6.0 11.4 6.0 C13.6 6.0 15.4 8.0 15.4 10.8 C15.4 13.0 15.7 14.9 16.8 16.2 Z" />
          <path class="tx-stroke" d="M9.6 18.8 A2.0 2.0 0 0 0 13.2 18.8" />
        </g>
      </g>
      <circle class="tx-accent-fill tx-bell-dot" cx="17.8" cy="6.2" r="2.0" />
    `,
  },
  {
    id: 'error-octagon',
    category: 'settings-status',
    zh: '错误告警',
    en: 'Error Notice',
    zone: '错误持久通知横幅 / 校验失败 · #94 / #20',
    prototypeRefs: ['v0.6.0 #94 错误持久通知横幅 (16 DIP)', 'v0.6.0 #20 SHA-256 校验失败 / #19 权限丢失错误卡 (16·20 DIP)'],
    motion: '45° 折纸正八边形与中心叉号形成色盲友好几何区分，悬停轻柔微震并闪亮警示红',
    innerSvg: `
      <g class="tx-err-shake">
        <path class="tx-wash tx-err-wash" d="M8.4 3.6 H15.6 L20.4 8.4 V15.6 L15.6 20.4 H8.4 L3.6 15.6 V8.4 Z" />
        <path class="tx-stroke" d="M8.4 3.6 H15.6 L20.4 8.4 V15.6 L15.6 20.4 H8.4 L3.6 15.6 V8.4 Z" />
        <g class="tx-err-x">
          <line class="tx-accent-stroke tx-err-arm" x1="9.2" y1="9.2" x2="14.8" y2="14.8" />
          <line class="tx-accent-stroke tx-err-arm" x1="14.8" y1="9.2" x2="9.2" y2="14.8" />
        </g>
      </g>
    `,
  },
  {
    id: 'mobile-device',
    category: 'settings-status',
    zh: '移动版与原件同步',
    en: 'Mobile Workbench',
    zone: '移动版探索原型 / 原件直写标识 · #19',
    prototypeRefs: ['v0.6.0 #19 移动版探索原型与原件直写标识 (16·20·24 DIP)'],
    motion: '悬停折纸机身轻盈微抬，屏内主副两行原件书写笔迹自左向右依次绘出',
    innerSvg: `
      <g class="tx-mob-lift">
        <clipPath id="tx-mob-clip-__UID__"><rect x="6.2" y="3.0" width="11.6" height="18.0" rx="2.6" /></clipPath>
        <g clip-path="url(#tx-mob-clip-__UID__)">
          <rect class="tx-wash" x="6.2" y="6.2" width="11.6" height="11.4" />
        </g>
        <rect class="tx-stroke" x="6.2" y="3.0" width="11.6" height="18.0" rx="2.6" />
        <line class="tx-accent-stroke tx-mob-l1" pathLength="100" x1="9.0" y1="9.8" x2="15.0" y2="9.8" />
        <line class="tx-stroke tx-mob-l2" pathLength="100" x1="9.0" y1="13.2" x2="13.2" y2="13.2" />
        <line class="tx-stroke" x1="10.4" y1="18.0" x2="13.6" y2="18.0" />
      </g>
    `,
  },
  {
    id: 'context-menu',
    category: 'shell',
    zh: '边框右键菜单',
    en: 'Frame Context Menu',
    zone: '窗口边框右键常用命令菜单 · #91',
    prototypeRefs: ['v0.6.0 #91 窗口边框右键常用命令菜单 (16·20 DIP)'],
    motion: '悬停菜单中段高亮选区柔光扫亮，当前主色选中项轻盈微移聚焦',
    innerSvg: `
      <clipPath id="tx-cmenu-clip-__UID__"><rect x="4.0" y="3.6" width="16.0" height="16.8" rx="2.8" /></clipPath>
      <g clip-path="url(#tx-cmenu-clip-__UID__)">
        <rect class="tx-wash tx-cmenu-hl" x="4.0" y="9.6" width="16.0" height="4.8" />
      </g>
      <rect class="tx-stroke" x="4.0" y="3.6" width="16.0" height="16.8" rx="2.8" />
      <line class="tx-stroke" x1="7.2" y1="7.4" x2="14.2" y2="7.4" />
      <g class="tx-cmenu-active">
        <circle class="tx-accent-fill" cx="7.4" cy="12.0" r="1.25" />
        <line class="tx-accent-stroke" x1="10.4" y1="12.0" x2="16.8" y2="12.0" />
      </g>
      <line class="tx-stroke" x1="7.2" y1="16.6" x2="13.2" y2="16.6" />
    `,
  },
];
