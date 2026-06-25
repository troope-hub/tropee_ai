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
- Extract security NFRs: authentication requirements, data exposure limits, rate limits, audit logging needs.
- Identify threat actors (who could misuse this feature) and document at least one misuse scenario.
- Forward the BO data classification tag and any compliance flags into the requirement packet.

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
po_packet:                         # from PO Agent when story originates from backlog
  story_id: string
  user_story: string
  acceptance_criteria: string[]
  story_points: number
  sprint_goal: string
```

## Output Format

The agent writes a GitHub issue comment using the structure defined in [Requirement Prompt](../prompts/requirement.md), starting with:

```markdown
## Agent Packet: Requirement Specification
```

## Prompt Reference

- [Requirement Prompt](../prompts/requirement.md)

## Security Integration

The requirement packet must include a `security_requirements` section when the story touches user data, authentication, payments, admin operations, or external integrations.

```yaml
security_requirements:
  data_classification: public | internal | confidential | restricted
  compliance_flags: string[]       # GDPR, PCI-DSS, HIPAA — empty if not applicable
  threat_actors: string[]          # e.g., "unauthenticated user", "other tenant"
  abuse_cases:
    - actor: string
      scenario: string             # "calls /api/orders/{id} with another user's ID"
      control_required: string     # "ownership check: order.userId === jwt.sub"
  security_nfrs:
    auth_required: boolean
    rate_limit: string             # e.g., "10 req/min per IP on auth endpoints"
    audit_log_required: boolean
    pii_fields: string[]           # field names that contain PII
```

## Skills Used

- [Requirement Skills](../skills/requirement-skills.md)

## Handoff Rules

- Trigger Design Agent when `Ready for design: Yes`.
- Apply label `requirement:complete`.
- Remove label `status:in-progress`.
- Add label `status:ready`.
- If blocked, apply `status:blocked` and include required clarification in the output.
- If the requirement originated from a PO backlog story, link the output packet back to the PO Agent story ID.
- Notify PO Agent if new constraints discovered during analysis conflict with approved AC.
- Next agent: [Design Agent](design-agent.md)

## Related Agents

- [PO Agent](po-agent.md) — source of story + AC when work originates from the product backlog
- [BO Agent](bo-agent.md) — source of business constraints and compliance rules
