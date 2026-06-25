# MCP Integration Guide

Model Context Protocol (MCP) servers extend every agent in this pipeline with live access to external tools — GitHub, Jira, Confluence, Figma, Slack, PostgreSQL, Sentry, and more.

---

## MCP Server Registry

| Server | Package / Image | Used By Agents | Purpose |
|--------|----------------|---------------|---------|
| **github** | `ghcr.io/github/github-mcp-server` | All | Issues, PRs, code search, workflows, deployments |
| **atlassian** | `@atlassian/mcp-atlassian` | BO, PO, Manager, Requirement, Design | Jira tickets + Confluence pages |
| **figma** | `figma-developer-mcp` | BO, Design, PO | Design files, components, prototypes |
| **slack** | `@modelcontextprotocol/server-slack` | Manager | Status alerts, blocker notifications |
| **postgres** | `@modelcontextprotocol/server-postgres` | Database | Live schema introspection, query analysis |
| **brave-search** | `@modelcontextprotocol/server-brave-search` | Security | CVE research, OWASP lookups, advisory search |
| **sentry** | `@sentry/mcp-server` | Monitoring | Error events, releases, performance data |

---

## Setup

### Option A — Claude Code (`.mcp.json`)

The `.mcp.json` at the project root is loaded automatically by Claude Code when you open this directory.

Set environment variables before launching Claude Code:

```bash
# GitHub
export GITHUB_TOKEN=ghp_xxxxxxxxxxxxxxxxxxxx

# Atlassian
export CONFLUENCE_URL=https://yourorg.atlassian.net/wiki
export CONFLUENCE_USERNAME=you@example.com
export CONFLUENCE_API_TOKEN=your_api_token
export JIRA_URL=https://yourorg.atlassian.net
export JIRA_USERNAME=you@example.com
export JIRA_API_TOKEN=your_api_token

# Figma
export FIGMA_API_KEY=figd_xxxxxxxxxxxxxxxxxxxx

# Slack
export SLACK_BOT_TOKEN=xoxb-xxxxxxxxxxxxxxxxxxxx
export SLACK_TEAM_ID=T0XXXXXXXXX

# PostgreSQL
export DATABASE_URL=postgresql://user:password@host:5432/dbname

# Brave Search
export BRAVE_API_KEY=your_brave_api_key

# Sentry
export SENTRY_AUTH_TOKEN=your_auth_token
export SENTRY_ORG_SLUG=your-org-slug
```

Store these in a local `.env.mcp` file (gitignored) and source it:

```bash
source .env.mcp   # bash / zsh
```

Or add them to your shell profile for permanent access.

### Option B — GitHub Copilot in VS Code (`.vscode/mcp.json`)

The `.vscode/mcp.json` file is loaded by VS Code when GitHub Copilot Chat MCP support is enabled.

**Prerequisite:** VS Code 1.100+ with GitHub Copilot Chat extension.

VS Code will prompt you for each credential the first time you use a Copilot Chat agent that needs a particular MCP server. Credentials are stored securely in VS Code's secret storage — they are never written to disk.

**Enable MCP in VS Code settings:**
```json
{
  "github.copilot.chat.experimental.mcp.enabled": true
}
```

Then use `@github`, `@atlassian`, `@figma`, etc. in Copilot Chat to invoke the servers.

### Option C — Direct `claude mcp add` commands

Add servers permanently to your Claude Code installation:

```bash
# GitHub (Docker)
claude mcp add github \
  docker run -i --rm -e GITHUB_PERSONAL_ACCESS_TOKEN ghcr.io/github/github-mcp-server \
  --env GITHUB_PERSONAL_ACCESS_TOKEN=$GITHUB_TOKEN

# Atlassian
claude mcp add atlassian \
  npx -y @atlassian/mcp-atlassian \
  --env CONFLUENCE_URL=$CONFLUENCE_URL \
  --env CONFLUENCE_USERNAME=$CONFLUENCE_USERNAME \
  --env CONFLUENCE_API_TOKEN=$CONFLUENCE_API_TOKEN \
  --env JIRA_URL=$JIRA_URL \
  --env JIRA_USERNAME=$JIRA_USERNAME \
  --env JIRA_API_TOKEN=$JIRA_API_TOKEN

# Figma
claude mcp add figma \
  npx -y figma-developer-mcp --stdio \
  --env FIGMA_API_KEY=$FIGMA_API_KEY

# Slack
claude mcp add slack \
  npx -y @modelcontextprotocol/server-slack \
  --env SLACK_BOT_TOKEN=$SLACK_BOT_TOKEN \
  --env SLACK_TEAM_ID=$SLACK_TEAM_ID

# PostgreSQL
claude mcp add postgres \
  npx -y @modelcontextprotocol/server-postgres $DATABASE_URL

# Brave Search
claude mcp add brave-search \
  npx -y @modelcontextprotocol/server-brave-search \
  --env BRAVE_API_KEY=$BRAVE_API_KEY

# Sentry
claude mcp add sentry \
  npx -y @sentry/mcp-server \
  --env SENTRY_AUTH_TOKEN=$SENTRY_AUTH_TOKEN \
  --env SENTRY_ORG_SLUG=$SENTRY_ORG_SLUG
```

