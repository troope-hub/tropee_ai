# Tropee AI — Agentic SDLC System

A fully automated software development lifecycle (SDLC) powered by specialized AI agents. Every stage — from business case to production monitoring — is handled by a dedicated Claude or GitHub Copilot agent that picks up work from GitHub issues and pull requests, produces structured output, and hands off to the next agent automatically.

---

## What Is This?

Tropee AI is an **AI agent pipeline** that replaces the manual coordination overhead in a software delivery team. Instead of engineers manually writing requirement specs, architects manually producing design documents, or managers manually chasing status across phases — AI agents do it, consistently and at near-zero cost.

The system has **two layers**:

**Layer 1 — Business & Role Agents** (upstream planning)
> BO defines goals → PO writes stories → Manager tracks delivery health

**Layer 2 — SDLC Engineering Agents** (delivery execution)
> Requirement → Design → Database → Coding → Testing → Review → Security → DevOps → Monitoring

All 13 agents are wired together through **GitHub labels** and **GitHub Actions workflows**. No external infrastructure is required — the entire orchestration runs inside your existing GitHub repository.

---

## Full Pipeline Flow

```
Business Goal (GitHub Issue)
       │
       ▼
┌─────────────────────────────────────────────────────────────┐
│  PLANNING PHASE                                             │
│                                                             │
│  BO Agent ──▶ Business Case, ROI, Data Classification       │
│       │                                                     │
│       ▼                                                     │
│  PO Agent ──▶ User Stories, AC, Sprint Plan                 │
│                                                             │
│  Manager Agent (continuous) ──▶ RAG Report, SLA Tracking    │
└─────────────────────────────────────────────────────────────┘
       │  label: po:accepted
       ▼
┌─────────────────────────────────────────────────────────────┐
│  SDLC ENGINEERING PHASE                                     │
│                                                             │
│  SDLC Orchestrator ──▶ routes to correct phase              │
│                                                             │
│  Requirement Agent ──▶ Testable Specification               │
│       │  label: requirement:complete                        │
│  Design Agent ──▶ Architecture + Low-Level Design           │
│       │  label: design:complete                             │
│  Database Agent ──▶ Schema, Migrations, RLS, SQL gate        │
│       │  (when DB changes detected)                         │
│  Coding Agent ──▶ Implementation + PR                       │
│       │  PR opened                                          │
│  ┌────┴──────────────────────────┐                          │
│  Testing Agent  Review Agent  Security Agent  (parallel)    │
│  └────┬──────────────────────────┘                          │
│       │  human approval + required checks                   │
│  DevOps Agent ──▶ Deploy + Evidence                         │
│       │  label: devops:complete                             │
│  Monitoring Agent ──▶ Observability + Health Verification   │
└─────────────────────────────────────────────────────────────┘
```

---

## Agent Overview

### Business & Role Agents

| Agent | Model | What It Does |
|-------|-------|--------------|
| **BO (Business Owner)** | Sonnet 4.6 + ET | Writes business cases, calculates ROI, classifies data sensitivity (Public/Internal/Confidential/Restricted), signs off on compliance and risk acceptance |
| **PO (Product Owner)** | Sonnet 4.6 | Writes user stories in INVEST format, defines AC in Given/When/Then, runs backlog grooming, manages sprint planning, formally accepts/rejects delivered features |
| **Manager** | Haiku 4.5 | Aggregates sprint health, maintains risk register, posts weekly RAG status reports, tracks vulnerability SLAs, fires real-time blocker alerts |

### SDLC Engineering Agents

