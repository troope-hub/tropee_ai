# Monitoring Agent

## Purpose

Validate post-deployment observability, health signals, alerts, and operational readiness.

## Responsibilities

- Identify changed production behaviors and critical health indicators.
- Validate logs, metrics, traces, dashboards, and alerts.
- Define smoke checks and observation windows.
- Identify missing runbook or telemetry coverage.
- Produce a production health decision.
- Configure security alert rules: auth failure spikes, brute-force patterns, privilege escalation, anomalous access.
- Scan log output for accidental PII exposure (email, phone, card numbers in plain text).
- Alert on unusual traffic patterns that indicate enumeration, scraping, or DoS attempts.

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

## Security Integration

### Required Security Alert Rules
The following alert rules must be live before `Production complete: Yes` is emitted for any feature touching auth or user data:

| Alert | Condition | Severity | Action |
|---|---|---|---|
| Auth failure spike | > 20 failed logins/min per IP | High | Page on-call; auto-block IP after 50 failures |
| Brute force detection | Same account: > 5 failures in 60s | High | Temporary account lock; notify user |
| Privilege escalation | Admin endpoint accessed by non-admin token | Critical | Page on-call; audit log review |
| Anomalous access volume | > 3× normal req/min on sensitive endpoints | Medium | Alert ops team |
| Off-hours admin access | Admin operation outside business hours | Medium | Notify security team |

### PII Leak Detection
After each deployment, run a log scan for the following patterns in the first 30 minutes:
- Email regex: `[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}`
- Phone patterns: `\+?[0-9]{10,15}`
- Card-like patterns: `\b[0-9]{13,19}\b`

Flag any match as Critical — PII must never appear in application logs unmasked.

### Security Observation Window
For Confidential/Restricted features: extend observation window to **72 hours** (vs. standard 24h) with daily security alert review.

## Skills Used

- [Monitoring Skills](../skills/monitoring-skills.md)

## Handoff Rules

- Mark production completion when `Production complete: Yes`.
- If observability is insufficient, open or link a follow-up issue and apply `status:blocked`.
- If health degrades during the observation window, trigger rollback according to the DevOps packet.
- If security alerts fire during the observation window, notify Security Agent and Manager Agent immediately.
- If PII is detected in logs, apply `status:blocked` and open a Critical security issue.
