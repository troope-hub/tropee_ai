# Contributing to Tropee AI

Thank you for your interest in improving Tropee AI. This guide explains the rules for every type of contribution — agent definitions, prompts, workflows, skills libraries, and documentation.

---

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Types of Contributions](#types-of-contributions)
- [Development Setup](#development-setup)
- [Repository Conventions](#repository-conventions)
- [Agent Definition Rules](#agent-definition-rules)
- [Prompt File Rules](#prompt-file-rules)
- [Handoff File Rules](#handoff-file-rules)
- [Workflow Rules](#workflow-rules)
- [Skills Library Rules](#skills-library-rules)
- [Pull Request Process](#pull-request-process)
- [Commit Conventions](#commit-conventions)
- [Testing Your Changes](#testing-your-changes)
- [Reporting Bugs](#reporting-bugs)
- [Proposing New Agents or Phases](#proposing-new-agents-or-phases)

---

## Code of Conduct

This project follows the [Contributor Covenant Code of Conduct](CODE_OF_CONDUCT.md). By participating you agree to uphold it. Report unacceptable behavior to the project maintainers.

---

## Types of Contributions

| Type | Where | Examples |
|------|-------|---------|
| **Agent improvements** | `.github/agents/`, `.claude/agents/` | Better instructions, new output fields, model tier changes |
| **Prompt tuning** | `.github/prompts/`, `.claude/prompts/` | Tighter output formats, additional context, token reduction |
| **Handoff rules** | `.github/handoffs/`, `.claude/handoffs/` | Gate criteria changes, new downstream triggers |
| **Workflow changes** | `.github/workflows/` | New triggers, parallel job additions, gate condition fixes |
| **Skills library** | `skills/` | New reference content, updated checklists, pattern additions |
| **Input compression** | `agents/` | Templates, mock factories, snippet library additions |
| **Documentation** | `docs/`, `README.md`, `*.md` | Corrections, new examples, architecture clarifications |
| **Bug reports** | GitHub Issues | Misfired triggers, broken handoffs, incorrect agent output |

---

## Development Setup

### Prerequisites

- Git
- GitHub account with access to this repository
- GitHub Actions enabled on your fork
- Anthropic API key (for local testing of Claude agents)
- GitHub Copilot subscription (for testing Copilot agent definitions)

### Fork and clone

```bash
git clone https://github.com/<your-username>/tropee_ai.git
cd tropee_ai
git remote add upstream https://github.com/tropee-ai/tropee_ai.git
```

### Environment variables

Copy the example environment file and fill in your credentials:

```bash
cp .claude/mcp-guide.md /tmp/mcp-guide-reference.md
```

Minimum variables needed to run Claude agents locally:

```bash
export GITHUB_TOKEN=ghp_xxx
export ANTHROPIC_API_KEY=sk-ant-xxx
```

Full variable list and MCP scopes: [.claude/mcp-guide.md](.claude/mcp-guide.md)

---

## Repository Conventions

### Directory ownership

| Directory | Owns |
|-----------|------|
| `.github/agents/` | GitHub Copilot agent definitions |
| `.github/prompts/` | Copilot prompt files |
| `.github/workflows/` | GitHub Actions (triggers + orchestration) |
| `.github/handoffs/` | Inter-agent handoff rules (Copilot format) |
| `.claude/agents/` | Claude Code agent definitions (model + caching) |
| `.claude/prompts/` | Claude-specific prompt files |
| `.claude/handoffs/` | Claude inter-agent handoff specs |
| `agents/` | Input compression libraries (templates, snippets, mocks) |
| `skills/` | Per-role reference skill files |
| `docs/` | Shared architecture and pattern documentation |

Changes to both the `.github/` and `.claude/` counterpart of the same agent must be made in the same PR — they must stay in sync.

### Naming

- Agent definition files: `<role>-agent.md` (e.g., `security-agent.md`)
- Prompt files: `<role>.md` (e.g., `security.md`)
- Handoff files: `<from>-to-<to>.md` (e.g., `design-to-coding.md`)
- Workflow files: `<trigger-description>.yml` (e.g., `pr-review.yml`)

---

## Agent Definition Rules

Agent definitions live in `.github/agents/` (Copilot format) and `.claude/agents/` (Claude Code format). Every agent definition must:

1. **Declare its trigger label** — the GitHub label that activates this agent.
2. **Declare its output label** — the label it applies when its Agent Packet is complete.
3. **List its blocking conditions** — what causes it to apply `status:blocked` instead of the completion label.
4. **Define the Agent Packet header** — the exact `## Agent Packet: <Name>` heading its output must start with.
5. **Reference its prompt file** — the matching file in the `/prompts/` directory.

When changing an agent's model tier, update both:
- `.claude/agents/<role>-agent.md` — `model:` field
- `.claude/model-selection.md` — the rationale table

Model tier guide:

| Tier | Use When |
|------|----------|
| `claude-haiku-4-5` | High-volume, low-complexity tasks (status checks, report aggregation) |
| `claude-sonnet-4-6` | Standard SDLC reasoning (most agents) |
| `claude-sonnet-4-6` + Extended Thinking | Complex multi-step decisions (Design, Security, Review) |

Do not add Extended Thinking to agents that currently do not use it without a token budget justification in the PR description.

---

## Prompt File Rules

Prompt files in `.github/prompts/` and `.claude/prompts/` are the system prompts loaded by each agent. Rules:

1. **Keep outputs structured.** Every agent output must begin with the `## Agent Packet:` header. Do not remove or rename this header — downstream agents parse it.
2. **Reference skill files by path.** When a prompt needs to refer to standards, link to the matching `skills/` file rather than duplicating content inline.
3. **Preserve token budget comments.** Lines marked `<!-- token-budget -->` exist to preserve compression ratios documented in `TOKEN_ANALYSIS.md`. Do not remove them.
4. **Risk-gated sections must stay.** Any section that begins with `<!-- risk: HIGH -->` or similar must remain conditional — do not collapse it into the base prompt.
5. **One prompt file per agent.** Do not share a prompt file between two agents.

---

## Handoff File Rules

Handoff files define the gate criteria between pipeline phases. Every handoff file must:

1. **List required fields** — the exact fields the upstream Agent Packet must contain before the downstream agent is triggered.
2. **List blocking conditions** — conditions that prevent the handoff and result in `status:blocked`.
3. **Name the downstream trigger label** — the label that fires the next GitHub Actions workflow.

If you add a required field to a handoff, you must also add that field to the upstream agent's prompt so it is always produced. These changes must be in the same commit.

---

## Workflow Rules

GitHub Actions workflows in `.github/workflows/` are the orchestration layer. Rules:

1. **One workflow per trigger.** Do not combine unrelated triggers into a single workflow file.
2. **All agents must run with `continue-on-error: false`.** A failing agent step must fail the workflow — do not swallow errors.
3. **Parallel jobs (Testing, Review, Security) must all pass** before the `review:complete` label is applied. Do not relax this gate.
4. **Do not hardcode issue or PR numbers.** Always use `${{ github.event.issue.number }}` or equivalent context variables.
5. **Token budget environment variables** (`MAX_TOKENS`, `CACHE_TTL`) must be preserved on every Claude invocation step.
6. **Never remove the `status:blocked` label application** from a workflow's error handler.

To add a new workflow:
- Name it following the `<trigger-description>.yml` convention.
- Add it to the workflow table in `README.md`.
- Add a matching row in the GitHub Actions section.

---

## Skills Library Rules

Files under `skills/` are reference documents loaded by agents as context. Rules:

1. **No executable code.** Skills files are markdown reference only — no scripts, no templates with placeholders.
2. **Cite the source.** If content comes from a published standard (OWASP, STRIDE, INVEST), cite it.
3. **Keep each file under 500 lines.** Skills files are loaded into agent context; large files waste tokens. Split by sub-domain if a file grows beyond this.
4. **Common skills go in `skills/common/`.** Do not duplicate cross-cutting content (e.g., Git conventions, label definitions) across per-role files.

---

## Pull Request Process

1. **Branch from `main`.**

   ```bash
   git checkout -b <type>/<short-description>
   ```

   Branch type prefixes: `feat/`, `fix/`, `docs/`, `refactor/`, `chore/`

2. **Fill in the PR template completely.** Every field in [`.github/pull_request_template.md`](.github/pull_request_template.md) is required. PRs with empty sections will not be reviewed.

3. **Link the GitHub Issue.** Every PR must reference an open issue in the `Linked Work` section. If no issue exists, open one first.

4. **Pass all automated checks.** The `pr-review.yml` workflow runs Testing, Review, and Security agents in parallel on every PR. All three must pass (green) before a maintainer will review.

5. **One concern per PR.** Do not mix agent changes with workflow changes with documentation updates. If changes are interdependent, open them as a stack with explicit PR links.

6. **Squash on merge.** PRs are merged with squash-merge to keep the main branch history linear. Write a meaningful squash commit message — it becomes the permanent record.

---

## Commit Conventions

Use [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <short imperative summary>

[optional body — what and why, not how]
```

**Types:** `feat`, `fix`, `docs`, `refactor`, `test`, `chore`

**Scopes:** match the directory or agent name — `security-agent`, `pr-review-workflow`, `skills/coding`, `handoffs`, `readme`

Examples:

```
feat(security-agent): add supply chain provenance check to SBOM output
fix(pr-review-workflow): apply status:blocked when security agent exits non-zero
docs(readme): add MCP credential setup for Atlassian
refactor(design-prompt): reduce token usage by referencing skills/Design instead of inline patterns
```

Keep the subject line under 72 characters. Do not end it with a period.

---

## Testing Your Changes

### Agent definition changes

1. Create a test GitHub Issue in your fork with a realistic feature description.
2. Apply the trigger label for the agent you changed.
3. Confirm the agent fires via the Actions tab and produces a correctly structured Agent Packet comment.
4. Confirm the output label is applied and the next phase triggers correctly.

### Prompt changes

Run the affected agent manually using Claude Code:

```bash
claude --agent <role>-agent "Describe a realistic input scenario here"
```

Check:
- Output starts with `## Agent Packet: <Name>`
- All required fields declared in the handoff file are present
- Risk-gated sections appear only when appropriate

### Workflow changes

1. Push the changed workflow to your fork.
2. Trigger it manually from **Actions → Run workflow**.
3. Check that all steps complete with exit code 0, or that failures correctly apply `status:blocked`.

### Skills and documentation changes

No automated test is required, but verify with a maintainer that the change does not contradict content in `docs/` or other `skills/` files.

---

## Reporting Bugs

Open a GitHub Issue using the **Bug Report** template. Include:

- Which agent produced unexpected output (or failed to fire)
- The GitHub Issue or PR URL where the problem occurred
- The exact Agent Packet comment (or absence of one) that was the symptom
- The label state on the issue/PR at the time of the failure
- The Actions run URL if a workflow errored

Do not include API keys or tokens in bug reports.

---

## Proposing New Agents or Phases

New agents add meaningful orchestration overhead and must be justified. Before building:

1. Open a **Feature Proposal** issue with:
   - The gap in the current pipeline the new agent addresses
   - The trigger label and completion label
   - The upstream and downstream agents it connects to
   - Estimated token cost per pipeline run (compare to `TOKEN_ANALYSIS.md` baselines)
   - Which model tier is appropriate and why

2. Get maintainer approval on the issue before writing any code.

3. A new agent requires all of the following in one PR:
   - `.github/agents/<role>-agent.md`
   - `.claude/agents/<role>-agent.md`
   - `.github/prompts/<role>.md`
   - `.claude/prompts/<role>.md`
   - `.github/handoffs/<upstream>-to-<role>.md`
   - `.github/handoffs/<role>-to-<downstream>.md`
   - `.claude/handoffs/` counterparts
   - A new GitHub Actions workflow
   - Updated label list in `README.md`
   - Updated pipeline diagram in `README.md`
   - A new row in the Agent Overview table in `README.md`

Partial agent implementations will not be merged.

---

## Questions

Open a GitHub Discussion or comment on the relevant issue. Do not open an issue just to ask a question.
