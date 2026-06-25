# SDLC Orchestrator Skills

Quick-reference index for the SDLC Orchestrator domain.

## Contents

- [skills.md](skills.md) — Full orchestration skills: phase routing, handoff validation, lifecycle state management

## SDLC Phase Map

```
BO Agent → PO Agent → Requirement Agent → Design Agent → Database Agent
                                                              ↓
                                          Coding Agent ←──────┘
                                              ↓
                                 ┌─── Testing Agent
                                 │─── Security Agent   (parallel)
                                 │─── Review Agent
                                 └───────────────────────────┐
                                                             ↓
                                                        DevOps Agent
                                                             ↓
                                                      Monitoring Agent
                                                             ↓
                                              KPIs → BO Agent (post-release)
```

## Links

- [Common Skills](../common/common-skills.md)
- [SDLC Agent](../../.claude/agents/sdlc-agent.md)
- [All Agents](.../../.claude/agents/)
