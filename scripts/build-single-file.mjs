#!/usr/bin/env node
/**
 * Bundles core.mjs + ui.mjs + server.mjs into:
 *   1) dist/agy-control.mjs          (single-file cross-platform ESM script)
 *   2) dist/AGY-Control-Center.cmd   (single-file Windows double-click app — zero extra files!)
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
if (!fs.existsSync(DIST)) fs.mkdirSync(DIST, { recursive: true });

const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
const VERSION = pkg.version || '1.1.0';

const readUnix = (file) => fs.readFileSync(path.join(ROOT, file), 'utf8').replace(/\r\n/g, '\n');

const coreSrc = readUnix('core.mjs')
  .replace(/^import .*$/gm, '')
  .replace(/^export /gm, '');

const uiSrc = readUnix('ui.mjs')
  .replace(/^export /gm, '');

const serverSrc = readUnix('server.mjs')
  .replace(/^#!\/usr\/bin\/env node\n/, '')
  .replace(/^import\s+\{[\s\S]*?\}\s+from\s+['"]\.\/(core|ui)\.mjs['"];\n/gm, '')
  .replace(/^import\s+.*from\s+['"]node:.*['"];\n/gm, '');

const singleMjs = `#!/usr/bin/env node
// Antigravity Control Center v${VERSION} — Standalone Single-File Build (Zero Dependencies)
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import crypto from 'node:crypto';
import { execFile, execFileSync } from 'node:child_process';

// ── Core Engine ──────────────────────────────────────────────────────────────
${coreSrc.trim()}

// ── Dashboard UI ─────────────────────────────────────────────────────────────
${uiSrc.trim()}

// ── Loopback HTTP Server ─────────────────────────────────────────────────────
${serverSrc.trim()}
`;

const mjsOut = singleMjs.replace(/\r?\n/g, '\n');
const mjsPath = path.join(DIST, 'agy-control.mjs');
fs.writeFileSync(mjsPath, mjsOut, 'utf8');

// Single-file Windows .cmd wrapper embedding the ESM payload cleanly via Base64 -> temp .mjs
const b64 = Buffer.from(mjsOut, 'utf8').toString('base64');
const singleCmd = `@echo off
chcp 65001 >nul
title Antigravity Control Center v${VERSION}
where node >nul 2>&1
if errorlevel 1 (
  echo.
  echo  [ERROR] Node.js v18+ is required. Download from: https://nodejs.org/
  echo.
  pause
  exit /b 1
)
set "AGY_TMP=%TEMP%\\agy-control-center-v${VERSION}.mjs"
node -e "const fs=require('fs');const raw=fs.readFileSync(process.argv[1],'utf8');const marker='::PAYLOAD_'+'START::';const m=raw.split(marker)[1].trim();fs.writeFileSync(process.argv[2],Buffer.from(m,'base64'));" "%~f0" "%AGY_TMP%"
node "%AGY_TMP%" %*
if errorlevel 1 pause
exit /b %errorlevel%
::PAYLOAD_START::
${b64}
`;

const cmdPath = path.join(DIST, 'AGY-Control-Center.cmd');
fs.writeFileSync(cmdPath, singleCmd.replace(/\r?\n/g, '\r\n'), 'utf8');

console.log(`Built single-file ESM:  ${mjsPath} (${(fs.statSync(mjsPath).size / 1024).toFixed(1)} KB)`);
console.log(`Built single-file .cmd: ${cmdPath} (${(fs.statSync(cmdPath).size / 1024).toFixed(1)} KB)`);
