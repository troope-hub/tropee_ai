# Tropee AI

Agentic SDLC system for Tropee AI — coordinating specialized AI agents across requirements, design, coding, testing, review, security, DevOps, and monitoring through GitHub issues, pull requests, labels, and workflows.

## Agent Pipeline

```
Issue → Requirement → Design → Coding → Testing → Review → Security → DevOps → Monitoring
```

## Structure

| Directory | Purpose |
|---|---|
| `.github/agents/` | Copilot agent definitions |
| `.github/prompts/` | Copilot agent prompts |
| `.github/skills/` | Copilot agent skills |
| `.github/handoffs/` | Inter-agent data transformation rules |
| `.github/workflows/` | GitHub Actions triggering each agent |
| `.claude/agents/` | Claude agent definitions with model and token config |
| `.claude/prompts/` | Claude agent prompts with token optimization |
| `.claude/skills/` | Claude agent skills with API feature mapping |
| `.claude/handoffs/` | Claude inter-agent handoff specs |

## Quick Reference

- [Agent Orchestration](.github/agent-orchestration.md)
- [Claude Agent Orchestration](.claude/agent-orchestration.md)
- [Claude Token Optimization](.claude/token-optimization.md)
- [Claude Model Selection](.claude/model-selection.md)
- [Copilot Instructions](.github/copilot-instructions.md)
