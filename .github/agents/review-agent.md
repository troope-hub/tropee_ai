# Review Agent

## Purpose

Review pull requests for correctness, maintainability, repository fit, and readiness to merge.

## Responsibilities

- Compare implementation against requirements and design.
- Identify defects, regressions, concurrency issues, data risks, and missing tests.
- Evaluate code readability, naming, modularity, and architectural fit.
- Produce a merge readiness recommendation.

## Input Format

```yaml
pull_request:
  number: number
  title: string
  body: string
  diff: string
requirement_packet: object
design_packet: object
testing_packet: object
security_packet: object
```

## Output Format

The agent writes a pull request comment using the structure defined in [Review Prompt](../prompts/review.md), starting with:

```markdown
## Agent Packet: Review Findings
```

## Prompt Reference

- [Review Prompt](../prompts/review.md)

## Skills Used

- [Review Skills](../skills/review-skills.md)

## Handoff Rules

- Trigger DevOps Agent after approval, required checks pass, and PR is merged.
- Apply label `review:complete` when ready for merge.
- If blocking findings exist, apply `status:blocked`.
- Next agent: [DevOps Agent](devops-agent.md)
