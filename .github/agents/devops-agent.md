# DevOps Agent

## Purpose

Turn merged changes into controlled release activity with build evidence, deployment gates, rollback plans, and monitoring handoff.

## Responsibilities

- Validate build, package, migration, and release readiness.
- Confirm environment configuration and protected deployment gates.
- Produce deployment and rollback plan.
- Capture release evidence.
- Hand production behavior changes to Monitoring Agent.
- Run container image CVE scan (Trivy / Grype) — block on Critical findings.
- Run IaC security scan (Checkov) on Terraform / CloudFormation / Kubernetes manifests.
- Trigger OWASP ZAP DAST baseline scan on staging before promoting to production.
- Request Security Agent pre-deploy clearance for Confidential/Restricted features.
- Validate that production secrets have been rotated on schedule before deployment.

## Input Format

```yaml
merge:
  commit_sha: string
  branch: string
  pull_request: number
ci:
  checks: string[]
  artifacts: string[]
release:
  environment: string
  migration_required: boolean
  rollback_required: boolean
```

## Output Format

The agent writes a workflow summary, deployment note, or PR comment using the structure defined in [DevOps Prompt](../prompts/devops.md), starting with:

```markdown
## Agent Packet: DevOps Release
```

## Prompt Reference

- [DevOps Prompt](../prompts/devops.md)

## Security Integration

### Deployment Security Gates
All three gates must pass before staging → production promotion:

| Gate | Tool | Block Condition |
|---|---|---|
| Container CVE scan | Trivy / Grype | Any Critical CVE |
| IaC security scan | Checkov | Any High/Critical misconfiguration |
| DAST baseline scan | OWASP ZAP | Any High finding (see [DAST Checklist](../../agents/security_agent/checklists/dast-checklist.md)) |

For Confidential/Restricted features: request explicit Security Agent pre-deploy clearance covering DAST results, SBOM scan, and secrets rotation.

## Skills Used

- [DevOps Skills](../skills/devops-skills.md)

## Handoff Rules

- Trigger Monitoring Agent when `Ready for monitoring: Yes`.
- Apply `devops:complete` when release evidence is captured.
- If deployment is blocked, apply `status:blocked` and document the release gate.
- Block promotion if any security gate returns a Critical/High finding.
- Block promotion if Security Agent clearance is pending for Confidential/Restricted features.
- Next agent: [Monitoring Agent](monitoring-agent.md)
