#!/usr/bin/env node
// =============================================================================
//  init_episode.js — One-Command Episode Bootstrap + Shared node_modules Linker
//  Part of skill: thai-sitcom-animator
//  Usage:
//    node init_episode.js <targetDir> [--name <pkgName>] [--no-link] [--shared-nm <dir>]
// =============================================================================
const fs = require('fs');
const os = require('os');
const path = require('path');

function getArg(...flags) {
  for (const flag of flags) {
    const idx = process.argv.indexOf(flag);
    if (idx !== -1 && process.argv[idx + 1]) return process.argv[idx + 1];
  }
  return null;
}

const rawTarget = process.argv.slice(2).find(a => !a.startsWith('-'));
if (!rawTarget) {
  console.error('Usage: node init_episode.js <targetDir> [--name <pkgName>] [--no-link] [--shared-nm <dir>]');
  process.exit(1);
}

const targetDir = path.resolve(rawTarget);
const skillRoot = path.resolve(__dirname, '..');
const tplDir = path.join(skillRoot, 'templates');
const scrDir = path.join(skillRoot, 'scripts');
const noLink = process.argv.includes('--no-link');
const pkgName = (getArg('--name') || path.basename(targetDir)).replace(/[^a-zA-Z0-9_-]/g, '-').toLowerCase();

const SKIP_TPL = new Set(['episode.example.js', 'views.example.js']);
const SKIP_SCR = new Set(['init_episode.js', 'pack_skill.js']);

fs.mkdirSync(targetDir, { recursive: true });

let copied = 0;
for (const entry of fs.readdirSync(tplDir, { withFileTypes: true })) {
  if (!entry.isFile() || SKIP_TPL.has(entry.name)) continue;
  fs.copyFileSync(path.join(tplDir, entry.name), path.join(targetDir, entry.name));
  copied++;
}
for (const entry of fs.readdirSync(scrDir, { withFileTypes: true })) {
  if (!entry.isFile() || SKIP_SCR.has(entry.name)) continue;
  fs.copyFileSync(path.join(scrDir, entry.name), path.join(targetDir, entry.name));
  copied++;
}

const pkgPath = path.join(targetDir, 'package.json');
if (fs.existsSync(pkgPath)) {
  const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
  pkg.name = pkgName || pkg.name;
  fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n', 'utf8');
}

function isValidSharedNm(dir) {
  return Boolean(
    dir &&
    fs.existsSync(dir) &&
    fs.existsSync(path.join(dir, 'puppeteer-core')) &&
    fs.existsSync(path.join(dir, 'ffmpeg-static')) &&
    fs.existsSync(path.join(dir, '@fontsource', 'kanit'))
  );
}

let nmStatus = 'skipped (--no-link)';
const dstNm = path.join(targetDir, 'node_modules');
if (fs.existsSync(dstNm)) {
  nmStatus = 'already exists';
} else if (!noLink) {
  const candidates = [];
  const explicitNm = getArg('--shared-nm') || process.env.AGY_SHARED_NODE_MODULES;
  if (explicitNm) candidates.push(path.resolve(explicitNm));
  candidates.push(path.join(os.homedir(), '.gemini', 'antigravity', 'scratch', '_shared_anim_deps', 'node_modules'));
  const parentDir = path.dirname(targetDir);
  if (fs.existsSync(parentDir)) {
    for (const d of fs.readdirSync(parentDir, { withFileTypes: true })) {
      if (d.isDirectory() && path.join(parentDir, d.name) !== targetDir) {
        candidates.push(path.join(parentDir, d.name, 'node_modules'));
      }
    }
  }
  const srcNm = candidates.find(isValidSharedNm);
  if (srcNm) {
    fs.symlinkSync(srcNm, dstNm, process.platform === 'win32' ? 'junction' : 'dir');
    nmStatus = `linked -> ${srcNm}`;
  } else {
    nmStatus = 'not linked (no shared node_modules found; run npm install)';
  }
}

console.log(`Initialized sitcom episode: ${targetDir}`);
console.log(`Copied ${copied} starter files (package.json name="${pkgName}")`);
console.log(`node_modules: ${nmStatus}`);
