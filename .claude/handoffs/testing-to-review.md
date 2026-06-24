# Handoff: Testing To Review

## Source Agent

[Testing Agent](../agents/testing-agent.md)

## Target Agent

[Review Agent](../agents/review-agent.md)

## Trigger Condition

The Testing Agent outputs `Ready for review: Yes` and the label `testing:complete` is applied to the PR.

## Data Passed

- Coverage matrix (criterion → test case → status)
- Test gaps
- Flaky or environment-dependent test list
- Regression risk areas
- CI run summary (pass/fail/gap counts)

## Transformation Rules

- Convert coverage matrix into a checklist the Review Agent references when evaluating correctness.
- Convert test gaps into explicit review focus areas.
- Convert regression risk areas into a targeted diff review scope.
- Strip CI raw logs from the forwarded packet; keep the compressed summary only.

## Token Optimization

- Review Agent caches requirement, design, testing, and compressed diff together.
- Pass only the coverage matrix and gaps, not the full testing narrative.
- Security Agent's packet arrives separately and is treated as a dynamic input; do not wait for it before starting the Review Agent.

## Failure Handling

- If testing packet is incomplete (missing matrix or gaps), Review Agent flags it and documents the missing evidence.
- If Review Agent identifies a defect not caught by tests, it adds a new test gap to the testing packet and returns `status:blocked` to Testing Agent.
- If test gaps are blocking, Review Agent must output `Ready for merge: No` until gaps are resolved.
