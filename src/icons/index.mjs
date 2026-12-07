import { CLASSICS_ICONS } from './classics.mjs';
import { SHELL_ICONS } from './shell.mjs';
import { NAVIGATION_ICONS } from './navigation.mjs';
import { MARKDOWN_ICONS } from './markdown.mjs';
import { TABLE_TOOLBOX_ICONS } from './table-toolbox.mjs';
import { SEARCH_ICONS } from './search.mjs';
import { SETTINGS_STATUS_ICONS } from './settings-status.mjs';
import { V060_ICONS } from './v060.mjs';

export const CATEGORIES = [
  { id: 'classics', zh: '核心经典 9 枚', en: 'Classic Core (9)' },
  { id: 'shell', zh: '工作台与窗控', en: 'Workbench Shell (13)' },
  { id: 'navigation', zh: '导航与工作区', en: 'Navigation & Workspace (12)' },
  { id: 'markdown', zh: '富文本与斜线块', en: 'Markdown & Blocks (17)' },
  { id: 'table-toolbox', zh: '表格与文字工具箱', en: 'Tables & Toolbox (15)' },
  { id: 'search', zh: '搜索与替换', en: 'Search & Replace (8)' },
  { id: 'settings-status', zh: '设置、外观与状态', en: 'Settings & Status (18)' },
];

export const ALL_ICONS = [
  ...CLASSICS_ICONS,
  ...SHELL_ICONS,
  ...NAVIGATION_ICONS,
  ...MARKDOWN_ICONS,
  ...TABLE_TOOLBOX_ICONS,
  ...SEARCH_ICONS,
  ...SETTINGS_STATUS_ICONS,
  ...V060_ICONS,
].map((icon, idx) => ({
  index: idx + 1,
  file: `${String(idx + 1).padStart(2, '0')}-${icon.id}.svg`,
  ...icon,
}));
