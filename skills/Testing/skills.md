# Testing Skills

Extends: [Common Skills](../common/common-skills.md)

## Capabilities

- Unit test design and implementation
- Integration test strategy (API, database, auth flows)
- React component testing for critical workflows
- Test data and fixture management
- Mocking, spying, and test isolation
- Regression test design
- Performance and load testing strategy

## Test Framework Tools

- **JavaScript/TypeScript:** Jest, Vitest
- **React:** React Testing Library, Enzyme
- **Node.js:** Supertest, node-fetch, test database setup
- **SQL Server:** test isolation, migrations, cleanup
- **CI:** Automated test runs on PR

## Testing Best Practices

1. **Test Design**
   - Add unit tests for business rules and edge cases
   - Add integration tests for API contracts, database access, auth, authorization
   - Add component tests for critical user workflows
   - Add regression tests when fixing defects

2. **Test Quality**
   - Tests must be deterministic (same result every time)
   - Tests must be isolated (no dependencies on execution order)
   - Tests must be safe to run in CI without side effects
   - Use clear, meaningful assertion messages

3. **Test Coverage & Strategy**
   - Focus on meaningful coverage, not code coverage percentage
   - Test happy paths, error cases, and edge conditions
   - Validate both positive and negative scenarios
   - Test business logic, not implementation details

4. **Mocking & Fixtures**
   - Mock external dependencies (APIs, databases, services)
   - Use realistic test data
   - Keep fixtures small and focused
   - Document test setup requirements

## Validation Rules

- ✅ Changed behavior must have test coverage; justify exceptions
- ✅ Tests must pass consistently in CI environment
- ✅ Tests must be deterministic and isolated
- ✅ No hardcoded paths or machine-specific assumptions
- ✅ Test names must describe what is being tested
- ✅ Integration tests must clean up test data
- ✅ Mock URLs and credentials must be non-production values
