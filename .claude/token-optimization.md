# Token Optimization

Strategies for minimizing token cost and latency across all Claude agents in this SDLC pipeline.

## Prompt Caching

Use `cache_control: {"type": "ephemeral"}` on stable, large content blocks. Cached tokens cost ~10% of normal input tokens and have a 5-minute TTL (refreshed on each cache hit).

### What to cache

| Content | Cache at |
|---|---|
| System prompt + role + constraints | Every request |
| Repository `copilot-instructions.md` content | Every request |
| Handoff schema definitions | Every request |
| Requirement packet passed downstream | Coding, Testing, Review, Security |
| Design packet passed downstream | Coding, Testing, Review |
| PR diff (same diff across parallel agents) | Testing, Review, Security |
| Strategic context (vision, personas, budget) | BO Agent, PO Agent |
| Project charter (milestones, team roster) | Manager Agent |
| Current schema DDL | Database Agent |

### What not to cache

- Dynamic inputs: issue body, current CI results, live deployment state, streaming tool outputs
- Agent output from the previous step (changes every run)
- Backlog state and sprint snapshots (change frequently)

### Implementation pattern

```json
{
  "model": "claude-sonnet-4-6",
  "system": [
    {
      "type": "text",
      "text": "<static system prompt + copilot-instructions content>",
      "cache_control": {"type": "ephemeral"}
    }
  ],
  "messages": [
    {
      "role": "user",
      "content": [
        {
          "type": "text",
          "text": "<upstream packet: requirement + design — stable this run>",
          "cache_control": {"type": "ephemeral"}
        },
        {
          "type": "text",
          "text": "<dynamic input: current diff, CI results, live state>"
        }
      ]
    }
  ]
}
```

---

## Token Budgets

Set `max_tokens` per agent to cap cost and enforce focused output.

### SDLC Engineering Agents

| Agent | Max Input Tokens | Max Output Tokens | Notes |
|---|---|---|---|
| Requirement | 4 000 | 1 500 | Issue body rarely exceeds 2 K |
| Design | 6 000 | 2 500 | Needs requirement packet and repo context |
| Coding | 12 000 | 3 000 | Diff and design packet can be large |
| Testing | 10 000 | 2 000 | Diff and acceptance criteria |
| Review | 12 000 | 2 000 | Full packet set; focused findings only |
| Security | 10 000 | 2 000 | Scan results and diff |
| DevOps | 6 000 | 1 500 | CI artifacts and environment state |
| Monitoring | 5 000 | 1 200 | Deployment packet and telemetry refs |

### Role / Business Agents

| Agent | Max Input Tokens | Max Output Tokens | Notes |
|---|---|---|---|
| BO | 8 000 | 2 500 | Strategic context + compliance analysis; extended thinking uses separate budget |
| PO | 8 000 | 2 500 | Backlog + sprint context; story output can be verbose |
| Manager | 6 000 | 1 500 | Sprint data + risk register; structured report output |
| Database | 10 000 | 3 000 | Schema DDL can be large; migration + RLS output is detailed |
| SDLC Orchestrator | 8 000 | 2 000 | Full lifecycle state + work item; routing decision output is concise |

