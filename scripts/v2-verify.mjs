#!/usr/bin/env node
/**
 * Origami Icon v2 Automated Timing, Contrast, Bounds & Asset Integrity Verifier
 * Runs strictly offline with Node.js stdlib.
 */
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { ALL_ICONS } from '../src/icons/index.mjs';
import { icons as V2_ICONS, sample, render, resolve, contrast } from '../src/v2-art.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');

const themes = JSON.parse(fs.readFileSync(path.join(ROOT, 'spec', 'themes.json'), 'utf8'));
const manifest = JSON.parse(fs.readFileSync(path.join(DIST, 'manifest.json'), 'utf8'));
const motion = JSON.parse(fs.readFileSync(path.join(ROOT, 'spec', 'motion.json'), 'utf8'));
const commandMap = JSON.parse(fs.readFileSync(path.join(ROOT, 'spec', 'command-icon-map.json'), 'utf8'));

// 1. Index stability, migration table 1:1 parity & #197 command map integrity
assert.equal(manifest.totalIcons, ALL_ICONS.length, `Expected ${ALL_ICONS.length} icons in manifest`);
assert.equal(manifest.v2PilotCount, V2_ICONS.length, `Expected ${V2_ICONS.length} v2 pilot icons`);
const expectedAnchors = [
  [1, 'explorer'], [4, 'blitz-bolt'], [8, 'sidebar-toggle'], [9, 'layout-switch'],
  [18, 'workspace-folder'], [22, 'chevron-down'], [23, 'chevron-right'],
  [24, 'folder-open'], [25, 'folder-plus'],
  [28, 'command'], [67, 'search'], [80, 'theme-palette'], [92, 'update-download'],
  [95, 'command-spotlight'], [96, 'settings-general'], [98, 'settings-files'],
  [99, 'ui-language'], [100, 'folder'], [101, 'settings-logs'],
  [102, 'file-open'], [146, 'text-transform'],
  [147, 'compare-docs'], [148, 'blitz-collect'], [149, 'search-to-doc'],
  [150, 'sort-ascending'], [151, 'sort-descending'], [157, 'match-add-prev'],
  [158, 'cursor-remove'], [161, 'minify'],
];
for (const [idx, id] of expectedAnchors) {
  assert.equal(manifest.icons[idx - 1].id, id, `Index #${idx} drifted from ${id}`);
}

const allIdSet = new Set(ALL_ICONS.map(ic => ic.id));
assert.equal(commandMap.commands.length, commandMap.totalVisibleCommands, 'Command map count mismatch');
for (const c of commandMap.commands) {
  assert(allIdSet.has(c.iconId), `Command ${c.commandId} references unknown iconId: ${c.iconId}`);
}

const migLines = fs.readFileSync(path.join(ROOT, 'spec', 'migration.csv'), 'utf8').replace(/^\uFEFF/, '').trim().split(/\r?\n/);
const migHeaders = migLines[0].split(',');
const migRows = migLines.slice(1).map(l => Object.fromEntries(migHeaders.map((h, i) => [h, (l.split(',')[i] || '').trim()])));
assert.equal(migRows.length, ALL_ICONS.length, `Expected ${ALL_ICONS.length} migration rows`);
const batch1Ids = new Set(migRows.filter(r => r['批次'].startsWith('1')).map(r => r.id));
const v2Ids = new Set(V2_ICONS.map(x => x.id));
assert.deepEqual(batch1Ids, v2Ids, 'Batch 1 migration IDs must match src/v2-art.mjs 1:1');

// 2. F118–F172 & F598 Workspace Opening Trajectory Alignment (60 fps)
const pass1HoldMs = (161 - 119 + 1) * 1000 / 60;
const pass2HoldMs = (619 - 587 + 1) * 1000 / 60;
const widthPct = (ageMs, heldMs) => sample('workspace-folder', ageMs, heldMs, 2) * 0.82 * 6.82 / 18.05 * 100;
const keyframes = [
  ['F118', (118 - 119 + 1) * 1000 / 60, pass1HoldMs, 0.0],
  ['F119', (119 - 119 + 1) * 1000 / 60, pass1HoldMs, 6.2],
  ['F121', (121 - 119 + 1) * 1000 / 60, pass1HoldMs, 15.3],
  ['F124', (124 - 119 + 1) * 1000 / 60, pass1HoldMs, 23.1],
  ['F129', (129 - 119 + 1) * 1000 / 60, pass1HoldMs, 28.7],
  ['F138', (138 - 119 + 1) * 1000 / 60, pass1HoldMs, 31.0],
  ['F162', (162 - 119 + 1) * 1000 / 60, pass1HoldMs, 26.346],
  ['F163', (163 - 119 + 1) * 1000 / 60, pass1HoldMs, 22.1],
  ['F172', (172 - 119 + 1) * 1000 / 60, pass1HoldMs, 1.4],
  ['F598', (598 - 587 + 1) * 1000 / 60, pass2HoldMs, 29.2],
];
const frameReport = [];
for (const [tag, age, held, expected] of keyframes) {
  const actual = widthPct(age, held);
  assert(Math.abs(actual - expected) <= 0.15, `${tag} opening mismatch: got ${actual.toFixed(2)}% vs expected ${expected}%`);
  frameReport.push(`${tag}=${actual.toFixed(1)}%`);
}