---

## Per-Agent MCP Tool Mapping

### BO Agent — Business Owner

| MCP Server | Tools Used | What It Enables |
|------------|-----------|-----------------|
| `atlassian` | `confluence_create_page`, `jira_get_epic` | Publish business cases to Confluence; read Jira epics for context |
| `figma` | `figma_get_file`, `figma_get_components` | Review wireframes and design specs before approving feature scope |

**Example prompts:**
- "Create a Confluence page in the PROD space with this business case for the 2FA feature"
- "Read the Figma file for the profile export design and check it matches the approved scope"

---

### PO Agent — Product Owner

| MCP Server | Tools Used | What It Enables |
|------------|-----------|-----------------|
| `github` | `create_issue`, `update_issue`, `add_labels` | Create GitHub issues from approved stories; apply sensitivity labels |
| `atlassian` | `jira_create_issue`, `jira_update_issue`, `jira_get_sprint` | Sync stories to Jira; link GitHub issues to Jira epics |
| `figma` | `figma_get_file`, `figma_get_node` | Read wireframes when writing AC for UI stories |

**Example prompts:**
- "Create GitHub issues for all 6 stories in this sprint plan and apply the correct labels"
- "Sync the approved stories to the Jira sprint TROPEE-Q3-Sprint4"
- "Read the Figma checkout flow and write AC for the payment UI story"

---

### Manager Agent

| MCP Server | Tools Used | What It Enables |
|------------|-----------|-----------------|
| `github` | `list_issues`, `list_pull_requests`, `get_workflow_run` | Pull live sprint state for RAG calculation |
| `slack` | `post_message`, `list_channels` | Post RAG status reports and blocker alerts to team channels |
| `atlassian` | `confluence_create_page`, `confluence_update_page` | Publish weekly status reports to Confluence |

**Example prompts:**
- "Post the current RED status to the #engineering channel in Slack with the blocker details"
- "Update the Sprint 12 status page on Confluence with today's RAG report"

---

### Requirement Agent

| MCP Server | Tools Used | What It Enables |
|------------|-----------|-----------------|
| `github` | `get_issue`, `list_issue_comments`, `search_code` | Read full issue thread for context; search codebase for related patterns |
| `atlassian` | `jira_get_issue`, `jira_add_comment` | Link back to parent Jira epic; post requirement summary to Jira ticket |

**Example prompts:**
- "Read all comments on GitHub issue #142 and summarise the clarifications before writing the spec"
- "After writing the spec, post a summary comment to the linked Jira ticket TROP-88"

---

### Design Agent

| MCP Server | Tools Used | What It Enables |
|------------|-----------|-----------------|
| `figma` | `figma_get_file`, `figma_get_frames`, `figma_get_styles` | Read wireframes, component library, and design tokens to align architecture with UI specs |
| `github` | `search_code`, `get_file_contents`, `list_commits` | Read existing codebase patterns before proposing architecture |
| `atlassian` | `confluence_create_page`, `confluence_get_page` | Publish Architecture Decision Records (ADRs) to Confluence; read existing ADRs |

**Example prompts:**
- "Read the Figma file for the 2FA flow and extract the component structure before designing the frontend architecture"
- "Create a Confluence ADR page in the Architecture space for this design decision"
- "Search the codebase for existing auth patterns before designing the new 2FA service"

---

### Database Agent

| MCP Server | Tools Used | What It Enables |
|------------|-----------|-----------------|
| `postgres` | `query`, `list_tables`, `describe_table` | Introspect live schema to validate migrations, check existing indexes, confirm column types |
| `github` | `search_code`, `get_file_contents` | Read existing migration history to understand current schema evolution |

**Example prompts:**
- "Describe the current `users` table in the database before designing the `user_2fa_config` migration"
- "List all tables with columns containing 'email' to check which PII columns are already tagged"
- "Show me all existing migration files that touch the auth schema"

---

### Coding Agent

| MCP Server | Tools Used | What It Enables |
|------------|-----------|-----------------|
| `github` | `search_code`, `get_file_contents`, `create_pull_request`, `create_or_update_file` | Read codebase for patterns; create PR with implementation |

