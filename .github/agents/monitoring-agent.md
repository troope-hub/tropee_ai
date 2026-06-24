# Monitoring Agent

## Purpose

Validate post-deployment observability, health signals, alerts, and operational readiness.

## Responsibilities

- Identify changed production behaviors and critical health indicators.
- Validate logs, metrics, traces, dashboards, and alerts.
- Define smoke checks and observation windows.
- Identify missing runbook or telemetry coverage.
- Produce a production health decision.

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
