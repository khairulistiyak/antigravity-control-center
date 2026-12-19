# Security Policy

## Supported Versions

| Version | Supported |
| :--- | :---: |
| `1.1.x` | Yes |
| `< 1.1.0` | No |

## Security Architecture

Antigravity Control Center is designed to run strictly as a local utility on your machine:

- **Loopback-only binding:** The HTTP server binds exclusively to `127.0.0.1`.
- **Per-session authentication:** Every `/api/*` request validates a cryptographically random 256-bit `X-AGY-Token` header generated on startup.
- **Origin enforcement:** Requests with an unexpected `Origin` header are rejected with `403 Forbidden`.
- **Strict response headers:** Serves `Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, and `Cache-Control: no-store`.
- **Input validation & path safety:** Entry identifiers are validated against path-traversal characters (`/`, `\`, `..`, `\0`).
- **Secret redaction:** The read-only MCP inspector automatically replaces `env` and `headers` values with `***REDACTED***`.

## Reporting a Vulnerability

If you discover a security vulnerability, please **do not** disclose it in a public issue before it is resolved.

Instead, please report it responsibly via [GitHub Security Advisories](https://github.com/khairulistiyak/antigravity-control-center/security/advisories/new) with:

- A clear description of the vulnerability and potential impact
- Steps to reproduce or a minimal proof of concept
- Any suggested remediation if known

We aim to acknowledge reports promptly and release a fix as quickly as possible.
