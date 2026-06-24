# Agent Orchestration

This file defines the end-to-end agent flow for the Tropee AI SDLC pipeline.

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
  -> issue-to-requirement workflow
  -> Requirement Agent
  -> Agent Packet: Requirement Specification
  -> label requirement:complete
  -> requirement-to-design workflow
  -> Design Agent
  -> Agent Packet: Architecture + LLD
  -> label design:complete
  -> Pull Request Opened
  -> pr-review workflow
  -> Review Agent
  -> Testing Agent
  -> Security Agent
  -> Agent Packets: review, testing, security
  -> Human approval and required checks
  -> Merge to main
  -> ci-cd workflow
  -> DevOps Agent
  -> Deployment evidence
  -> Monitoring Agent
  -> Post-deployment verification
```

## Decision Rules

- Requirement Agent may block design when acceptance criteria are not testable.
- Design Agent may block coding when data model, API contract, security boundary, or integration ownership is unclear.
- Coding Agent may block testing when implementation cannot be mapped to design or acceptance criteria.
- Testing Agent may block review when critical tests are missing, flaky, or failing.
- Review Agent may block merge when correctness, maintainability, or repository conventions are violated.
- Security Agent may block merge when critical or high vulnerabilities are present without risk acceptance.
- DevOps Agent may block deployment when build, migration, environment, or rollback readiness is incomplete.
- Monitoring Agent may block production completion when telemetry cannot prove the change is healthy.

## Retry Strategy

- Retry transient workflow failures once after dependency, runner, or network instability.
- Do not retry deterministic test failures without a code or test change.
- When an agent is blocked, apply `status:blocked` and add a comment with:
  - Blocking reason
  - Required owner
  - Required data or action
  - Suggested next step
- When the blocker is resolved, remove `status:blocked`, apply `status:ready`, and re-run the relevant workflow.

## Failure Handling

- Agent failure: capture the failed stage, input packet, partial output, and recovery action in a comment.
- Validation failure: add failing command, evidence, expected result, actual result, and owner.
- Security failure: include severity, affected component, exploitability, remediation, and risk acceptance path.
- Deployment failure: stop promotion, preserve logs, roll back when production state changed, and open a follow-up issue.
- Monitoring failure: keep deployment under observation, assign incident owner when user impact is detected, and document mitigation.

## Artifact Conventions

- Requirements are stored in issue comments or linked Markdown files.
- Designs are stored in issue comments, PR descriptions, or architecture docs.
- Test evidence is stored in PR comments, workflow summaries, and artifacts.
- Security evidence is stored in PR comments, CodeQL results, dependency review, and workflow summaries.
- Deployment evidence is stored in workflow summaries and release comments.
- Monitoring evidence is stored in workflow summaries and linked dashboards or alerts.