| Agent | Model | What It Does |
|-------|-------|--------------|
| **SDLC Orchestrator** | Sonnet 4.6 | Routes features through the correct lifecycle phase, validates handoff criteria, tracks overall state |
| **Requirement** | Haiku 4.5 | Converts GitHub issue intent into a structured specification with testable AC, risk level, assumptions, and open questions |
| **Design** | Sonnet 4.6 + ET | Produces API contracts, data models, component diagrams, security boundaries, and architecture decision records |
| **Database** | Sonnet 4.6 | Designs normalized schemas, writes up/down migration scripts, defines RLS policies, tags PII columns, validates SQL injection safety |
| **Coding** | Sonnet 4.6 | Produces implementation guidance, code snippets, and pull request content mapped directly to the design |
| **Testing** | Haiku 4.5 | Generates test coverage matrices, AC traceability tables, performance SLOs, and UAT scripts |
| **Review** | Sonnet 4.6 + ET | Reviews PRs for correctness, maintainability, repository conventions, and AC compliance |
| **Security** | Sonnet 4.6 + ET | Runs STRIDE threat modeling, SBOM analysis, OWASP ZAP DAST, and supply chain checks |
| **DevOps** | Haiku 4.5 | Validates build, container CVE scan (Trivy/Grype), IaC scan (Checkov), deployment gates, and rollback plans |
| **Monitoring** | Haiku 4.5 | Verifies observability, alert rules, runbooks, and post-deployment health signals |

ET = Extended Thinking enabled (deeper chain-of-thought reasoning for complex decisions)

---

## Getting Started

### Prerequisites

- A GitHub repository (public or private)
- GitHub Actions enabled
- GitHub Copilot (for `.github/agents/` agent definitions)
- Anthropic API access (for Claude-based automation via `.claude/agents/`)

### Step 1 — Copy the repository structure

The following directories need to be present in your repo:

```
.github/
  agents/          ← Copilot agent definitions (13 agents)
  prompts/         ← Per-agent prompt files
  workflows/       ← GitHub Actions (7 workflows)
  handoffs/        ← Inter-agent data transformation rules
.claude/
  agents/          ← Claude agent definitions with model + caching config
  prompts/         ← Claude-specific prompt files
  token-optimization.md
  model-selection.md
  agent-orchestration.md
agents/            ← Input compression libraries (templates, checklists)
docs/              ← Shared reference libraries (patterns, code index)
skills/            ← Per-role skill reference files (13 skill sets)
```

### Step 2 — Apply GitHub Labels

The agents communicate through GitHub labels. Create these in your repo under **Settings → Labels**:

**Agent labels** (who is currently working on the item):
```
agent:requirement   agent:design      agent:coding
agent:testing       agent:review      agent:security
agent:devops        agent:monitoring  agent:manager
agent:efficiency
```

**Phase completion labels** (handoff signals between agents):
```
requirement:complete   design:complete   testing:complete
review:complete        devops:complete
```

**Status labels** (orchestration state):
```
status:ready   status:in-progress   status:blocked
```

**PO labels** (feature acceptance):
```
po:accepted   po:rejected
```

**Data sensitivity labels** (from BO Agent classification):
```
data:public   data:internal   data:confidential   data:restricted
```

### Step 3 — Trigger the pipeline

Create a GitHub Issue describing the feature or bug. Label it with `agent:requirement` to start the SDLC engineering phase, or discuss with the BO Agent first for new features.

The pipeline will self-advance through each phase as agents complete their work and apply the next phase label.

### Step 4 — Monitor via weekly reports

Two scheduled GitHub Actions run every Monday:

| Time | Workflow | What You Get |
|------|----------|-------------|
| 08:00 UTC | `agent-efficiency-report.yml` | Cycle times per phase, block rates per agent, lead time, throughput — posted as a GitHub Issue |
| 09:00 UTC | `manager-report.yml` | Sprint health, velocity, blockers, RAG status, security findings — posted as a GitHub Issue |

You can also trigger both manually from the **Actions** tab.

### Step 5 — Respond to blockers

When any item gets the `status:blocked` label, `manager-blocker-alert.yml` fires instantly and posts a comment with:
- Which agent raised the block
- Exactly what is needed to unblock
- Three steps to resolve

---

## How the Orchestration Works

### GitHub Labels as the message bus

There is no external queue, database, or service. Labels on GitHub issues and PRs are the only state store. Each agent:

1. Reads the current labels + issue/PR body to understand context
2. Posts its output as a structured comment (the "Agent Packet")
3. Applies the next phase label to trigger the downstream agent

### Agent Packets

