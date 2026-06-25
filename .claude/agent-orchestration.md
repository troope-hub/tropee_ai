# Agent Orchestration

End-to-end Claude agent flow for the SDLC pipeline. Mirrors the structure of [.github/agent-orchestration.md](../.github/agent-orchestration.md) with Claude-specific model, caching, and token optimization applied.

## Agent Registry

### Role / Business Layer (upstream of SDLC)

| Agent | Model | Role |
|---|---|---|
| BO Agent | Sonnet 4.6 + ET 5K | Business goals, ROI, data classification, go/no-go |
| PO Agent | Sonnet 4.6 | User stories, backlog, sprint planning, acceptance |
| Manager Agent | Haiku 4.5 | Sprint health, RAG reports, risk register, SLA tracking |

### SDLC Engineering Layer

| Agent | Model | Role |
|---|---|---|
| SDLC Orchestrator | Sonnet 4.6 | Phase routing, handoff validation, lifecycle state |
| Requirement Agent | Haiku 4.5 | Issue → testable specification |
| Design Agent | Sonnet 4.6 + ET 8K | Spec → architecture + LLD |
| Database Agent | Sonnet 4.6 | Schema design, migrations, RLS, SQL injection gate |
| Coding Agent | Sonnet 4.6 | Design → implementation guidance + code |
| Testing Agent | Haiku 4.5 | Test coverage, CI validation, UAT coordination |
| Review Agent | Sonnet 4.6 + ET 3K | Correctness, maintainability, conventions |
| Security Agent | Sonnet 4.6 + ET 5K | Threat model, SBOM, DAST, supply chain |
| DevOps Agent | Haiku 4.5 | Build, release, deployment, rollback |
| Monitoring Agent | Haiku 4.5 | Observability, telemetry, post-deploy health |

---

## Full Pipeline Flow

```
1.  BO Agent          — defines business goals, ROI, data classification
2.  PO Agent          — writes user stories with AC, orders backlog
3.  Manager Agent     — allocates sprint capacity, tracks health (ongoing)
4.  SDLC Orchestrator — routes stories into the SDLC engineering phases
5.  Requirement Agent — converts story intent into testable requirements
6.  Design Agent      — converts requirements into architecture and LLD
7.  Database Agent    — (when DB changes) schema, migrations, RLS policies
8.  Coding Agent      — converts design into implementation and code changes
9.  Testing Agent     — validates behavior, edge cases, and regression
10. Review Agent      — validates maintainability, correctness, conventions
11. Security Agent    — validates threat model, SBOM, DAST, data protection
12. DevOps Agent      — validates build, release, deployment, rollback
13. Monitoring Agent  — validates observability, alerting, post-deploy health
```

---

## Text Sequence Diagram

```text
──── PLANNING PHASE ─────────────────────────────────────────────────────────

Business Goal
  -> BO Agent (Sonnet 4.6 + extended thinking 5K)
  -> Business Case Packet (ROI, KPIs, data_classification, go/no-go)

  -> PO Agent (Sonnet 4.6, batch eligible for grooming)
  -> Stories Packet (user_stories, ACs, sprint_plan, data:sensitivity tags)
     label po:accepted

  Manager Agent (Haiku 4.5, batch / scheduled)
     runs continuously: sprint health, RAG report, SLA tracking

──── SDLC ENGINEERING PHASE ─────────────────────────────────────────────────

  -> SDLC Orchestrator (Sonnet 4.6) — phase routing
  -> Requirement Agent (Haiku 4.5, batch eligible)
  -> Agent Packet: Requirement Specification
  -> label requirement:complete

  -> Design Agent (Sonnet 4.6 + extended thinking 8K)
  -> Agent Packet: Architecture + LLD
  -> label design:complete
  -> [if DB changes] Database Agent (Sonnet 4.6, batch eligible)
     -> Database Design Packet (schema, migrations, RLS, SQL injection gate)

  -> Pull Request Opened
  -> Parallel (cache PR diff across all three):
       -> Testing Agent  (Haiku 4.5, batch eligible)
       -> Review Agent   (Sonnet 4.6 + extended thinking 3K)
       -> Security Agent (Sonnet 4.6 + extended thinking 5K, batch eligible)
  -> Agent Packets: testing, review, security
  -> Human approval and required checks

  -> Merge to main
  -> DevOps Agent (Haiku 4.5) — deployment gates + security gates
  -> Deployment evidence + devops:complete

  -> Monitoring Agent (Haiku 4.5, batch eligible)
  -> Post-deployment verification + production:complete

──── ONGOING ─────────────────────────────────────────────────────────────────

  Manager Agent (weekly)
    -> manager-report.yml (Monday 09:00 UTC) — RAG issue posted to GitHub
    -> manager-blocker-alert.yml — real-time on status:blocked label

  Agent Efficiency Report (weekly)
    -> agent-efficiency-report.yml (Monday 08:00 UTC) — cycle time, block rate
```

