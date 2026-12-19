/**
 * Antigravity Control Center v1.1 — Clean Desktop-Grade Web UI
 * Two-column workspace shell (Sidebar Rail + Focused Canvas), crisp inline SVG icons,
 * instant keyboard search (/), live quota pill, quiet Token Doctor, custom profiles,
 * preview modal, auto-sync on focus, and Dark/Light themes. 100% offline & zero dependencies.
 */
export function renderDashboardHtml(sessionToken) {
  return `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='16' fill='%2310b981'/%3E%3Ctext x='32' y='41' text-anchor='middle' font-family='sans-serif' font-weight='800' font-size='26' fill='white'%3EAG%3C/text%3E%3C/svg%3E" />
  <title>Antigravity Control Center</title>
  <style>
    :root {
      --bg: #0c0e12;
      --rail: #101319;
      --surface: #151922;
      --surface-hover: #1b202b;
      --border: rgba(255, 255, 255, 0.08);
      --border-strong: rgba(16, 185, 129, 0.36);
      --text: #f3f5f8;
      --text-2: #a0aab8;
      --muted: #6b7688;
      --accent: #10b981;
      --accent-soft: rgba(16, 185, 129, 0.12);
      --amber: #f59e0b;
      --amber-soft: rgba(245, 158, 11, 0.12);
      --danger: #ef4444;
      --danger-soft: rgba(239, 68, 68, 0.12);
      --shadow: 0 20px 50px rgba(0, 0, 0, 0.45);
    }
    [data-theme="light"] {
      --bg: #f6f8fa;
      --rail: #eff2f5;
      --surface: #ffffff;
      --surface-hover: #f3f6f9;
      --border: rgba(15, 23, 42, 0.08);
      --border-strong: rgba(5, 150, 105, 0.38);
      --text: #111827;
      --text-2: #4b5563;
      --muted: #7c8798;
      --accent: #059669;
      --accent-soft: rgba(5, 150, 105, 0.1);
      --amber: #d97706;
      --amber-soft: rgba(217, 119, 6, 0.1);
      --danger: #dc2626;
      --danger-soft: rgba(220, 38, 38, 0.09);
      --shadow: 0 12px 32px rgba(15, 23, 42, 0.08);
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body { height: 100%; }
    body {
      font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: var(--bg);
      color: var(--text);
      line-height: 1.45;
      -webkit-font-smoothing: antialiased;
    }

    .app {
      display: grid;
      grid-template-columns: 264px minmax(0, 1fr);
      min-height: 100vh;
    }

    /* ── Left Sidebar Rail ── */
    .rail {
      background: var(--rail);
      border-right: 1px solid var(--border);
      padding: 18px 14px;
      display: flex;
      flex-direction: column;
      gap: 18px;
      position: sticky;
      top: 0;
      height: 100vh;
      overflow-y: auto;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 4px 6px;
    }
    .brand-mark {
      width: 34px; height: 34px; border-radius: 10px;
      background: linear-gradient(145deg, #10b981, #047857);
      color: #fff; font-weight: 800; font-size: 13px; letter-spacing: -0.04em;
      display: grid; place-items: center; flex-shrink: 0;
    }
    .brand-name { font-size: 14.5px; font-weight: 700; letter-spacing: -0.02em; }
    .brand-meta { font-size: 11px; color: var(--muted); display: flex; align-items: center; gap: 5px; }
    .live-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--accent); display: inline-block; }

    /* Compact Token Meter in Rail */
    .meter-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 13px 14px;
      display: grid;
      gap: 8px;
    }
    .meter-top { display: flex; justify-content: space-between; align-items: baseline; }
    .meter-val { font-size: 20px; font-weight: 800; letter-spacing: -0.03em; font-variant-numeric: tabular-nums; }
    .meter-save { font-size: 11.5px; font-weight: 700; color: var(--accent); font-variant-numeric: tabular-nums; }
    .meter-sub { font-size: 11px; color: var(--muted); font-variant-numeric: tabular-nums; }
    .track { height: 6px; border-radius: 999px; background: var(--bg); overflow: hidden; display: flex; }
    .seg { height: 100%; transition: width 0.25s ease; }

    /* Nav List */
    .nav-group { display: grid; gap: 3px; }
    .nav-label { font-size: 11px; font-weight: 600; color: var(--muted); padding: 0 10px 4px; }
    .nav-btn {
      width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 8px;
      padding: 8px 10px; border-radius: 10px; border: 1px solid transparent; background: transparent;
      color: var(--text-2); font-size: 13px; font-weight: 500; cursor: pointer; text-align: left;
      transition: background 0.14s ease, color 0.14s ease;
    }
    .nav-btn:hover { background: var(--surface); color: var(--text); }
    .nav-btn.active { background: var(--surface); border-color: var(--border); color: var(--text); font-weight: 600; }
    .nav-left { display: flex; align-items: center; gap: 9px; min-width: 0; }
    .nav-count { font-size: 11px; color: var(--muted); font-variant-numeric: tabular-nums; }
    .nav-btn.active .nav-count { color: var(--accent); font-weight: 600; }
    .nav-warn { width: 7px; height: 7px; border-radius: 50%; background: var(--amber); }

    /* Profiles in Rail */
    .preset-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; padding: 0 2px; }
    .chip-btn {
      padding: 6px 8px; border-radius: 9px; border: 1px solid var(--border); background: var(--surface);
      color: var(--text-2); font-size: 11.5px; font-weight: 600; cursor: pointer; text-align: center;
      transition: border-color 0.14s ease, color 0.14s ease;
    }
    .chip-btn:hover:not(:disabled) { border-color: var(--accent); color: var(--text); }
    .chip-btn.primary { background: var(--accent-soft); border-color: var(--border-strong); color: var(--accent); }
    .saved-list { display: grid; gap: 4px; margin-top: 4px; }
    .saved-row {
      display: flex; align-items: center; justify-content: space-between; gap: 4px;
      background: var(--surface); border: 1px solid var(--border); border-radius: 9px; padding: 4px 8px;
    }
    .saved-apply {
      flex: 1; text-align: left; background: none; border: none; color: var(--text-2);
      font-size: 11.5px; font-weight: 600; cursor: pointer; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
    }
    .saved-apply:hover { color: var(--text); }
    .saved-del { background: none; border: none; color: var(--muted); cursor: pointer; font-size: 14px; line-height: 1; padding: 0 3px; }
    .saved-del:hover { color: var(--danger); }

    .rail-foot {
      margin-top: auto;
      padding-top: 12px;
      border-top: 1px solid var(--border);
      display: grid;
      grid-template-columns: 1fr auto auto;
      gap: 6px;
    }
    .icon-btn {
      display: inline-flex; align-items: center; justify-content: center; gap: 6px;
      padding: 7px 10px; border-radius: 9px; border: 1px solid var(--border);
      background: var(--surface); color: var(--text-2); font-size: 12px; font-weight: 600; cursor: pointer;
      transition: border-color 0.14s ease, color 0.14s ease;
    }
    .icon-btn:hover:not(:disabled) { border-color: var(--accent); color: var(--text); }
    .icon-btn.danger:hover { border-color: var(--danger); color: var(--danger); background: var(--danger-soft); }

    /* ── Main Focused Canvas ── */
    .main {
      padding: 22px 28px 56px;
      max-width: 1080px;
      width: 100%;
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .topbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .search-wrap {
      position: relative;
      flex: 1 1 280px;
      max-width: 440px;
    }
    .search-icon {
      position: absolute; left: 12px; top: 50%; transform: translateY(-50%);
      color: var(--muted); pointer-events: none; display: flex;
    }
    .search-input {
      width: 100%; padding: 9px 38px 9px 36px; border-radius: 11px;
      border: 1px solid var(--border); background: var(--surface); color: var(--text);
      font-family: inherit; font-size: 13px; outline: none; transition: border-color 0.15s ease;
    }
    .search-input:focus { border-color: var(--accent); }
    .kbd {
      position: absolute; right: 10px; top: 50%; transform: translateY(-50%);
      font-size: 10.5px; font-weight: 600; color: var(--muted); padding: 1px 6px;
      border-radius: 5px; border: 1px solid var(--border); background: var(--bg);
    }

    .top-right { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
    .seg-tabs {
      display: inline-flex; padding: 3px; border-radius: 10px;
      background: var(--surface); border: 1px solid var(--border);
    }
    .seg-tab {
      padding: 5px 11px; border-radius: 7px; border: none; background: transparent;
      color: var(--text-2); font-size: 12px; font-weight: 600; cursor: pointer;
    }
    .seg-tab.active { background: var(--bg); color: var(--text); box-shadow: 0 1px 3px rgba(0,0,0,0.2); }

    .quota-pill {
      display: inline-flex; align-items: center; gap: 8px; padding: 6px 12px; border-radius: 10px;
      border: 1px solid var(--border); background: var(--surface); color: var(--text-2);
      font-size: 12px; font-weight: 600; cursor: pointer; font-variant-numeric: tabular-nums;
    }
    .quota-pill:hover { border-color: var(--accent); color: var(--text); }
    .q-good { color: var(--accent); } .q-warn { color: var(--amber); } .q-low { color: var(--danger); }

    /* Quiet Actionable Banner (only when issues exist) */
    .alert-bar {
      display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px;
      padding: 11px 15px; border-radius: 12px; border: 1px solid rgba(245,158,11,0.32); background: var(--amber-soft);
      font-size: 12.5px;
    }

    /* Section Header */
    .view-head {
      display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 12px;
      padding-bottom: 12px; border-bottom: 1px solid var(--border);
    }
    .view-title { font-size: 21px; font-weight: 700; letter-spacing: -0.025em; display: flex; align-items: center; gap: 10px; }
    .view-sub { font-size: 13px; color: var(--text-2); margin-top: 2px; }
    .actions { display: flex; flex-wrap: wrap; gap: 7px; }
    .btn {
      display: inline-flex; align-items: center; gap: 6px; padding: 7px 13px; border-radius: 9px;
      border: 1px solid var(--border); background: var(--surface); color: var(--text);
      font-family: inherit; font-size: 12px; font-weight: 600; cursor: pointer; transition: all 0.14s ease;
    }
    .btn:hover:not(:disabled) { border-color: var(--accent); }
    .btn:disabled { opacity: 0.42; cursor: not-allowed; }
    .btn-primary { background: var(--accent); color: #fff; border-color: transparent; }
    .btn-primary:hover:not(:disabled) { filter: brightness(1.08); border-color: transparent; }
    .btn-danger { color: var(--danger); background: var(--danger-soft); border-color: rgba(239,68,68,0.24); }
    .btn-sm { padding: 4px 9px; font-size: 11.5px; border-radius: 7px; }

    /* Section Blocks & Item Cards */
    .sec-block { display: grid; gap: 12px; }
    .sec-mini-head {
      display: flex; align-items: center; justify-content: space-between; gap: 10px;
      padding: 2px 2px;
    }
    .sec-mini-title { font-size: 14px; font-weight: 700; display: flex; align-items: center; gap: 8px; }
    .dot { width: 8px; height: 8px; border-radius: 50%; display: inline-block; }
    .pill-stat {
      font-size: 11px; font-weight: 600; padding: 2px 8px; border-radius: 999px;
      background: var(--surface); border: 1px solid var(--border); color: var(--text-2); font-variant-numeric: tabular-nums;
    }

    .items-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
      gap: 10px;
    }
    .item {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 13px;
      padding: 14px 15px;
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 14px;
      transition: border-color 0.15s ease, background 0.15s ease, opacity 0.15s ease;
    }
    .item:hover { background: var(--surface-hover); }
    .item.on { border-color: var(--border-strong); }
    .item.off { opacity: 0.66; }
    .item-body { min-width: 0; flex: 1; display: grid; gap: 4px; }
    .item-top { display: flex; align-items: center; gap: 7px; flex-wrap: wrap; }
    .item-name { font-size: 13.5px; font-weight: 600; color: var(--text); word-break: break-word; }
    .item-tag { font-size: 10.5px; color: var(--muted); padding: 1px 6px; border-radius: 5px; background: var(--bg); border: 1px solid var(--border); }
    .item-desc { font-size: 12px; color: var(--text-2); display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
    .item-foot { display: flex; align-items: center; gap: 10px; margin-top: 3px; font-size: 11px; color: var(--muted); font-variant-numeric: tabular-nums; }
    .link-btn {
      background: none; border: none; color: var(--accent); font-size: 11.5px; font-weight: 600;
      cursor: pointer; padding: 0; display: inline-flex; align-items: center; gap: 4px;
    }
    .link-btn:hover { text-decoration: underline; }

    /* Tactile Apple/Linear Switch */
    .switch {
      position: relative; width: 40px; height: 22px; border-radius: 999px; flex-shrink: 0; margin-top: 2px;
      background: var(--bg); border: 1px solid var(--border); cursor: pointer; padding: 0; transition: all 0.16s ease;
    }
    .switch::after {
      content: ""; position: absolute; top: 2px; left: 2px; width: 16px; height: 16px; border-radius: 50%;
      background: var(--muted); transition: transform 0.16s cubic-bezier(.4,0,.2,1), background 0.16s ease;
    }
    .switch.on { background: var(--accent); border-color: var(--accent); }
    .switch.on::after { transform: translateX(18px); background: #fff; }
    .switch:disabled { opacity: 0.45; cursor: not-allowed; }

    /* Dedicated Quota & Doctor Views */
    .panel-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 14px; }
    .panel {
      background: var(--surface); border: 1px solid var(--border); border-radius: 15px;
      padding: 18px 20px; display: grid; gap: 12px;
    }
    .panel-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
    .panel-title { font-size: 14.5px; font-weight: 700; }
    .metric-row { display: grid; gap: 5px; }
    .metric-top { display: flex; justify-content: space-between; font-size: 12.5px; font-variant-numeric: tabular-nums; }
    .doctor-row {
      display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;
      padding: 14px 16px; border-radius: 13px; background: var(--surface); border: 1px solid var(--border);
    }
    .doctor-row.high { border-color: rgba(245,158,11,0.42); background: var(--amber-soft); }

    .empty {
      padding: 40px 20px; text-align: center; color: var(--muted); font-size: 13px;
      border: 1px dashed var(--border); border-radius: 14px;
    }

    /* Modals */
    .modal-bg {
      position: fixed; inset: 0; z-index: 90; background: rgba(0, 0, 0, 0.6); backdrop-filter: blur(4px);
      display: none; align-items: center; justify-content: center; padding: 16px;
    }
    .modal-bg.open { display: flex; }
    .modal {
      width: 100%; max-width: 680px; max-height: 82vh; background: var(--surface);
      border: 1px solid var(--border); border-radius: 16px; display: flex; flex-direction: column;
      overflow: hidden; box-shadow: var(--shadow);
    }
    .modal.sm { max-width: 420px; }
    .modal-head { padding: 14px 18px; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center; }
    .modal-body { padding: 16px 18px; overflow: auto; }
    pre.code-view { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12px; white-space: pre-wrap; color: var(--text-2); line-height: 1.55; }

    .toast {
      position: fixed; bottom: 20px; right: 20px; z-index: 100;
      background: var(--text); color: var(--bg); padding: 10px 15px; border-radius: 10px;
      font-size: 12.5px; font-weight: 600; box-shadow: var(--shadow);
      opacity: 0; transform: translateY(8px); pointer-events: none; transition: all 0.18s ease;
    }
    .toast.show { opacity: 1; transform: translateY(0); }

    @media (max-width: 860px) {
      .app { grid-template-columns: 1fr; }
      .rail { position: static; height: auto; border-right: none; border-bottom: 1px solid var(--border); }
      .main { padding: 18px 16px 48px; }
    }
  </style>
</head>
<body>
  <div class="app">
    <!-- Left Workspace Sidebar -->
    <aside class="rail">
      <div class="brand">
        <div class="brand-mark">AG</div>
        <div>
          <div class="brand-name">Antigravity Control</div>
          <div class="brand-meta"><span class="live-dot"></span><span id="railSub">Connecting…</span></div>
        </div>
      </div>

      <div class="meter-card">
        <div class="meter-top">
          <span class="meter-val" id="railTok">—</span>
          <span class="meter-save" id="railSaved">—</span>
        </div>
        <div class="track" id="railBar"></div>
        <div class="meter-sub" id="railSubStat">Tokens per turn · ~/.gemini/config</div>
      </div>

      <nav class="nav-group" id="navHost" aria-label="Workspace sections"></nav>

      <div class="nav-group">
        <div class="nav-label">Quick modes</div>
        <div class="preset-grid">
          <button type="button" class="chip-btn primary" data-preset="ultra_light">Ultra-Light</button>
          <button type="button" class="chip-btn" data-preset="skills_only">Skills + Rules</button>
          <button type="button" class="chip-btn" data-preset="all_on">All ON</button>
          <button type="button" class="chip-btn" id="openSaveModalBtn">+ Save Profile</button>
        </div>
        <div class="saved-list" id="savedProfilesHost"></div>
      </div>

      <div class="rail-foot">
        <button id="themeBtn" type="button" class="icon-btn" title="Switch theme"></button>
        <button id="refreshBtn" type="button" class="icon-btn" title="Sync now"></button>
        <button id="stopBtn" type="button" class="icon-btn danger" title="Stop local server"></button>
      </div>
    </aside>

    <!-- Main Focused Content -->
    <main class="main">
      <header class="topbar">
        <div class="search-wrap">
          <span class="search-icon" id="searchIconHost"></span>
          <input id="searchInput" class="search-input" type="search" placeholder="Search skills, MCP servers, plugins, rules…" />
          <span class="kbd">/</span>
        </div>
        <div class="top-right">
          <button type="button" class="quota-pill" id="quotaPill" title="Open Live Quota">
            <span id="quotaPillText">Quota loading…</span>
          </button>
          <div class="seg-tabs" role="tablist" aria-label="Filter status">
            <button type="button" class="seg-tab active" data-filter="all">All</button>
            <button type="button" class="seg-tab" data-filter="on">On</button>
            <button type="button" class="seg-tab" data-filter="off">Off</button>
          </div>
        </div>
      </header>

      <div id="alertHost"></div>
      <div id="canvasHost" style="display:grid;gap:20px"></div>
    </main>
  </div>

  <!-- Preview Modal -->
  <div id="previewModal" class="modal-bg" role="dialog" aria-modal="true">
    <div class="modal">
      <div class="modal-head">
        <strong id="previewTitle" style="font-size:14px">Preview</strong>
        <button id="previewCloseBtn" type="button" class="btn btn-sm">Close</button>
      </div>
      <div class="modal-body"><pre id="previewContent" class="code-view"></pre></div>
    </div>
  </div>

  <!-- Save Profile Modal -->
  <div id="saveModal" class="modal-bg" role="dialog" aria-modal="true">
    <div class="modal sm">
      <div class="modal-head">
        <strong style="font-size:14px">Save current setup as profile</strong>
        <button id="saveCloseBtn" type="button" class="btn btn-sm">Close</button>
      </div>
      <form id="saveProfileForm" class="modal-body" style="display:grid;gap:12px">
        <p style="font-size:12.5px;color:var(--text-2)">Saves your currently enabled Skills, MCP Servers, Plugins, and Rules for 1-click switching later.</p>
        <input id="profileNameInput" class="search-input" style="padding:9px 12px" placeholder="e.g. Web Dev, Design Studio, Research…" maxlength="40" required />
        <div style="display:flex;justify-content:flex-end;gap:8px">
          <button type="button" class="btn" id="saveCancelBtn">Cancel</button>
          <button type="submit" class="btn btn-primary">Save profile</button>
        </div>
      </form>
    </div>
  </div>

  <div id="toast" class="toast"></div>

  <script>
    const SESSION_TOKEN = ${JSON.stringify(sessionToken)};
    const ICONS = {
      all: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>',
      skills: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/></svg>',
      mcps: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/></svg>',
      plugins: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/></svg>',
      rules: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg>',
      quota: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/></svg>',
      doctor: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
      search: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
      sun: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
      moon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
      refresh: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></svg>',
      power: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.77.04"/></svg>',
    };

    let state = null;
    let quota = null;
    let activeView = 'all'; // 'all' | 'skills' | 'mcps' | 'plugins' | 'rules' | 'quota' | 'doctor'
    let statusFilter = 'all';
    let searchQuery = '';
    let busy = false;
    let toastTimer = null;

    const $ = (id) => document.getElementById(id);
    $('searchIconHost').innerHTML = ICONS.search;
    $('refreshBtn').innerHTML = ICONS.refresh;
    $('stopBtn').innerHTML = ICONS.power;

    function updateThemeBtn() {
      const dark = document.documentElement.getAttribute('data-theme') === 'dark';
      $('themeBtn').innerHTML = (dark ? ICONS.sun : ICONS.moon) + '<span>' + (dark ? 'Light' : 'Dark') + '</span>';
    }

    function showToast(msg) {
      const el = $('toast');
      el.textContent = msg;
      el.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => el.classList.remove('show'), 2500);
    }

    function esc(s) {
      return String(s).replace(/[&<>"']/g, (c) => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
    }

    function fmtCountdown(iso) {
      if (!iso) return 'Not started';
      const ms = new Date(iso).getTime() - Date.now();
      if (!Number.isFinite(ms) || ms <= 0) return 'Resetting soon';
      const mins = Math.round(ms / 60000);
      const d = Math.floor(mins / 1440), h = Math.floor((mins % 1440) / 60), m = mins % 60;
      return d > 0 ? 'Resets in ' + d + 'd ' + h + 'h' : 'Resets in ' + h + 'h ' + m + 'm';
    }

    function qClass(rem) { return rem >= 45 ? 'q-good' : rem >= 20 ? 'q-warn' : 'q-low'; }
    function qColor(rem) { return rem >= 45 ? 'var(--accent)' : rem >= 20 ? 'var(--amber)' : 'var(--danger)'; }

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

    function renderQuotaPill() {
      const el = $('quotaPillText');
      if (!quota) return;
      if (!quota.available || !quota.families.length) {
        el.textContent = 'Quota offline';
        return;
      }
      const primary = quota.families[0];
      const fh = primary.fiveHour;
      const wk = primary.weekly;
      el.innerHTML =
        (fh ? '<span class="' + qClass(fh.remainingPct) + '">' + fh.remainingPct + '%</span> 5h' : '') +
        (fh && wk ? ' · ' : '') +
        (wk ? '<span class="' + qClass(wk.remainingPct) + '">' + wk.remainingPct + '%</span> wk' : '');
    }

    function renderRail() {
      if (!state) return;
      const s = state.summary;
      $('railSub').textContent = state.agyDetected ? 'v' + state.version + ' · Live' : 'v' + state.version + ' · File mode';
      $('railTok').textContent = '~' + s.activeTokens.toLocaleString() + ' tok';
      $('railSaved').textContent = s.savedPct + '% saved';
      $('railSubStat').textContent = s.activeCount + ' of ' + s.totalCount + ' enabled · ' + state.configDir;

      const denom = Math.max(1, s.activeTokens);
      $('railBar').innerHTML = state.sections.map((sec) => {
        const w = s.activeTokens > 0 ? (sec.activeTokens / denom) * 100 : 0;
        return '<div class="seg" style="width:' + w.toFixed(1) + '%;background:' + sec.color + '"></div>';
      }).join('');

      const issuesCount = (state.doctor?.issues || []).filter((i) => i.severity === 'high').length;
      const navItems = [
        { id: 'all', label: 'All components', icon: ICONS.all, right: s.activeCount + '/' + s.totalCount },
        ...state.sections.map((sec) => ({
          id: sec.id,
          label: sec.id === 'skills' ? 'Global Skills' : sec.id === 'mcps' ? 'MCP Servers' : sec.id === 'plugins' ? 'Plugins' : 'Global Rules',
          icon: ICONS[sec.id],
          right: sec.activeCount + '/' + sec.totalCount,
        })),
        { id: 'quota', label: 'Live Quota', icon: ICONS.quota, right: quota?.families?.[0]?.fiveHour ? quota.families[0].fiveHour.remainingPct + '%' : '—' },
        { id: 'doctor', label: 'Token Doctor', icon: ICONS.doctor, right: issuesCount > 0 ? '<span class="nav-warn"></span>' : (state.doctor?.score ?? 100) + '' },
      ];

      $('navHost').innerHTML = '<div class="nav-label">Workspace</div>' + navItems.map((n) => \`
        <button type="button" class="nav-btn \${activeView === n.id ? 'active' : ''}" data-nav="\${n.id}">
          <span class="nav-left">\${n.icon}<span>\${n.label}</span></span>
          <span class="nav-count">\${n.right}</span>
        </button>
      \`).join('');

      $('savedProfilesHost').innerHTML = (state.profiles || []).map((p) => \`
        <div class="saved-row">
          <button type="button" class="saved-apply" data-apply-profile="\${esc(p.id)}" title="Apply profile">\${esc(p.name)}</button>
          <button type="button" class="saved-del" data-del-profile="\${esc(p.id)}" title="Remove">×</button>
        </div>
      \`).join('');
    }

    function renderSectionBlock(sec, showMiniHeader) {
      const q = searchQuery.trim().toLowerCase();
      const filtered = sec.items.filter((item) => {
        if (statusFilter === 'on' && !item.enabled) return false;
        if (statusFilter === 'off' && item.enabled) return false;
        if (!q) return true;
        return (item.id + ' ' + item.description + ' ' + sec.title).toLowerCase().includes(q);
      });
      if (showMiniHeader && q && filtered.length === 0) return '';

      return \`
        <section class="sec-block">
          \${showMiniHeader ? \`
            <div class="sec-mini-head">
              <div class="sec-mini-title">
                <span class="dot" style="background:\${sec.color}"></span>
                <span>\${esc(sec.title)}</span>
                <span class="pill-stat">\${sec.activeCount}/\${sec.totalCount} · ~\${sec.activeTokens.toLocaleString()} tok</span>
              </div>
              <div class="actions">
                <button type="button" class="btn btn-sm" data-sec-enable="\${sec.id}" \${busy || sec.activeCount === sec.totalCount ? 'disabled' : ''}>Enable all</button>
                <button type="button" class="btn btn-sm btn-danger" data-sec-disable="\${sec.id}" \${busy || sec.activeCount === 0 ? 'disabled' : ''}>Disable all</button>
              </div>
            </div>
          \` : ''}
          \${filtered.length === 0
            ? '<div class="empty">No items match your current filter.</div>'
            : '<div class="items-grid">' + filtered.map((item) => \`
              <article class="item \${item.enabled ? 'on' : 'off'}">
                <div class="item-body">
                  <div class="item-top">
                    <span class="item-name">\${esc(item.id)}</span>
                    <span class="item-tag">\${esc(item.badge)}</span>
                  </div>
                  <div class="item-desc">\${esc(item.description)}</div>
                  <div class="item-foot">
                    <span>\${item.enabled ? '~' + item.estTokens + ' tok/turn' : 'Disabled · 0 tok'}</span>
                    \${item.previewable ? '<button type="button" class="link-btn" data-preview-sec="' + sec.id + '" data-preview-id="' + esc(item.id) + '">Inspect</button>' : ''}
                  </div>
                </div>
                <button type="button" role="switch" aria-checked="\${item.enabled}" aria-label="Toggle \${esc(item.id)}"
                  class="switch \${item.enabled ? 'on' : ''}"
                  data-toggle-sec="\${sec.id}" data-toggle-id="\${esc(item.id)}" data-toggle-next="\${!item.enabled}"
                  \${busy ? 'disabled' : ''}></button>
              </article>
            \`).join('') + '</div>'
          }
        </section>
      \`;
    }

    function renderCanvas() {
      if (!state) return;

      // Quiet inline alert only for high-severity doctor leaks
      const highIssues = (state.doctor?.issues || []).filter((i) => i.severity === 'high');
      $('alertHost').innerHTML = highIssues.length && activeView !== 'doctor' ? \`
        <div class="alert-bar">
          <span><strong>Token leak detected:</strong> \${esc(highIssues[0].title)}</span>
          <button type="button" class="btn btn-sm btn-primary" data-doctor-fix="\${esc(highIssues[0].fixAction.id)}">\${esc(highIssues[0].fixLabel)}</button>
        </div>
      \` : '';

      const host = $('canvasHost');

      if (activeView === 'quota') {
        const fams = quota?.families || [];
        host.innerHTML = \`
          <div class="view-head">
            <div>
              <h1 class="view-title">Live Account Quota</h1>
              <p class="view-sub">Real-time 5-hour and weekly usage limits read locally from agy CLI.</p>
            </div>
            <button type="button" class="btn" id="quotaRefreshInner">Refresh quota</button>
          </div>
          \${!quota?.available || !fams.length
            ? '<div class="empty">' + esc(quota?.reason || 'Sign in to agy CLI to inspect live account quota.') + '</div>'
            : '<div class="panel-grid">' + fams.map((fam) => \`
              <div class="panel">
                <div class="panel-head">
                  <span class="panel-title">\${esc(fam.family)}</span>
                  <span class="pill-stat">\${fam.fiveHour ? fmtCountdown(fam.fiveHour.resetAt) : 'Idle'}</span>
                </div>
                \${fam.fiveHour ? \`
                  <div class="metric-row">
                    <div class="metric-top"><span>5-hour window</span><strong class="\${qClass(fam.fiveHour.remainingPct)}">\${fam.fiveHour.remainingPct}% left (\${fam.fiveHour.usedPct}% used)</strong></div>
                    <div class="track" style="height:8px"><div class="seg" style="width:\${fam.fiveHour.remainingPct}%;background:\${qColor(fam.fiveHour.remainingPct)}"></div></div>
                  </div>
                \` : ''}
                \${fam.weekly ? \`
                  <div class="metric-row">
                    <div class="metric-top"><span>Weekly window · \${fmtCountdown(fam.weekly.resetAt)}</span><strong class="\${qClass(fam.weekly.remainingPct)}">\${fam.weekly.remainingPct}% left</strong></div>
                    <div class="track" style="height:8px"><div class="seg" style="width:\${fam.weekly.remainingPct}%;background:\${qColor(fam.weekly.remainingPct)}"></div></div>
                  </div>
                \` : ''}
              </div>
            \`).join('') + '</div>'
          }
        \`;
        const btn = $('quotaRefreshInner');
        if (btn) btn.addEventListener('click', () => { void loadQuota(true); showToast('Quota refreshed'); });
        return;
      }

      if (activeView === 'doctor') {
        const doc = state.doctor || { score: 100, issues: [], hasBackup: false };
        host.innerHTML = \`
          <div class="view-head">
            <div>
              <h1 class="view-title">Token Doctor <span class="pill-stat">Health \${doc.score}/100</span></h1>
              <p class="view-sub">Scans for duplicate always-on rules, UTF-8 BOM bugs, and high-token MCP/Plugin overhead.</p>
            </div>
            \${doc.hasBackup ? '<button type="button" class="btn" data-doctor-fix="restore_mcp_backup">Restore MCP backup</button>' : ''}
          </div>
          \${!doc.issues.length
            ? '<div class="panel"><strong style="color:var(--accent)">Your Antigravity setup is clean.</strong><p class="view-sub">Zero duplicate rules, valid UTF-8 mcp_config.json, and no heavy idle MCP servers active.</p></div>'
            : '<div style="display:grid;gap:10px">' + doc.issues.map((iss) => {
              const btn = iss.fixAction.type === 'doctor'
                ? '<button type="button" class="btn btn-sm btn-primary" data-doctor-fix="' + esc(iss.fixAction.id) + '">' + esc(iss.fixLabel) + '</button>'
                : '<button type="button" class="btn btn-sm btn-danger" data-toggle-sec="' + esc(iss.fixAction.section) + '" data-toggle-id="' + esc(iss.fixAction.id) + '" data-toggle-next="false">' + esc(iss.fixLabel) + '</button>';
              return '<div class="doctor-row ' + (iss.severity === 'high' ? 'high' : '') + '"><div><strong style="font-size:13.5px">' + esc(iss.title) + '</strong><p style="font-size:12px;color:var(--text-2);margin-top:2px">' + esc(iss.detail) + '</p></div>' + btn + '</div>';
            }).join('') + '</div>'
          }
        \`;
        return;
      }

      if (activeView === 'all') {
        const blocks = state.sections.map((sec) => renderSectionBlock(sec, true)).filter(Boolean).join('');
        host.innerHTML = \`
          <div class="view-head">
            <div>
              <h1 class="view-title">All Components</h1>
              <p class="view-sub">Toggle any skill, MCP server, plugin, or rule individually — or switch entire sections in one click.</p>
            </div>
            <div class="actions">
              <button type="button" class="btn btn-sm btn-danger" data-preset="all_off" \${busy ? 'disabled' : ''}>Disable all</button>
              <button type="button" class="btn btn-sm" data-preset="all_on" \${busy ? 'disabled' : ''}>Enable all</button>
            </div>
          </div>
          \${blocks || '<div class="empty">No components match your search.</div>'}
        \`;
        return;
      }

      const sec = state.sections.find((s) => s.id === activeView);
      if (!sec) return;
      host.innerHTML = \`
        <div class="view-head">
          <div>
            <h1 class="view-title"><span class="dot" style="background:\${sec.color};width:10px;height:10px"></span>\${esc(sec.title)} <span class="pill-stat">\${sec.activeCount}/\${sec.totalCount} on · ~\${sec.activeTokens.toLocaleString()} tok</span></h1>
            <p class="view-sub">\${esc(sec.subtitle)}</p>
          </div>
          <div class="actions">
            <button type="button" class="btn" data-sec-enable="\${sec.id}" \${busy || sec.activeCount === sec.totalCount ? 'disabled' : ''}>Enable all</button>
            <button type="button" class="btn btn-danger" data-sec-disable="\${sec.id}" \${busy || sec.activeCount === 0 ? 'disabled' : ''}>Disable all</button>
          </div>
        </div>
        \${renderSectionBlock(sec, false)}
      \`;
    }

    function renderAll() {
      renderRail();
      renderQuotaPill();
      renderCanvas();
    }

    async function loadState(silent = false) {
      try {
        state = await api('GET', '/api/state');
        renderAll();
      } catch (err) {
        if (!silent) showToast('Error: ' + err.message);
      }
    }

    async function loadQuota(force = false) {
      try {
        quota = await api('GET', '/api/quota' + (force ? '?force=1' : ''));
        renderQuotaPill();
        renderRail();
        if (activeView === 'quota') renderCanvas();
      } catch {}
    }

    async function runAction(fn, okMsg) {
      if (busy) return;
      busy = true;
      renderCanvas();
      try {
        state = await fn();
        showToast(okMsg);
      } catch (err) {
        showToast('Error: ' + err.message);
      } finally {
        busy = false;
        renderAll();
      }
    }

    document.addEventListener('click', (e) => {
      const nav = e.target.closest('[data-nav]');
      if (nav) { activeView = nav.getAttribute('data-nav'); renderAll(); return; }

      const toggleBtn = e.target.closest('[data-toggle-id]');
      if (toggleBtn) {
        const sec = toggleBtn.getAttribute('data-toggle-sec');
        const id = toggleBtn.getAttribute('data-toggle-id');
        const enable = toggleBtn.getAttribute('data-toggle-next') === 'true';
        void runAction(() => api('POST', '/api/toggle', { section: sec, id, enable }), id + (enable ? ' enabled' : ' disabled'));
        return;
      }
      const secOn = e.target.closest('[data-sec-enable]');
      if (secOn) {
        const sec = secOn.getAttribute('data-sec-enable');
        void runAction(() => api('POST', '/api/section', { section: sec, enable: true }), 'Enabled all in ' + sec);
        return;
      }
      const secOff = e.target.closest('[data-sec-disable]');
      if (secOff) {
        const sec = secOff.getAttribute('data-sec-disable');
        void runAction(() => api('POST', '/api/section', { section: sec, enable: false }), 'Disabled all in ' + sec);
        return;
      }
      const presetBtn = e.target.closest('[data-preset]');
      if (presetBtn) {
        const preset = presetBtn.getAttribute('data-preset');
        void runAction(() => api('POST', '/api/preset', { preset }), 'Applied ' + preset.replace('_', ' '));
        return;
      }
      const docBtn = e.target.closest('[data-doctor-fix]');
      if (docBtn) {
        const id = docBtn.getAttribute('data-doctor-fix');
        void runAction(() => api('POST', '/api/doctor/fix', { id }), 'Fix applied');
        return;
      }
      const applyProf = e.target.closest('[data-apply-profile]');
      if (applyProf) {
        const id = applyProf.getAttribute('data-apply-profile');
        void runAction(() => api('POST', '/api/profiles/apply', { id }), 'Profile applied');
        return;
      }
      const delProf = e.target.closest('[data-del-profile]');
      if (delProf) {
        const id = delProf.getAttribute('data-del-profile');
        void runAction(() => api('POST', '/api/profiles/delete', { id }), 'Profile removed');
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
          .catch((err) => showToast('Error: ' + err.message));
        return;
      }
      const filterBtn = e.target.closest('[data-filter]');
      if (filterBtn) {
        statusFilter = filterBtn.getAttribute('data-filter');
        document.querySelectorAll('[data-filter]').forEach((b) => b.classList.toggle('active', b === filterBtn));
        if (activeView === 'quota' || activeView === 'doctor') activeView = 'all';
        renderAll();
      }
    });

    $('quotaPill').addEventListener('click', () => { activeView = 'quota'; renderAll(); });
    $('openSaveModalBtn').addEventListener('click', () => { $('saveModal').classList.add('open'); $('profileNameInput').focus(); });
    $('saveCloseBtn').addEventListener('click', () => $('saveModal').classList.remove('open'));
    $('saveCancelBtn').addEventListener('click', () => $('saveModal').classList.remove('open'));
    $('saveModal').addEventListener('click', (e) => { if (e.target === $('saveModal')) $('saveModal').classList.remove('open'); });
    $('saveProfileForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('profileNameInput').value.trim();
      if (name.length < 2) return;
      $('profileNameInput').value = '';
      $('saveModal').classList.remove('open');
      void runAction(() => api('POST', '/api/profiles', { name }), 'Saved profile "' + name + '"');
    });

    $('previewCloseBtn').addEventListener('click', () => $('previewModal').classList.remove('open'));
    $('previewModal').addEventListener('click', (e) => { if (e.target === $('previewModal')) $('previewModal').classList.remove('open'); });
    $('searchInput').addEventListener('input', (e) => {
      searchQuery = e.target.value;
      if (activeView === 'quota' || activeView === 'doctor') activeView = 'all';
      renderAll();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === '/' && document.activeElement !== $('searchInput') && !$('saveModal').classList.contains('open')) {
        e.preventDefault();
        $('searchInput').focus();
      } else if (e.key === 'Escape') {
        $('previewModal').classList.remove('open');
        $('saveModal').classList.remove('open');
        if (document.activeElement === $('searchInput')) { $('searchInput').blur(); }
      }
    });

    $('refreshBtn').addEventListener('click', () => { void loadState(); void loadQuota(true); showToast('Synced'); });
    window.addEventListener('focus', () => { void loadState(true); });

    $('themeBtn').addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('agy_cc_theme', next);
      updateThemeBtn();
    });
    $('stopBtn').addEventListener('click', async () => {
      try { await api('POST', '/api/shutdown', {}); } catch {}
      document.body.innerHTML = '<div style="max-width:420px;margin:140px auto;text-align:center;font-family:sans-serif"><h2>Server stopped</h2><p style="opacity:.65;margin-top:8px;font-size:13px">You can close this tab safely.</p></div>';
    });

    const savedTheme = localStorage.getItem('agy_cc_theme');
    if (savedTheme === 'light' || savedTheme === 'dark') document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeBtn();
    void loadState();
    void loadQuota(false);
  </script>
</body>
</html>`;
}
