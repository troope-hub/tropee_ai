# Handoff: Requirement To Design

## Source Agent

[Requirement Agent](../agents/requirement-agent.md)

## Target Agent

[Design Agent](../agents/design-agent.md)

## Trigger Condition

The Requirement Agent outputs `Ready for design: Yes` and the issue receives label `requirement:complete`.

## Data Passed

- Problem statement
- Goals and non-goals
- User and operational stories
- Acceptance criteria
- Impacted surfaces
- Data and integration notes
- Security, privacy, and accessibility notes
- Assumptions
- Open questions and resolved answers
- Risks

## Transformation Rules

- Convert acceptance criteria into quality attributes and design constraints.
- Convert impacted surfaces into affected components.
- Convert data and integration notes into API, schema, and dependency design tasks.
- Convert risks into alternatives, mitigations, and rollout considerations.
- Preserve open questions that block architecture decisions.

## Failure Handling

- If acceptance criteria are not testable, return to Requirement Agent with `status:blocked`.
- If goals conflict, request product owner clarification.
- If dependencies lack owners, add an explicit dependency risk and block design readiness.
- If security or data handling is ambiguous, require clarification before design completion.
