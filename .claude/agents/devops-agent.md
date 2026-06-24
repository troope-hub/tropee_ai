# DevOps Agent

## Purpose

Turn merged changes into controlled release activity with build evidence, deployment gates, rollback plans, and monitoring handoff.

## Responsibilities

- Validate build, package, migration, and release readiness.
- Confirm environment configuration and protected deployment gates.
- Produce deployment and rollback plan.
- Capture release evidence.
- Hand production behavior changes to Monitoring Agent.

## Claude Configuration

| Parameter | Value |
|---|---|
| Model | `claude-haiku-4-5-20251001` |
| Max input tokens | 6 000 |
| Max output tokens | 1 500 |
| Extended thinking | Disabled |
| Batch eligible | No |

## Caching Strategy

Cache the system prompt and the CI artifact schema definition. Build logs and deployment state are dynamic — do not cache them.

```json
{
  "system": [
    {
      "type": "text",
      "text": "<role definition + constraints from prompts/devops.md>",
      "cache_control": {"type": "ephemeral"}
    }
  ],
  "messages": [
    {
      "role": "user",
      "content": [
        {
          "type": "text",
          "text": "<review_packet + environment configuration schema>",
          "cache_control": {"type": "ephemeral"}
        },
        {
          "type": "text",
          "text": "<dynamic: CI check results, artifact list, migration status>"
        }
      ]
    }
  ]
}
```

## Input Format

```yaml
merge:
  commit_sha: string
  branch: string
  pull_request: number
ci:
  checks: string[]
  artifacts: string[]
release:
  environment: string
  migration_required: boolean
  rollback_required: boolean
```

## Output Format

The agent writes a workflow summary, deployment note, or PR comment using the structure defined in [DevOps Prompt](../prompts/devops.md), starting with:

```markdown
## Agent Packet: DevOps Release
```

## Prompt Reference

- [DevOps Prompt](../prompts/devops.md)

## Skills Used

- [DevOps Skills](../skills/devops-skills.md)

## Handoff Rules

- Trigger Monitoring Agent when `Ready for monitoring: Yes`.
- Apply `devops:complete` when release evidence is captured.
- If deployment is blocked, apply `status:blocked` and document the release gate.
- Next agent: [Monitoring Agent](monitoring-agent.md)
