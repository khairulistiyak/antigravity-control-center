<div align="center">

# Antigravity Control Center

**A zero-dependency, 100% local visual dashboard for Google Antigravity.**<br/>
Toggle Global Skills, MCP Servers, Plugins, and Rules in one click, monitor live quota, and cut per-turn token overhead by up to 75%.

<p>
  <a href="https://github.com/khairulistiyak/antigravity-control-center/releases">
    <img src="https://img.shields.io/badge/version-1.1.1-10b981?style=flat-square" alt="Version 1.1.1" />
  </a>
  <a href="LICENSE">
    <img src="https://img.shields.io/badge/license-MIT-3b82f6?style=flat-square" alt="MIT License" />
  </a>
  <a href="https://nodejs.org/">
    <img src="https://img.shields.io/badge/node-%3E%3D18.0.0-339933?style=flat-square&logo=node.js&logoColor=white" alt="Node.js 18+" />
  </a>
  <img src="https://img.shields.io/badge/dependencies-0-10b981?style=flat-square" alt="Zero Dependencies" />
  <img src="https://img.shields.io/badge/platform-Windows%20%7C%20macOS%20%7C%20Linux-64748b?style=flat-square" alt="Cross Platform" />
  <a href="https://github.com/khairulistiyak/antigravity-control-center/actions/workflows/ci.yml">
    <img src="https://github.com/khairulistiyak/antigravity-control-center/actions/workflows/ci.yml/badge.svg" alt="CI Status" />
  </a>
</p>

<p>
  <a href="#quick-start">Quick Start</a> ·
  <a href="#features">Features</a> ·
  <a href="#how-it-works">How It Works</a> ·
  <a href="#security--safety">Security</a> ·
  <a href="#cli--configuration">CLI & Config</a> ·
  <a href="#contributing">Contributing</a>
</p>

<br/>

<picture>
  <source media="(prefers-color-scheme: light)" srcset="docs/preview-light.png" />
  <source media="(prefers-color-scheme: dark)" srcset="docs/preview-dark.png" />
  <img src="docs/preview-dark.png" alt="Antigravity Control Center Dashboard" width="100%" />
</picture>

</div>

---

## Why Antigravity Control Center?

Every Google Antigravity turn injects your active **Global Skills**, **MCP Server tool schemas**, **Installed Plugins**, and **Always-On Rules** into the system prompt. Leaving unused MCP servers, heavy plugins, or duplicate rule files enabled burns thousands of extra tokens on every single message—draining your 5-hour and weekly quotas faster.

**Antigravity Control Center** gives you a clean, desktop-grade local workspace (`127.0.0.1` only) to see exactly where your tokens go, toggle individual items or entire sections in one click, save reusable workflow profiles, and automatically fix hidden config leaks.

---

## Quick Start

