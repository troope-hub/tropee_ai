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
- Alert on unusual traffic patterns indicating enumeration, scraping, or DoS attempts.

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
These alert rules must be live before `Production complete: Yes` for any feature touching auth or user data:

| Alert | Condition | Severity |
|---|---|---|
| Auth failure spike | > 20 failed logins/min per IP | High |
| Brute force | > 5 failures/60s on same account | High |
| Privilege escalation | Admin endpoint accessed by non-admin | Critical |
| Anomalous volume | > 3× baseline req/min on sensitive endpoints | Medium |
| Off-hours admin access | Admin operation outside business hours | Medium |

### PII Leak Detection
Scan logs for email/phone/card patterns in the first 30 minutes post-deployment. Any match = Critical security issue; apply `status:blocked`.

### Security Observation Window
Confidential/Restricted features: extend to **72-hour** observation window with daily security alert review.

## Skills Used

- [Monitoring Skills](../skills/monitoring-skills.md)

## Handoff Rules

- Mark production completion when `Production complete: Yes`.
- If observability is insufficient, open or link a follow-up issue and apply `status:blocked`.
- If health degrades during the observation window, trigger rollback according to the DevOps packet.
- If security alerts fire during observation, notify Security Agent and Manager Agent immediately.
- If PII is detected in logs, apply `status:blocked` and open a Critical security issue.
