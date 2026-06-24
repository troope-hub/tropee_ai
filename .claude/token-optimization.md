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

### What not to cache

- Dynamic inputs: issue body, current CI results, live deployment state, streaming tool outputs
- Agent output from the previous step (changes every run)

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

## Token Budgets

Set `max_tokens` per agent to cap cost and enforce focused output.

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

When an input exceeds the budget, apply [Input Compression](#input-compression) before sending.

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

## Model Selection

See [model-selection.md](model-selection.md) for the per-agent model tier assignment and rationale.

## Batch API

Use the Anthropic Message Batches API for agents that run outside the critical human-facing path. Batch requests cost 50% less than synchronous calls at the same model tier.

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

## Extended Thinking

Enable `thinking: {"type": "enabled", "budget_tokens": N}` only where multi-step internal reasoning improves output quality.

| Agent | Thinking budget | Reason |
|---|---|---|
| Design | 8 000 | Architecture tradeoffs benefit from deep chain-of-thought |
| Security | 5 000 | Threat modeling and attack path reasoning |
| Review | 3 000 | Defect detection improves with internal scratchpad |
| All others | Disabled | Structured extraction tasks; thinking adds cost without gain |

Extended thinking tokens are billed at the input rate and are not eligible for caching.

## Minimal Packet Forwarding

Pass the minimum required payload between agents. Never re-embed the full conversation history or raw GitHub API response in downstream calls.

```
Issue
  -> Requirement Agent
     output: requirement_packet (~800 tokens)

Requirement Agent
  -> Design Agent
     input: requirement_packet only

Design Agent
  -> Coding Agent
     input: requirement_packet + design_packet (~1 800 tokens combined)

Coding Agent
  -> Testing Agent
     input: acceptance_criteria + files_changed + validation_commands (~600 tokens)

Testing Agent
  -> Review Agent
     input: testing_packet (summary) + coding_packet (stripped) + requirement_packet summary

Review Agent
  -> DevOps Agent
     input: merge_decision + PR number only

DevOps Agent
  -> Monitoring Agent
     input: devops_packet only
```

Drop the raw GitHub issue and full PR diff after the first agent that consumed them.

## Cost Estimation Reference

Approximate Anthropic pricing as of the knowledge cutoff:

| Model | Input per 1M tokens | Output per 1M tokens | Cached input per 1M |
|---|---|---|---|
| Haiku 4.5 | $0.80 | $4.00 | $0.08 |
| Sonnet 4.6 | $3.00 | $15.00 | $0.30 |
| Opus 4.8 | $15.00 | $75.00 | $1.50 |

Target cost per full pipeline run: under $0.10 with caching applied at the correct tiers.
