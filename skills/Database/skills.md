# Database Skills

Extends: [Common Skills](../common/common-skills.md)

## Capabilities

### Schema Design
- Apply normalization to 3NF; document deliberate denormalization with rationale.
- Choose appropriate data types: prefer smallest that fits (e.g., `TINYINT` over `INT` for flags).
- Define primary keys (surrogate `IDENTITY`/`SERIAL` preferred; natural keys for reference tables).
- Enforce referential integrity with foreign key constraints and `ON DELETE` / `ON UPDATE` rules.
- Use check constraints for domain rules (e.g., `status IN ('active','inactive')`).
- Name tables in singular (`user`, not `users`); columns in `snake_case`.
- Separate audit columns (`created_at`, `updated_at`, `created_by`) on every entity table.

### Migrations
- Every migration has an `UP` (apply) and `DOWN` (rollback) script.
- Test `DOWN` scripts in a staging environment before merging.
- Keep migrations additive where possible: add columns nullable first, backfill, then add constraint.
- Never rename or drop columns in the same migration as a new column add.
- Use a migration tool version column (e.g., Flyway `V`, Liquibase changeset) for auditability.
- Flag migrations that lock tables for > 1 second as `needs-maintenance-window`.

### Query Optimization
- Read execution plans (EXPLAIN / EXPLAIN ANALYZE / SQL Server estimated plan) before recommending indexes.
- Prefer covering indexes (include all projected columns) over composite indexes for read-heavy queries.
- Identify and eliminate N+1 query patterns in ORM usage.
- Avoid `SELECT *`; project only required columns.
- Avoid implicit type conversions in WHERE clauses (e.g., `WHERE varchar_col = 123`).
- Use parameterized queries exclusively; never concatenate user input into SQL.
- For pagination: prefer keyset pagination (`WHERE id > :last_id`) over `OFFSET`/`LIMIT` on large tables.

### Index Design
- Index foreign key columns that are not already part of the primary key.
- Avoid over-indexing write-heavy tables: each index adds write overhead.
- Use partial indexes for filtered queries on large tables (e.g., `WHERE deleted_at IS NULL`).
- Monitor index fragmentation and rebuild when > 30% fragmented.
- Remove duplicate and unused indexes identified by query plans or `sys.dm_db_index_usage_stats`.

### Transactions & Integrity
- Wrap multi-statement operations that must be atomic in an explicit transaction.
- Keep transactions short; avoid user interaction inside a transaction.
- Use optimistic locking (version/ETag column) for concurrent update scenarios.
- Use pessimistic locking (`SELECT ... FOR UPDATE`) only when collision rate is high.
- Never swallow transaction errors; always rollback on exception.

### Access Control
- Apply least privilege: application user grants only `SELECT`, `INSERT`, `UPDATE`, `DELETE` on needed tables.
- Use role-based grants: grant to role, assign role to user.
- Never grant `ALTER`, `DROP`, or `CREATE` to the application runtime user.
- Migration user is separate from runtime user and is used only by CI/CD.
- Audit privileged access changes in the migration log.

### Non-Relational (NoSQL) Patterns
- Design documents around access patterns, not normalization.
- Avoid unbounded arrays in documents (cap size; use a separate collection for large lists).
- Define TTL indexes for ephemeral data (sessions, OTPs, cache entries).
- Use atomic operations (`$inc`, `$push`, conditional writes) instead of read-modify-write loops.

## Tools & Standards

- **Primary DB:** SQL Server with parameterized queries or a validated ORM
- **Migration tool:** Flyway / Liquibase / EF Core Migrations (project-dependent)
- **Query plan tool:** SQL Server Management Studio estimated/actual plan, `EXPLAIN ANALYZE` (Postgres)
- **ORM:** Entity Framework Core, Prisma, TypeORM (prefer repository pattern)
- **Testing:** Integration tests against real DB (never mock the database layer)
- **Naming:** Tables `singular_snake_case`, columns `snake_case`, indexes `IX_<table>_<cols>`, FKs `FK_<table>_<ref_table>`

## Best Practices

1. **Before Schema Changes:**
   - Review existing schema DDL and naming conventions.
   - Estimate row count and growth rate to size indexes correctly.
   - Identify all access patterns (who reads what, how often, with what filters).

2. **During Migration Authoring:**
   - Write DOWN script immediately after UP script, not as an afterthought.
   - Test on a data copy that matches production volume.
   - Check if the migration requires a maintenance window; flag early.

3. **After Migration Applied:**
   - Run validation queries to confirm data integrity.
   - Check query plans on affected queries to verify index usage.
   - Monitor table sizes and index fragmentation post-migration.

## Validation Rules

- ✅ All queries use parameterized inputs — no string concatenation.
- ✅ Every migration has a working DOWN (rollback) script.
- ✅ Application runtime user has no DDL privileges (`ALTER`, `DROP`, `CREATE`).
- ✅ Referential integrity enforced with FK constraints or documented exception.
- ✅ Migrations requiring table locks flagged as `needs-maintenance-window`.
- ✅ Index design reviewed against query execution plans, not added blindly.
- ✅ No secrets, connection strings, or PII in migration scripts.
