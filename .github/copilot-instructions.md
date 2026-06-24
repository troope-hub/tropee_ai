# GitHub Copilot Instructions

These instructions define the default engineering behavior for GitHub Copilot, Copilot Chat, and AI agents working in this repository.

## Preferred Stack

- Frontend: React with TypeScript, functional components, hooks, and accessible HTML.
- Backend: Node.js with TypeScript, explicit service boundaries, and dependency injection where it improves testability.
- Database: SQL Server with parameterized queries, migrations, and least-privilege database access.
- CI/CD: GitHub Actions, CodeQL, dependency review, container scanning when Docker is used, and deployment through protected environments.

## Architecture Standards

- Use layered architecture: presentation, application/service, domain, and infrastructure.
- Keep business rules outside controllers, route handlers, React components, and workflow glue code.
- Prefer small modules with explicit inputs and outputs over shared mutable state.
- Use stable contracts for APIs, events, database schemas, and workflow artifacts.
- Document design decisions that affect security, data integrity, operational behavior, or long-term maintainability.

## Coding Standards

- Use TypeScript strict mode for application code.
- Prefer named exports for reusable code.
- Keep functions focused and name them by the business action they perform.
- Use clear domain names instead of generic names such as `data`, `item`, `manager`, or `helper`.
- Avoid broad `any`; use unknown plus narrowing when input is untrusted.
- Keep error handling explicit and preserve useful diagnostic context without leaking secrets.
- Never commit generated secrets, personal tokens, connection strings, private keys, or customer data.

## React Standards

- Use accessible controls, semantic markup, labels, keyboard navigation, and visible focus states.
- Keep server state, form state, and local UI state separate.
- Use error boundaries around user-facing application sections.
- Validate user input both client-side for usability and server-side for trust.
- Prefer composition over large configurable components.

## Node.js Standards

- Validate all external inputs at process boundaries.
- Use structured logging with correlation IDs.
- Return consistent error responses with safe user-facing messages.
- Use async/await consistently and handle promise failures.
- Keep database access in repositories or data access modules, not route handlers.

## SQL Server Standards

- Use migrations for schema changes.
- Use parameterized queries or vetted ORM query builders.
- Add indexes for foreign keys and high-cardinality query filters.
- Use transactions for multi-step writes that must be atomic.
- Store timestamps in UTC and expose timezone behavior explicitly.
- Avoid destructive schema changes without a rollback or data migration plan.

## Testing Standards

- Add unit tests for business rules and edge cases.
- Add integration tests for API contracts, database access, authentication, and authorization.
- Add React component tests for critical user workflows.
- Add regression tests when fixing defects.
- Tests should be deterministic, isolated, and safe to run in CI.

## Security Standards

- Treat all user, issue, PR, webhook, and dependency input as untrusted.
- Apply least privilege to GitHub tokens, cloud identities, database users, and service accounts.
- Never log secrets, access tokens, personally identifiable information, or full SQL connection strings.
- Use CodeQL and dependency scanning findings as blocking signals unless explicitly risk-accepted.
- Require authentication and authorization checks for every protected operation.

## Logging And Error Handling

- Use structured logs with event name, severity, correlation ID, actor, resource, and outcome.
- Log at the boundary where failures are handled, not repeatedly through the call stack.
- Convert low-level errors into safe domain or API errors.
- Include enough operational context for debugging without exposing confidential data.

## Naming Conventions

- React components: `PascalCase`.
- Hooks: `useCamelCase`.
- Services: `<Domain><Action>Service` or `<Domain>Service`.
- Repositories: `<Entity>Repository`.
- Tests: colocated or mirrored with `.test.ts`, `.spec.ts`, or `.test.tsx`.
- GitHub labels for orchestration: `agent:<name>`, `status:<state>`, and lifecycle labels such as `requirement:complete`.

## AI Collaboration Rules

- Read the repository before changing code.
- Prefer existing patterns over new frameworks.
- Make minimal, cohesive changes that satisfy the requirement.
- Keep generated content specific to the issue or PR context.
- Record assumptions, risks, validation steps, and handoff data in comments or artifacts.
- When uncertain, produce a small decision record with options, tradeoffs, and a recommended path.
