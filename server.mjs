#!/usr/bin/env node
/**
 * Antigravity Control Center — Secure Loopback HTTP Server (127.0.0.1 only)
 * Zero external dependencies. Protected by per-session 256-bit CSRF token & Origin check.
 */
import http from 'node:http';
import crypto from 'node:crypto';
import { execFile } from 'node:child_process';
import {
  APP_VERSION,
  applyCustomProfile,
  applyUniversalPreset,
  deleteCustomProfile,
  fixDoctorIssue,
  getFullSnapshot,
  getLiveQuota,
  readItemPreview,
  resolveEnvironment,
  saveCustomProfile,
  setItemState,
  setSectionState,
} from './core.mjs';
import { renderDashboardHtml } from './ui.mjs';

const env = resolveEnvironment();

if (process.argv.includes('--status')) {
  const snap = getFullSnapshot(env);
  console.log(`\nAntigravity Control Center v${snap.version} — Status (${snap.configDir})`);
  console.log(`Active Overhead: ~${snap.summary.activeTokens} / ${snap.summary.maxTokens} tokens/turn (${snap.summary.savedPct}% saved) · Health: ${snap.doctor.score}/100\n`);
  for (const s of snap.sections) {
    console.log(`[${s.id.toUpperCase()}] ${s.title} (${s.activeCount}/${s.totalCount} ON · ~${s.activeTokens} tok)`);
    for (const item of s.items) {
      console.log(`  ${item.enabled ? '[ON ]' : '[OFF]'} ${item.id} (${item.badge})`);
    }
    console.log('');
  }
  process.exit(0);
}

const SESSION_TOKEN = crypto.randomBytes(32).toString('hex');
const NO_OPEN = process.argv.includes('--no-open');
const PREFERRED_PORT = Number(process.env.AGY_CONTROL_PORT || 4747);

function openBrowser(url) {
  if (NO_OPEN) return;
  if (process.platform === 'win32') {
    execFile('cmd.exe', ['/c', 'start', '', url], () => {});
  } else if (process.platform === 'darwin') {
    execFile('open', [url], () => {});
  } else {
    execFile('xdg-open', [url], () => {});
  }
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 64 * 1024) {
        req.destroy();
        reject(new Error('Request body too large'));
      }
    });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('Invalid JSON payload'));
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, status, payload) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  });
  res.end(JSON.stringify(payload));
}

function isAuthorized(req, port) {
  if (req.headers['x-agy-token'] !== SESSION_TOKEN) return false;
  const origin = req.headers.origin;
  if (origin && origin !== `http://127.0.0.1:${port}` && origin !== `http://localhost:${port}`) {
    return false;
  }
  return true;
}

const server = http.createServer(async (req, res) => {
  const addr = server.address();
  const port = typeof addr === 'object' && addr ? addr.port : PREFERRED_PORT;
  const url = new URL(req.url || '/', `http://127.0.0.1:${port}`);

  if (req.method === 'GET' && url.pathname === '/favicon.ico') {
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.method === 'GET' && url.pathname === '/') {
    res.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Frame-Options': 'DENY',
      'X-Content-Type-Options': 'nosniff',
      'Content-Security-Policy': "default-src 'self'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'",
    });
    res.end(renderDashboardHtml(SESSION_TOKEN));
    return;
  }

  if (url.pathname.startsWith('/api/')) {
    if (!isAuthorized(req, port)) {
      sendJson(res, 403, { error: 'Forbidden: invalid session token or origin.' });
      return;
    }

    try {
      if (req.method === 'GET' && url.pathname === '/api/state') {
        sendJson(res, 200, getFullSnapshot(env));
        return;
      }
      if (req.method === 'GET' && url.pathname === '/api/quota') {
        const force = url.searchParams.get('force') === '1';
        sendJson(res, 200, getLiveQuota(env, force));
        return;
      }
      if (req.method === 'GET' && url.pathname === '/api/preview') {
        const sec = url.searchParams.get('section') || '';
        const id = url.searchParams.get('id') || '';
        sendJson(res, 200, readItemPreview(env, sec, id));
        return;
      }
      if (req.method === 'POST' && url.pathname === '/api/toggle') {
        const body = await readJsonBody(req);
        setItemState(env, String(body.section || ''), String(body.id || ''), Boolean(body.enable));
        sendJson(res, 200, getFullSnapshot(env));
        return;
      }
      if (req.method === 'POST' && url.pathname === '/api/section') {
        const body = await readJsonBody(req);
        setSectionState(env, String(body.section || ''), Boolean(body.enable));
        sendJson(res, 200, getFullSnapshot(env));
        return;
      }
      if (req.method === 'POST' && url.pathname === '/api/preset') {
        const body = await readJsonBody(req);
        applyUniversalPreset(env, String(body.preset || ''));
        sendJson(res, 200, getFullSnapshot(env));
        return;
      }
      if (req.method === 'POST' && url.pathname === '/api/doctor/fix') {
        const body = await readJsonBody(req);
        fixDoctorIssue(env, String(body.id || ''));
        sendJson(res, 200, getFullSnapshot(env));
        return;
      }
      if (req.method === 'POST' && url.pathname === '/api/profiles') {
        const body = await readJsonBody(req);
        saveCustomProfile(env, String(body.name || ''));
        sendJson(res, 200, getFullSnapshot(env));
        return;
      }
      if (req.method === 'POST' && url.pathname === '/api/profiles/apply') {
        const body = await readJsonBody(req);
        applyCustomProfile(env, String(body.id || ''));
        sendJson(res, 200, getFullSnapshot(env));
        return;
      }
      if (req.method === 'POST' && url.pathname === '/api/profiles/delete') {
        const body = await readJsonBody(req);
        deleteCustomProfile(env, String(body.id || ''));
        sendJson(res, 200, getFullSnapshot(env));
        return;
      }
      if (req.method === 'POST' && url.pathname === '/api/shutdown') {
        sendJson(res, 200, { ok: true });
        setTimeout(() => {
          server.close(() => process.exit(0));
          process.exit(0);
        }, 150);
        return;
      }
      sendJson(res, 404, { error: 'API route not found.' });
    } catch (err) {
      sendJson(res, 400, { error: err instanceof Error ? err.message : String(err) });
    }
    return;
  }

  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Not Found');
});

function startListening(port) {
  server.once('error', (err) => {
    if (err.code === 'EADDRINUSE' && port !== 0) {
      startListening(0);
    } else {
      console.error('Failed to start Antigravity Control Center:', err.message);
      process.exit(1);
    }
  });

  server.listen(port, '127.0.0.1', () => {
    const addr = server.address();
    const activePort = typeof addr === 'object' && addr ? addr.port : port;
    const url = `http://127.0.0.1:${activePort}`;
    console.log('');
    console.log('  ============================================================');
    console.log(`    Antigravity Control Center v${APP_VERSION} is running!`);
    console.log(`    URL: ${url}`);
    console.log(`    Config: ${env.displayConfigDir}`);
    console.log('    Keep this window open while using the UI (Ctrl+C to stop).');
    console.log('  ============================================================');
    console.log('');
    openBrowser(url);
  });
}

startListening(PREFERRED_PORT);
