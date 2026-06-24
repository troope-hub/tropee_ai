# Security Review Checklist

Use this checklist during every PR security review. Mark each item Pass / Fail / N/A.

---

## 1. Authentication & Authorization

| # | Check | Status |
|---|-------|--------|
| 1.1 | All new HTTP endpoints have an auth guard (JWT / session middleware) | |
| 1.2 | Role assertions are explicit (`requireRole('admin')` not just `isAuthenticated`) | |
| 1.3 | Resource ownership is verified (user can only access their own data) | |
| 1.4 | Admin-only operations reject non-admin tokens with 403 | |
| 1.5 | Auth tokens are never logged or returned in error responses | |

## 2. Input Validation

| # | Check | Status |
|---|-------|--------|
| 2.1 | All request body fields are validated (type, length, format) at the controller layer | |
| 2.2 | Enum/allowlist used for fields with known valid values | |
| 2.3 | File uploads: MIME type, size, and extension checked | |
| 2.4 | Pagination params (`page`, `limit`) are bounded (max 100) | |
| 2.5 | IDs are validated as UUIDs before use in queries | |

## 3. SQL Safety

| # | Check | Status |
|---|-------|--------|
| 3.1 | All SQL queries use parameterized statements (`$1`, `@param`) — no string concatenation | |
| 3.2 | ORM queries do not accept raw user-provided `where` or `order` clauses | |
| 3.3 | Schema migrations are reviewed for destructive operations (`DROP`, `TRUNCATE`) | |

## 4. Secret & Credential Handling

| # | Check | Status |
|---|-------|--------|
| 4.1 | No secrets, API keys, or tokens in source code or committed config files | |
| 4.2 | All secrets sourced from environment variables or secrets manager | |
| 4.3 | Passwords stored using bcrypt with ≥ 10 salt rounds | |
| 4.4 | OTPs and backup codes hashed before storage | |
| 4.5 | Tokens rotated or invalidated on logout / disable | |

## 5. Rate Limiting

| # | Check | Status |
|---|-------|--------|
| 5.1 | Auth endpoints (login, verify OTP, password reset) have rate limiting | |
| 5.2 | Rate limit is per user/IP, not global | |
| 5.3 | Lockout duration and failure threshold are documented | |

## 6. Dependency Risk

| # | Check | Status |
|---|-------|--------|
| 6.1 | New packages have no known critical CVEs (`npm audit` / `dependabot` output reviewed) | |
| 6.2 | Package publisher and download count reviewed for new direct dependencies | |
| 6.3 | No packages with suspicious post-install scripts | |

## 7. Workflow & CI Permissions

| # | Check | Status |
|---|-------|--------|
| 7.1 | New GitHub Actions workflows use least-privilege permissions | |
| 7.2 | No `pull_request_target` trigger with code checkout from fork | |
| 7.3 | Secrets are not echoed in workflow steps | |

## 8. Privacy & Data Protection

| # | Check | Status |
|---|-------|--------|
| 8.1 | PII (email, phone, name) is not logged in plain text | |
| 8.2 | Sensitive fields excluded from API list responses by default | |
| 8.3 | Data retention / deletion flows updated for new fields | |

---

## Severity Guide

| Severity | Definition | Action |
|----------|-----------|--------|
| Critical | Exploitable without auth, data exfiltration possible | Block merge, must fix now |
| High | Exploitable by authenticated user, privilege escalation | Block merge unless risk-accepted |
| Medium | Defense-in-depth gap, no immediate exploitability | Fix in follow-up PR |
| Low | Best-practice violation, no attack path | Informational |
