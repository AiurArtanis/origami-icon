import { SHELL_ICONS } from './shell.mjs';
import { NAVIGATION_ICONS } from './navigation.mjs';
import { MARKDOWN_ICONS } from './markdown.mjs';
import { TABLE_TOOLBOX_ICONS } from './table-toolbox.mjs';
import { SEARCH_ICONS } from './search.mjs';
import { SETTINGS_STATUS_ICONS } from './settings-status.mjs';
import { V061_062_ICONS } from './v061-062.mjs';
import { V063_064_ICONS } from './v063-064.mjs';
import { V070_COMMANDS_ICONS } from './v070-commands.mjs';
import { V072_FEATURES_ICONS } from './v072-features.mjs';
import { V080_TOOLBOX_ICONS } from './v080-toolbox.mjs';

export const ALL_ICONS = [
  ...SHELL_ICONS,
  ...NAVIGATION_ICONS,
  ...MARKDOWN_ICONS,
  ...TABLE_TOOLBOX_ICONS,
  ...SEARCH_ICONS,
  ...SETTINGS_STATUS_ICONS,
  ...V061_062_ICONS,
  ...V063_064_ICONS,
  ...V070_COMMANDS_ICONS,
  ...V072_FEATURES_ICONS,
  ...V080_TOOLBOX_ICONS,
].map((icon, idx) => ({
  index: idx + 1,
  file: `${String(idx + 1).padStart(2, '0')}-${icon.id}.svg`,
  ...icon,
}));

const countByCat = id => ALL_ICONS.filter(ic => ic.category === id).length;

export const CATEGORIES = [
  { id: 'shell', zh: '工作台与窗控', en: `Workbench Shell (${countByCat('shell')})` },
  { id: 'navigation', zh: '导航与工作区', en: `Navigation & Workspace (${countByCat('navigation')})` },
  { id: 'markdown', zh: '富文本与斜线块', en: `Markdown & Blocks (${countByCat('markdown')})` },
  { id: 'table-toolbox', zh: '表格与文字工具箱', en: `Tables & Toolbox (${countByCat('table-toolbox')})` },
  { id: 'search', zh: '搜索与替换', en: `Search & Replace (${countByCat('search')})` },
  { id: 'settings-status', zh: '设置、外观与状态', en: `Settings & Status (${countByCat('settings-status')})` },
];
