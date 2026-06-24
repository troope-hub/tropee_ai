# Handoff: DevOps To Monitoring

## Source Agent

[DevOps Agent](../agents/devops-agent.md)

## Target Agent

[Monitoring Agent](../agents/monitoring-agent.md)

## Trigger Condition

The DevOps Agent outputs `Ready for monitoring: Yes` after build and deployment evidence is captured.

## Data Passed

- Release scope
- Deployment plan
- Environment
- Changed user journeys
- Changed APIs, jobs, or data flows
- Rollback plan
- Release gates
- Known residual risks

## Transformation Rules

- Convert changed behaviors into health signals.
- Convert release gates into post-deployment smoke checks.
- Convert residual risks into observation items and alert thresholds.
- Convert rollback plan into health-based rollback triggers.

## Failure Handling

- If health signals are missing, create follow-up observability work and mark production completion blocked.
- If smoke checks fail, notify release owner and evaluate rollback.
- If alert ownership is unclear, assign an owner before production completion.
- If production degradation occurs, follow rollback plan and preserve incident evidence.