Every agent output follows a consistent format starting with `## Agent Packet: <AgentName>`. Downstream agents read these packets from the issue/PR comment history. This makes every agent's reasoning fully visible in the GitHub UI.

Example requirement packet header:
```markdown
## Agent Packet: Requirement Specification

**Risk Level:** HIGH
**Story Points:** 8
**Ready for Design:** Yes

### Acceptance Criteria
✓ AC1: Given...
✓ AC2: Given...
```

### Handoff rules

Each agent file defines explicit handoff rules — what label to apply when complete, what blocks progress, and which agent comes next. The rules are enforced by the GitHub Actions workflows in `.github/workflows/`.

---

## Security Integration

Security is embedded at every layer — not added at the end.

| Layer | Agent | What Happens |
|-------|-------|-------------|
| Business | BO Agent | Classifies data sensitivity before any code is written |
| Planning | PO Agent | Requires misuse/abuse case for every auth/payment/data story |
| Specification | Requirement Agent | Includes security NFRs, compliance flags, and threat actors in the packet |
| Design | Design Agent | Produces STRIDE threat model, trust boundaries, API security controls |
| Data | Database Agent | Tags PII columns, defines RLS policies, runs SQL injection gate |
| Implementation | Security Agent (PR) | Full STRIDE review, SBOM scan, DAST baseline (OWASP ZAP) |
| Deployment | DevOps Agent | Container CVE scan (Trivy/Grype), IaC scan (Checkov), DAST gate |
| Production | Monitoring Agent | Auth failure alerts, PII leak detection, anomalous traffic detection |

**Blocking rules:**
- Any Critical/High security finding blocks merge until fixed or BO formally accepts the risk
- Data classified as `data:restricted` requires BO sign-off before coding starts
- Any PII detected in production logs → `status:blocked` + Critical security issue opened automatically

---

## GitHub Actions Workflows

| Workflow | Trigger | What It Does |
|----------|---------|-------------|
| `issue-to-requirement.yml` | Issue labeled `agent:requirement` | Runs Requirement Agent, posts structured spec as comment |
| `requirement-to-design.yml` | Issue labeled `requirement:complete` | Runs Design Agent, posts architecture packet |
| `pr-review.yml` | PR opened/updated | Runs Testing, Review, and Security agents in parallel |
| `ci-cd.yml` | PR merged to main | Runs DevOps Agent, then Monitoring Agent |
| `manager-report.yml` | Monday 09:00 UTC / manual | Posts weekly RAG status report as GitHub Issue |
| `manager-blocker-alert.yml` | Any `status:blocked` label applied | Posts instant blocker alert comment with resolution steps |
| `agent-efficiency-report.yml` | Monday 08:00 UTC / manual | Posts cycle time, block rate, throughput scorecard as GitHub Issue |

---

## Benefits

### 1. End-to-end automation

The entire path from issue to production is automated. No manual status emails, no "what phase is this in?" questions, no forgotten handoffs. Each agent produces a written record of its reasoning in the GitHub issue thread.

### 2. Consistent quality at every phase

Every feature gets the same depth of analysis regardless of team workload. The Design Agent always checks STRIDE. The Security Agent always runs the full checklist on HIGH-risk features. The Review Agent always checks all 5 review dimensions. Consistency is enforced by the agent definitions, not by individual discipline.

### 3. Shift-left security

Security issues are caught at design time (STRIDE analysis), not after the PR is opened. BO-level data classification prevents Confidential data from reaching the Coding phase without encryption requirements already defined. The cost of fixing a security issue in design is ~10× cheaper than fixing it post-deploy.

### 4. Dramatically lower token cost

Optimization libraries (templates, snippets, checklists, pattern libraries) pre-empt token-expensive analysis:

| Risk Level | Without Optimization | With Optimization | Saving |
|------------|---------------------|-------------------|--------|
| LOW (label rename) | ~18,000 tokens | ~3,870 tokens | **78%** |
| MEDIUM (async feature) | ~32,800 tokens | ~11,600 tokens | **65%** |
| HIGH (auth feature) | ~42,500 tokens | ~18,930 tokens | **55%** |

