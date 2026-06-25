# Security Skills

Extends: [Common Skills](../common/common-skills.md)

## Capabilities

- Security threat analysis and modeling
- Vulnerability assessment and remediation
- Input validation and sanitization
- Authentication and authorization design
- Secret and credential management
- Secure configuration patterns
- Audit and compliance controls
- Security code review

## Security Tools & Standards

- **Code Scanning:** GitHub CodeQL (blocking signal)
- **Dependency Scanning:** GitHub dependency review
- **Secret Detection:** GitHub secret scanning
- **Container Scanning:** When Docker is used
- **Framework:** Microsoft security guidelines, OWASP
- **Language:** TypeScript strict mode

## Security Best Practices

1. **Input Validation**
   - Treat all user, issue, PR, webhook, and dependency input as untrusted
   - Validate all external inputs at process boundaries
   - Use parameterized queries for database access
   - Validate client-side for usability; server-side for trust
   - Sanitize error messages to avoid information leakage

2. **Least Privilege**
   - Apply least privilege to GitHub tokens, cloud identities, database users, service accounts
   - Use role-based access control (RBAC)
   - Database users should have minimal required permissions
   - API clients should have scoped credentials

3. **Secret Management**
   - Never commit secrets, tokens, connection strings, private keys, customer data
   - Rotate credentials regularly
   - Use environment variables for secrets, never hardcode
   - Never log full secrets; log reference identifiers instead
   - Keep generated code free of embedded credentials

4. **Authentication & Authorization**
   - Require authentication and authorization checks for every protected operation
   - Use secure token handling (short expiry, refresh tokens)
   - Validate every API request for proper permission
   - Document authorization requirements in design
   - Implement audit logging for sensitive operations

5. **Error Handling Security**
   - Convert low-level errors into safe domain/API errors
   - Don't leak implementation details in error messages
   - Log security events for auditing
   - Preserve diagnostic context without exposing secrets

## Threat Modeling (STRIDE)

Apply STRIDE for every design that crosses a trust boundary or handles Confidential/Restricted data. Use [Threat Model Template](../../agents/security_agent/checklists/threat-model-template.md).

| Letter | Threat | Key Question | Default Mitigation |
|---|---|---|---|
| **S** | Spoofing | Can an attacker impersonate a user or service? | JWT validation, mutual TLS, API key rotation |
| **T** | Tampering | Can an attacker modify data in transit or at rest? | HTTPS, DB integrity constraints, signed payloads |
| **R** | Repudiation | Can a user deny an action they performed? | Audit log: user ID + action + timestamp + IP |
| **I** | Information Disclosure | Can an attacker read data they shouldn't? | Field filtering, PII masking in logs, least-privilege |
| **D** | Denial of Service | Can an attacker exhaust resources? | Rate limiting, query timeout, connection pool limits |
| **E** | Elevation of Privilege | Can an attacker gain higher access? | Explicit `requireRole()`, no client-supplied role claims |

**Gate:** Design Agent must not hand off to Coding if any High/Critical STRIDE cell lacks a mitigation.

## PII & Data Classification

| Classification | Examples | Required Controls |
|---|---|---|
| Public | Marketing, public pricing | Standard HTTPS |
| Internal | Employee data, internal config | Access controls, audit log |
| Confidential | User PII (email, name, phone), usage data | Encryption at rest, log masking, retention policy |
| Restricted | Passwords, tokens, card data, health data | bcrypt/AES-256, tokenization, compliance sign-off, RLS |

### PII Handling Rules
- PII fields must be tagged in DB schema DDL with `-- sensitivity:confidential pii_type:<type>`
- PII must never appear unmasked in application logs, error responses, or audit trails
- Use structured log masking: `email: "u***@domain.com"` not the raw value
- Define a data retention period for every PII table; automate deletion at expiry

## DAST (Dynamic Application Security Testing)

Run OWASP ZAP against staging before every production promotion. Use [DAST Checklist](../../agents/security_agent/checklists/dast-checklist.md).

- **Baseline scan:** every deployment (passive + spider only, ~5 min)
- **Active scan:** Confidential/Restricted features or first deployment of a new API surface (~30 min)
- **Critical ZAP finding:** blocks deployment, must fix before any promotion
- **High ZAP finding:** blocks deployment unless BO risk-accepted

## Supply Chain Security

Run [Supply Chain Checklist](../../agents/security_agent/checklists/supply-chain-checklist.md) on every PR that:
- Adds or updates a dependency (`package.json`, `requirements.txt`, `*.csproj`)
- Modifies a GitHub Actions workflow (`.github/workflows/*.yml`)
- Changes a Docker base image

### SBOM (Software Bill of Materials)
Generate an SBOM for every release using `syft` or `cdxgen` in CycloneDX/SPDX format. Scan with `grype`. Attach to the GitHub release as an artifact.

## Runtime Security Monitoring

Post-deployment, the Monitoring Agent must have these alert rules live:

| Alert | Threshold | Severity |
|---|---|---|
| Auth failure spike | > 20 failures/min per IP | High |
| Brute force | > 5 failures in 60s on same account | High |
| Privilege escalation | Admin endpoint accessed by non-admin | Critical |
| PII in logs | Any email/phone/card regex match in logs | Critical |
| Anomalous volume | > 3× baseline req/min on sensitive endpoints | Medium |

## Validation Rules

- ✅ Use CodeQL and dependency scanning as blocking signals unless explicitly risk-accepted
- ✅ No secrets, tokens, PII, or credentials in code, logs, or generated output
- ✅ All external inputs validated at process boundaries
- ✅ Authorization checks on all protected operations
- ✅ Parameterized queries used for all database access
- ✅ Error messages safe for customer consumption
- ✅ Security implications documented in design records
- ✅ STRIDE threat model completed for every design crossing a trust boundary
- ✅ DAST scan passed on staging before production promotion
- ✅ Supply chain checklist passed for every dependency / workflow change
- ✅ SBOM generated and scanned for every release artifact
- ✅ Security alert rules live in production before `Production complete: Yes`
- ✅ Vulnerability SLA tracked in Manager Agent risk register
