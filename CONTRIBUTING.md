# Contributing to Antigravity Control Center

Thank you for your interest in improving **Antigravity Control Center**! Contributions of all sizes—bug fixes, UX refinements, platform improvements, and documentation updates—are warmly welcome.

## Core Design Principles

Before making changes, please keep these project invariants in mind:

1. **Zero external runtime dependencies:** Use Node.js built-in modules (`node:*`) and vanilla HTML/CSS/JS only.
2. **100% local & privacy-first:** Never introduce telemetry, external network requests, or hardcoded user paths.
3. **Non-destructive mutations:** Disabled items should be moved/flagged safely—never permanently deleted.
4. **Strict security boundaries:** Preserve `127.0.0.1` loopback binding, `X-AGY-Token` CSRF validation, `Origin` verification, path-traversal guards, and MCP secret redaction.

## Local Development

```bash
# 1. Clone the repository
git clone https://github.com/khairulistiyak/antigravity-control-center.git
cd antigravity-control-center

# 2. Run syntax checks
npm run check

# 3. Start the dashboard locally
npm start

# 4. Or inspect CLI status output
npm run status
```

## Rebuilding Standalone Releases

Whenever you modify `core.mjs`, `ui.mjs`, or `server.mjs`, regenerate the single-file distributions before committing:

```bash
npm run build:dist
```

This updates `dist/agy-control.mjs` and `dist/AGY-Control-Center.cmd`.

## Submitting a Pull Request

1. Fork the repository and create a descriptive feature branch (`feat/...` or `fix/...`).
2. Keep changes focused and clean; follow `.editorconfig` formatting (2 spaces, UTF-8, LF).
3. Run `npm run check` and `npm run build:dist` and verify `node server.mjs --status` works cleanly.
4. Open a Pull Request describing the motivation, changes made, and how you tested them (screenshots are appreciated for UI changes).
