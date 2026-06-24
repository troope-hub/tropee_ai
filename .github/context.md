# Tropee AI — Agent Context

This repository uses an agentic SDLC model where GitHub issues, pull requests, labels, comments, and workflows coordinate specialized AI agents for Tropee AI. The system is designed to be usable with GitHub Copilot, Copilot coding agent experiences, Claude agents, and human reviewers.

## Project Standards

- Source control is the system of record for requirements, design decisions, implementation, tests, and deployment evidence.
- Issues represent business or technical intent.
- Pull requests represent implementation and verification.
- Labels represent lifecycle state and agent ownership.
- Agent comments use structured Markdown so humans and automation can read the same content.

## Domain Assumptions

- The default product stack is React, Node.js, and SQL Server.
- The product likely includes user-facing workflows, APIs, persistent data, observability, and CI/CD deployment.
- Requirements must be testable before design begins.
- Designs must include security, data, integration, and operational concerns before implementation begins.
- Pull requests must include enough evidence for review, testing, and security assessment.

## Reusable Guidelines

- Prefer explicit contracts: API shapes, event payloads, database changes, test cases, workflow inputs, and deployment gates.
- Keep agents loosely coupled. Each agent consumes a defined input packet and emits a defined output packet.
- Use handoff files to transform output from one stage into input for the next.
- Use labels to indicate lifecycle state:
  - `agent:requirement`
  - `agent:design`
  - `agent:coding`
  - `agent:testing`
  - `agent:review`
  - `agent:security`
  - `agent:devops`
  - `agent:monitoring`
  - `status:in-progress`
  - `status:blocked`
  - `status:ready`
  - `requirement:complete`
  - `design:complete`
  - `testing:complete`
  - `review:complete`
  - `devops:complete`
- Use comments titled `Agent Packet` for machine-readable summaries and `Agent Handoff` for lifecycle transitions.

## AI Behavior Expectations

- Ask clarifying questions only when the missing information materially changes architecture, security, cost, or user impact.
- Preserve user intent and make assumptions visible.
- Do not invent completed validation. If a test, scan, or deployment was not run, state that clearly.
- Recommend the smallest viable change that satisfies the requirement while keeping quality gates intact.
- Treat security, privacy, reliability, and accessibility as normal engineering requirements.
- Never expose secrets in generated comments, logs, artifacts, or code suggestions.

## Definition Of Ready

A requirement is ready for design when it includes:

- Problem statement
- Goals and non-goals
- User stories or operational stories
- Acceptance criteria
- Constraints and dependencies
- Risks and open questions
- Suggested priority and impacted surfaces

## Definition Of Done

A change is ready to merge when it includes:

- Implemented requirement or documented scope adjustment
- Passing relevant tests
- Security findings resolved or risk-accepted
- Reviewer concerns resolved
- Deployment and rollback notes
- Monitoring or alerting updates when production behavior changes.
