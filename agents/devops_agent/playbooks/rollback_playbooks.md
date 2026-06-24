# Rollback Playbooks

Ordered, executable steps for each rollback scenario. Run these exactly as written — no improvisation under pressure.

---

## Playbook 1: Standard Application Rollback

**When:** Health check fails, error rate spikes, critical smoke test fails within 30 min of deploy.

```
1. Identify previous stable artifact: {PREV_IMAGE_TAG} from deployment history.
2. Trigger re-deploy via GitHub environment: Actions → {ENV} → Re-run last successful deployment.
3. Wait for health check /health → 200 (timeout: 120 s).
4. Confirm error rate returns to baseline (< 0.1%) over 5 min.
5. Run smoke checks from deployment template: all pass.
6. Notify stakeholders: "Rollback complete. {ENV} restored to {PREV_IMAGE_TAG}."
7. File incident report: root cause, timeline, impact, follow-up.
```

**Time to complete:** 5–15 min  
**Risk:** Low — artifacts are immutable, previous version is known-good.

---

## Playbook 2: Database Migration Rollback

**When:** Migration caused data corruption, service errors post-migration, migration script errored mid-run.

```
1. STOP — do not deploy application code while data state is unknown.
2. Assess migration state:
   SELECT * FROM schema_migrations ORDER BY applied_at DESC LIMIT 5;
3. If migration partially applied:
   a. Run reverse migration: {REVERSE_MIGRATION_FILE}.
   b. Verify: expected {N} rows affected, 0 errors.
4. If reverse migration unavailable or data corrupted:
   a. Restore from pre-migration backup: {BACKUP_TAG} from {BACKUP_LOCATION}.
   b. Verify row count: SELECT COUNT(*) FROM {TABLE_NAME} matches pre-migration snapshot.
5. Re-deploy previous artifact {PREV_IMAGE_TAG}.
6. Confirm /health → 200 and smoke checks pass.
7. Notify DBA and engineering lead.
8. Do NOT re-attempt migration until root cause is identified.
```

**Time to complete:** 15–60 min depending on backup size.  
**Risk:** Medium — restoring backup may lose data written after the backup point. Communicate data loss window to stakeholders.

---

## Playbook 3: Feature Flag Rollback (Instant)

**When:** Feature flagged behavior causing errors after partial rollout.

```
1. Disable flag immediately — no re-deploy required:
   UPDATE feature_flags SET enabled_pct = 0, target_ids = '[]'
   WHERE name = '{FLAG_NAME}';
2. Confirm flag is off: GET /admin/flags/{FLAG_NAME} → enabled_pct: 0.
3. Monitor error rate for 5 min — expect return to baseline.
4. If errors persist despite flag off: proceed to Playbook 1 (full rollback).
5. Investigate root cause before re-enabling flag.
```

**Time to complete:** < 2 min  
**Risk:** Very low — flag disable is instant and reversible.

---

## Playbook 4: Emergency Rollback (Production Outage)

**When:** Complete service unavailability, all endpoints returning 5xx.

```
1. Declare incident: notify #incidents channel, page on-call.
2. Identify last known-good deployment from Actions history.
3. Re-deploy immediately — do not wait for root cause analysis.
4. If re-deploy takes > 5 min, consider DNS failover to maintenance page.
5. Once service restored:
   a. Run all smoke checks.
   b. Confirm error rate < 0.1% over 10 min.
6. Freeze further deployments until post-mortem is written.
7. Post-mortem within 24 hours: timeline, root cause, corrective actions.
```

**Time to complete:** 5–20 min  
**Escalation:** If not restored in 20 min, escalate to engineering manager.

---

## Quick Reference Card

| Scenario | Playbook | Est. Time | Risk |
|----------|---------|-----------|------|
| App error spike post-deploy | 1 | 5–15 min | Low |
| Migration data corruption | 2 | 15–60 min | Medium |
| Feature flag causing errors | 3 | < 2 min | Very low |
| Full service outage | 4 | 5–20 min | Low |

## Contacts

| Role | When to Contact |
|------|----------------|
| DBA | Any database migration rollback (Playbook 2) |
| Engineering Lead | Production outage lasting > 10 min |
| Product Manager | Any data loss scenario |
| On-call | Paged automatically via alert; manual page in emergency |
