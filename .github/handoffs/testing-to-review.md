# Handoff: Testing To Review

## Source Agent

[Testing Agent](../agents/testing-agent.md)

## Target Agent

[Review Agent](../agents/review-agent.md)

## Trigger Condition

The Testing Agent outputs `Ready for review: Yes` and the pull request has sufficient validation evidence.

## Data Passed

- Acceptance criteria coverage
- Automated tests run
- Manual or exploratory tests
- Edge cases covered
- Gaps and risks
- Failures or blocked validations
- Test readiness decision

## Transformation Rules

- Convert coverage results into review focus areas.
- Convert gaps and risks into non-blocking or blocking review concerns.
- Convert failures into required fixes before merge.
- Preserve validation commands for reviewer audit.

## Failure Handling

- If critical tests fail, Review Agent does not evaluate merge readiness until fixes are available.
- If validation evidence is incomplete, Review Agent may request targeted testing.
- If test results conflict with implementation claims, Review Agent blocks merge.
- If only low-risk gaps remain, document residual risk in review output.