> **Requires:** [Node.js](https://nodejs.org/) `v18+` and a local Google Antigravity configuration (`~/.gemini/config`).

### Option 1 — Single-File Windows App *(Easiest)*

Download **[`dist/AGY-Control-Center.cmd`](https://raw.githubusercontent.com/khairulistiyak/antigravity-control-center/main/dist/AGY-Control-Center.cmd)** (one self-contained file—no ZIP, no `npm install`) and double-click it. Your browser opens the Control Center immediately.

### Option 2 — One-Command Run via `npx` *(Windows, macOS & Linux)*

```bash
npx github:khairulistiyak/antigravity-control-center
```

### Option 3 — Clone & Run Locally

```bash
git clone https://github.com/khairulistiyak/antigravity-control-center.git
cd antigravity-control-center
npm start
```

Or use the included launchers:
- **Windows:** Double-click `Launch-AGY-Control.bat`
- **macOS / Linux:** `chmod +x launch.sh && ./launch.sh`

---

## Features

| Capability | What It Does |
| :--- | :--- |
| **Live Token Overhead Meter** | Real-time estimated tokens/turn, `% saved` indicator, and color-coded stacked breakdown across Skills, MCPs, Plugins, and Rules. |
| **Granular & Bulk Controls** | Toggle any individual item ON/OFF, or **Enable All / Disable All** for an entire section in one click. |
| **Quick Modes & Custom Profiles** | Built-in `Ultra-Light`, `Skills + Rules`, and `All ON` presets—plus save and switch your own named profiles (e.g., `Web Dev`, `Design Studio`, `Research`). |
| **Live Account Quota** | Reads 5-hour and weekly remaining percentages with live reset countdowns directly from `agy usage`. |
| **Token Doctor** | Health scanner (`0–100` score) that detects duplicate global rules (`GEMINI.md` vs `rules/*.md`), strips broken UTF-8 BOMs from `mcp_config.json`, and flags high-token items (`>= 400` tok/turn) with 1-click fixes. |
| **Safe Inspector Modal** | Click **Inspect** on any Skill, Rule, or MCP Server to read its contents—API keys, `env` values, and HTTP `headers` are automatically redacted (`***REDACTED***`). |
| **Fast Keyboard Workflow** | Press `/` anywhere to jump to search, filter by `All / On / Off`, press `Esc` to close modals, and auto-syncs whenever you return to the tab. |
| **Dark & Light Themes** | Clean two-column workspace shell with instant theme toggle persisted locally. |

### Themes Preview

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/preview-dark.png" alt="Dark Mode" />
      <br /><sub><b>Dark Mode</b></sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/preview-light.png" alt="Light Mode" />
      <br /><sub><b>Light Mode</b></sub>
    </td>
  </tr>
</table>

---

## How It Works

Antigravity Control Center operates directly on your local `~/.gemini/config` directory with **zero external packages** and **non-destructive storage**:

| Component | Active Location / Source | When Disabled |
| :--- | :--- | :--- |
| **Global Skills** | `~/.gemini/config/skills/<name>/SKILL.md` | Moved safely to `~/.gemini/config/skills-disabled/` |
| **MCP Servers** | `~/.gemini/config/mcp_config.json` | Sets `"disabled": true` (auto-backs up original config first) |
| **Plugins** | Managed via official `agy plugin list` CLI | Runs `agy plugin disable <id>` (optional if `agy` is installed) |
| **Global Rules** | `~/.gemini/config/rules/*.md` | Moved safely to `~/.gemini/config/rules-disabled/` |
| **Saved Profiles** | `~/.gemini/config/agy-control-profiles.json` | Stored locally as plain JSON (up to 20 profiles) |

---

## Security & Safety

Running a tool against local developer config requires strict boundaries. Antigravity Control Center is built local-first from the ground up:

- **Zero Dependencies & Offline:** Uses only Node.js built-ins (`node:http`, `node:fs`, `node:crypto`, `node:child_process`). Zero telemetry, zero cloud requests.
- **Loopback Only:** Binds strictly to `127.0.0.1` (never exposed to LAN or external interfaces).
- **Per-Session Auth:** Every `/api/*` call requires a cryptographically random 256-bit `X-AGY-Token` header and validates the `Origin` header.
- **Hardened HTTP Headers:** Serves strict `Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, and `Cache-Control: no-store`.
- **Safe Mutations & Secret Redaction:** Path-traversal checks block unsafe identifiers, nothing is permanently deleted, `mcp_config.json.community-backup.json` is created automatically before edits (with 1-click restore in Token Doctor), and MCP secrets are redacted in previews.

See [SECURITY.md](SECURITY.md) for the full security policy.

---

## CLI & Configuration

| Command / Variable | Description |
| :--- | :--- |
| `node server.mjs` | Start the local server (default port `4747`, auto-falls back if busy) and open the dashboard. |
| `node server.mjs --status` | Print a fast CLI summary of active overhead, health score, and every component's ON/OFF state. |
| `node server.mjs --no-open` | Start the local server without automatically opening a browser tab. |
| `AGY_CONTROL_PORT=4848 node server.mjs` | Bind to a custom local port. |
| `npm run check` | Run Node.js syntax verification across all source modules. |
| `npm run build:dist` | Bundle standalone single-file builds into `dist/`. |

---

## Project Structure

```text
Antigravity-Control-Center/
├── core.mjs                   # Cross-platform scanner, toggle engine, quota & Token Doctor
├── server.mjs                 # Secure loopback HTTP server + CLI (--status, --no-open)
├── ui.mjs                     # Self-contained HTML/CSS/JS two-column dashboard
├── scripts/
│   └── build-single-file.mjs  # Builds dist/agy-control.mjs & dist/AGY-Control-Center.cmd
├── dist/
│   ├── agy-control.mjs        # Standalone cross-platform single-file script
│   └── AGY-Control-Center.cmd # Standalone Windows double-click app
├── docs/
│   ├── preview-dark.png       # Dark mode screenshot
│   └── preview-light.png      # Light mode screenshot
├── Launch-AGY-Control.bat     # Windows folder launcher
└── launch.sh                  # macOS / Linux folder launcher
```

---

## Contributing

Contributions, bug reports, and feature ideas are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request, and check [CHANGELOG.md](CHANGELOG.md) for release history.

## License

Released under the [MIT License](LICENSE). Free to use, modify, and share.
