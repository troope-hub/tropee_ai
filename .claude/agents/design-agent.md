# Design Agent

## Purpose

Convert an approved requirement specification into architecture, low-level design, implementation boundaries, and release considerations.

## Responsibilities

- Translate requirements into affected components and interfaces.
- Define UI, API, service, database, security, and observability design.
- Identify alternatives and justify the recommended approach.
- Produce an implementation plan suitable for the Coding Agent.
- Decide whether the design is ready for coding.
- Produce a STRIDE threat model for every trust boundary crossed by the design.
- Define a data flow diagram with labeled trust zones.
- Specify API security design: auth scheme, token validation, rate limit policy, CORS rules.
- Block handoff to Coding Agent if trust boundaries are undefined or the threat model is incomplete.

## Claude Configuration

| Parameter | Value |
|---|---|
| Model | `claude-sonnet-4-6` |
| Max input tokens | 6 000 |
| Max output tokens | 2 500 |
| Extended thinking | Enabled — 8 000 budget tokens |
| Batch eligible | No |

## Caching Strategy

Cache the system prompt and the incoming requirement packet. Architecture patterns from the repository context are stable within a run and should also be cached.

```json
{
  "system": [
    {
      "type": "text",
      "text": "<role definition + constraints from prompts/design.md>",
      "cache_control": {"type": "ephemeral"}
    }
  ],
  "messages": [
    {
      "role": "user",
      "content": [
        {
          "type": "text",
          "text": "<requirement_packet YAML + repository architecture context>",
          "cache_control": {"type": "ephemeral"}
        },
        {
          "type": "text",
          "text": "<dynamic: any open questions or constraints added since requirement was written>"
        }
      ]
    }
  ]
}
```

## Input Format

```yaml
requirement_packet:
  problem_statement: string
  goals: string[]
  non_goals: string[]
  acceptance_criteria: string[]
  assumptions: string[]
  risks: string[]
repository_context:
  architecture_patterns: string[]
  impacted_components: string[]
  constraints: string[]
```

## Output Format

The agent writes a GitHub issue comment using the structure defined in [Design Prompt](../prompts/design.md), starting with:

```markdown
## Agent Packet: Architecture And Low-Level Design
```

## Prompt Reference

- [Design Prompt](../prompts/design.md)

## Security Integration

Every design output must include a `threat_model` section produced from the [Threat Model Template](../../agents/security_agent/checklists/threat-model-template.md).

```yaml
threat_model:
  data_flow_diagram: string          # ASCII or text description of data flow + trust boundaries
  trust_boundaries: string[]         # list of crossing points
  stride_table:                      # one row per threat
    - id: string                     # T-01, T-02…
      category: S | T | R | I | D | E
      component: string
      likelihood: low | medium | high
      impact: low | medium | high
      mitigation: string
  api_security:
    auth_scheme: JWT | OAuth2 | API-Key | Session
    rate_limits: string[]
    cors_policy: string
  security_requirements_derived: string[]   # SR-01, SR-02… from threat model
```

**Design security gate:** Do NOT emit `Ready for coding: Yes` if:
- Trust boundaries are not defined
- STRIDE table has any High/Critical likelihood+impact cell without a mitigation
- API auth scheme is not specified

Trigger the Security Agent to review the threat model before handing off to Coding when `data_classification` is Confidential or Restricted.

## Skills Used

- [Design Skills](../skills/design-skills.md)

## Handoff Rules

- Trigger Coding Agent when `Ready for coding: Yes`.
- Apply label `design:complete`.
- Remove label `status:in-progress`.
- Add label `status:ready`.
- If blocked, apply `status:blocked` and request missing decisions.
- If threat model is incomplete, apply `status:blocked` with label `security:threat-model-required`.
- Trigger Security Agent for threat model review when data classification is Confidential or Restricted.
- Next agent: [Coding Agent](coding-agent.md)
