# Handoff: Review To DevOps

## Source Agent

[Review Agent](../agents/review-agent.md)

## Target Agent

[DevOps Agent](../agents/devops-agent.md)

## Trigger Condition

The Review Agent outputs `Ready for merge: Yes`, required CI checks pass, all blocking findings are resolved, and the PR is merged to the default branch.

## Data Passed

- Merge commit SHA
- PR number
- Branch name
- Merge readiness decision
- Blocking findings resolved count
- Security packet merge decision (from Security Agent)

## Transformation Rules

- Convert the merge commit SHA into the deployment target for the DevOps Agent.
- Convert the blocking findings resolved count into a release gate confirmation.
- Convert the security packet merge decision into a deployment pre-condition check.
- Strip the full findings table from the forwarded packet; pass only the final decision fields.

## Token Optimization

- DevOps Agent only needs the merge commit SHA, PR number, and merge decision.
- Cache the environment configuration schema in the DevOps Agent's system message.
- Do not forward the full review or security packets; they are not needed for deployment gating.

## Failure Handling

- If CI required checks are not all passing at merge time, DevOps Agent blocks deployment and documents the failing checks.
- If the security packet shows unresolved critical or high findings at merge time, DevOps Agent blocks deployment.
- If the merge commit SHA cannot be verified in the target branch, DevOps Agent applies `status:blocked` and requests manual verification.
