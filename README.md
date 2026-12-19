# Antigravity Control Center

> **Cut your Google Antigravity per-turn token overhead by up to 75% in one click — zero dependencies, 100% local, works globally across every chat & project.**

![Antigravity Control Center — Dark Mode](docs/preview-dark.png)

---

## Why Use Antigravity Control Center?
Every Antigravity turn injects your active Global Skills, MCP Server tool lists, Installed Plugins, and Always-On Rules into the system prompt. When unused MCPs or duplicate rules stay active, you burn thousands of extra tokens on every single message.

**Antigravity Control Center** gives you a sleek, zero-dependency local visual dashboard to toggle individual items or entire sections in 1 click, monitor your live 5-hour & weekly quota, and fix hidden token leaks automatically.

---

## Features
- **Zero Dependencies & 100% Local:** Runs purely on built-in Node.js (`127.0.0.1` loopback only) — no `npm install`, no cloud calls, no telemetry.
- **Live Account Quota Monitor:** Displays live 5-Hour & Weekly remaining percentages with reset countdowns directly from `agy usage`.
- **Token Doctor (Health & Leak Scanner):**
  - Detects duplicate global rules (`GEMINI.md` vs `rules/*.md`) and offers **1-click safe deduplication**.
  - Detects UTF-8 BOM issues in `mcp_config.json` that break `agy mcp list` and fixes them cleanly.
  - Highlights active **High-Token Items** (`>= 400` tokens/turn) with 1-click Disable.
- **Granular + Entire-Section Controls:**
  - Toggle any single **Skill, MCP Server, Plugin, or Global Rule** ON/OFF.
  - **Enable All / Disable All** any entire section in 1 click.
  - **Custom Saved Profiles:** Save your own combinations (e.g. `Web Dev`, `Design Studio`, `AI Research`) and switch setups in 1 click.
- **Visual Token Breakdown & Live Preview:**
  - Color-coded stacked bar showing exact token share across Skills, MCPs, Plugins, and Rules.
  - Click **View** on any Skill, Rule, or MCP Server to inspect it (API keys/env vars are automatically redacted).
  - Auto-syncs when you return to the browser tab + **Dark & Light Mode**.
- **Safe & Non-Destructive:**
  - Disabled skills/rules are moved safely to `skills-disabled/` and `rules-disabled/` (never deleted).
  - Automatic `mcp_config.json.community-backup.json` backup with 1-click restore.
  - Protected by a per-session 256-bit CSRF token (`X-AGY-Token`), strict `Origin` verification, path-traversal guards, and CSP headers.

![Antigravity Control Center — Light Mode](docs/preview-light.png)

---

## Quick Start (3 Easy Ways)

### Option 1 — Single-File Windows App (Easiest!)
Download **[`dist/AGY-Control-Center.cmd`](https://raw.githubusercontent.com/khairulistiyak/antigravity-control-center/main/dist/AGY-Control-Center.cmd)** (1 single file, no folder or ZIP needed) and double-click it. Your browser opens the Control Center immediately.

### Option 2 — 1-Command Run via `npx` (Windows, macOS & Linux)
```bash
npx github:khairulistiyak/antigravity-control-center
```

### Option 3 — Run From This Folder
- **Windows:** Double-click **`Launch-AGY-Control.bat`**
- **macOS / Linux:**
  ```bash
  chmod +x launch.sh
  ./launch.sh
  ```
- **Quick CLI Status (Any OS):**
  ```bash
  node server.mjs --status
  ```

---

## Requirements
- [Node.js](https://nodejs.org/) v18 or newer
- Google Antigravity (`~/.gemini/config`)

---

## Build Single-File Releases Yourself
```bash
npm run build:dist
```
Generates both `dist/agy-control.mjs` (cross-platform single file) and `dist/AGY-Control-Center.cmd` (single-file Windows app).

---

## License
MIT License — free to use, modify, and share with the community.
