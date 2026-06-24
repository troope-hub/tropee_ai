# Deployment Templates

Copy the matching template into the DevOps Agent Packet. Replace placeholders in `{braces}`.

---

## Template 1: Standard Deployment (No Migration)

```markdown
### Deployment Plan

1. Confirm merge commit `{SHA}` is green on all required CI checks.
2. Confirm artifact `{IMAGE_TAG}` is present in container registry.
3. Trigger deployment to `{ENV}` via GitHub environment gate.
4. Wait for health check `/health` to return 200 within 120 s.
5. Smoke test: verify `{CRITICAL_ENDPOINT}` returns expected response.
6. Declare deployment complete if all smoke checks pass.

### Rollback Plan

1. Re-deploy previous artifact `{PREV_IMAGE_TAG}` via GitHub environment gate.
2. Confirm `/health` returns 200 on previous version.
3. File incident if rollback was due to a production defect.
```

---

## Template 2: Deployment with Database Migration

```markdown
### Migration Plan

Pre-deployment:
1. Back up table `{TABLE_NAME}` → snapshot `{BACKUP_TAG}` in `{BACKUP_LOCATION}`.
2. Run migration script `{MIGRATION_FILE}`:
   - Expected: {N} rows affected, 0 errors.
   - On error: stop, do NOT continue to deployment, restore from backup.
3. Verify schema: confirm new columns `{COL_LIST}` exist.

### Deployment Plan

4. Deploy artifact `{IMAGE_TAG}` to `{ENV}`.
5. Wait for health check `/health` to return 200 within 120 s.
6. Smoke test: `{SMOKE_TEST_STEPS}`.

### Rollback Plan

1. Re-deploy `{PREV_IMAGE_TAG}`.
2. Run reverse migration `{REVERSE_MIGRATION_FILE}` (if backward-incompatible).
3. Confirm `/health` returns 200.
4. Restore table snapshot if data integrity is compromised.

### Failure Behavior at Each Migration Step

| Step | On Failure | Action |
|------|-----------|--------|
| Backup | Backup fails | Abort — do not proceed |
| Migration | Script errors | Restore from backup; page on-call |
| Deployment | Health check fails | Rollback artifact; assess data state |
| Smoke test | Critical endpoint fails | Rollback artifact |
```

---

## Template 3: Feature Flag Rollout

```markdown
### Deployment Plan

1. Deploy `{IMAGE_TAG}` (flag off by default — no user impact on deploy).
2. Confirm `/health` returns 200.
3. Enable flag `{FLAG_NAME}` for internal users: set `enabled_pct=0`, `target_ids=[{INTERNAL_IDS}]`.
4. Monitor for 30 min: error rate < 0.1%, latency < baseline + 10%.
5. Ramp to 10% → 50% → 100% with 30 min observation window at each step.

### Rollback Plan

1. Set `{FLAG_NAME}` `enabled_pct=0` immediately (instant, no re-deploy needed).
2. If state corruption detected, re-deploy `{PREV_IMAGE_TAG}` and run data repair script.
```

---

## CI Check Requirements

All deployments require these checks to be green:

| Check | Required |
|-------|---------|
| unit-tests | Yes |
| integration-tests | Yes |
| build | Yes |
| security-scan (CodeQL) | Yes |
| dependency-review | Yes |
| secret-scanning | Yes |
