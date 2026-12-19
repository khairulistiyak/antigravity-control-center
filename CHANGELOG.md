# Changelog

All notable changes to **Antigravity Control Center** are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.1] - 2026-12-20

### Added
- Automated GitHub Releases workflow attaching standalone `AGY-Control-Center.cmd` and `agy-control.mjs` binaries.
- Open-source community files (`CHANGELOG.md`, `CONTRIBUTING.md`, `SECURITY.md`, `.editorconfig`, `.gitattributes`, issue/PR templates, and Node 18/20/22 CI workflow).

### Changed
- Synced version references across `core.mjs`, `server.mjs`, and `scripts/build-single-file.mjs` via a single `APP_VERSION` constant.
- Made `npm run build:dist` Node 18-compatible (`fileURLToPath`) and byte-for-byte deterministic across Windows, macOS, and Linux.
- Upgraded `README.md` with adaptive Dark/Light hero preview, architecture table, security overview, and CLI reference.

## [1.1.0] - 2026-12-19

### Added
- Two-column desktop-grade workspace layout (Sidebar Rail + Focused Canvas) with crisp inline SVG icons.
- Instant keyboard shortcuts: `/` to focus search and `Esc` to close modals or blur search.
- Live Account Quota pill in the top bar with dedicated 5-hour and weekly quota view.
- Quiet inline Token Doctor alerts for high-severity token leaks and dedicated Doctor panel.
- Automatic privacy masking of user home directory paths (`~/.gemini/config`) in UI and transport descriptions.

## [1.0.0] - 2026-12-19

### Added
- Initial public release of Antigravity Control Center.
- Zero-dependency local loopback HTTP server (`127.0.0.1`) with 256-bit per-session CSRF token, strict `Origin` checks, and CSP headers.
- Individual and section-wide toggles for Global Skills, MCP Servers, Installed Plugins, and Global Rules.
- Built-in Quick Modes (`Ultra-Light`, `Skills + Rules`, `All ON`) and Custom Saved Profiles.
- Token Doctor scanner for duplicate `GEMINI.md` rules, UTF-8 BOM issues in `mcp_config.json`, and high-token items.
- Safe read-only inspector with automatic secret redaction for MCP `env` and `headers`.
- Standalone single-file build pipeline (`dist/agy-control.mjs` and `dist/AGY-Control-Center.cmd`).