When an input exceeds the budget, apply [Input Compression](#input-compression) before sending.

---

## Input Compression

### Diff compression

1. Strip trailing whitespace and blank lines.
2. Remove auto-generated files: lock files, minified assets, migration checksums, coverage reports.
3. Truncate documentation-only edits to a 5-line context window per hunk.
4. For diffs larger than 500 lines, replace unchanged hunks with `[+N lines unchanged in <file>]`.

### Packet compression

1. Pass only the fields the receiving agent needs (see each agent's Input Format).
2. Drop prose that duplicates a structured field.
3. Flatten nested YAML to scalar strings when the structure adds no analytical value.

### CI result compression

1. Pass only: exit code, failing test names, first error message per failure.
2. Strip timestamps, progress bars, and ANSI escape codes.

### Schema DDL compression (Database Agent)

1. Strip comments that duplicate column names.
2. For tables not relevant to the current task, pass only the table name and primary key.
3. Replace large enum definitions with `ENUM(N values)` placeholders.

---

## Model Selection

See [model-selection.md](model-selection.md) for the per-agent model tier assignment and rationale.

---

## Batch API

Use the Anthropic Message Batches API for agents that run outside the critical human-facing path. Batch requests cost 50% less than synchronous calls at the same model tier.

### SDLC Engineering Agents

| Agent | Batch eligible | Reason |
|---|---|---|
| Requirement | Yes | Webhook-triggered; no human waiting synchronously |
| Design | No | Human design review gate follows immediately |
| Coding | No | PR creation is time-sensitive |
| Testing | Yes | CI can queue; result consumed by Review later |
| Review | No | Reviewer is waiting |
| Security | Yes | Runs in parallel with Review; result consumed later |
| DevOps | No | Deployment timing is environment-gated |
| Monitoring | Yes | Observation window spans minutes; async is fine |

### Role / Business Agents

| Agent | Batch eligible | Reason |
|---|---|---|
| BO | No | Go/no-go decisions block the PO and pipeline synchronously |
| PO | Yes | Backlog grooming and story generation can be queued |
| Manager | Yes | Weekly status report is non-blocking; schedule-triggered |
| Database | Yes | Schema audits and query reviews are non-blocking |
| SDLC Orchestrator | No | Phase routing is a synchronous gate |

---

## Extended Thinking

Enable `thinking: {"type": "enabled", "budget_tokens": N}` only where multi-step internal reasoning improves output quality.

| Agent | Thinking budget | Reason |
|---|---|---|
| Design | 8 000 | Architecture tradeoffs benefit from deep chain-of-thought |
| Security | 5 000 | Threat modeling and attack path reasoning |
| BO | 5 000 | ROI analysis, compliance intersection, and go/no-go decisions under uncertainty |
| Review | 3 000 | Defect detection improves with internal scratchpad |
| All others | Disabled | Structured extraction tasks; thinking adds cost without gain |

Extended thinking tokens are billed at the input rate and are not eligible for caching.

---

## Minimal Packet Forwarding

Pass the minimum required payload between agents. Never re-embed the full conversation history or raw GitHub API response in downstream calls.

### Planning phase (BO → PO)

```
Business Goal / Escalation
  -> BO Agent (Sonnet 4.6, extended thinking 5K)
     output: business_case_packet (~600 tokens)
              [problem, options, recommendation, ROI, KPIs, data_classification]

  -> PO Agent (Sonnet 4.6, batch eligible)
     input: business_case_packet only
     output: stories_packet (~800 tokens)
              [user_stories, ACs, priority_order, sprint_plan]
```

### SDLC engineering phase (PO → Monitoring)

```
Story (Ready for development)
  -> SDLC Orchestrator (Sonnet 4.6) → routes to Requirement Agent

  -> Requirement Agent (Haiku 4.5, batch eligible)
     input: story_packet from PO (~300 tokens)
     output: requirement_packet (~800 tokens)

  -> Design Agent (Sonnet 4.6 + extended thinking 8K)
     input: requirement_packet only
     output: design_packet (~1 000 tokens)

  -> [Database Agent — if DB changes] (Sonnet 4.6, batch eligible)
     input: design_packet (schema section only, ~400 tokens)
     output: database_design_packet (~600 tokens)

  -> Coding Agent (Sonnet 4.6)
     input: requirement_packet + design_packet + database_design_packet (~2 400 tokens combined)
     output: coding_packet (files_changed + validation_commands, ~600 tokens)

  -> Pull Request Opened
  -> Parallel (cache PR diff across all three):
       -> Testing Agent  (Haiku 4.5, batch eligible)
          input: acceptance_criteria + files_changed + validation_commands (~600 tokens)
       -> Review Agent   (Sonnet 4.6 + extended thinking 3K)
          input: testing_packet (summary) + coding_packet (stripped) + requirement_packet summary
       -> Security Agent (Sonnet 4.6 + extended thinking 5K, batch eligible)
          input: design_packet (threat_model section) + diff (compressed) + data_classification

  -> Human approval and required checks

  -> Merge to main
  -> DevOps Agent (Haiku 4.5)
     input: merge_decision + PR number only
     output: devops_packet (~400 tokens)

  -> Monitoring Agent (Haiku 4.5, batch eligible)
     input: devops_packet only
     output: monitoring_packet (~300 tokens)
```

Drop the raw GitHub issue and full PR diff after the first agent that consumed them.

---

## GitHub Actions Workflow Overhead

The three GitHub Actions workflows (`manager-report.yml`, `manager-blocker-alert.yml`, `agent-efficiency-report.yml`) consume **zero Anthropic tokens** — they use only the GitHub REST API and `actions/github-script@v7` with vanilla JavaScript. They are entirely free from the Anthropic billing perspective.

---

## Cost Estimation Reference

Approximate Anthropic pricing as of the knowledge cutoff:

| Model | Input per 1M tokens | Output per 1M tokens | Cached input per 1M |
|---|---|---|---|
| Haiku 4.5 | $0.80 | $4.00 | $0.08 |
| Sonnet 4.6 | $3.00 | $15.00 | $0.30 |
| Opus 4.8 | $15.00 | $75.00 | $1.50 |
| Fable 5 | Contact Anthropic | — | — |

Target cost per full pipeline run (SDLC only): under $0.10 with caching applied at the correct tiers.  
Target cost for planning phase (BO + PO, per feature): under $0.03 with caching.
