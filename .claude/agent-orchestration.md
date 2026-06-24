# Agent Orchestration

End-to-end Claude agent flow for the SDLC pipeline. Mirrors the structure of [.github/agent-orchestration.md](../.github/agent-orchestration.md) with Claude-specific model, caching, and token optimization applied.

## Agent Flow

1. Requirement Agent converts issue intent into testable requirements.
2. Design Agent converts approved requirements into architecture and low-level design.
3. Coding Agent converts design into implementation guidance and code changes.
4. Testing Agent validates behavior, edge cases, and regression coverage.
5. Review Agent validates maintainability, correctness, and repository fit.
6. Security Agent validates threat model, dependency risk, data protection, and least privilege.
7. DevOps Agent validates build, release, deployment, rollback, and environment readiness.
8. Monitoring Agent validates observability, telemetry, alerting, and post-deployment checks.

## Text Sequence Diagram

```text
Issue Opened
  -> Requirement Agent (Haiku 4.5, batch eligible)
  -> Agent Packet: Requirement Specification
  -> label requirement:complete

  -> Design Agent (Sonnet 4.6 + extended thinking 8K)
  -> Agent Packet: Architecture + LLD
  -> label design:complete

  -> Pull Request Opened
  -> Parallel (cache PR diff across all three):
       -> Testing Agent  (Haiku 4.5, batch eligible)
       -> Review Agent   (Sonnet 4.6 + extended thinking 3K)
       -> Security Agent (Sonnet 4.6 + extended thinking 5K, batch eligible)
  -> Agent Packets: testing, review, security
  -> Human approval and required checks

  -> Merge to main
  -> DevOps Agent (Haiku 4.5)
  -> Deployment evidence

  -> Monitoring Agent (Haiku 4.5, batch eligible)
  -> Post-deployment verification
```

## Token Optimization Applied Per Stage

| Stage | Strategy |
|---|---|
| Requirement | Batch API, cache system prompt, compress issue body |
| Design | Cache requirement packet, enable extended thinking |
| Coding | Cache requirement + design packets together |
| Testing, Review, Security | Cache shared PR diff; run in parallel |
| DevOps | Cache CI artifact schema; compress build logs |
| Monitoring | Batch API, cache deployment packet |

See [token-optimization.md](token-optimization.md) for full rules.

## Decision Rules

- Requirement Agent blocks Design when acceptance criteria are not testable.
- Design Agent blocks Coding when data model, API contract, security boundary, or integration ownership is unclear.
- Coding Agent blocks Testing when implementation cannot be mapped to design or acceptance criteria.
- Testing Agent blocks Review when critical tests are missing, flaky, or failing.
- Review Agent blocks merge when correctness, maintainability, or repository conventions are violated.
- Security Agent blocks merge when critical or high vulnerabilities are present without risk acceptance.
- DevOps Agent blocks deployment when build, migration, environment, or rollback readiness is incomplete.
- Monitoring Agent blocks production completion when telemetry cannot prove the change is healthy.

## Retry Strategy

- Retry transient failures once after dependency, runner, or network instability.
- Do not retry deterministic failures without a code or configuration change.
- On model error (overload, timeout): retry once at the same tier, then escalate to the next model tier per [model-selection.md](model-selection.md).
- On structured output parse failure: re-run with an explicit JSON schema hint in the system prompt before escalating.
- When an agent is blocked, apply `status:blocked` and add a comment with:
  - Blocking reason
  - Required owner
  - Required data or action
  - Suggested next step

## Failure Handling

- Agent failure: capture failed stage, input packet, partial output, and recovery action in a comment.
- Validation failure: add failing command, evidence, expected result, actual result, and owner.
- Security failure: include severity, affected component, exploitability, remediation, and risk acceptance path.
- Deployment failure: stop promotion, preserve logs, roll back when production state changed, open a follow-up issue.
- Monitoring failure: keep deployment under observation, assign incident owner when user impact is detected, document mitigation.
- Token limit exceeded: compress input per [token-optimization.md](token-optimization.md) and retry before escalating model tier.

## Artifact Conventions

- Requirements: issue comments or linked Markdown files.
- Designs: issue comments, PR descriptions, or architecture docs.
- Test evidence: PR comments, workflow summaries, and CI artifacts.
- Security evidence: PR comments, CodeQL results, dependency review, and workflow summaries.
- Deployment evidence: workflow summaries and release comments.
- Monitoring evidence: workflow summaries and linked dashboards or alerts.
- Token usage: log `usage.input_tokens`, `usage.output_tokens`, and `usage.cache_read_input_tokens` per agent run for cost attribution.
