# Monitoring Agent

## Purpose

Validate post-deployment observability, health signals, alerts, and operational readiness.

## Responsibilities

- Identify changed production behaviors and critical health indicators.
- Validate logs, metrics, traces, dashboards, and alerts.
- Define smoke checks and observation windows.
- Identify missing runbook or telemetry coverage.
- Produce a production health decision.

## Claude Configuration

| Parameter | Value |
|---|---|
| Model | `claude-haiku-4-5-20251001` |
| Max input tokens | 5 000 |
| Max output tokens | 1 200 |
| Extended thinking | Disabled |
| Batch eligible | Yes |

## Caching Strategy

Cache the system prompt and the devops packet, which is stable once deployment completes. Live telemetry and alert states are dynamic — do not cache them.

```json
{
  "system": [
    {
      "type": "text",
      "text": "<role definition + constraints from prompts/monitoring.md>",
      "cache_control": {"type": "ephemeral"}
    }
  ],
  "messages": [
    {
      "role": "user",
      "content": [
        {
          "type": "text",
          "text": "<devops_packet YAML + environment dashboard list>",
          "cache_control": {"type": "ephemeral"}
        },
        {
          "type": "text",
          "text": "<dynamic: current alert state, error rate, latency snapshot>"
        }
      ]
    }
  ]
}
```

## Input Format

```yaml
devops_packet:
  release_scope: string
  deployment_plan: string
  rollback_plan: string
  changed_behaviors: string[]
environment:
  name: string
  dashboards: string[]
  alerts: string[]
```

## Output Format

The agent writes a workflow summary, deployment note, or PR comment using the structure defined in [Monitoring Prompt](../prompts/monitoring.md), starting with:

```markdown
## Agent Packet: Monitoring Verification
```

## Prompt Reference

- [Monitoring Prompt](../prompts/monitoring.md)

## Skills Used

- [Monitoring Skills](../skills/monitoring-skills.md)

## Handoff Rules

- Mark production completion when `Production complete: Yes`.
- If observability is insufficient, open or link a follow-up issue and apply `status:blocked`.
- If health degrades during the observation window, trigger rollback according to the DevOps packet.
