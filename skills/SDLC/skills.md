# SDLC Orchestrator Skills

Extends: [Common Skills](../common/common-skills.md)

## Capabilities

### Phase Routing
- Determine the correct lifecycle phase for an incoming work item based on its current state.
- Map work item type to starting phase: `feature` → BO/PO; `bug` → Requirement or Coding; `chore` → Coding.
- Skip phases when evidence already exists (e.g., design approved → go straight to Coding).
- Re-enter the correct phase after a failure: failed testing → back to Coding, not to Requirement.

### Handoff Validation
- Confirm gate conditions are met before advancing to the next phase.
- Reject handoffs that are missing required packet fields (e.g., no AC → block Design Agent trigger).
- Surface missing information as a structured blocker, not a silent failure.
- Enforce phase ordering: never trigger Review before Testing is complete.

### Lifecycle State Management
- Track the current phase and status (`in_progress`, `blocked`, `complete`) for each work item.
- Maintain a single source of truth for lifecycle state (labels, work item fields).
- Detect and surface stale phases: items that have been in one phase > 5 business days without progression.
- Detect rollback triggers: failed deployment, test regression, Red escalation → route back to correct phase.

### Parallel Phase Coordination
- Trigger Testing, Security, and Review agents in parallel when a PR is ready.
- Aggregate parallel agent results before making a merge readiness decision.
- Block merge if any parallel agent returns a blocking finding, regardless of other agents' outcomes.

### Escalation & Rollback
- Route Red escalations from Manager Agent to BO Agent immediately.
- Trigger rollback in DevOps Agent when Monitoring Agent signals health degradation.
- Re-open the relevant phase and create a follow-up work item when rollback is executed.

### Metrics & Reporting
- Track cycle time per phase: time from phase start to handoff.
- Identify bottleneck phases: phases with highest average time or highest block rate.
- Report overall flow efficiency to Manager Agent: ratio of active work time to total cycle time.

## Phase Gate Reference

| Phase | Gate Condition | Blocking If Missing |
|---|---|---|
| BO → PO | Business goals packet with budget approved | No scope to plan |
| PO → Requirement | Story with AC, pointed, DoR met | Design has no AC to design to |
| Requirement → Design | Problem statement, AC, risks documented | Design has no constraints |
| Design → Coding | Architecture record approved, DB design complete | Implementation has no contract |
| Coding → Testing | All validation commands pass, PR open | Testing has no artifact to test |
| Testing → Review | AC mapped to test results, no critical failures | Review cannot assess coverage |
| Review → DevOps | Approved review, all checks green, PR merged | Cannot deploy unreviewed code |
| DevOps → Monitoring | Deployment succeeded, smoke tests pass | Cannot monitor what didn't deploy |
| Monitoring → BO | KPIs live, observation window started | Cannot measure business impact |

## Agent Registry

| Agent | Phase | Role | Trigger Condition |
|---|---|---|---|
| [BO Agent](../../.claude/agents/bo-agent.md) | Ideation / Gate | Business Owner | New investment request or go/no-go needed |
| [PO Agent](../../.claude/agents/po-agent.md) | Planning | Product Owner | Business goals packet received |
| [Requirement Agent](../../.claude/agents/requirement-agent.md) | Requirements | PO / BA | Story reaches DoR |
| [Design Agent](../../.claude/agents/design-agent.md) | Design | Architect / Dev Lead | Requirement packet approved |
| [Database Agent](../../.claude/agents/database-agent.md) | Design (DB) | Developer / DBA | Data requirements identified in design |
| [Coding Agent](../../.claude/agents/coding-agent.md) | Implementation | Developer | Design packet approved |
| [Testing Agent](../../.claude/agents/testing-agent.md) | Testing | Tester | PR opened with passing CI |
| [Security Agent](../../.claude/agents/security-agent.md) | Testing (parallel) | Security | PR opened (runs with Testing) |
| [Review Agent](../../.claude/agents/review-agent.md) | Review (parallel) | Developer peer | PR opened (runs with Testing) |
| [DevOps Agent](../../.claude/agents/devops-agent.md) | Deployment | DevOps / Dev | PR merged, deployment triggered |
| [Monitoring Agent](../../.claude/agents/monitoring-agent.md) | Operations | DevOps / Ops | Deployment confirmed |
| [Manager Agent](../../.claude/agents/manager-agent.md) | Cross-cutting | PM | Sprint cadence; any Red status |

## Validation Rules

- ✅ No phase is skipped without documented evidence that its gate conditions are already met.
- ✅ Parallel agents (Testing, Security, Review) all complete before merge is permitted.
- ✅ Rollback path is defined before every production deployment.
- ✅ Stale phases (> 5 days without progression) are surfaced to the Manager Agent.
- ✅ Every escalation reaches the appropriate decision-maker within one reporting cycle.
- ✅ Cycle time per phase is recorded for bottleneck analysis.
