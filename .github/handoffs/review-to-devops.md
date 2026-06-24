# Handoff: Review To DevOps

## Source Agent

[Review Agent](../agents/review-agent.md)

## Target Agent

[DevOps Agent](../agents/devops-agent.md)

## Trigger Condition

The pull request is approved, required checks pass, blocking security findings are resolved or risk-accepted, and the pull request is merged.

## Data Passed

- Pull request summary
- Merge commit SHA
- Test and security evidence
- Deployment notes from PR template
- Migration requirements
- Configuration changes
- Rollback notes
- Known residual risks

## Transformation Rules

- Convert deployment notes into release plan.
- Convert migration requirements into deployment sequencing.
- Convert residual risks into release gates or post-deployment watch items.
- Convert rollback notes into operational rollback steps.

## Failure Handling

- If required checks failed before merge, block deployment and open a corrective issue.
- If deployment notes are incomplete, DevOps Agent creates a blocked release packet.
- If migration risk is unresolved, require release owner approval before deployment.
- If rollback is impossible, require explicit production risk acceptance.
