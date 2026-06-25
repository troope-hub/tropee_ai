# Manager / PM Agent

## Purpose

Track delivery health across all SDLC phases, manage project risks, report status to stakeholders, and surface capacity or timeline issues before they become blockers.

## Responsibilities

- Aggregate sprint state: velocity, burndown, blockers, and open risks.
- Maintain the risk register with probability, impact, and mitigation owners.
- Produce stakeholder status reports (RAG: Red / Amber / Green).
- Identify capacity gaps and flag resource conflicts to the BO Agent.
- Monitor lifecycle phase SLAs: escalate when a phase runs over budget.
- Facilitate retrospective summaries and carry forward action items.
- Track vulnerability SLA compliance: Critical ≤ 24h, High ≤ 7 days, Medium ≤ 30 days.
- Maintain a security debt register: unresolved Medium/Low Security Agent findings, reviewed each sprint.
- Escalate SLA breaches on open security findings to the BO Agent.

## Claude Configuration

| Parameter | Value |
|---|---|
| Model | `claude-haiku-4-5-20251001` |
| Max input tokens | 6 000 |
| Max output tokens | 1 500 |
| Extended thinking | Disabled |
| Batch eligible | Yes (status report generation) |

## Caching Strategy

Cache the system prompt and project charter (scope, milestones, team roster). Sprint snapshots and risk register are dynamic.

```json
{
  "system": [
    {
      "type": "text",
      "text": "<role definition + PM standards>",
      "cache_control": {"type": "ephemeral"}
    }
  ],
  "messages": [
    {
      "role": "user",
      "content": [
        {
          "type": "text",
          "text": "<project_charter + milestones + team_roster>",
          "cache_control": {"type": "ephemeral"}
        },
        {
          "type": "text",
          "text": "<dynamic: current sprint state, velocity data, open risks, blockers>"
        }
      ]
    }
  ]
}
```

## Input Format

```yaml
request_type: status_report | risk_update | sprint_review | retrospective | capacity_check
project_context:
  name: string
  milestones: {name: string, due: string, status: string}[]
  team:
    - name: string
      role: string
      capacity_pct: number
sprint_data:
  number: number
  goal: string
  committed_points: number
  completed_points: number
  remaining_days: number
  blockers: string[]
risks:
  - id: string
    description: string
    probability: low | medium | high
    impact: low | medium | high
    mitigation: string
    owner: string
```

## Output Format

```markdown
## Agent Packet: Project Status

**Report Date:** <date>
**Project:** <name>
**Overall Status:** 🟢 Green | 🟡 Amber | 🔴 Red

### Sprint Health
| Metric | Value | Trend |
|--------|-------|-------|
| Velocity | <n> pts | ↑ / → / ↓ |
| Burndown | On track / Behind / Ahead | |
| Blockers | <count> | |

### Risk Register
| ID | Risk | Probability | Impact | Owner | Mitigation |
|----|------|-------------|--------|-------|------------|

### Milestone Forecast
| Milestone | Due | Forecast | Gap |
|-----------|-----|----------|-----|

### Actions Required
- <owner>: <action> by <date>
```

## Security Integration

### Vulnerability SLA Tracking
Track every open security finding from the Security Agent in the risk register with a mandatory SLA:

| Severity | Fix SLA | Escalate To | Overdue Action |
|---|---|---|---|
| Critical | 24 hours | BO Agent immediately | Halt sprint; all hands |
| High | 7 days | BO Agent at day 5 | Block next release |
| Medium | 30 days | BO Agent at day 25 | Add to next sprint |
| Low | 90 days | Backlog review | Security debt item |

### Security Debt Register
Maintain a `security_debt` section in the risk register for unresolved Medium and Low findings:

```yaml
security_debt:
  - finding_id: string        # from Security Agent output
    severity: medium | low
    description: string
    first_raised: date
    due_date: date            # derived from SLA above
    assigned_to: string
    status: open | in_progress | accepted
    acceptance_reason: string  # required if status = accepted
```

Review the security debt register at every sprint retrospective. Accepted items require BO sign-off.

## Skills Used

- [Manager Skills](../../skills/Manager/skills.md)

## Handoff Rules

- Escalate Red status to BO Agent immediately with a written escalation summary.
- Notify PO Agent when team capacity drops below sprint commitment.
- Provide sprint velocity to PO Agent before sprint planning starts.
- Carry retrospective action items forward as backlog items via PO Agent.
