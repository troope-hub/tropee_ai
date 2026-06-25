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
- Run IaC security scan (Checkov) on Terraform / CloudFormation / Kubernetes manifests — block on High findings.
- Trigger OWASP ZAP DAST baseline scan on staging before promoting to production.
- Request Security Agent pre-deploy clearance for Confidential/Restricted features.
- Validate that production secrets have been rotated on schedule before deployment.

## Claude Configuration

| Parameter | Value |
|---|---|
| Model | `claude-haiku-4-5-20251001` |
| Max input tokens | 6 000 |
| Max output tokens | 1 500 |
| Extended thinking | Disabled |
| Batch eligible | No |

## Caching Strategy

Cache the system prompt and the CI artifact schema definition. Build logs and deployment state are dynamic — do not cache them.

```json
{
  "system": [
    {
      "type": "text",
      "text": "<role definition + constraints from prompts/devops.md>",
      "cache_control": {"type": "ephemeral"}
    }
  ],
  "messages": [
    {
      "role": "user",
      "content": [
        {
          "type": "text",
          "text": "<review_packet + environment configuration schema>",
          "cache_control": {"type": "ephemeral"}
        },
        {
          "type": "text",
          "text": "<dynamic: CI check results, artifact list, migration status>"
        }
      ]
    }
  ]
}
```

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
All three gates must pass before promoting from staging to production:

| Gate | Tool | Block Condition |
|---|---|---|
| Container CVE scan | Trivy / Grype | Any Critical CVE in image |
| IaC security scan | Checkov | Any High/Critical misconfiguration |
| DAST baseline scan | OWASP ZAP | Any High ZAP finding (see [DAST Checklist](../../agents/security_agent/checklists/dast-checklist.md)) |

### Security Agent Pre-Deploy Clearance
For features classified as **Confidential** or **Restricted**, request explicit clearance from Security Agent before promotion. The clearance includes:
- DAST result sign-off
- SBOM scan clean (no new critical CVEs)
- Secrets rotation confirmed

### Secrets Rotation Validation
Before deploying to production:
- Confirm API keys, DB connection strings, and JWT signing secrets are within their rotation window
- Flag any secret older than its defined rotation period as a deployment blocker

### Input Format Extension
```yaml
security_context:
  data_classification: public | internal | confidential | restricted
  container_scan_result: pass | fail | not_applicable
  iac_scan_result: pass | fail | not_applicable
  dast_result: pass | fail | not_applicable
  security_agent_clearance: granted | pending | not_required
  secrets_rotation_check: pass | fail
```

## Skills Used

- [DevOps Skills](../skills/devops-skills.md)

## Handoff Rules

- Trigger Monitoring Agent when `Ready for monitoring: Yes`.
- Apply `devops:complete` when release evidence is captured.
- If deployment is blocked, apply `status:blocked` and document the release gate.
- Block promotion if any security gate (container scan, IaC scan, DAST) returns a Critical/High finding.
- Block promotion if Security Agent clearance is pending for Confidential/Restricted features.
- Next agent: [Monitoring Agent](monitoring-agent.md)
