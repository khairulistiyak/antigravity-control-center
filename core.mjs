/**
 * Antigravity Control Center — Universal Cross-Platform Core Engine (v1.1.1)
 * Zero external dependencies. Auto-detects ~/.gemini/config and `agy` CLI on Windows/macOS/Linux.
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';

export const APP_VERSION = '1.1.1';

export function resolveEnvironment() {
  const home = os.homedir();
  const geminiRoot = path.join(home, '.gemini');
  const configDir = path.join(geminiRoot, 'config');
  const agyDir = path.join(geminiRoot, 'antigravity');

  const candidates =
    process.platform === 'win32'
      ? [
          path.join(process.env.LOCALAPPDATA || path.join(home, 'AppData', 'Local'), 'agy', 'bin', 'agy.exe'),
          path.join(home, '.agy', 'bin', 'agy.exe'),
          'agy.exe',
          'agy',
        ]
      : [
          path.join(home, '.local', 'bin', 'agy'),
          '/usr/local/bin/agy',
          '/opt/homebrew/bin/agy',
          'agy',
        ];

  let agyBin = null;
  for (const c of candidates) {
    if (c.includes(path.sep) && fs.existsSync(c)) {
      agyBin = c;
      break;
    }
    if (!c.includes(path.sep)) {
      try {
        execFileSync(c, ['--version'], { stdio: 'ignore', timeout: 3000 });
        agyBin = c;
        break;
      } catch {
        // continue
      }
    }
  }

  return {
    home,
    configDir,
    displayConfigDir: '~/.gemini/config',
    skillsOn: path.join(configDir, 'skills'),
    skillsOff: path.join(configDir, 'skills-disabled'),
    rulesOn: path.join(configDir, 'rules'),
    rulesOff: path.join(configDir, 'rules-disabled'),
    geminiMd: path.join(configDir, 'GEMINI.md'),
    mcpConfig: path.join(configDir, 'mcp_config.json'),
    mcpBackup: path.join(configDir, 'mcp_config.json.community-backup.json'),
    profilesFile: path.join(configDir, 'agy-control-profiles.json'),
    mcpSchemaDir: path.join(agyDir, 'mcp'),
    agyBin,
  };
}

function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function isSafeEntryName(name) {
  return (
    typeof name === 'string' &&
    name.length > 0 &&
    name.length <= 160 &&
    !name.includes('..') &&
    !name.includes('/') &&
    !name.includes('\\') &&
    !name.includes('\0')
  );
}

function sha256File(filePath) {
  try {
    const buf = fs.readFileSync(filePath);
    return crypto.createHash('sha256').update(buf).digest('hex');
  } catch {
    return '';
  }
}

function runAgy(env, args) {
  if (!env.agyBin) return { ok: false, out: '' };
  try {
    const out = execFileSync(env.agyBin, args, {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
      timeout: 15000,
    }).trim();
    return { ok: true, out };
  } catch (err) {
    return { ok: false, out: (err.stdout || err.stderr || '').toString().trim() };
  }
}

function readFrontmatterDescription(filePath, fallback) {
  try {
    const head = fs.readFileSync(filePath, 'utf8').slice(0, 1600);
    const lines = head.split(/\r?\n/);
    for (let i = 0; i < lines.length; i++) {
      const m = /^description:\s*(.*)$/.exec(lines[i]);
      if (!m) continue;
      let val = m[1].trim().replace(/^["']|["']$/g, '');
      if (val === '>' || val === '>-' || val === '|' || val === '|-') {
        const parts = [];
        for (let j = i + 1; j < lines.length; j++) {
          if (!/^\s+/.test(lines[j])) break;
          parts.push(lines[j].trim());
        }
        val = parts.join(' ').trim();
      }
      if (val) return val.slice(0, 140);
    }
  } catch {
    // ignore
  }
  return fallback;
}

function countMcpTools(env, name) {
  const dir = path.join(env.mcpSchemaDir, name);
  if (!fs.existsSync(dir)) return 0;
  try {
    return fs.readdirSync(dir).filter((f) => f.endsWith('.json')).length;
  } catch {
    return 0;
  }
}

function readMcpJson(env) {
  if (!fs.existsSync(env.mcpConfig)) return { mcpServers: {} };
  const raw = fs.readFileSync(env.mcpConfig, 'utf8').replace(/^\uFEFF/, '').trim();
  if (!raw) return { mcpServers: {} };
  const parsed = JSON.parse(raw);
  if (!parsed.mcpServers || typeof parsed.mcpServers !== 'object') parsed.mcpServers = {};
  return parsed;
}

function writeMcpJson(env, data) {
  ensureDir(env.configDir);
  if (fs.existsSync(env.mcpConfig) && !fs.existsSync(env.mcpBackup)) {
    fs.copyFileSync(env.mcpConfig, env.mcpBackup);
  }
  fs.writeFileSync(env.mcpConfig, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

export function loadSkills(env) {
  const items = [];
  const scan = (dir, enabled) => {
    if (!fs.existsSync(dir)) return;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const skillFile = path.join(dir, entry.name, 'SKILL.md');
      if (!fs.existsSync(skillFile)) continue;
      const kb = (fs.statSync(skillFile).size / 1024).toFixed(1);
      items.push({
        id: entry.name,
        enabled,
        estTokens: 80,
        badge: `${kb} KB`,
        previewable: true,
        description: readFrontmatterDescription(skillFile, 'Global custom Agent Skill'),
      });
    }
  };
  scan(env.skillsOn, true);
  scan(env.skillsOff, false);
  return items.sort((a, b) => a.id.localeCompare(b.id));
}

export function loadMcps(env) {
  let cfg;
  try {
    cfg = readMcpJson(env);
  } catch {
    return [];
  }
  return Object.entries(cfg.mcpServers || {})
    .map(([id, def]) => {
      const tools = countMcpTools(env, id);
      const rawTransport = def.url || def.serverUrl ? 'http/sse' : def.command || 'stdio';
      const cleanTransport = String(rawTransport).replace(env.home, '~').replace(/\\/g, '/');
      return {
        id,
        enabled: !def.disabled,
        estTokens: tools > 0 ? Math.max(30, tools * 8) : 25,
        badge: tools > 0 ? `${tools} tools` : 'MCP',
        previewable: true,
        description: `Transport: ${cleanTransport.slice(0, 64)}`,
      };
    })
    .sort((a, b) => a.id.localeCompare(b.id));
}

export function loadPlugins(env) {
  const res = runAgy(env, ['plugin', 'list']);
  if (!res.ok || !res.out) return [];
  const items = [];
  const lines = res.out.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const m = /^-\s+([^\s(]+)\s+\((enabled|disabled),\s*([^)]+)\)/.exec(lines[i].trim());
    if (!m) continue;
    const [, id, state, version] = m;
    let comp = '';
    for (let j = i + 1; j < Math.min(lines.length, i + 4); j++) {
      const cm = /Components:\s*(.+)$/.exec(lines[j]);
      if (cm) {
        comp = cm[1].trim();
        break;
      }
    }
    const sm = /(\d+)\s+skills?/.exec(comp);
    const mm = /(\d+)\s+MCP/.exec(comp);
    const estTokens = (sm ? Number(sm[1]) * 70 : 100) + (mm ? Number(mm[1]) * 500 : 0);
    items.push({
      id,
      enabled: state === 'enabled',
      estTokens,
      badge: `v${version.slice(0, 12)}`,
      previewable: false,
      description: comp || 'Installed Antigravity plugin',
    });
  }
  return items.sort((a, b) => a.id.localeCompare(b.id));
}

export function loadRules(env) {
  const items = [];
  const scan = (dir, enabled) => {
    if (!fs.existsSync(dir)) return;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (!entry.isFile() || !entry.name.endsWith('.md')) continue;
      const full = path.join(dir, entry.name);
      const size = fs.statSync(full).size;
      items.push({
        id: entry.name,
        enabled,
        estTokens: Math.max(20, Math.round(size / 4)),
        badge: `${(size / 1024).toFixed(1)} KB`,
        previewable: true,
        description: readFrontmatterDescription(full, 'Always-on global workspace rule'),
      });
    }
  };
  scan(env.rulesOn, true);
  scan(env.rulesOff, false);
  return items.sort((a, b) => a.id.localeCompare(b.id));
}

// ── Live Quota Monitor (agy usage) ───────────────────────────────────────────
let quotaCache = { ts: 0, data: null };

export function getLiveQuota(env, force = false) {
  const now = Date.now();
  if (!force && quotaCache.data && now - quotaCache.ts < 45_000) {
    return quotaCache.data;
  }
  if (!env.agyBin) {
    return { available: false, reason: 'agy CLI not detected', families: [], checkedAt: new Date().toISOString() };
  }
  const res = runAgy(env, ['usage']);
  if (!res.ok || !res.out) {
    return { available: false, reason: res.out || 'Unable to fetch quota', families: [], checkedAt: new Date().toISOString() };
  }

  const map = new Map();
  for (const rawLine of res.out.split(/\r?\n/)) {
    const parts = rawLine.split('\t').map((s) => s.trim());
    if (parts.length < 3) continue;
    const [family, windowLabel, pctRaw, resetAt = ''] = parts;
    const pctNum = Number(pctRaw.replace('%', ''));
    if (!Number.isFinite(pctNum)) continue;
    if (!map.has(family)) map.set(family, { family, fiveHour: null, weekly: null });
    const entry = map.get(family);
    const bucket = {
      remainingPct: Math.max(0, Math.min(100, pctNum)),
      usedPct: Math.max(0, Math.min(100, 100 - pctNum)),
      resetAt: resetAt || null,
    };
    if (/five\s*hour/i.test(windowLabel)) entry.fiveHour = bucket;
    else if (/weekly/i.test(windowLabel)) entry.weekly = bucket;
  }

  const data = {
    available: map.size > 0,
    families: Array.from(map.values()),
    checkedAt: new Date().toISOString(),
  };
  quotaCache = { ts: now, data };
  return data;
}

// ── Token Doctor (Health & Leak Scanner) ─────────────────────────────────────
export function runTokenDoctor(env, snapshot) {
  const issues = [];

  // 1. Check UTF-8 BOM in mcp_config.json
  if (fs.existsSync(env.mcpConfig)) {
    try {
      const buf = fs.readFileSync(env.mcpConfig);
      if (buf.length >= 3 && buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf) {
        issues.push({
          id: 'strip_mcp_bom',
          severity: 'high',
          title: 'UTF-8 BOM detected in mcp_config.json',
          detail: 'A hidden BOM character breaks `agy mcp list`. Safe 1-click fix strips it cleanly.',
          fixLabel: 'Fix BOM',
          fixAction: { type: 'doctor', id: 'strip_mcp_bom' },
        });
      }
    } catch {
      // ignore
    }
  }

  // 2. Check duplicate GEMINI.md vs rules/*.md
  if (fs.existsSync(env.geminiMd) && fs.existsSync(env.rulesOn)) {
    const gHash = sha256File(env.geminiMd);
    const dupRule = fs
      .readdirSync(env.rulesOn)
      .find((f) => f.endsWith('.md') && sha256File(path.join(env.rulesOn, f)) === gHash);
    if (dupRule) {
      issues.push({
        id: 'dedupe_gemini_md',
        severity: 'high',
        title: `Duplicate global rule detected (GEMINI.md == rules/${dupRule})`,
        detail: 'Both files are loaded on every turn, wasting ~300+ tokens/turn. Safely archives duplicate to GEMINI.md.duplicate.bak.',
        fixLabel: 'Deduplicate Safely',
        fixAction: { type: 'doctor', id: 'dedupe_gemini_md' },
      });
    }
  }

  // 3. Top Active Token Hogs (>= 400 tokens/turn)
  const hogs = [];
  for (const sec of snapshot.sections) {
    for (const item of sec.items) {
      if (item.enabled && item.estTokens >= 400) {
        hogs.push({ section: sec.id, sectionTitle: sec.title, id: item.id, estTokens: item.estTokens });
      }
    }
  }
  hogs.sort((a, b) => b.estTokens - a.estTokens);
  for (const h of hogs.slice(0, 3)) {
    issues.push({
      id: `hog_${h.section}_${h.id}`,
      severity: 'info',
      title: `High token item active: ${h.id} (~${h.estTokens.toLocaleString()} tok/turn)`,
      detail: `Active inside ${h.sectionTitle}. Turn OFF when not actively needed to cut per-turn context overhead.`,
      fixLabel: 'Disable Now',
      fixAction: { type: 'toggle', section: h.section, id: h.id, enable: false },
    });
  }

  const highCount = issues.filter((i) => i.severity === 'high').length;
  const score = Math.max(50, 100 - highCount * 20 - Math.min(30, hogs.length * 10));
  return {
    score,
    hasBackup: fs.existsSync(env.mcpBackup),
    issues,
  };
}

export function fixDoctorIssue(env, issueId) {
  if (issueId === 'strip_mcp_bom') {
    const cfg = readMcpJson(env);
    writeMcpJson(env, cfg);
    return 'Removed UTF-8 BOM from mcp_config.json cleanly.';
  }
  if (issueId === 'dedupe_gemini_md') {
    if (fs.existsSync(env.geminiMd)) {
      fs.renameSync(env.geminiMd, `${env.geminiMd}.duplicate.bak`);
      return 'Archived duplicate GEMINI.md safely to GEMINI.md.duplicate.bak.';
    }
    return 'No duplicate GEMINI.md found.';
  }
  if (issueId === 'restore_mcp_backup') {
    if (!fs.existsSync(env.mcpBackup)) throw new Error('No MCP backup file exists yet.');
    fs.copyFileSync(env.mcpBackup, env.mcpConfig);
    return 'Restored original mcp_config.json from backup.';
  }
  throw new Error(`Unknown doctor action "${issueId}"`);
}

// ── Custom Profiles (Stored in ~/.gemini/config/agy-control-profiles.json) ───
export function loadCustomProfiles(env) {
  if (!fs.existsSync(env.profilesFile)) return [];
  try {
    const parsed = JSON.parse(fs.readFileSync(env.profilesFile, 'utf8'));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeCustomProfiles(env, list) {
  ensureDir(env.configDir);
  fs.writeFileSync(env.profilesFile, JSON.stringify(list, null, 2) + '\n', 'utf8');
}

export function saveCustomProfile(env, rawName) {
  const name = String(rawName || '').trim().slice(0, 40);
  if (name.length < 2) throw new Error('Profile name must be at least 2 characters.');
  const snap = getFullSnapshot(env);
  const enabledMap = {};
  for (const sec of snap.sections) {
    enabledMap[sec.id] = sec.items.filter((i) => i.enabled).map((i) => i.id);
  }
  const list = loadCustomProfiles(env);
  const id = `prof_${Date.now().toString(36)}_${crypto.randomBytes(2).toString('hex')}`;
  list.push({
    id,
    name,
    createdAt: new Date().toISOString(),
    estTokens: snap.summary.activeTokens,
    enabled: enabledMap,
  });
  writeCustomProfiles(env, list.slice(-20));
  return id;
}

export function applyCustomProfile(env, profileId) {
  const list = loadCustomProfiles(env);
  const prof = list.find((p) => p.id === profileId);
  if (!prof) throw new Error('Saved profile not found.');
  const snap = getFullSnapshot(env);
  let changed = 0;
  for (const sec of snap.sections) {
    const wantSet = new Set(prof.enabled?.[sec.id] || []);
    for (const item of sec.items) {
      const want = wantSet.has(item.id);
      if (item.enabled !== want && setItemState(env, sec.id, item.id, want)) {
        changed += 1;
      }
    }
  }
  return changed;
}

export function deleteCustomProfile(env, profileId) {
  const list = loadCustomProfiles(env);
  const next = list.filter((p) => p.id !== profileId);
  writeCustomProfiles(env, next);
}

// ── Safe Read-Only Preview (Redacts Secrets in MCP env/headers) ──────────────
export function readItemPreview(env, sectionId, id) {
  if (!isSafeEntryName(id)) throw new Error('Invalid item identifier.');
  if (sectionId === 'skills') {
    const onPath = path.join(env.skillsOn, id, 'SKILL.md');
    const offPath = path.join(env.skillsOff, id, 'SKILL.md');
    const target = fs.existsSync(onPath) ? onPath : offPath;
    if (!fs.existsSync(target)) throw new Error('Skill file not found.');
    return { title: `${id} / SKILL.md`, content: fs.readFileSync(target, 'utf8').slice(0, 12000) };
  }
  if (sectionId === 'rules') {
    const onPath = path.join(env.rulesOn, id);
    const offPath = path.join(env.rulesOff, id);
    const target = fs.existsSync(onPath) ? onPath : offPath;
    if (!fs.existsSync(target)) throw new Error('Rule file not found.');
    return { title: `Rule: ${id}`, content: fs.readFileSync(target, 'utf8').slice(0, 12000) };
  }
  if (sectionId === 'mcps') {
    const cfg = readMcpJson(env);
    const def = cfg.mcpServers?.[id];
    if (!def) throw new Error('MCP server entry not found.');
    const safeCopy = { ...def };
    if (safeCopy.env && typeof safeCopy.env === 'object') {
      safeCopy.env = Object.fromEntries(Object.keys(safeCopy.env).map((k) => [k, '***REDACTED***']));
    }
    if (safeCopy.headers && typeof safeCopy.headers === 'object') {
      safeCopy.headers = Object.fromEntries(Object.keys(safeCopy.headers).map((k) => [k, '***REDACTED***']));
    }
    return { title: `MCP Server: ${id}`, content: JSON.stringify(safeCopy, null, 2) };
  }
  throw new Error('Preview is only supported for Skills, Rules, and MCP Servers.');
}

// ── Toggle & Preset Mutations ────────────────────────────────────────────────
export function setItemState(env, sectionId, id, enable) {
  if (!isSafeEntryName(id)) throw new Error('Invalid item identifier.');
  const want = Boolean(enable);

  if (sectionId === 'skills') {
    ensureDir(env.skillsOn);
    ensureDir(env.skillsOff);
    const src = path.join(want ? env.skillsOff : env.skillsOn, id);
    const dst = path.join(want ? env.skillsOn : env.skillsOff, id);
    if (!fs.existsSync(src)) return false;
    if (fs.existsSync(dst)) fs.rmSync(dst, { recursive: true, force: true });
    fs.renameSync(src, dst);
    return true;
  }

  if (sectionId === 'rules') {
    ensureDir(env.rulesOn);
    ensureDir(env.rulesOff);
    const src = path.join(want ? env.rulesOff : env.rulesOn, id);
    const dst = path.join(want ? env.rulesOn : env.rulesOff, id);
    if (!fs.existsSync(src)) return false;
    fs.renameSync(src, dst);
    return true;
  }

  if (sectionId === 'mcps') {
    const cfg = readMcpJson(env);
    if (!cfg.mcpServers?.[id]) return false;
    cfg.mcpServers[id].disabled = !want;
    writeMcpJson(env, cfg);
    return true;
  }

  if (sectionId === 'plugins') {
    if (!env.agyBin) throw new Error('Antigravity CLI (agy) not found on this machine.');
    const res = runAgy(env, ['plugin', want ? 'enable' : 'disable', id]);
    if (!res.ok) throw new Error(res.out || `Failed to toggle plugin ${id}`);
    return true;
  }

  throw new Error(`Unknown section "${sectionId}"`);
}

export function setSectionState(env, sectionId, enable) {
  const snapshot = getFullSnapshot(env);
  const sec = snapshot.sections.find((s) => s.id === sectionId);
  if (!sec) throw new Error(`Unknown section "${sectionId}"`);
  let changed = 0;
  for (const item of sec.items) {
    if (item.enabled !== Boolean(enable)) {
      if (setItemState(env, sectionId, item.id, Boolean(enable))) changed += 1;
    }
  }
  return changed;
}

export function applyUniversalPreset(env, presetId) {
  const snapshot = getFullSnapshot(env);
  let changed = 0;
  for (const sec of snapshot.sections) {
    for (const item of sec.items) {
      let want = item.enabled;
      if (presetId === 'ultra_light') want = sec.id === 'rules';
      else if (presetId === 'skills_only') want = sec.id === 'skills' || sec.id === 'rules';
      else if (presetId === 'all_off') want = false;
      else if (presetId === 'all_on') want = true;
      else throw new Error(`Unknown preset "${presetId}"`);
      if (item.enabled !== want && setItemState(env, sec.id, item.id, want)) changed += 1;
    }
  }
  return changed;
}

export function getFullSnapshot(env) {
  const sections = [
    { id: 'skills', title: 'Global Custom Skills', subtitle: 'Auto-discovered from ~/.gemini/config/skills', color: '#10b981', items: loadSkills(env) },
    { id: 'mcps', title: 'MCP Servers', subtitle: 'Loaded dynamically from ~/.gemini/config/mcp_config.json', color: '#f59e0b', items: loadMcps(env) },
    { id: 'plugins', title: 'Installed Plugins', subtitle: env.agyBin ? 'Controlled via official agy CLI' : 'agy CLI not detected (optional)', color: '#6366f1', items: loadPlugins(env) },
    { id: 'rules', title: 'Global Rules', subtitle: 'Always-on rules from ~/.gemini/config/rules', color: '#06b6d4', items: loadRules(env) },
  ];

  let activeTokens = 0;
  let maxTokens = 0;
  let activeCount = 0;
  let totalCount = 0;

  for (const sec of sections) {
    sec.activeCount = sec.items.filter((i) => i.enabled).length;
    sec.totalCount = sec.items.length;
    sec.activeTokens = sec.items.filter((i) => i.enabled).reduce((s, i) => s + i.estTokens, 0);
    sec.maxTokens = sec.items.reduce((s, i) => s + i.estTokens, 0);
    activeTokens += sec.activeTokens;
    maxTokens += sec.maxTokens;
    activeCount += sec.activeCount;
    totalCount += sec.totalCount;
  }

  const savedTokens = Math.max(0, maxTokens - activeTokens);
  const savedPct = maxTokens > 0 ? Math.round((savedTokens / maxTokens) * 100) : 0;

  const snap = {
    version: APP_VERSION,
    platform: process.platform,
    configDir: env.displayConfigDir,
    agyDetected: Boolean(env.agyBin),
    summary: { activeTokens, maxTokens, savedTokens, savedPct, activeCount, totalCount },
    sections,
    profiles: loadCustomProfiles(env),
  };
  snap.doctor = runTokenDoctor(env, snap);
  return snap;
}
