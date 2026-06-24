# Coding Skills

Extends: [Common Skills](../common/common-skills.md)

## Capabilities

### Frontend
- React component implementation (functional, hooks-based)
- TypeScript type safety for UI layers
- Accessible HTML and semantic markup
- Keyboard navigation and visible focus states
- Form state management and validation
- Error boundaries around user-facing sections

### Backend
- Node.js API and service implementation
- Explicit service boundaries and dependency injection
- Async/await consistency and promise handling
- Structured request/response patterns
- Database abstraction and repository pattern

### Data Access
- SQL Server parameterized queries
- ORM or query builder validation
- Transaction management for atomic operations
- Data access repository pattern
- Schema migrations and versioning

### Quality
- TypeScript refactoring
- Testable module design
- Error handling with context preservation
- Structured logging with correlation IDs
- Configuration management and environment handling

## Tools & Framework Standards

- **Language:** TypeScript (strict mode)
- **Frontend:** React, Hooks, ESLint, Prettier
- **Backend:** Node.js, TypeScript async/await patterns
- **Database:** SQL Server with client libraries or ORM
- **Testing:** Jest, Vitest, or repository test framework
- **CI:** ESLint, Prettier, TypeScript typecheck
- **IDE:** GitHub Copilot, VS Code

## Implementation Best Practices

1. **Before Changes:**
   - Read nearby code to understand existing patterns and abstractions
   - Review applicable architecture records and design contracts

2. **During Implementation:**
   - Prefer existing abstractions and local helper APIs
   - Validate all external inputs at boundaries
   - Use parameterized queries; never build SQL strings
   - Add tests with meaningful assertions around behavior
   - Keep pull requests focused and reviewable

3. **After Implementation:**
   - Run linting, type checking, and test suites
   - Ensure generated code has no secrets or local assumptions
   - Verify alignment with design contracts
   - Include validation evidence in PR

## Validation Rules

- ✅ Code must map to requirement acceptance criteria
- ✅ Code must follow design contracts (or explicitly document deviations)
- ✅ Changed behavior must have test coverage; justify exceptions
- ✅ Must pass: lint, typecheck, and all relevant tests
- ✅ Implementation must include validation evidence
- ✅ No secrets, local machine paths, or PII in generated code
- ✅ Error handling preserves diagnostic context without leaking secrets