// 3. Rapid-sweep interruption & continuity across all 21 v2 icons (incl. 33, 50, 117, 200, 550 ms)
const sweepDurations = [1, 16, 33, 50, 87, 117, 165, 200, 380, 550, 900];
let interruptedCount = 0;
for (const x of V2_ICONS) {
  for (const t of sweepDurations) {
    const a = sample(x.id, t, t);
    assert(Math.abs(a - sample(x.id, t + 0.00001, t)) < 0.0001, `Discontinuity on ${x.id} at ${t}ms`);
    assert.equal(sample(x.id, t + 550, t), 0, `Did not settle to 0 on ${x.id} after leave at ${t}ms + 550ms`);
    assert(a >= 0 && a <= 1, `Out of range on ${x.id} at ${t}ms`);
    interruptedCount++;
  }
}

// 4. State guards & v0.7.0 issue invariants (#196 blitz-bolt rest clean, #195 sidebar-toggle, #192 folder-open)
const srLight = resolve(themes['soft-ribbon'].light);
for (const p of [0, 0.15, 0.55, 1]) {
  assert(!render('task-checkbox', srLight, { progress: p }).includes('M7.7 12.2'), 'task-checkbox leaked checkmark on hover');
  assert(render('lock-readonly', srLight, { progress: p }).includes('8.7 0V11.2'), 'lock-readonly lifted shackle on hover');
}
// #196: blitz-bolt at rest must have ZERO bottom-right dot/stroke in Fluid and Line editions
assert(!render('blitz-bolt', srLight, { progress: 0, value: 0 }).includes('19.9H'), 'blitz-bolt Fluid rest leaked bottom-right dot');
for (const rel of ['static/duotone/blitz-bolt.svg', 'static/outline/blitz-bolt.svg', 'animated/blitz-bolt.svg']) {
  assert(!fs.readFileSync(path.join(DIST, rel), 'utf8').includes('tx-blitz-pen'), `blitz-bolt ${rel} leaked bottom-right pen line`);
}
// #195: sidebar-toggle Fluid rest (open) vs active (collapsed) must differ unmistakably
const sbOpen = render('sidebar-toggle', srLight, { progress: 0, value: 0 });
const sbCollapsed = render('sidebar-toggle', srLight, { progress: 0, value: 1 });
assert.notEqual(sbOpen, sbCollapsed, 'sidebar-toggle open vs collapsed Fluid SVG must differ');
// #192: folder-open Fluid must share exact backplate with folder
assert(render('folder-open', srLight, { progress: 0 }).includes('M2.975 17V6.5Q2.975 4 5.475 4H9.225'), 'folder-open backplate mismatch with folder');
// #257: chevron-down & chevron-right exact 90deg isosceles geometry centered at (12, 12) across Line & Fluid
assert(render('chevron-down', srLight, { progress: 0, value: 0 }).includes('M6.5 9.25L12 14.75L17.5 9.25'), 'chevron-down Fluid geometry mismatch');
assert(render('chevron-right', srLight, { progress: 0, value: 0 }).includes('M9.25 6.5L14.75 12L9.25 17.5'), 'chevron-right Fluid geometry mismatch');
assert(fs.readFileSync(path.join(DIST, 'static/outline/chevron-down.svg'), 'utf8').includes('M6.5 9.25 L12.0 14.75 L17.5 9.25'), 'chevron-down Line geometry mismatch');
assert(fs.readFileSync(path.join(DIST, 'static/outline/chevron-right.svg'), 'utf8').includes('M9.25 6.5 L14.75 12.0 L9.25 17.5'), 'chevron-right Line geometry mismatch');

// 5. 5x2 Contrast Verification (180 icon pairs >= 3.0 + text AA >= 4.5)
let minIconContrast = 100;
let minTextAA = 100;
let iconPairCount = 0;
let textPairCount = 0;
for (const [tName, tObj] of Object.entries(themes)) {
  for (const mode of ['light', 'dark']) {
    const c = resolve(tObj[mode]);
    for (const bg of ['paper', 'paperSubtle', 'recessed', 'washStart', 'washMid', 'washEnd', 'paneA', 'paneB', 'paneC']) {
      const eR = contrast(c.edge, c[bg]);
      const sR = contrast(c.signal, c[bg]);
      assert(eR >= 3.0, `Edge contrast fail ${tName}/${mode}/${bg}: ${eR}`);
      assert(sR >= 3.0, `Signal contrast fail ${tName}/${mode}/${bg}: ${sR}`);
      minIconContrast = Math.min(minIconContrast, eR, sR);
      iconPairCount += 2;
    }
    for (const bg of ['paper', 'paperSubtle', 'recessed']) {
      const t1 = contrast(c.ink1, c[bg]);
      const t2 = contrast(c.ink2, c[bg]);
      assert(t1 >= 4.5, `ink1 AA fail ${tName}/${mode}/${bg}: ${t1}`);
      assert(t2 >= 4.5, `ink2 AA fail ${tName}/${mode}/${bg}: ${t2}`);
      minTextAA = Math.min(minTextAA, t1, t2);
      textPairCount += 2;
    }
  }
}

