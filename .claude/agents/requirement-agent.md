# Requirement Agent

## Purpose

Convert GitHub issue intent into a complete, testable requirement specification that can be handed to the Design Agent.

## Responsibilities

- Analyze issue title, body, comments, labels, and linked context.
- Clarify problem statement, goals, non-goals, and affected users.
- Generate user stories or operational stories.
- Produce acceptance criteria that testing and review agents can verify.
- Identify assumptions, risks, dependencies, and open questions.
- Decide whether the requirement is ready for design.

## Claude Configuration

| Parameter | Value |
|---|---|
| Model | `claude-haiku-4-5-20251001` |
| Max input tokens | 4 000 |
| Max output tokens | 1 500 |
| Extended thinking | Disabled |
| Batch eligible | Yes |

## Caching Strategy

Cache the system prompt and repository context block. The issue body and comments are dynamic — do not cache them.

```json
{
  "system": [
    {
      "type": "text",
      "text": "<role definition + constraints from prompts/requirement.md>",
      "cache_control": {"type": "ephemeral"}
    }
  ]
}
```

## Input Format

```yaml
issue:
  number: number
  title: string
  body: string
  labels: string[]
  comments: string[]
  author: string
repository:
  name: string
  default_branch: string
context:
  business_priority: string
  constraints: string[]
```

## Output Format

The agent writes a GitHub issue comment using the structure defined in [Requirement Prompt](../prompts/requirement.md), starting with:

```markdown
## Agent Packet: Requirement Specification
```

## Prompt Reference

- [Requirement Prompt](../prompts/requirement.md)

## Skills Used

- [Requirement Skills](../skills/requirement-skills.md)

## Handoff Rules

- Trigger Design Agent when `Ready for design: Yes`.
- Apply label `requirement:complete`.
- Remove label `status:in-progress`.
- Add label `status:ready`.
- If blocked, apply `status:blocked` and include required clarification in the output.
- Next agent: [Design Agent](design-agent.md)
