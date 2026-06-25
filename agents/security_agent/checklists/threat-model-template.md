# Threat Model Template (STRIDE)

Use this template in the Design phase for every feature that crosses a trust boundary or handles sensitive data. Complete before handing off to the Coding Agent.

---

## 1. Feature Context

| Field | Value |
|---|---|
| Feature / Story ID | |
| Data Classification | Public / Internal / Confidential / Restricted |
| Trust Boundaries Crossed | (e.g., browser → API, API → DB, service → external provider) |
| Sensitive Data Handled | (e.g., PII, financial, health, credentials, tokens) |
| Author | |
| Date | |

---

## 2. Data Flow Diagram (text)

Describe the data flow in plain text or ASCII. Include each trust boundary as a crossing point.

```
[User Browser] --(HTTPS)--> [API Gateway] --(internal)--> [Auth Service]
                                                               |
                                               [JWT issued] --+
                                                               |
[API Gateway] --(verified JWT)--> [Feature Service] --(SQL)--> [Database]
```

Trust boundaries:
- `[User Browser] → [API Gateway]` — untrusted input; enforce auth + input validation
- `[Feature Service] → [Database]` — parameterized queries only; runtime user has no DDL rights

---

## 3. STRIDE Threat Table

For each trust boundary or component, assess all six STRIDE categories.

| # | Threat Category | Description | Affected Component | Likelihood (L/M/H) | Impact (L/M/H) | Mitigation | Status |
|---|---|---|---|---|---|---|---|
| T-01 | **S**poofing | Attacker impersonates a user or service | Auth endpoint | | | JWT signature validation; short expiry | |
| T-02 | **T**ampering | Attacker modifies data in transit or at rest | API request body / DB record | | | HTTPS enforced; DB integrity constraints | |
| T-03 | **R**epudiation | User denies performing an action | Sensitive operations | | | Audit log with user ID, timestamp, action | |
| T-04 | **I**nformation Disclosure | Attacker reads data they shouldn't | API response / DB query | | | Field-level filtering; no `SELECT *`; PII masked in logs | |
| T-05 | **D**enial of Service | Attacker exhausts resources | Auth / API / DB | | | Rate limiting; query timeout; connection pool limits | |
| T-06 | **E**levation of Privilege | Attacker gains higher access than authorised | Role checks / admin endpoints | | | Explicit `requireRole()` checks; no role derived from client input | |

Add rows for each additional component or trust boundary.

---

## 4. Security Requirements Derived

List security requirements that must be implemented as a direct result of this threat model. Each must map to a test case.

| Req ID | Requirement | STRIDE Ref | Test Required |
|---|---|---|---|
| SR-01 | All API endpoints must validate JWT and reject expired tokens with 401 | T-01 | Yes — negative auth test |
| SR-02 | Audit log entry on every write to `<table>` with user_id and timestamp | T-03 | Yes — integration test |
| SR-03 | PII fields (`email`, `phone`) must not appear in error responses or logs | T-04 | Yes — log scan in test |
| SR-04 | `/api/auth/*` rate-limited to 10 req/min per IP | T-05 | Yes — load test |
| SR-05 | Admin-only endpoints return 403 for non-admin tokens | T-06 | Yes — negative auth test |

---

## 5. Residual Risks

Threats that are accepted without mitigation. Each must have a named BO sign-off.

| Risk ID | Description | Reason Accepted | BO Sign-Off | Expiry |
|---|---|---|---|---|
| | | | | |

---

## 6. Review Sign-Off

| Role | Name | Date | Decision |
|---|---|---|---|
| Design Agent | | | Threat model complete |
| Security Agent | | | Reviewed — no blocking findings |
| BO Agent | | | Residual risks accepted |
