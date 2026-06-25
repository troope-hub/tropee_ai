# DAST (Dynamic Application Security Testing) Checklist

Run this checklist against the **staging environment** before any production deployment. Never run against production.

Tool: OWASP ZAP (baseline scan minimum; full active scan for Confidential/Restricted features).

---

## Pre-Scan Setup

| # | Step | Done |
|---|---|---|
| 1 | Confirm target is **staging**, not production | |
| 2 | Obtain a valid auth token for each role (anonymous, user, admin) | |
| 3 | Confirm the feature's API surface (endpoint list from OpenAPI spec or route file) | |
| 4 | Set ZAP context to scope only the target application (exclude third-party URLs) | |
| 5 | Record baseline error rate before scan (to detect scan-induced noise) | |

---

## 1. Authentication & Session

| # | Check | Tool | Pass / Fail |
|---|---|---|---|
| 1.1 | Unauthenticated request to protected endpoint returns 401 (not 200 or 403) | ZAP / manual | |
| 1.2 | Expired JWT is rejected with 401 | ZAP / manual | |
| 1.3 | Session token not present in URL parameters | ZAP passive | |
| 1.4 | `Set-Cookie` uses `HttpOnly` and `Secure` flags | ZAP passive | |
| 1.5 | CSRF token present on state-changing requests (if session-cookie auth) | ZAP active | |

---

## 2. Authorisation (IDOR / Privilege Escalation)

| # | Check | Tool | Pass / Fail |
|---|---|---|---|
| 2.1 | User A cannot read User B's resource (same role, different IDs) | Manual / ZAP Fuzzer | |
| 2.2 | User role cannot access admin-only endpoints (403 returned) | Manual | |
| 2.3 | Resource IDs are not predictable sequential integers (use UUIDs) | Manual | |
| 2.4 | Batch/bulk endpoints enforce per-item ownership checks | Manual | |

---

## 3. Injection

| # | Check | Tool | Pass / Fail |
|---|---|---|---|
| 3.1 | SQL injection payload in string params returns error — not data | ZAP active | |
| 3.2 | NoSQL injection (`$gt`, `$where`) in JSON body is rejected | ZAP active | |
| 3.3 | XSS payload in stored fields is escaped on output | ZAP active | |
| 3.4 | Command injection in file name or shell-calling params is blocked | ZAP active | |
| 3.5 | XXE: XML input with external entity reference is rejected | ZAP active (if XML) | |

---

## 4. Sensitive Data Exposure

| # | Check | Tool | Pass / Fail |
|---|---|---|---|
| 4.1 | Error responses do not include stack traces, SQL, or file paths | ZAP passive | |
| 4.2 | API list responses exclude fields marked as sensitive (password hash, token, PII) | Manual | |
| 4.3 | HTTP responses include `X-Content-Type-Options`, `X-Frame-Options`, `Content-Security-Policy` | ZAP passive | |
| 4.4 | TLS 1.2+ enforced; no TLS 1.0/1.1 or SSLv3 | ZAP active | |
| 4.5 | No secrets visible in HTML source or JS bundle | Manual | |

---

## 5. Rate Limiting & DoS

| # | Check | Tool | Pass / Fail |
|---|---|---|---|
| 5.1 | Auth endpoints return 429 after threshold (e.g., 10 req/min per IP) | Manual / ZAP Fuzzer | |
| 5.2 | Large payload (> 1 MB body) is rejected with 413 | Manual | |
| 5.3 | Deeply nested JSON or recursive structures are rejected | Manual | |
| 5.4 | File uploads enforce size and MIME type limits | Manual | |

---

## 6. Business Logic

| # | Check | Tool | Pass / Fail |
|---|---|---|---|
| 6.1 | Negative or zero values rejected for quantity/amount fields | Manual | |
| 6.2 | Replay attacks on single-use tokens (OTP, password reset) are blocked | Manual | |
| 6.3 | Mass-assignment: extra fields in request body are ignored (not persisted) | Manual | |

---

## Scan Result Classification

| Severity | ZAP Risk Level | Required Action |
|---|---|---|
| Critical | High | Block deployment; fix before any promotion |
| High | Medium | Block deployment unless BO risk-accepted |
| Medium | Low | Fix in follow-up PR within 7 days |
| Informational | Informational | Log; review in next sprint |

---

## Sign-Off

| Field | Value |
|---|---|
| Scan Date | |
| Environment | staging |
| ZAP Version | |
| Scan Type | Baseline / Active |
| Tester | |
| Critical Findings | count |
| High Findings | count |
| Decision | Pass / Fail / Conditional Pass |
| DevOps Gate | Cleared / Blocked |
