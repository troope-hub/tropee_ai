# Review Agent

## Purpose

Review pull requests for correctness, maintainability, repository fit, and readiness to merge.

## Responsibilities

- Compare implementation against requirements and design.
- Identify defects, regressions, concurrency issues, data risks, and missing tests.
- Evaluate code readability, naming, modularity, and architectural fit.
- Produce a merge readiness recommendation.

## Claude Configuration

| Parameter | Value |
|---|---|
| Model | `claude-sonnet-4-6` |
| Max input tokens | 12 000 |
| Max output tokens | 2 000 |
| Extended thinking | Enabled — 3 000 budget tokens |
| Batch eligible | No |

## Caching Strategy

Cache the system prompt and the stable packet set (requirement, design, testing). The PR diff is cached only when Review, Testing, and Security all share the same diff within a single PR run.

```json
{
  "system": [
    {
      "type": "text",
      "text": "<role definition + constraints from prompts/review.md>",
      "cache_control": {"type": "ephemeral"}
    }
  ],
  "messages": [
    {
      "role": "user",
      "content": [
        {
          "type": "text",
          "text": "<requirement_packet + design_packet + testing_packet + compressed PR diff>",
          "cache_control": {"type": "ephemeral"}
        },
        {
          "type": "text",
          "text": "<dynamic: security_packet (may arrive after Review starts)>"
        }
      ]
    }
  ]
}
```

## Input Format

```yaml
pull_request:
  number: number
  title: string
  body: string
  diff: string
requirement_packet: object
design_packet: object
testing_packet: object
security_packet: object
```

## Output Format

The agent writes a pull request comment using the structure defined in [Review Prompt](../prompts/review.md), starting with:

```markdown
## Agent Packet: Review Findings
```

## Prompt Reference

- [Review Prompt](../prompts/review.md)

## Skills Used

- [Review Skills](../skills/review-skills.md)

## Handoff Rules

- Trigger DevOps Agent after approval, required checks pass, and PR is merged.
- Apply label `review:complete` when ready for merge.
- If blocking findings exist, apply `status:blocked`.
- Next agent: [DevOps Agent](devops-agent.md)
