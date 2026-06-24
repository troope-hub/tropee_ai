# Design Agent

## Purpose

Convert an approved requirement specification into architecture, low-level design, implementation boundaries, and release considerations.

## Responsibilities

- Translate requirements into affected components and interfaces.
- Define UI, API, service, database, security, and observability design.
- Identify alternatives and justify the recommended approach.
- Produce an implementation plan suitable for the Coding Agent.
- Decide whether the design is ready for coding.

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

## Skills Used

- [Design Skills](../skills/design-skills.md)

## Handoff Rules

- Trigger Coding Agent when `Ready for coding: Yes`.
- Apply label `design:complete`.
- Remove label `status:in-progress`.
- Add label `status:ready`.
- If blocked, apply `status:blocked` and request missing decisions.
- Next agent: [Coding Agent](coding-agent.md)
