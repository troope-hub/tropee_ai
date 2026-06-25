# Model Selection

Per-agent model tier assignments for the Claude SDLC pipeline.

## Tier Definitions

| Tier | Model ID | Strength | Cost |
|---|---|---|---|
| Haiku | `claude-haiku-4-5-20251001` | Fast structured extraction, low latency | Lowest |
| Sonnet | `claude-sonnet-4-6` | Balanced reasoning and generation | Medium |
| Opus | `claude-opus-4-8` | Deepest reasoning, highest accuracy | High |
| Fable 5 | `claude-fable-5` | Ultra capability, complex multi-domain analysis | Highest |

> **Fable 5 note:** Reserve for exceptional cases only — complex BO compliance analysis across GDPR + PCI-DSS + HIPAA simultaneously, or Security Agent escalations requiring multi-vector threat reasoning. Default pipeline does not use Fable 5.

---

## Per-Agent Assignment — SDLC Engineering Agents

| Agent | Model | Extended Thinking | Batch Eligible | Rationale |
|---|---|---|---|---|
| Requirement | Haiku 4.5 | No | Yes | Structured extraction from well-defined issue fields. Speed matters; over-engineering requirements is a risk. |
| Design | Sonnet 4.6 | Yes — 8 000 tokens | No | Architecture tradeoffs require multi-step reasoning across components, patterns, and constraints. |
| Coding | Sonnet 4.6 | No | No | Code generation and mapping tasks are clear-cut once design is given; thinking overhead is not justified. |
| Testing | Haiku 4.5 | No | Yes | Test coverage matrix generation and CI result mapping are mechanical; Haiku is sufficient. |
| Review | Sonnet 4.6 | Yes — 3 000 tokens | No | Defect identification benefits from internal reasoning before surfacing findings. |
| Security | Sonnet 4.6 | Yes — 5 000 tokens | Yes | Threat modeling and attack path analysis need chain-of-thought reasoning. |
| DevOps | Haiku 4.5 | No | No | Deployment gate validation and evidence capture are structured checklists. |
| Monitoring | Haiku 4.5 | No | Yes | Health signal evaluation against defined thresholds is deterministic. |

---

## Per-Agent Assignment — Role / Business Agents

| Agent | Model | Extended Thinking | Batch Eligible | Rationale |
|---|---|---|---|---|
| BO (Business Owner) | Sonnet 4.6 | Yes — 5 000 tokens | No | ROI analysis, compliance gate decisions, and risk acceptance require multi-step business reasoning. |
| PO (Product Owner) | Sonnet 4.6 | No | Yes | Story authoring and backlog grooming are structured tasks; backlog batch runs are non-blocking. |
| Manager | Haiku 4.5 | No | Yes | Sprint health aggregation and RAG reporting are structured; weekly report generation is batch-eligible. |
| Database | Sonnet 4.6 | No | Yes | Schema design and query optimization are technical reasoning tasks; batch-eligible for schema audits. |
| SDLC Orchestrator | Sonnet 4.6 | No | No | Phase routing and handoff validation require reliable decision-making; not batch-eligible (synchronous gate). |

---

## Escalation Rules

Escalate to the next tier when:

- The agent returns `Ready for X: No` with low-confidence reasoning more than once.
- The output fails structured parsing (malformed sections, missing required fields).
- A human reviewer flags the output as missing critical analysis.

Escalation is one-shot: re-run the same agent with the next tier model and compare outputs before escalating further.

### Escalation path per tier

```
Haiku → Sonnet → Opus → Fable 5 (last resort)
```

BO Agent complex compliance escalation may go directly to Opus or Fable 5 when GDPR + PCI-DSS + HIPAA requirements overlap on a single feature.

---

## Downgrade Rules

Downgrade to the lower tier when:

- The agent's task scope is reduced (e.g., a patch-level fix with no design impact).
- The input packet is below 1 000 tokens.
- The output is being used only as a pass/fail gate, not as analytical content.
- Manager Agent sprint report covers fewer than 3 open items (trivially short context → Haiku default is already optimal).

---

## Model IDs Reference

Always use the full model ID string to avoid implicit version drift:

```
claude-haiku-4-5-20251001
claude-sonnet-4-6
claude-opus-4-8
claude-fable-5
```

When Anthropic releases a new model generation, update this file before updating any agent configuration. Test on the Requirement Agent first (lowest risk, fastest feedback loop). Validate Manager and PO agents next (Haiku → Sonnet promotion has the most visible cost delta).

---

## Agent-to-Tier Summary

```
Haiku 4.5 ──── Requirement · Testing · DevOps · Monitoring · Manager
Sonnet 4.6 ─── Design · Coding · Review · Security · BO · PO · Database · SDLC
Opus / Fable ── Escalation only (not used in default pipeline)
```
