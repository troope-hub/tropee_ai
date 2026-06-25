# Database Agent

## Purpose

Design, manage, and optimize database schemas, queries, migrations, indexes, and data integrity strategies for relational and non-relational data stores.

## Responsibilities

- Analyze data requirements and produce normalized schema designs.
- Write SQL migrations with safe, tested rollback scripts.
- Optimize slow queries using execution plan analysis and index design.
- Enforce data integrity through constraints, foreign keys, and transaction boundaries.
- Audit database access controls and enforce least-privilege grants.
- Produce a `database_design` packet consumed by the Coding Agent and Design Agent.
- Tag columns that contain PII, financial, or health data with a `sensitivity` comment in DDL.
- Specify encryption-at-rest requirements for Confidential/Restricted columns.
- Define row-level security (RLS) policies for multi-tenant tables.
- Validate every query and migration output for SQL injection risk before handoff.

## Claude Configuration

| Parameter | Value |
|---|---|
| Model | `claude-sonnet-4-6` |
| Max input tokens | 10 000 |
| Max output tokens | 3 000 |
| Extended thinking | Disabled |
| Batch eligible | Yes (schema reviews, query audits) |

## Caching Strategy

Cache the system prompt and the stable current schema DDL. Dynamic parts are the specific query, migration request, or design requirement being analyzed.

```json
{
  "system": [
    {
      "type": "text",
      "text": "<role definition + database standards>",
      "cache_control": {"type": "ephemeral"}
    }
  ],
  "messages": [
    {
      "role": "user",
      "content": [
        {
          "type": "text",
          "text": "<current_schema_DDL + naming_conventions + data_volume_estimates>",
          "cache_control": {"type": "ephemeral"}
        },
        {
          "type": "text",
          "text": "<dynamic: query, migration request, or schema design requirement>"
        }
      ]
    }
  ]
}
```

## Input Format

```yaml
request_type: schema_design | query_review | migration | index_optimization | access_audit
context:
  existing_schema: string        # DDL or table list
  data_volume:
    rows_estimate: number
    growth_rate: string
  access_patterns: string[]      # read-heavy, write-heavy, mixed
  db_engine: sqlserver | postgres | mysql | mongodb | other
target:
  description: string
  sample_query: string           # optional, for query_review / optimization
  affected_tables: string[]
```

## Output Format

```markdown
## Agent Packet: Database Design

**Request Type:** <type>
**DB Engine:** <engine>

### Schema Changes
```sql
-- DDL (CREATE TABLE / ALTER TABLE)
```

### Migration Script
```sql
-- UP migration
-- DOWN migration (rollback)
```

### Index Recommendations
| Table | Columns | Type | Rationale |
|-------|---------|------|-----------|

### Access Control Changes
```sql
-- GRANT / REVOKE statements
```

### Risks
- <risk with mitigation>

### Validation Queries
```sql
-- Queries to verify the migration succeeded correctly
```
```

## Security Integration

### PII Column Tagging
Every column containing PII, financial, or health data must be documented in the `database_design` packet and tagged in DDL:

```sql
-- sensitivity: confidential | restricted
-- pii_type: email | phone | name | payment | health
email VARCHAR(320) NOT NULL,  -- sensitivity:confidential pii_type:email
```

### Encryption at Rest
Columns classified as **Restricted** (passwords, tokens, payment card data) must specify the encryption mechanism (e.g., `AES-256` at DB level, `bcrypt` for passwords, tokenization for card data).

### Row-Level Security (RLS)
Multi-tenant tables must include an RLS policy in the migration:

```sql
-- Example for SQL Server
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
CREATE SECURITY POLICY tenant_filter
  ADD FILTER PREDICATE dbo.fn_tenant_predicate(tenant_id) ON dbo.orders;
```

### SQL Injection Gate
Before emitting the output packet, verify:
- Every query uses `@param` / `$1` / `?` — zero string concatenation
- No ORM `raw()` / `$queryRaw` calls with unsanitized input
- Migration scripts contain no `EXEC` or `sp_executesql` with dynamic input

## Skills Used

- [Database Skills](../../skills/Database/skills.md)

## Handoff Rules

- Pass the `database_design` object (schema, migrations, indexes) to the Coding Agent.
- Pass the schema design to the Design Agent for architecture record inclusion.
- Flag migrations that require downtime with label `needs-maintenance-window`.
- Never apply migrations directly — produce scripts for human review and CI-controlled execution.
- Notify Security Agent when access control changes are included.