**Typical sprint cost (1 HIGH + 2 MEDIUM + 1 LOW): ~$0.21/month**

See [TOKEN_ANALYSIS.md](TOKEN_ANALYSIS.md) for the full per-scenario breakdown.

### 5. Role-appropriate visibility

| Role | What They Get |
|------|---------------|
| Business Owner | Business case packets, compliance gate decisions, risk acceptance records |
| Product Owner | INVEST-format stories, AC trace matrices, feature acceptance decisions |
| Manager | Weekly RAG status reports, real-time blocker alerts, vulnerability SLA tracking |
| Developer | Design packets, code snippets from the library, clear AC to code against |
| Tester | AC traceability matrices, coverage baselines, mock libraries |
| Security | STRIDE threat models, DAST results, SBOM reports, supply chain findings |
| Reviewer | Structured 5-table review packets, regression impact analysis |

### 6. Agent efficiency measurement

The `agent-efficiency-report.yml` workflow measures how well the pipeline is actually working:

- **Cycle time per phase** — how long each agent takes (avg, median, p95)
- **Block rate per agent** — what % of items get blocked by each agent
- **Lead time** — from issue open to production
- **Rework rate** — how often items return to a completed phase
- **Throughput** — features shipped per week

Bottlenecks surface automatically with recommendations. No manual analysis required.

---

## Repository Structure

```
tropee_ai/
│
├── README.md                        ← This file
├── TOKEN_ANALYSIS.md                ← Detailed token cost analysis
├── .mcp.json                        ← Claude Code MCP server configuration
├── .vscode/mcp.json                 ← VS Code / GitHub Copilot MCP configuration
│
├── .github/
│   ├── agents/                      ← 13 Copilot agent definitions (GitHub Copilot format)
│   ├── prompts/                     ← Per-agent prompt files
│   ├── workflows/                   ← 7 GitHub Actions workflows
│   ├── handoffs/                    ← Inter-agent data transformation rules
│   ├── agent-orchestration.md       ← Pipeline flow and decision rules
│   └── copilot-instructions.md      ← Global Copilot context
│
├── .claude/
│   ├── agents/                      ← 13 Claude agent definitions (model + caching config)
│   ├── prompts/                     ← Claude-specific prompt files
│   ├── handoffs/                    ← Claude inter-agent handoff specs
│   ├── model-selection.md           ← Per-agent model tier assignments
│   ├── token-optimization.md        ← Caching, batching, and compression rules
│   └── agent-orchestration.md       ← Claude-specific pipeline flow
│
├── agents/                          ← Input compression and quality libraries
│   ├── requirement_agent/
│   │   ├── comment_filter.py        ← Limits to 5 relevant comments
│   │   ├── risk_classifier.py       ← Scopes analysis depth by risk level
│   │   └── templates/ac_template.md ← Concise AC format
│   ├── coding_agent/
│   │   ├── snippets/library.ts      ← 17 reusable code snippets
│   │   └── templates/error_handling.ts
│   ├── testing_agent/
│   │   ├── templates/               ← Coverage baselines, test scaffolds, AC matrix
│   │   └── mocks/mock_library.ts    ← 9 mock factories
│   ├── security_agent/
│   │   ├── risk_taxonomy.md         ← Risk classification rules
│   │   └── checklists/              ← STRIDE, DAST (ZAP), supply chain checklists
│   ├── review_agent/templates/      ← 5 structured review tables
│   ├── devops_agent/
│   │   ├── templates/               ← 3 deployment templates
│   │   └── playbooks/               ← 4 rollback playbooks
│   └── monitoring_agent/templates/  ← Smoke check, alert, runbook templates
│
├── docs/
│   ├── design_patterns_library.md   ← 5 reusable architecture patterns
│   └── CODE_PATTERNS_INDEX.md       ← Direct file → function pointer table
│
└── skills/                          ← Reference skill files per role (13 skill sets)
    ├── SDLC/                        ← Phase routing, handoff gates
    ├── Requirements/                ← Story formats, AC writing
    ├── Design/                      ← Architecture patterns, ADR format
    ├── Coding/                      ← Code standards, snippet usage
    ├── Testing/                     ← Coverage targets, test types
    ├── Security/                    ← STRIDE, PII classification, DAST
    ├── Review/                      ← Review dimensions, finding severity
    ├── DevOps/                      ← Deployment strategies, rollback procedures
    ├── Monitoring/                  ← SLO definitions, alert thresholds
    ├── ProductOwner/                ← MoSCoW, WSJF, INVEST, DoR/DoD
    ├── Manager/                     ← Velocity, burndown, risk register
    ├── BusinessOwner/               ← Business case format, ROI, compliance
    └── Database/                    ← Normalization, migrations, RLS
```

