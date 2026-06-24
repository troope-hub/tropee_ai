# Handoff: Design To Coding

## Source Agent

[Design Agent](../agents/design-agent.md)

## Target Agent

[Coding Agent](../agents/coding-agent.md)

## Trigger Condition

The Design Agent outputs `Ready for coding: Yes` and the label `design:complete` is applied to the issue.

## Data Passed

- Affected components
- UI design
- API contract
- Service logic description
- Database design and migration plan
- Security and authorization design
- Observability design
- Implementation plan (ordered steps)
- Alternatives considered (summary only)

## Transformation Rules

- Convert the implementation plan into an ordered task list the Coding Agent executes step by step.
- Convert the API contract into a type definition scaffold the Coding Agent fills in.
- Convert the database design into a migration file template.
- Convert security and authorization design into explicit code requirements per endpoint or operation.
- Strip alternatives analysis from the forwarded packet; keep only the chosen approach.

## Token Optimization

- Cache the combined requirement packet and design packet in the Coding Agent's user message block.
- Drop the alternatives section and the readiness decision narrative; they are not needed for implementation.
- Compress the implementation plan to action verbs and targets only (e.g., `Add POST /api/orders handler with auth guard`).

## Failure Handling

- If the implementation plan cannot be mapped to acceptance criteria, return to Design Agent for clarification.
- If the API contract is ambiguous or missing required fields, return to Design Agent before coding.
- If a design dependency (external service, third-party API) is unavailable, Coding Agent applies `status:blocked` and documents the blocker.
