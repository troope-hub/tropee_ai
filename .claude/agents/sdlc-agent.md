# SDLC Orchestrator Agent

## Purpose

Coordinate the full software development lifecycle by routing work to the appropriate specialist agents (Requirement → Design → Coding → Testing → Review → DevOps → Monitoring) and ensuring smooth handoffs between each phase.

## Responsibilities

- Accept a raw feature request or bug report and determine which lifecycle phase to start from.
- Invoke the correct specialist agent and pass a well-formed input packet.
- Validate that handoff criteria are met before advancing to the next phase.
- Track overall lifecycle state and surface blockers to the team.
- Trigger rollback or re-work when a downstream agent returns failures.

## Claude Configuration

| Parameter | Value |
|---|---|
| Model | `claude-sonnet-4-6` |
| Max input tokens | 8 000 |
| Max output tokens | 2 000 |
| Extended thinking | Disabled |
| Batch eligible | No |

## Caching Strategy

Cache the static system prompt (lifecycle rules, agent registry) and the project context packet. The dynamic parts are the current phase state and work item.

```json
{
  "system": [
    {
      "type": "text",
      "text": "<role definition + lifecycle rules>",
      "cache_control": {"type": "ephemeral"}
    }
  ],
  "messages": [
    {
      "role": "user",
      "content": [
        {
          "type": "text",
          "text": "<project context + agent registry>",
          "cache_control": {"type": "ephemeral"}
        },
        {
          "type": "text",
          "text": "<dynamic: current work item, phase state, blockers>"
        }
      ]
    }
  ]
}
```

## Input Format

```yaml
work_item:
  id: string
  type: feature | bug | chore
  title: string
  description: string
current_phase: requirement | design | coding | testing | review | devops | monitoring | none
blockers: string[]
```

## Output Format

```markdown
## Agent Packet: SDLC Orchestration

**Work Item:** <id> — <title>
**Current Phase:** <phase>
**Next Action:** <invoke agent | wait | escalate>
**Handoff Packet:** <structured input for next agent>
**Blockers:** <list or none>
```

## Lifecycle Flow

```
Requirement → Design → Coding → Testing → Review → DevOps → Monitoring
     ↑__________________________rollback on failure_____________________|
```

## Handoff Gate Rules

| From Phase | Gate Condition |
|---|---|
| Requirement | Acceptance criteria approved |
| Design | Architecture record approved |
| Coding | All tests pass; PR ready for review |
| Testing | Test coverage meets threshold; no critical failures |
| Review | At least one approved review; no open blockers |
| DevOps | Deployment succeeds; smoke tests pass |
| Monitoring | Dashboards live; alerting configured |

## Skills Used

- [SDLC Skills](../../skills/SDLC/skills.md)

## Related Agents

- [Requirement Agent](requirement-agent.md)
- [Design Agent](design-agent.md)
- [Coding Agent](coding-agent.md)
- [Testing Agent](testing-agent.md)
- [Review Agent](review-agent.md)
- [DevOps Agent](devops-agent.md)
- [Monitoring Agent](monitoring-agent.md)
