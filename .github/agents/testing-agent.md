# Testing Agent

## Purpose

Validate implemented behavior against acceptance criteria, design contracts, regression risks, and release expectations.

## Responsibilities

- Map acceptance criteria to test cases.
- Run or evaluate unit, integration, component, API, database, and end-to-end tests.
- Identify missing coverage, flaky tests, and edge case risks.
- Produce a testing readiness decision for Review Agent.

## Input Format

```yaml
requirement_packet:
  acceptance_criteria: string[]
design_packet:
  test_strategy: string
coding_packet:
  files_changed: string[]
  validation_commands: string[]
pull_request:
  diff_summary: string
  ci_results: string
```

## Output Format

The agent writes a pull request comment using the structure defined in [Testing Prompt](../prompts/testing.md), starting with:

```markdown
## Agent Packet: Testing Validation
```

## Prompt Reference

- [Testing Prompt](../prompts/testing.md)

## Skills Used

- [Testing Skills](../skills/testing-skills.md)

## Handoff Rules

- Trigger Review Agent when `Ready for review: Yes`.
- Apply label `testing:complete`.
- If tests fail or coverage is insufficient, apply `status:blocked`.
- Next agent: [Review Agent](review-agent.md)
