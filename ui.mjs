/**
 * Antigravity Control Center v1.0 — Modern Self-Contained Web Dashboard UI
 * Features: Live Quota Monitor, Token Doctor, Custom Profiles, Visual Token Breakdown,
 * Skill/Rule/MCP Preview Modal, Auto-Sync on Tab Focus, Dark & Light Mode, 100% Offline.
 */
export function renderDashboardHtml(sessionToken) {
  return `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='16' fill='%2310b981'/%3E%3Ctext x='32' y='41' text-anchor='middle' font-family='sans-serif' font-weight='900' font-size='26' fill='white'%3EAG%3C/text%3E%3C/svg%3E" />
  <title>Antigravity Control Center — Skills, MCP, Plugin & Quota Manager</title>
  <style>
    :root {
      --bg: #070d0c; --surface: #0e1816; --surface-2: #14221f;
      --border: rgba(255,255,255,0.09); --border-strong: rgba(16,185,129,0.42);
      --text: #eef7f5; --text-2: #9eb7b2; --muted: #6c8782;
      --accent: #10b981; --accent-soft: rgba(16,185,129,0.14);
      --orange: #f59e0b; --orange-soft: rgba(245,158,11,0.14);
      --danger: #ef4444; --danger-soft: rgba(239,68,68,0.14);
      --indigo: #6366f1; --cyan: #06b6d4;
      --shadow: 0 18px 40px rgba(0,0,0,0.38);
    }
    [data-theme="light"] {
      --bg: #f2f7f5; --surface: #ffffff; --surface-2: #ebf3f0;
      --border: rgba(7,20,18,0.1); --border-strong: rgba(5,150,105,0.42);
      --text: #0b1917; --text-2: #425c58; --muted: #6c8480;
      --accent: #059669; --accent-soft: rgba(5,150,105,0.11);
      --orange: #d97706; --orange-soft: rgba(217,119,6,0.12);
      --danger: #dc2626; --danger-soft: rgba(220,38,38,0.1);
      --shadow: 0 12px 30px rgba(7,20,18,0.08);
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter, sans-serif;
      background: var(--bg); color: var(--text); line-height: 1.5; min-height: 100vh; padding: 22px 16px 64px;
    }
    .wrap { max-width: 1140px; margin: 0 auto; display: grid; gap: 18px; }
    .topbar {
      display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 14px;
      background: var(--surface); border: 1px solid var(--border); border-radius: 20px; padding: 16px 22px; box-shadow: var(--shadow);
    }
    .brand { display: flex; align-items: center; gap: 12px; }
    .logo {
      width: 42px; height: 42px; border-radius: 13px; background: linear-gradient(135deg, #10b981, #047857);
      display: grid; place-items: center; color: #fff; font-weight: 900; font-size: 16px; letter-spacing: -0.04em;
    }
    .brand h1 { font-size: 18px; font-weight: 800; letter-spacing: -0.02em; display: flex; align-items: center; gap: 8px; }
    .brand p { font-size: 12px; color: var(--text-2); }
    .top-actions, .pill-group { display: flex; flex-wrap: wrap; gap: 7px; align-items: center; }
    button {
      font-family: inherit; cursor: pointer; border: 1px solid var(--border); background: var(--surface-2);
      color: var(--text); border-radius: 10px; padding: 7px 12px; font-size: 12px; font-weight: 600;
      transition: all 0.16s ease; display: inline-flex; align-items: center; gap: 6px;
    }
    button:hover:not(:disabled) { border-color: var(--accent); transform: translateY(-1px); }
    button:disabled { opacity: 0.45; cursor: not-allowed; }
    .btn-primary { background: var(--accent); color: #fff; border-color: transparent; }
    .btn-primary:hover:not(:disabled) { filter: brightness(1.08); border-color: transparent; }
    .btn-danger { color: var(--danger); background: var(--danger-soft); border-color: rgba(239,68,68,0.28); }
    .btn-xs { padding: 4px 9px; font-size: 11px; border-radius: 8px; }
    .grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 14px; }
    .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 14px; }
    .card {
      background: var(--surface); border: 1px solid var(--border); border-radius: 18px; padding: 16px 18px;
      display: flex; flex-direction: column; gap: 8px;
    }
    .stat-label { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: var(--muted); display: flex; justify-content: space-between; align-items: center; }
    .stat-val { font-size: 26px; font-weight: 800; font-variant-numeric: tabular-nums; letter-spacing: -0.02em; }
    .stat-sub { font-size: 12px; color: var(--text-2); }
    .accent { color: var(--accent); } .orange { color: var(--orange); } .danger { color: var(--danger); }
    .bar-track { height: 7px; border-radius: 999px; background: var(--surface-2); overflow: hidden; display: flex; }
    .bar-fill { height: 100%; border-radius: 999px; transition: width 0.25s ease; }
    .seg { height: 100%; transition: width 0.25s ease; }
    .legend { display: flex; flex-wrap: wrap; gap: 10px; font-size: 11px; color: var(--text-2); }
    .dot { width: 8px; height: 8px; border-radius: 50%; display: inline-block; margin-right: 4px; }
    .quota-row { display: grid; gap: 6px; padding: 10px 12px; border-radius: 12px; background: var(--bg); border: 1px solid var(--border); }
    .quota-top { display: flex; justify-content: space-between; font-size: 12px; font-weight: 700; }
    .quota-meta { display: flex; justify-content: space-between; font-size: 11px; color: var(--muted); font-variant-numeric: tabular-nums; }
    .doctor-item {
      display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px;
      padding: 10px 12px; border-radius: 12px; background: var(--bg); border: 1px solid var(--border);
    }
    .doctor-item.high { border-color: rgba(245,158,11,0.45); background: var(--orange-soft); }
    .profile-chip {
      display: inline-flex; align-items: center; gap: 6px; padding: 5px 10px; border-radius: 999px;
      border: 1px solid var(--border); background: var(--surface-2); font-size: 11.5px; font-weight: 600;
    }
    .profile-chip button { padding: 2px 6px; font-size: 10.5px; border-radius: 6px; border: none; background: transparent; }
    .toolbar {
      display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px;
      background: var(--surface); border: 1px solid var(--border); border-radius: 16px; padding: 13px 16px;
    }
    .input {
      background: var(--surface-2); border: 1px solid var(--border); color: var(--text);
      border-radius: 10px; padding: 8px 12px; font-size: 13px; outline: none; font-family: inherit;
    }
    .input:focus { border-color: var(--accent); }
    .search-box { flex: 1 1 240px; min-width: 190px; }
    .pill { padding: 6px 12px; border-radius: 999px; font-size: 11.5px; }
    .pill.active { background: var(--accent); color: #fff; border-color: var(--accent); }
    .section-card { background: var(--surface); border: 1px solid var(--border); border-radius: 20px; overflow: hidden; }
    .sec-head {
      padding: 15px 20px; border-bottom: 1px solid var(--border); background: var(--surface-2);
      display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px;
    }
    .sec-title { font-size: 15px; font-weight: 800; display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
    .sec-sub { font-size: 11.5px; color: var(--text-2); margin-top: 2px; }
    .badge {
      font-size: 11px; font-weight: 700; padding: 2px 9px; border-radius: 999px;
      background: var(--accent-soft); color: var(--accent); font-variant-numeric: tabular-nums;
    }
    .badge-muted { background: var(--surface); color: var(--muted); border: 1px solid var(--border); }
    .items-grid { padding: 15px; display: grid; grid-template-columns: repeat(auto-fill, minmax(305px, 1fr)); gap: 11px; }
    .item {
      border: 1px solid var(--border); border-radius: 14px; padding: 13px 14px; background: var(--bg);
      display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; transition: all 0.16s ease;
    }
    .item.on { border-color: var(--border-strong); background: var(--accent-soft); }
    .item.off { opacity: 0.72; }
    .item-meta { min-width: 0; display: flex; flex-direction: column; gap: 4px; flex: 1; }
    .item-name { font-size: 13.5px; font-weight: 700; word-break: break-word; display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
    .item-desc { font-size: 11.5px; color: var(--text-2); display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
    .item-foot { display: flex; align-items: center; gap: 8px; font-size: 11px; color: var(--muted); font-family: ui-monospace, SFMono-Regular, Menlo, monospace; margin-top: 2px; }
    .switch {
      position: relative; width: 44px; height: 24px; border-radius: 999px; flex-shrink: 0;
      background: var(--surface-2); border: 1px solid var(--border); padding: 0;
    }
    .switch::after {
      content: ""; position: absolute; top: 2px; left: 2px; width: 18px; height: 18px; border-radius: 50%;
      background: var(--muted); transition: transform 0.18s ease, background 0.18s ease;
    }
    .switch.on { background: var(--accent); border-color: var(--accent); }
    .switch.on::after { transform: translateX(20px); background: #fff; }
    .empty { padding: 26px; text-align: center; color: var(--muted); font-size: 13px; }
    .modal-backdrop {
      position: fixed; inset: 0; z-index: 90; background: rgba(0,0,0,0.65); backdrop-filter: blur(4px);
      display: none; align-items: center; justify-content: center; padding: 16px;
    }
    .modal-backdrop.open { display: flex; }
    .modal {
      width: 100%; max-width: 720px; max-height: 82vh; background: var(--surface); border: 1px solid var(--border);
      border-radius: 18px; display: flex; flex-direction: column; overflow: hidden; box-shadow: var(--shadow);
    }
    .modal-head { padding: 14px 18px; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center; }
    .modal-body { padding: 16px 18px; overflow: auto; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12px; white-space: pre-wrap; color: var(--text-2); }
    .toast {
      position: fixed; bottom: 22px; right: 22px; z-index: 100; background: var(--text); color: var(--bg);
      padding: 11px 16px; border-radius: 12px; font-size: 12.5px; font-weight: 700; box-shadow: var(--shadow);
      opacity: 0; transform: translateY(10px); pointer-events: none; transition: all 0.2s ease;
    }
    .toast.show { opacity: 1; transform: translateY(0); }
    .footer { text-align: center; font-size: 11.5px; color: var(--muted); padding-top: 6px; }
  </style>
</head>
<body>
  <div class="wrap">
    <header class="topbar">
      <div class="brand">
        <div class="logo">AG</div>
        <div>
          <h1>Antigravity Control Center <span class="badge">v1.0</span></h1>
          <p id="envSubtitle">Loading local Antigravity environment…</p>
        </div>
      </div>
      <div class="top-actions">
        <button id="themeBtn" type="button">Light Mode</button>
        <button id="refreshBtn" type="button">Sync Now</button>
        <button id="stopBtn" type="button" class="btn-danger">Stop Server</button>
      </div>
    </header>

    <!-- Row 1: Token Metrics + Breakdown -->
    <section class="stats-grid">
      <div class="card">
        <span class="stat-label">Active Overhead / Turn</span>
        <span class="stat-val orange" id="statActiveTok">—</span>
        <span class="stat-sub" id="statMaxTok">out of — max tokens</span>
      </div>
      <div class="card">
        <span class="stat-label">Token Savings</span>
        <span class="stat-val accent" id="statSavedPct">—</span>
        <div class="bar-track"><div class="bar-fill" id="savedBar" style="width:0%;background:linear-gradient(90deg,var(--accent),#34d399)"></div></div>
        <span class="stat-sub" id="statCounts">— active components</span>
      </div>
      <div class="card" style="grid-column: span 2 / span 2;">
        <span class="stat-label"><span>Token Share Breakdown</span><span id="configPathBadge" style="font-family:monospace;text-transform:none">~/.gemini/config</span></span>
        <div class="bar-track" id="breakdownBar" style="height:12px;margin-top:4px"></div>
        <div class="legend" id="breakdownLegend"></div>
        <span class="stat-sub" style="margin-top:auto">Tip: Skills hot-reload immediately; MCP/Plugin toggles apply on your next new chat.</span>
      </div>
    </section>

    <!-- Row 2: Live Quota Monitor + Token Doctor -->
    <section class="grid-2">
      <div class="card">
        <div class="stat-label">
          <span>Live Account Quota (agy usage)</span>
          <button type="button" class="btn-xs" id="quotaRefreshBtn">Refresh Quota</button>
        </div>
        <div id="quotaBody" style="display:grid;gap:9px;margin-top:2px">
          <div class="stat-sub">Checking live 5-hour &amp; weekly limits…</div>
        </div>
      </div>

      <div class="card">
        <div class="stat-label">
          <span>Token Doctor &amp; Health Check</span>
          <span class="badge" id="doctorScoreBadge">Score: —</span>
        </div>
        <div id="doctorBody" style="display:grid;gap:8px;margin-top:2px"></div>
      </div>
    </section>

    <!-- Row 3: Universal Presets + Custom User Profiles -->
    <section class="card">
      <div class="stat-label">
        <span>Profiles &amp; 1-Click Presets</span>
        <form id="saveProfileForm" style="display:flex;gap:6px;align-items:center">
          <input id="profileNameInput" class="input" style="padding:5px 10px;font-size:12px;width:185px" placeholder="Save current as e.g. Web Dev…" maxlength="40" />
          <button type="submit" class="btn-primary btn-xs">+ Save Profile</button>
        </form>
      </div>
      <div class="pill-group" style="margin-top:2px">
        <button type="button" class="pill btn-primary" data-preset="ultra_light">Ultra-Light</button>
        <button type="button" class="pill" data-preset="skills_only">Skills + Rules</button>
        <button type="button" class="pill" data-preset="all_on">All ON</button>
        <button type="button" class="pill btn-danger" data-preset="all_off">All OFF</button>
        <span id="customProfilesHost" class="pill-group"></span>
      </div>
    </section>

    <!-- Row 4: Search & Status Filter -->
    <section class="toolbar">
      <input id="searchInput" class="input search-box" type="search" placeholder="Search any skill, MCP server, plugin or rule…" />
      <div class="pill-group">
        <button type="button" class="pill active" data-filter="all">All</button>
        <button type="button" class="pill" data-filter="on">Enabled Only</button>
        <button type="button" class="pill" data-filter="off">Disabled Only</button>
      </div>
    </section>

    <main id="sectionsRoot" style="display:grid;gap:16px"></main>

    <footer class="footer">
      Antigravity Control Center v1.0 · Open-Source Community Utility · Zero Dependencies · 100% Local Loopback
    </footer>
  </div>

  <!-- Preview Modal -->
  <div id="previewModal" class="modal-backdrop" role="dialog" aria-modal="true">
    <div class="modal">
      <div class="modal-head">
        <strong id="previewTitle" style="font-size:14px">Preview</strong>
        <button id="previewCloseBtn" type="button" class="btn-xs">Close</button>
      </div>
      <pre id="previewContent" class="modal-body"></pre>
    </div>
  </div>

  <div id="toast" class="toast"></div>

  <script>
    const SESSION_TOKEN = ${JSON.stringify(sessionToken)};
    let state = null;
    let quota = null;
    let busy = false;
    let searchQuery = '';
    let statusFilter = 'all';

    const $ = (id) => document.getElementById(id);
    const toastEl = $('toast');
    let toastTimer = null;

    function showToast(msg) {
      toastEl.textContent = msg;
      toastEl.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
    }

    function escapeHtml(s) {
      return String(s).replace(/[&<>"']/g, (c) => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
    }

    function formatResetCountdown(iso) {
      if (!iso) return 'Not started';
      const ms = new Date(iso).getTime() - Date.now();
      if (!Number.isFinite(ms) || ms <= 0) return 'Resetting soon';
      const mins = Math.round(ms / 60000);
      const days = Math.floor(mins / 1440);
      const hrs = Math.floor((mins % 1440) / 60);
      const m = mins % 60;
      if (days > 0) return 'Resets in ' + days + 'd ' + hrs + 'h';
      return 'Resets in ' + hrs + 'h ' + m + 'm';
    }

    function quotaColor(rem) {
      if (rem >= 45) return 'var(--accent)';
      if (rem >= 20) return 'var(--orange)';
      return 'var(--danger)';
    }

    async function api(method, url, body) {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json', 'X-AGY-Token': SESSION_TOKEN },
        body: body ? JSON.stringify(body) : undefined,
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || 'Request failed');
      return json;
    }

    function renderQuota() {
      const host = $('quotaBody');
      if (!quota) return;
      if (!quota.available || !quota.families.length) {
        host.innerHTML = '<div class="stat-sub">' + escapeHtml(quota.reason || 'Install & sign in to agy CLI to see live quota.') + '</div>';
        return;
      }
      host.innerHTML = quota.families.map((fam) => {
        const fh = fam.fiveHour;
        const wk = fam.weekly;
        return \`
          <div class="quota-row">
            <div class="quota-top">
              <span>\${escapeHtml(fam.family)}</span>
              <span style="font-size:11px;color:var(--muted)">\${fh ? formatResetCountdown(fh.resetAt) : ''}</span>
            </div>
            \${fh ? \`
              <div class="quota-meta"><span>5-Hour Remaining</span><strong style="color:\${quotaColor(fh.remainingPct)}">\${fh.remainingPct}% left (\${fh.usedPct}% used)</strong></div>
              <div class="bar-track"><div class="bar-fill" style="width:\${fh.remainingPct}%;background:\${quotaColor(fh.remainingPct)}"></div></div>
            \` : ''}
            \${wk ? \`
              <div class="quota-meta" style="margin-top:3px"><span>Weekly Remaining · \${formatResetCountdown(wk.resetAt)}</span><strong style="color:\${quotaColor(wk.remainingPct)}">\${wk.remainingPct}% left</strong></div>
              <div class="bar-track"><div class="bar-fill" style="width:\${wk.remainingPct}%;background:\${quotaColor(wk.remainingPct)}"></div></div>
            \` : ''}
          </div>
        \`;
      }).join('');
    }

    function render() {
      if (!state) return;
      const s = state.summary;
      $('envSubtitle').textContent = 'Universal manager for any chat & project · ' + (state.agyDetected ? 'agy CLI connected' : 'Direct file mode');
      $('configPathBadge').textContent = state.configDir;
      $('statActiveTok').textContent = '~' + s.activeTokens.toLocaleString() + ' tok';
      $('statMaxTok').textContent = 'out of ~' + s.maxTokens.toLocaleString() + ' max (' + s.savedTokens.toLocaleString() + ' saved)';
      $('statSavedPct').textContent = s.savedPct + '% saved';
      $('savedBar').style.width = s.savedPct + '%';
      $('statCounts').textContent = s.activeCount + ' / ' + s.totalCount + ' enabled';

      // Breakdown bar
      const bar = $('breakdownBar');
      const legend = $('breakdownLegend');
      const denom = Math.max(1, s.activeTokens);
      bar.innerHTML = state.sections.map((sec) => {
        const w = s.activeTokens > 0 ? (sec.activeTokens / denom) * 100 : 0;
        return '<div class="seg" style="width:' + w.toFixed(1) + '%;background:' + sec.color + '" title="' + escapeHtml(sec.title) + ': ~' + sec.activeTokens + ' tok"></div>';
      }).join('');
      const SHORT_LABELS = { skills: 'Skills', mcps: 'MCPs', plugins: 'Plugins', rules: 'Rules' };
      legend.innerHTML = state.sections.map((sec) => (
        '<span><i class="dot" style="background:' + sec.color + '"></i>' + escapeHtml(SHORT_LABELS[sec.id] || sec.title) + ': <strong>~' + sec.activeTokens.toLocaleString() + '</strong></span>'
      )).join('');

      // Token Doctor
      const doc = state.doctor || { score: 100, issues: [], hasBackup: false };
      $('doctorScoreBadge').textContent = 'Health ' + doc.score + '/100';
      const docHost = $('doctorBody');
      if (!doc.issues.length) {
        docHost.innerHTML = '<div class="doctor-item"><span class="stat-sub accent">All clean! Zero duplicate rules, zero BOM errors, and low token overhead.</span>' +
          (doc.hasBackup ? '<button type="button" class="btn-xs" data-doctor-fix="restore_mcp_backup">Restore MCP Backup</button>' : '') + '</div>';
      } else {
        docHost.innerHTML = doc.issues.map((iss) => {
          const btn = iss.fixAction.type === 'doctor'
            ? '<button type="button" class="btn-xs btn-primary" data-doctor-fix="' + escapeHtml(iss.fixAction.id) + '">' + escapeHtml(iss.fixLabel) + '</button>'
            : '<button type="button" class="btn-xs btn-danger" data-toggle-sec="' + escapeHtml(iss.fixAction.section) + '" data-toggle-id="' + escapeHtml(iss.fixAction.id) + '" data-toggle-next="false">' + escapeHtml(iss.fixLabel) + '</button>';
          return '<div class="doctor-item ' + (iss.severity === 'high' ? 'high' : '') + '"><div style="min-width:0;flex:1"><div style="font-size:12px;font-weight:700">' + escapeHtml(iss.title) + '</div><div style="font-size:11px;color:var(--text-2)">' + escapeHtml(iss.detail) + '</div></div>' + btn + '</div>';
        }).join('') + (doc.hasBackup ? '<div style="text-align:right"><button type="button" class="btn-xs" data-doctor-fix="restore_mcp_backup">Restore Original MCP Backup</button></div>' : '');
      }

      // Custom Profiles
      const profHost = $('customProfilesHost');
      profHost.innerHTML = (state.profiles || []).map((p) => \`
        <span class="profile-chip">
          <button type="button" data-apply-profile="\${escapeHtml(p.id)}" title="Apply saved profile">\${escapeHtml(p.name)} <span style="color:var(--muted)">(~\${p.estTokens}t)</span></button>
          <button type="button" data-del-profile="\${escapeHtml(p.id)}" title="Delete profile" style="color:var(--danger)">×</button>
        </span>
      \`).join('');

      // Sections
      const q = searchQuery.trim().toLowerCase();
      const root = $('sectionsRoot');
      root.innerHTML = '';

      for (const sec of state.sections) {
        const filtered = sec.items.filter((item) => {
          if (statusFilter === 'on' && !item.enabled) return false;
          if (statusFilter === 'off' && item.enabled) return false;
          if (!q) return true;
          return (item.id + ' ' + item.description + ' ' + sec.title).toLowerCase().includes(q);
        });

        const card = document.createElement('section');
        card.className = 'section-card';
        card.innerHTML = \`
          <div class="sec-head">
            <div>
              <div class="sec-title">
                <i class="dot" style="background:\${sec.color};width:10px;height:10px;margin:0"></i>
                <span>\${escapeHtml(sec.title)}</span>
                <span class="badge">\${sec.activeCount} / \${sec.totalCount} ON</span>
                <span class="badge badge-muted">~\${sec.activeTokens.toLocaleString()} tok</span>
              </div>
              <div class="sec-sub">\${escapeHtml(sec.subtitle)}</div>
            </div>
            <div class="pill-group">
              <button type="button" data-sec-enable="\${sec.id}" \${busy || sec.activeCount === sec.totalCount ? 'disabled' : ''}>Enable All</button>
              <button type="button" class="btn-danger" data-sec-disable="\${sec.id}" \${busy || sec.activeCount === 0 ? 'disabled' : ''}>Disable All</button>
            </div>
          </div>
          \${filtered.length === 0
            ? '<div class="empty">No items match this filter in ' + escapeHtml(sec.title) + '.</div>'
            : '<div class="items-grid">' + filtered.map((item) => \`
              <div class="item \${item.enabled ? 'on' : 'off'}">
                <div class="item-meta">
                  <div class="item-name">
                    <span>\${escapeHtml(item.id)}</span>
                    <span class="badge badge-muted">\${escapeHtml(item.badge)}</span>
                  </div>
                  <div class="item-desc">\${escapeHtml(item.description)}</div>
                  <div class="item-foot">
                    <span>\${item.enabled ? '~' + item.estTokens + ' tok/turn' : '0 tok (disabled)'}</span>
                    \${item.previewable ? '<button type="button" class="btn-xs" data-preview-sec="' + sec.id + '" data-preview-id="' + escapeHtml(item.id) + '">View</button>' : ''}
                  </div>
                </div>
                <button
                  type="button" role="switch" aria-checked="\${item.enabled}" aria-label="Toggle \${escapeHtml(item.id)}"
                  class="switch \${item.enabled ? 'on' : ''}"
                  data-toggle-sec="\${sec.id}" data-toggle-id="\${escapeHtml(item.id)}" data-toggle-next="\${!item.enabled}"
                  \${busy ? 'disabled' : ''}
                ></button>
              </div>
            \`).join('') + '</div>'
          }
        \`;
        root.appendChild(card);
      }
    }

    async function loadState(silent = false) {
      try {
        state = await api('GET', '/api/state');
        render();
      } catch (err) {
        if (!silent) showToast('Error: ' + err.message);
      }
    }

    async function loadQuota(force = false) {
      try {
        quota = await api('GET', '/api/quota' + (force ? '?force=1' : ''));
        renderQuota();
      } catch {}
    }

    async function runAction(fn, okMsg) {
      if (busy) return;
      busy = true;
      render();
      try {
        state = await fn();
        showToast(okMsg);
      } catch (err) {
        showToast('Error: ' + err.message);
      } finally {
        busy = false;
        render();
      }
    }

    document.addEventListener('click', (e) => {
      const toggleBtn = e.target.closest('[data-toggle-id]');
      if (toggleBtn) {
        const sec = toggleBtn.getAttribute('data-toggle-sec');
        const id = toggleBtn.getAttribute('data-toggle-id');
        const enable = toggleBtn.getAttribute('data-toggle-next') === 'true';
        void runAction(() => api('POST', '/api/toggle', { section: sec, id, enable }), id + ' turned ' + (enable ? 'ON' : 'OFF'));
        return;
      }
      const secOn = e.target.closest('[data-sec-enable]');
      if (secOn) {
        const sec = secOn.getAttribute('data-sec-enable');
        void runAction(() => api('POST', '/api/section', { section: sec, enable: true }), 'Enabled entire section: ' + sec);
        return;
      }
      const secOff = e.target.closest('[data-sec-disable]');
      if (secOff) {
        const sec = secOff.getAttribute('data-sec-disable');
        void runAction(() => api('POST', '/api/section', { section: sec, enable: false }), 'Disabled entire section: ' + sec);
        return;
      }
      const presetBtn = e.target.closest('[data-preset]');
      if (presetBtn) {
        const preset = presetBtn.getAttribute('data-preset');
        void runAction(() => api('POST', '/api/preset', { preset }), 'Applied preset: ' + preset.replace('_', ' '));
        return;
      }
      const docBtn = e.target.closest('[data-doctor-fix]');
      if (docBtn) {
        const id = docBtn.getAttribute('data-doctor-fix');
        void runAction(() => api('POST', '/api/doctor/fix', { id }), 'Token Doctor fix applied!');
        return;
      }
      const applyProf = e.target.closest('[data-apply-profile]');
      if (applyProf) {
        const id = applyProf.getAttribute('data-apply-profile');
        void runAction(() => api('POST', '/api/profiles/apply', { id }), 'Applied saved profile!');
        return;
      }
      const delProf = e.target.closest('[data-del-profile]');
      if (delProf) {
        const id = delProf.getAttribute('data-del-profile');
        void runAction(() => api('POST', '/api/profiles/delete', { id }), 'Deleted profile.');
        return;
      }
      const prevBtn = e.target.closest('[data-preview-id]');
      if (prevBtn) {
        const sec = prevBtn.getAttribute('data-preview-sec');
        const id = prevBtn.getAttribute('data-preview-id');
        void api('GET', '/api/preview?section=' + encodeURIComponent(sec) + '&id=' + encodeURIComponent(id))
          .then((res) => {
            $('previewTitle').textContent = res.title;
            $('previewContent').textContent = res.content;
            $('previewModal').classList.add('open');
          })
          .catch((err) => showToast('Preview error: ' + err.message));
        return;
      }
      const filterBtn = e.target.closest('[data-filter]');
      if (filterBtn) {
        statusFilter = filterBtn.getAttribute('data-filter');
        document.querySelectorAll('[data-filter]').forEach((b) => b.classList.toggle('active', b === filterBtn));
        render();
      }
    });

    $('saveProfileForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('profileNameInput').value.trim();
      if (name.length < 2) { showToast('Enter a profile name (2+ chars).'); return; }
      $('profileNameInput').value = '';
      void runAction(() => api('POST', '/api/profiles', { name }), 'Saved profile "' + name + '"!');
    });

    $('previewCloseBtn').addEventListener('click', () => $('previewModal').classList.remove('open'));
    $('previewModal').addEventListener('click', (e) => { if (e.target === $('previewModal')) $('previewModal').classList.remove('open'); });
    $('searchInput').addEventListener('input', (e) => { searchQuery = e.target.value; render(); });
    $('refreshBtn').addEventListener('click', () => { void loadState(); void loadQuota(true); showToast('Synced live state & quota!'); });
    $('quotaRefreshBtn').addEventListener('click', () => { void loadQuota(true); showToast('Quota refreshed!'); });
    window.addEventListener('focus', () => { void loadState(true); });

    $('themeBtn').addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('agy_cc_theme', next);
      $('themeBtn').textContent = next === 'dark' ? 'Light Mode' : 'Dark Mode';
    });
    $('stopBtn').addEventListener('click', async () => {
      try { await api('POST', '/api/shutdown', {}); } catch {}
      document.body.innerHTML = '<div style="max-width:460px;margin:120px auto;text-align:center;font-family:sans-serif"><h2>Server Stopped</h2><p style="opacity:.7;margin-top:8px">You can close this tab safely. Launch anytime to reopen.</p></div>';
    });

    const savedTheme = localStorage.getItem('agy_cc_theme');
    if (savedTheme === 'light' || savedTheme === 'dark') {
      document.documentElement.setAttribute('data-theme', savedTheme);
      $('themeBtn').textContent = savedTheme === 'dark' ? 'Light Mode' : 'Dark Mode';
    }
    void loadState();
    void loadQuota(false);
  </script>
</body>
</html>`;
}
