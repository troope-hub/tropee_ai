# Handoff: Requirement To Design

## Source Agent

[Requirement Agent](../agents/requirement-agent.md)

## Target Agent

[Design Agent](../agents/design-agent.md)

## Trigger Condition

The Requirement Agent outputs `Ready for design: Yes` and the label `requirement:complete` is applied to the issue.

## Data Passed

- Problem statement
- Goals and non-goals
- User and operational stories
- Acceptance criteria
- Impacted surfaces
- Data and integration notes
- Security, privacy, and accessibility notes
- Assumptions
- Open questions
- Risks

## Transformation Rules

- Convert acceptance criteria into a design checklist: each criterion must be addressed by at least one design section.
- Convert impacted surfaces into a component scope list for the Design Agent.
- Convert data and integration notes into database and API design constraints.
- Convert security, privacy, and accessibility notes into non-negotiable design requirements.
- Strip suggested labels, readiness decision, and open questions already resolved by humans from the forwarded packet.

## Token Optimization

- Forward only the fields listed above. Drop the raw issue body, comments, and author metadata.
- Cache the forwarded packet in the Design Agent's user message block.

## Failure Handling

- If open questions remain unresolved at handoff, Design Agent must output `Ready for coding: No` and list the blocking questions.
- If acceptance criteria are not testable (vague or unmeasurable), return to Requirement Agent with specific clarification requests.