---

## MCP Integrations

Model Context Protocol (MCP) servers give every agent live access to external tools — no copy-pasting data between systems.

### Integrated MCP Servers

| MCP Server | Tool | Agents That Use It | What It Unlocks |
|------------|------|--------------------|-----------------|
| **GitHub** | `ghcr.io/github/github-mcp-server` | All agents | Read/write issues, PRs, code search, workflow runs, deployments |
| **Atlassian** | `@atlassian/mcp-atlassian` | BO, PO, Manager, Requirement, Design | Jira ticket sync, Confluence page publish (ADRs, business cases, reports) |
| **Figma** | `figma-developer-mcp` | BO, Design, PO | Read wireframes, design files, components, and prototypes directly |
| **Slack** | `@modelcontextprotocol/server-slack` | Manager | Post RAG status updates and blocker alerts to team channels |
| **PostgreSQL** | `@modelcontextprotocol/server-postgres` | Database | Live schema introspection, migration validation, index analysis |
| **Brave Search** | `@modelcontextprotocol/server-brave-search` | Security | CVE lookups, OWASP advisory search, dependency vulnerability research |
| **Sentry** | `@sentry/mcp-server` | Monitoring | Read post-deploy error events, releases, and performance data |

### Quick Setup

**Claude Code** — set environment variables then open the project:
```bash
export GITHUB_TOKEN=ghp_xxx
export CONFLUENCE_URL=https://yourorg.atlassian.net/wiki
export JIRA_URL=https://yourorg.atlassian.net
# ... (see .claude/mcp-guide.md for all variables)
claude  # .mcp.json is loaded automatically
```

**GitHub Copilot in VS Code** — MCP servers are declared in `.vscode/mcp.json`. VS Code will prompt for credentials on first use and store them securely.

Enable with:
```json
// .vscode/settings.json
{ "github.copilot.chat.experimental.mcp.enabled": true }
```

Then invoke tools in Copilot Chat:
```
@atlassian Create a Confluence ADR page for the 2FA architecture decision
@figma Read the checkout flow wireframe and extract the component list
@github Search the codebase for existing rate limiter implementations
@sentry Check for new errors in the last 30 minutes matching the auth service
```

> Full credential setup, required scopes, and per-agent tool mapping: [.claude/mcp-guide.md](.claude/mcp-guide.md)

---

## Reference Documents

| Document | What It Covers |
|----------|---------------|
| [Agent Orchestration](.claude/agent-orchestration.md) | Full pipeline flow, sequence diagram, all decision rules |
| [Model Selection](.claude/model-selection.md) | Per-agent model tier (Haiku / Sonnet / Opus / Fable 5) with rationale |
| [Token Optimization](.claude/token-optimization.md) | Caching strategy, token budgets, batch API usage, compression rules |
| [Token Analysis](TOKEN_ANALYSIS.md) | Detailed cost scenarios (LOW / MEDIUM / HIGH risk) with before/after comparison |
| [MCP Integration Guide](.claude/mcp-guide.md) | MCP server setup, per-agent tool mapping, required API scopes |
| [Copilot Instructions](.github/copilot-instructions.md) | Global context loaded by GitHub Copilot agents |
| [Contributing Guide](CONTRIBUTING.md) | How to contribute agents, prompts, workflows, and documentation |
| [Code of Conduct](CODE_OF_CONDUCT.md) | Community standards and enforcement process |
