# Handoff: Coding To Testing

## Source Agent

[Coding Agent](../agents/coding-agent.md)

## Target Agent

[Testing Agent](../agents/testing-agent.md)

## Trigger Condition

The Coding Agent outputs `Ready for testing: Yes` or a pull request is opened or synchronized.

## Data Passed

- Files changed
- Acceptance criteria mapping
- Design mapping
- Tests added or updated
- Validation commands and results
- Known limitations
- Pull request diff

## Transformation Rules

- Convert acceptance criteria mapping into a test coverage matrix (criterion → test case → status).
- Convert files changed into targeted regression areas for the Testing Agent to evaluate.
- Convert validation commands into reproducible testing steps.
- Convert known limitations into explicit risk checks in the coverage matrix.

## Token Optimization

- Cache the acceptance criteria and compressed PR diff in the Testing Agent's user message block.
- Strip the design mapping narrative; pass only the acceptance criteria mapping and files changed.
- Compress CI results to: exit code, failing test names, first error message per failure.

## Failure Handling

- If validation commands are missing, Testing Agent defines and runs the minimum relevant commands.
- If implementation cannot be mapped to requirements, return to Coding Agent for clarification.
- If tests fail, apply `status:blocked` and include failing command, expected result, and actual result.
- If environment dependencies prevent execution, document the blocked validation and required environment state.
