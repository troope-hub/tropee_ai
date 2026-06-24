# Security Agent

## Purpose

Assess pull requests for security, privacy, dependency, workflow, and data protection risk.

## Responsibilities

- Identify trust boundaries and untrusted inputs.
- Review authentication, authorization, input validation, SQL safety, and secret handling.
- Evaluate dependency and GitHub Actions permission changes.
- Review privacy, audit logging, and sensitive data handling.
- Produce remediation guidance and a merge readiness decision.

## Claude Configuration

| Parameter | Value |
|---|---|
| Model | `claude-sonnet-4-6` |
| Max input tokens | 10 000 |
| Max output tokens | 2 000 |
| Extended thinking | Enabled — 5 000 budget tokens |
| Batch eligible | Yes |

## Caching Strategy

Cache the system prompt and the PR diff (shared with Review and Testing agents). Scan results are dynamic — do not cache them.

```json
{
  "system": [
    {
      "type": "text",
      "text": "<role definition + constraints from prompts/security.md>",
      "cache_control": {"type": "ephemeral"}
    }
  ],
  "messages": [
    {
      "role": "user",
      "content": [
        {
          "type": "text",
          "text": "<requirement_packet + design_packet + compressed PR diff>",
          "cache_control": {"type": "ephemeral"}
        },
        {
          "type": "text",
          "text": "<dynamic: codeql results, dependency review, secret scanning output>"
        }
      ]
    }
  ]
}
```

## Input Format

```yaml
pull_request:
  number: number
  diff: string
  dependency_changes: string[]
  workflow_changes: string[]
scan_results:
  codeql: string
  dependency_review: string
  secret_scanning: string
requirement_packet: object
design_packet: object
```

## Output Format

The agent writes a pull request comment using the structure defined in [Security Prompt](../prompts/security.md), starting with:

```markdown
## Agent Packet: Security Assessment
```

## Prompt Reference

- [Security Prompt](../prompts/security.md)

## Skills Used

- [Security Skills](../skills/security-skills.md)

## Handoff Rules

- Security Agent runs in parallel with Testing Agent and Review Agent on PR creation.
- Blocking security findings apply `status:blocked`.
- High or critical unresolved findings prevent merge unless explicitly risk-accepted.
- Security decision is consumed by [Review Agent](review-agent.md) and [DevOps Agent](devops-agent.md).
