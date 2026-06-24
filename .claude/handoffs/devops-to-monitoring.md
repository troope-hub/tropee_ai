# Handoff: DevOps To Monitoring

## Source Agent

[DevOps Agent](../agents/devops-agent.md)

## Target Agent

[Monitoring Agent](../agents/monitoring-agent.md)

## Trigger Condition

The DevOps Agent outputs `Ready for monitoring: Yes` and deployment to the target environment is confirmed.

## Data Passed

- Release scope (what changed)
- Deployment plan (ordered steps executed)
- Rollback plan (ordered steps and trigger conditions)
- Changed production behaviors (explicit list)
- Environment name
- Dashboard URLs
- Alert names configured for this environment
- Deployment timestamp

## Transformation Rules

- Convert changed production behaviors into an observable signal checklist for the Monitoring Agent.
- Convert the rollback plan into a conditional trigger the Monitoring Agent references when health degrades.
- Convert dashboard URLs into the observation surface the Monitoring Agent checks.
- Strip deployment plan execution details not relevant to post-deployment health evaluation.

## Token Optimization

- Cache the DevOps packet (release scope, rollback plan, changed behaviors, environment) in the Monitoring Agent's user message block.
- Live telemetry (alert state, error rate, latency) is always dynamic; never cache it.
- Monitoring Agent is Batch API eligible; submit asynchronously and collect results after the observation window.

## Failure Handling

- If the changed behaviors list is empty, Monitoring Agent flags a missing telemetry scope and requests the DevOps Agent to re-run with an explicit behavior list.
- If dashboards or alert names are unavailable, Monitoring Agent documents the missing observability surface as a blocking gap.
- If health degrades during the observation window, Monitoring Agent triggers rollback using the rollback plan from this packet and opens an incident.
- If the Monitoring Agent is batch-submitted and times out, re-submit synchronously and reduce the observation window to the minimum viable check set.
