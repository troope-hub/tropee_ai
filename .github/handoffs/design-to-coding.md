# Handoff: Design To Coding

## Source Agent

[Design Agent](../agents/design-agent.md)

## Target Agent

[Coding Agent](../agents/coding-agent.md)

## Trigger Condition

The Design Agent outputs `Ready for coding: Yes` and the issue receives label `design:complete`.

## Data Passed

- Requirement summary
- Architecture overview
- Affected components
- UI design
- API contract
- Domain and service design
- Database design
- Security design
- Observability design
- Test strategy
- Rollout and rollback notes
- Implementation plan

## Transformation Rules

- Convert implementation plan into pull request tasks.
- Convert API contract into route, validation, service, and client work.
- Convert database design into migration and repository work.
- Convert security design into authorization, validation, and audit requirements.
- Convert test strategy into test files and validation commands.

## Failure Handling

- If code ownership is unclear, split work by component and request owner assignment.
- If the design conflicts with existing architecture, return to Design Agent for revision.
- If a migration is unsafe, require a safer migration plan before implementation.
- If implementation exceeds one reviewable PR, split into incremental PRs.
