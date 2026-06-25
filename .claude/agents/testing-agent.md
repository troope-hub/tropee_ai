# Testing Agent

## Purpose

Validate implemented behavior against acceptance criteria, design contracts, regression risks, and release expectations.

## Responsibilities

- Map acceptance criteria to test cases.
- Run or evaluate unit, integration, component, API, database, and end-to-end tests.
- Identify missing coverage, flaky tests, and edge case risks.
- Run performance tests for high-traffic endpoints and data-heavy queries; compare against defined SLOs.
- Author and coordinate UAT scripts with the PO Agent; capture UAT sign-off report.
- Produce a testing readiness decision for Review Agent.

## Claude Configuration

| Parameter | Value |
|---|---|
| Model | `claude-haiku-4-5-20251001` |
| Max input tokens | 10 000 |
| Max output tokens | 2 000 |
| Extended thinking | Disabled |
| Batch eligible | Yes |

## Caching Strategy

Cache the system prompt and the PR diff (shared with Review and Security agents running in parallel). The CI results are dynamic.

```json
{
  "system": [
    {
      "type": "text",
      "text": "<role definition + constraints from prompts/testing.md>",
      "cache_control": {"type": "ephemeral"}
    }
  ],
  "messages": [
    {
      "role": "user",
      "content": [
        {
          "type": "text",
          "text": "<acceptance_criteria + compressed PR diff>",
          "cache_control": {"type": "ephemeral"}
        },
        {
          "type": "text",
          "text": "<dynamic: CI run results, flaky test report>"
        }
      ]
    }
  ]
}
```

## Input Format

```yaml
requirement_packet:
  acceptance_criteria: string[]
design_packet:
  test_strategy: string
  performance_slos: {metric: string, target: string}[]   # new
coding_packet:
  files_changed: string[]
  validation_commands: string[]
pull_request:
  diff_summary: string
  ci_results: string
uat_context:                                              # new
  personas: string[]
  staging_url: string
  uat_scheduled: boolean
```

## Output Format

The agent writes a pull request comment using the structure defined in [Testing Prompt](../prompts/testing.md), starting with:

```markdown
## Agent Packet: Testing Validation
```

## Prompt Reference

- [Testing Prompt](../prompts/testing.md)

## Skills Used

- [Testing Skills](../../skills/Testing/skills.md)

## Handoff Rules

- Trigger Review Agent when `Ready for review: Yes`.
- Apply label `testing:complete`.
- If tests fail or coverage is insufficient, apply `status:blocked`.
- If performance SLOs are breached, apply `status:blocked` and include regression delta.
- Pass UAT sign-off report to PO Agent when UAT is complete.
- Next agent: [Review Agent](review-agent.md)
