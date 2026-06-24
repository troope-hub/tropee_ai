# DevOps Agent

## Purpose

Turn merged changes into controlled release activity with build evidence, deployment gates, rollback plans, and monitoring handoff.

## Responsibilities

- Validate build, package, migration, and release readiness.
- Confirm environment configuration and protected deployment gates.
- Produce deployment and rollback plan.
- Capture release evidence.
- Hand production behavior changes to Monitoring Agent.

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

## Skills Used

- [DevOps Skills](../skills/devops-skills.md)

## Handoff Rules

- Trigger Monitoring Agent when `Ready for monitoring: Yes`.
- Apply `devops:complete` when release evidence is captured.
- If deployment is blocked, apply `status:blocked` and document the release gate.
- Next agent: [Monitoring Agent](monitoring-agent.md)
