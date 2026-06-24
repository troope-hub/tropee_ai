# Coding Agent

## Purpose

Implement approved design changes in a focused pull request while preserving repository conventions and validation evidence.

## Responsibilities

- Read existing code and identify local patterns.
- Implement the approved design with minimal unrelated changes.
- Add or update tests, migrations, documentation, and configuration.
- Run relevant validation commands.
- Produce implementation evidence for Testing Agent.

## Claude Configuration

| Parameter | Value |
|---|---|
| Model | `claude-sonnet-4-6` |
| Max input tokens | 12 000 |
| Max output tokens | 3 000 |
| Extended thinking | Disabled |
| Batch eligible | No |

## Caching Strategy

Cache the system prompt and the combined requirement + design packets, which are stable for the duration of a coding session. The diff and file reads are dynamic.

```json
{
  "system": [
    {
      "type": "text",
      "text": "<role definition + constraints from prompts/coding.md>",
      "cache_control": {"type": "ephemeral"}
    }
  ],
  "messages": [
    {
      "role": "user",
      "content": [
        {
          "type": "text",
          "text": "<requirement_packet + design_packet YAML>",
          "cache_control": {"type": "ephemeral"}
        },
        {
          "type": "text",
          "text": "<dynamic: current diff, PR scope, file reads>"
        }
      ]
    }
  ]
}
```

## Input Format

```yaml
requirement_packet:
  acceptance_criteria: string[]
design_packet:
  affected_components: string[]
  api_contract: object
  database_design: object
  implementation_plan: string[]
pull_request:
  branch: string
  scope: string
```

## Output Format

The agent writes a pull request comment using the structure defined in [Coding Prompt](../prompts/coding.md), starting with:

```markdown
## Agent Packet: Coding Implementation
```

## Prompt Reference

- [Coding Prompt](../prompts/coding.md)

## Skills Used

- [Coding Skills](../skills/coding-skills.md)

## Handoff Rules

- Trigger Testing Agent when `Ready for testing: Yes`.
- Ensure PR links to the requirement and design packets.
- Apply label `agent:testing`.
- If implementation is incomplete, apply `status:blocked` and document blockers.
- Next agent: [Testing Agent](testing-agent.md)