---

## Token Optimization Applied Per Stage

| Stage | Strategy |
|---|---|
| BO | Cache strategic context + compliance requirements; extended thinking for ROI |
| PO | Cache product vision + personas; batch eligible for backlog grooming |
| Manager | Cache project charter; batch eligible for weekly report; Haiku (low cost) |
| SDLC Orchestrator | Cache lifecycle rules + agent registry; synchronous gate |
| Requirement | Batch API; cache system prompt; compress issue body |
| Design | Cache requirement packet; enable extended thinking |
| Database | Cache schema DDL; batch eligible for audits; compress DDL for unrelated tables |
| Coding | Cache requirement + design + database packets together |
| Testing, Review, Security | Cache shared PR diff; run in parallel |
| DevOps | Cache CI artifact schema; compress build logs |
| Monitoring | Batch API; cache deployment packet |

See [token-optimization.md](token-optimization.md) for full rules.

---

## Decision Rules

### Planning Layer
- BO Agent blocks PO when ROI is negative, compliance gate fails, or data classification is unresolved.
- PO Agent blocks SDLC Orchestrator when AC is not testable or the story fails INVEST criteria.
- Manager Agent escalates Red RAG status to BO Agent with a written escalation summary.
- Manager Agent blocks next sprint when vulnerability SLA is breached (Critical > 24h, High > 7 days).

### SDLC Engineering Layer
- Requirement Agent blocks Design when acceptance criteria are not testable.
- Design Agent blocks Coding when data model, API contract, security boundary, or integration ownership is unclear.
- Database Agent blocks Coding when schema has PII columns without sensitivity tags, unprotected multi-tenant tables without RLS, or parameterized query violations.
- Coding Agent blocks Testing when implementation cannot be mapped to design or acceptance criteria.
- Testing Agent blocks Review when critical tests are missing, flaky, or failing.
- Review Agent blocks merge when correctness, maintainability, or repository conventions are violated.
- Security Agent blocks merge when critical or high vulnerabilities are present without BO risk acceptance.
- DevOps Agent blocks deployment when build, migration, environment, security gate, or rollback readiness is incomplete.
- Monitoring Agent blocks production completion when telemetry cannot prove the change is healthy.

---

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

---

## Failure Handling

- Agent failure: capture failed stage, input packet, partial output, and recovery action in a comment.
- Validation failure: add failing command, evidence, expected result, actual result, and owner.
- Security failure: include severity, affected component, exploitability, remediation, and risk acceptance path. Escalate to BO for Critical findings.
- Database failure: stop Coding handoff, document schema violation or SQL injection finding, require Database Agent re-run.
- Deployment failure: stop promotion, preserve logs, roll back when production state changed, open a follow-up issue.
- Monitoring failure: keep deployment under observation, assign incident owner when user impact is detected, document mitigation.
- Token limit exceeded: compress input per [token-optimization.md](token-optimization.md) and retry before escalating model tier.
- Planning failure: BO rejects feature → PO archives the story, notifies Manager Agent; no SDLC phases start.

---

## Artifact Conventions

- Business cases: issue comments or linked Markdown files (authored by BO Agent).
- User stories: issue body in INVEST format (authored by PO Agent).
- Requirements: issue comments or linked Markdown files (authored by Requirement Agent).
- Designs: issue comments, PR descriptions, or architecture docs (authored by Design Agent).
- Database designs: PR comments or linked SQL migration files (authored by Database Agent).
- Test evidence: PR comments, workflow summaries, and CI artifacts.
- Security evidence: PR comments, CodeQL results, dependency review, and workflow summaries.
- Deployment evidence: workflow summaries and release comments.
- Monitoring evidence: workflow summaries and linked dashboards or alerts.
- Manager reports: GitHub Issues with `agent:manager` label (generated by `manager-report.yml`).
- Efficiency reports: GitHub Issues with `agent:efficiency` label (generated by `agent-efficiency-report.yml`).
- Token usage: log `usage.input_tokens`, `usage.output_tokens`, and `usage.cache_read_input_tokens` per agent run for cost attribution.
