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

- Convert acceptance criteria mapping into test coverage matrix.
- Convert files changed into targeted regression areas.
- Convert validation commands into reproducible testing steps.
- Convert known limitations into explicit risk checks.

## Failure Handling

- If validation commands are missing, Testing Agent defines and runs the minimum relevant commands.
- If implementation cannot be mapped to requirements, return to Coding Agent for clarification.
- If tests fail, apply `status:blocked` and include failing command, expected result, and actual result.
- If environment dependencies prevent execution, document the blocked validation and required environment.
