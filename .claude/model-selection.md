# Model Selection

Per-agent model tier assignments for the Claude SDLC pipeline.

## Tier Definitions

| Tier | Model ID | Strength | Cost |
|---|---|---|---|
| Haiku | `claude-haiku-4-5-20251001` | Fast structured extraction, low latency | Lowest |
| Sonnet | `claude-sonnet-4-6` | Balanced reasoning and generation | Medium |
| Opus | `claude-opus-4-8` | Deepest reasoning, highest accuracy | Highest |

## Per-Agent Assignment

| Agent | Model | Extended Thinking | Rationale |
|---|---|---|---|
| Requirement | Haiku 4.5 | No | Structured extraction from well-defined issue fields. Speed matters; over-engineering requirements is a risk. |
| Design | Sonnet 4.6 | Yes — 8 000 tokens | Architecture tradeoffs require multi-step reasoning across components, patterns, and constraints. |
| Coding | Sonnet 4.6 | No | Code generation and mapping tasks are clear-cut once design is given; thinking overhead is not justified. |
| Testing | Haiku 4.5 | No | Test coverage matrix generation and CI result mapping are mechanical; Haiku is sufficient. |
| Review | Sonnet 4.6 | Yes — 3 000 tokens | Defect identification benefits from internal reasoning before surfacing findings. |
| Security | Sonnet 4.6 | Yes — 5 000 tokens | Threat modeling and attack path analysis need chain-of-thought reasoning. |
| DevOps | Haiku 4.5 | No | Deployment gate validation and evidence capture are structured checklists. |
| Monitoring | Haiku 4.5 | No | Health signal evaluation against defined thresholds is deterministic. |

## Escalation Rules

Escalate to the next tier when:

- The agent returns `Ready for X: No` with low-confidence reasoning more than once.
- The output fails structured parsing (malformed sections, missing required fields).
- A human reviewer flags the output as missing critical analysis.

Escalation is one-shot: re-run the same agent with the next tier model and compare outputs before escalating further.

## Downgrade Rules

Downgrade to the lower tier when:

- The agent's task scope is reduced (e.g., a patch-level fix with no design impact).
- The input packet is below 1 000 tokens.
- The output is being used only as a pass/fail gate, not as analytical content.

## Model IDs Reference

Always use the full model ID string to avoid implicit version drift:

```
claude-haiku-4-5-20251001
claude-sonnet-4-6
claude-opus-4-8
```

When Anthropic releases a new model generation, update this file before updating any agent configuration. Test on the Requirement Agent first (lowest risk, fastest feedback loop).