// 6. Strict v2 SVG, .frames & reversible JSON integrity check (zero <mask>/<filter>/currentColor/var()/NaN/dangling refs)
function checkV2Svg(s, label) {
  assert(s.includes('viewBox="0 0 24 24"'), `Missing viewBox in ${label}`);
  assert(!/undefined|NaN|currentColor|<mask|<filter|<script|var\(/.test(s), `Forbidden token in ${label}`);
  const ids = [...s.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
  assert.equal(ids.length, new Set(ids).size, `Duplicate id in ${label}`);
  const refs = new Set([...s.matchAll(/url\(#([^)]+)\)/g)].map(m => m[1]));
  assert.deepEqual(refs, new Set(ids), `Mismatched gradient refs in ${label}`);
}

let v2SvgCount = 0;
function walkSvgs(dir) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) walkSvgs(full);
    else if (ent.name.endsWith('.svg')) {
      checkV2Svg(fs.readFileSync(full, 'utf8'), path.relative(ROOT, full));
      v2SvgCount++;
    }
  }
}
walkSvgs(path.join(DIST, 'static', 'glass'));
walkSvgs(path.join(DIST, 'v2'));

let frameRecordCount = 0;
let reversiblePoseCount = 0;
assert.equal(motion.icons.length, V2_ICONS.length, `Expected ${V2_ICONS.length} icons in spec/motion.json`);
for (const x of motion.icons) {
  const tracks = fs.readFileSync(path.join(ROOT, x.sample), 'utf8').trim().split('\n\n');
  assert.equal(tracks.length, x.tracks);
  assert.equal(tracks.length, x.on ? 4 : 1);
  const endpoints = [];
  tracks.forEach((tr, i) => {
    const [ms, ...frames] = tr.split('\n');
    assert(Number(ms) > 0 && frames.length === x.frameCounts[i], `Bad frame count in ${x.sample}`);
    if (i < 2) assert.equal(frames[0], frames[frames.length - 1], `Hover track endpoints mismatch in ${x.sample}`);
    endpoints.push([frames[0], frames[frames.length - 1]]);
    for (const f of frames) {
      assert(!f.includes('<defs>'), `Gradient leaked into flat frame in ${x.sample}`);
      checkV2Svg(f, `${x.sample}[${i}]`);
      frameRecordCount++;
    }
  });
  if (x.on) {
    assert.deepEqual(endpoints[2], [endpoints[3][1], endpoints[3][0]], `Activate/Deactivate reverse mismatch in ${x.sample}`);
    assert.deepEqual(endpoints[2], [endpoints[0][0], endpoints[1][0]], `State endpoint mismatch in ${x.sample}`);
  }
  const rev = JSON.parse(fs.readFileSync(path.join(ROOT, x.control), 'utf8'));
  assert.equal(rev.id, x.id);
  const keys = x.on ? ['hover', 'activeHover', 'value'] : ['hover'];
  for (const k of keys) {
    assert.equal(rev[k].length, 33, `Expected 33 reversible steps in ${x.control}.${k}`);
    for (const f of rev[k]) {
      checkV2Svg(f, `${x.control}.${k}`);
      reversiblePoseCount++;
    }
  }
  if (x.on) {
    assert.equal(rev.hover[0], rev.value[0], `hover[0] != value[0] in ${x.control}`);
    assert.equal(rev.activeHover[0], rev.value[32], `activeHover[0] != value[32] in ${x.control}`);
  }
}

console.log(`v2 Opening Keyframes: ${frameReport.join(' · ')}`);
console.log(`v2 Interruption & State Guards: ${interruptedCount} interrupted samples across ${V2_ICONS.length} icons passed`);
console.log(`v2 Contrast Audit: ${iconPairCount} icon pairs min=${minIconContrast.toFixed(3)}:1 (>=3.0), ${textPairCount} text AA pairs min=${minTextAA.toFixed(3)}:1 (>=4.5)`);
console.log(`v2 Assets Audit: ${v2SvgCount} v2 SVGs, ${frameRecordCount} native .frames records, ${reversiblePoseCount} reversible poses — 0 errors.`);
