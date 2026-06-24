# Common Skills & Standards

Shared engineering standards and best practices that apply across all domains in tropee_ai.

## Preferred Stack

- **Frontend:** React with TypeScript, functional components, hooks, and accessible HTML
- **Backend:** Node.js with TypeScript, explicit service boundaries, and dependency injection
- **Database:** SQL Server with parameterized queries, migrations, and least-privilege access
- **CI/CD:** GitHub Actions, CodeQL, dependency review, container scanning, protected deployments

## Universal Best Practices

### Code Quality
- Use TypeScript strict mode for application code
- Prefer named exports for reusable code
- Keep functions focused and name them by business actions
- Use clear domain names instead of generic names (e.g., avoid `data`, `item`, `manager`, `helper`)
- Avoid broad `any`; use `unknown` plus narrowing for untrusted input

### Error Handling & Logging
- Keep error handling explicit and preserve diagnostic context without leaking secrets
- Use structured logging with correlation IDs
- Log at the boundary where failures are handled, not repeatedly through call stack
- Convert low-level errors into safe domain or API errors
- Never log secrets, tokens, PII, or full connection strings

### Testing & Validation
- Add unit tests for business rules and edge cases
- Add integration tests for API contracts, database access, auth, and authorization
- Tests must be deterministic, isolated, and safe to run in CI
- Validate all external inputs at process boundaries
- Client-side validation for usability; server-side for trust

### Security
- Treat all user, issue, PR, webhook, and dependency input as untrusted
- Apply least privilege to tokens, cloud identities, database users, and service accounts
- Use CodeQL and dependency scanning as blocking signals unless explicitly risk-accepted
- Require authentication and authorization checks for every protected operation

### Architecture
- Use layered architecture: presentation, application/service, domain, infrastructure
- Keep business rules outside controllers, route handlers, React components, and glue code
- Use stable contracts for APIs, events, database schemas, and workflow artifacts
- Document design decisions affecting security, data integrity, operations, or maintenance

### Commit & Versioning
- Never commit generated secrets, tokens, connection strings, private keys, or customer data
- Keep generated code free of secrets and local machine assumptions
- Make minimal, cohesive changes that satisfy requirements

## Naming Conventions

- **React components:** `PascalCase`
- **Hooks:** `useCamelCase`
- **Services:** `<Domain><Action>Service` or `<Domain>Service`
- **Repositories:** `<Entity>Repository`
- **Tests:** colocated or mirrored as `.test.ts`, `.spec.ts`, or `.test.tsx`
- **GitHub labels:** `agent:<name>`, `status:<state>`, lifecycle labels

## Universal Validation Rules

All work across all domains must:
1. ✅ Follow the preferred stack and architecture standards above
2. ✅ Include explicit consideration of error handling and logging requirements
3. ✅ Address security implications (input validation, least privilege, secret management)
4. ✅ Have test coverage for critical paths; justify any exceptions
5. ✅ Pass linting, type checking, and relevant automated tests
6. ✅ Never commit secrets, PII, or machine-specific assumptions
