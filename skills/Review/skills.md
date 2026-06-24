# Review Skills

Extends: [Common Skills](../common/common-skills.md)

## Capabilities

- Code review and quality assessment
- Design review and architecture validation
- Security threat and vulnerability review
- Test coverage and quality evaluation
- Requirements traceability verification
- Performance and scalability assessment
- Documentation and maintainability review
- Compliance and standards checking

## Review Standards & Tools

- **Code Review:** TypeScript strict mode, linting, formatting, patterns
- **Design Review:** Architecture compatibility, contract stability, migration safety
- **Security Review:** CodeQL findings, secret scanning, input validation, authorization
- **Testing Review:** Coverage levels, isolation, determinism, CI compatibility
- **Performance:** Query efficiency, memory usage, response times

## Code Review Best Practices

1. **Requirements Traceability**
   - Changes must map to requirement acceptance criteria
   - Design decisions must align with accepted requirements
   - Changed behavior must have matching test coverage

2. **Architecture & Design**
   - Code must follow layered architecture patterns
   - Business rules must be outside controllers/components/glue code
   - Changes must respect stable contracts or explicitly document deviations
   - Migrations must include rollback strategies

3. **Code Quality**
   - Code must pass lint, typecheck, and automated tests
   - Naming must be clear and domain-specific (avoid generic names)
   - Functions must be focused and single-purpose
   - Generated code must have no secrets or local assumptions

4. **Security Review**
   - All inputs validated at process boundaries
   - Parameterized queries used for database access
   - Authorization checks present on protected operations
   - No secrets, tokens, PII, or sensitive data in code
   - Error handling safe for customer consumption

5. **Testing Review**
   - Critical paths have test coverage
   - Tests are deterministic and isolated
   - Tests safe to run in CI environment
   - Edge cases and error paths covered

6. **Documentation**
   - Significant design decisions documented in ADRs
   - Architecture changes impact documented
   - Complex algorithms explained with inline comments
   - API contracts and data flows clear

## Validation Rules for Reviewers

- ✅ Changes map to requirement acceptance criteria
- ✅ Design decisions align with existing architecture
- ✅ Code passes linting, type checking, and tests
- ✅ Test coverage for changed behavior (or justified exceptions)
- ✅ Security: inputs validated, queries parameterized, auth checked
- ✅ No secrets, PII, or local paths in code
- ✅ Error messages are safe for customer consumption
- ✅ Performance impact assessed (queries, bundle size, algorithms)
- ✅ Changes are minimal and cohesive (focused pull requests)
