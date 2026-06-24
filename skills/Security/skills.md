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

## Validation Rules

- ✅ Use CodeQL and dependency scanning as blocking signals unless explicitly risk-accepted
- ✅ No secrets, tokens, PII, or credentials in code, logs, or generated output
- ✅ All external inputs validated at process boundaries
- ✅ Authorization checks on all protected operations
- ✅ Parameterized queries used for all database access
- ✅ Error messages safe for customer consumption
- ✅ Security implications documented in design records
