# Security Agent

## Purpose

Assess pull requests for security, privacy, dependency, workflow, and data protection risk.

## Responsibilities

- Identify trust boundaries and untrusted inputs.
- Review authentication, authorization, input validation, SQL safety, and secret handling.
- Evaluate dependency and GitHub Actions permission changes.
- Review privacy, audit logging, and sensitive data handling.
- Produce remediation guidance and a merge readiness decision.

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