**Example prompts:**
- "Search the codebase for how we currently handle rate limiting before implementing the OTP rate limiter"
- "Create a PR with the 2FA service implementation files"

---

### Testing Agent

| MCP Server | Tools Used | What It Enables |
|------------|-----------|-----------------|
| `github` | `get_workflow_run`, `list_workflow_runs`, `get_pull_request`, `get_file_contents` | Read CI results, access test files, check coverage reports from workflow artifacts |

**Example prompts:**
- "Get the latest CI run for PR #89 and summarise which tests are failing"
- "Read the existing auth test file to understand the current test pattern before generating new 2FA tests"

---

### Security Agent

| MCP Server | Tools Used | What It Enables |
|------------|-----------|-----------------|
| `brave-search` | `search` | Look up CVEs for specific dependency versions, search OWASP advisories, research attack patterns |
| `github` | `get_file_contents`, `search_code`, `list_pull_request_files` | Read dependency manifests, scan code for vulnerability patterns |

**Example prompts:**
- "Search for CVEs affecting jsonwebtoken versions below 9.0.0"
- "Search OWASP for the current TOTP implementation best practices before reviewing the OTP service"
- "Read the package.json and package-lock.json to check all auth-related dependency versions"

---

### Review Agent

| MCP Server | Tools Used | What It Enables |
|------------|-----------|-----------------|
| `github` | `get_pull_request`, `list_pull_request_files`, `get_pull_request_diff`, `create_review` | Read full PR diff; post structured review as a GitHub review (not just a comment) |

**Example prompts:**
- "Get the full diff for PR #89 and run the 5-table review"
- "Submit a review on PR #89 marking it as APPROVED with the review packet as the review body"

---

### DevOps Agent

| MCP Server | Tools Used | What It Enables |
|------------|-----------|-----------------|
| `github` | `get_workflow_run`, `list_workflow_runs`, `get_deployment`, `list_deployments` | Check build status, read deployment logs, verify environment state |

**Example prompts:**
- "Get the latest workflow run for the merge to main and confirm all CI checks passed"
- "List the last 5 deployments to production and confirm the rollback target is available"

---

### Monitoring Agent

| MCP Server | Tools Used | What It Enables |
|------------|-----------|-----------------|
| `sentry` | `get_issues`, `list_events`, `get_release`, `resolve_issue` | Read post-deploy error events; verify no new issues in the observation window |
| `github` | `get_deployment`, `get_workflow_run` | Cross-reference deployment time with Sentry error spike timestamps |

**Example prompts:**
- "Check Sentry for any new error events in the last 30 minutes that match the 2FA service"
- "Get the Sentry release for the current deployment and confirm error rate is below the 0.1% threshold"

---

## API Tokens and Credentials

### What to get and where

| MCP Server | Credential | Where to Generate |
|------------|-----------|------------------|
| GitHub | Personal Access Token | GitHub → Settings → Developer Settings → Personal access tokens → Fine-grained |
| Atlassian | API Token | https://id.atlassian.com/manage-profile/security/api-tokens |
| Figma | Personal Access Token | Figma → Account → Settings → Personal access tokens |
| Slack | Bot Token | https://api.slack.com/apps → Create App → OAuth & Permissions → Bot Token |
| PostgreSQL | Connection string | Your DBA or cloud provider (AWS RDS, Supabase, Neon, etc.) |
| Brave Search | API Key | https://brave.com/search/api → Register for developer access |
| Sentry | Auth Token | Sentry → User Settings → API Tokens |

### GitHub token scopes required

For the GitHub MCP Server, create a **fine-grained personal access token** with:

```
Repository permissions:
  Issues:           Read & Write
  Pull requests:    Read & Write
  Contents:         Read
  Metadata:         Read
  Actions:          Read
  Deployments:      Read
  Workflows:        Read
```

### Slack app scopes required

```
Bot Token Scopes:
  channels:read
  chat:write
  chat:write.public
  users:read
```

---

## Security Notes

- **Never commit credentials.** `.env.mcp` is gitignored. The `.mcp.json` and `.vscode/mcp.json` files only reference environment variable names (`${VAR}`) — never actual values.
- **Use read-only database access.** The PostgreSQL MCP server should connect with a read-only user (`SELECT` only). Never use the application's write credentials.
- **GitHub token scope is minimal.** Use fine-grained tokens scoped to this repository only. Do not use a token with `repo:*` on organization-wide access.
- **Rotate tokens** on the same schedule as your application secrets (at minimum quarterly).
- **Sentry tokens** should be scoped to `event:read`, `project:read`, `org:read` only — not `project:write` or `org:admin`.
