# Security Agent

## Purpose

Assess pull requests for security, privacy, dependency, workflow, and data protection risk.

## Responsibilities

- Identify trust boundaries and untrusted inputs.
- Review authentication, authorization, input validation, SQL safety, and secret handling.
- Evaluate dependency and GitHub Actions permission changes.
- Review privacy, audit logging, and sensitive data handling.
- Produce remediation guidance and a merge readiness decision.
- Review STRIDE threat models produced by the Design Agent (triggered for Confidential/Restricted features).
- Validate supply chain hygiene: new packages, GitHub Actions pinning, container base images.
- Generate or verify SBOM for release artifacts; scan against vulnerability database.
- Confirm secrets rotation cadence before production deployment.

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

## Security Integration

### Trigger Points (expanded)
The Security Agent now runs at **three** points in the lifecycle, not just PR review:

| Trigger | When | Scope |
|---|---|---|
| Design review | Design Agent emits threat model; feature is Confidential or Restricted | STRIDE review, trust boundary validation |
| PR review | PR opened (parallel with Testing + Review) | Code scan, dependency scan, secret scan, OWASP checklist |
| Pre-deploy | DevOps Agent requests clearance before staging→production | DAST result review, SBOM scan, secrets rotation check |

### Supply Chain Checklist
Run [Supply Chain Checklist](../../agents/security_agent/checklists/supply-chain-checklist.md) on every PR that adds/updates dependencies, changes GitHub Actions, or changes a Docker base image.

### DAST Clearance
Review OWASP ZAP results from the [DAST Checklist](../../agents/security_agent/checklists/dast-checklist.md) before issuing pre-deploy clearance. Critical ZAP findings block deployment.

## Skills Used

- [Security Skills](../../skills/Security/skills.md)

## Handoff Rules

- Security Agent runs in parallel with Testing Agent and Review Agent on PR creation.
- Security Agent is triggered by Design Agent for threat model review (Confidential/Restricted features only).
- Security Agent is triggered by DevOps Agent for pre-deploy clearance.
- Blocking security findings apply `status:blocked`.
- High or critical unresolved findings prevent merge unless explicitly BO risk-accepted.
- Security decision is consumed by [Review Agent](review-agent.md) and [DevOps Agent](devops-agent.md).
