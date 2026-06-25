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

## Performance Testing

### When to Apply
- Any endpoint that serves > 100 req/s or touches > 100k rows.
- New background jobs, batch processors, or scheduled tasks.
- Any change to a database query on a high-volume table.

### Approach
- Define SLOs before writing tests: p50, p95, p99 latency targets and error rate ceiling.
- Use k6, Artillery, or JMeter for load generation; run against a staging environment.
- Start with a baseline run on the current code before the change; compare delta.
- Ramp test: start at 10% of peak load, ramp to 150% over 5 minutes; observe failure point.
- Soak test: sustain 80% of peak load for 30 minutes; watch for memory leaks and connection exhaustion.
- Capture: p50/p95/p99 latency, error rate, throughput (req/s), DB connection pool saturation.
- Flag any regression > 15% on p95 latency or > 1% on error rate as a blocking finding.

### Tools & Standards
- **Load tool:** k6 (preferred), Artillery, or JMeter
- **Metrics capture:** Grafana / Prometheus or built-in tool reports
- **SLO format:** `p95 < 200ms, error_rate < 0.1%, throughput > 500 req/s`
- **Environment:** Staging only — never run load tests against production

## UAT Coordination

### Responsibilities
- Author UAT test scripts from approved acceptance criteria (AC).
- Map each AC to a numbered UAT step: action → expected result.
- Coordinate UAT sessions with the PO Agent: schedule, participants, environment.
- Capture UAT outcomes (pass/fail per step) and produce a UAT sign-off report.
- Route UAT failures to PO Agent as rejection evidence; create follow-up stories.

### UAT Script Format
```
UAT-<story_id>-<n>: <scenario title>
Prerequisites: <setup steps>
Steps:
  1. <action>  → Expected: <result>
  2. <action>  → Expected: <result>
Pass Criteria: All steps pass AND PO reviews and accepts.
```

### UAT Sign-Off Report Format
```markdown
## UAT Sign-Off: <story_id>

| Step | Description | Result | Notes |
|------|-------------|--------|-------|
| UAT-001-1 | ... | Pass/Fail | ... |

**Overall Decision:** Accepted | Rejected
**PO Sign-Off:** <name> <date>
**Follow-up:** <new story ID or "none">
```

## Validation Rules

- ✅ Changed behavior must have test coverage; justify exceptions.
- ✅ Tests must pass consistently in CI environment.
- ✅ Tests must be deterministic and isolated.
- ✅ No hardcoded paths or machine-specific assumptions.
- ✅ Test names must describe what is being tested.
- ✅ Integration tests must clean up test data.
- ✅ Mock URLs and credentials must be non-production values.
- ✅ Performance tests run against staging, not production.
- ✅ SLOs defined before performance tests are written.
- ✅ UAT scripts derived from AC; every AC has at least one UAT step.
- ✅ UAT sign-off report produced and linked before PO acceptance.
