# Review Agent Templates

Use these templates to structure the review output instead of writing from scratch.
Token saving: fill-in-the-blank (300 tokens) vs unstructured prose review (1,200 tokens per section).

---

## Template 1: AC Verification Checklist

Generate from the requirement packet's acceptance criteria. Mark each with evidence from the PR diff and test results.

```markdown
## Acceptance Criteria Verification

| AC# | Criterion | Implemented | Evidence | Gap |
|-----|-----------|-------------|----------|-----|
| AC1 | {text} | ✅ | {file}:{line} | — |
| AC2 | {text} | ✅ | test `{name}` passes | — |
| AC3 | {text} | ⚠️ Partial | {reason} | {follow-up} |
| AC4 | {text} | ❌ Missing | — | BLOCKING |

Result: {N}/{total} ACs satisfied — {Pass / Partial / Fail}
```

**Rules:**
- ✅ only when implementation AND test evidence both exist.
- ⚠️ when partially implemented or tested.
- ❌ is always blocking — do not approve.

---

## Template 2: Design Contract Coverage

Check that the implementation matches the Design Agent's API, schema, and service boundary decisions.

```markdown
## Design Contract Coverage

| Contract | Spec | Implemented | Match |
|----------|------|-------------|-------|
| `POST /resource` request shape | `{ field: type }` | `{ field: type }` | ✅ |
| `POST /resource` response shape | `{ id, name }` | `{ id, name }` | ✅ |
| Error: 409 on duplicate | Spec says 409 | Throws `CONFLICT (409)` | ✅ |
| Table `resources` columns | `id, user_id, name, created_at` | See migration | ✅ |
| Auth guard on all endpoints | Required | Middleware present | ✅ |

Result: {N}/{total} contracts satisfied
```

---

## Template 3: Regression Risk Matrix

Identify components touched by this change and confirm existing test coverage.

```markdown
## Regression Risk

| Component | Change Type | Risk | Regression Test | Status |
|-----------|------------|------|----------------|--------|
| {component} | Modified | LOW / MEDIUM / HIGH | `test_{name}` | ✅ Pass |
| {component} | Indirectly touched | LOW | `test_{name}` | ✅ Pass |
| {component} | No change | — | — | N/A |

Regression verdict: ✅ Low risk / ⚠️ Medium risk / ❌ High risk — {reason}
```

---

## Template 4: Architecture Decision Tree

Use this decision tree to validate that the implementation is consistent with the approved design — faster than re-reading the full design packet.

```markdown
## Architecture Validation

1. Does the implementation match the approved design?
   - APIs: ✅ / ❌ {discrepancy}
   - Schema: ✅ / ❌ {discrepancy}
   - Service boundaries: ✅ / ❌ {discrepancy}
   - Error handling: ✅ / ❌ {discrepancy}
   - Logging: ✅ / ❌ {discrepancy}

2. Are there unreviewed design decisions?
   - {Yes: flag for human sign-off} / No

3. Does the code introduce new patterns not in the design?
   - {Yes: document and assess risk} / No

Architecture verdict: ✅ Consistent / ⚠️ Minor deviation / ❌ Blocking deviation
```

---

## Template 5: Findings Table

Use this as the primary output table for all review findings.

```markdown
## Findings

| Severity | File | Line | Finding | Recommended Fix |
|----------|------|------|---------|----------------|
| blocking | `src/service.ts` | 42 | {description} | {fix} |
| non-blocking | `src/controller.ts` | 87 | {description} | {fix} |
| suggestion | `src/utils.ts` | 15 | {description} | {fix} |
```

**Severity definitions:**
- `blocking` — must fix before merge; affects correctness, security, or AC coverage.
- `non-blocking` — fix in a follow-up PR; no immediate production risk.
- `suggestion` — optional improvement; reviewer's preference, not a requirement.

Do not surface suggestions unless the change is genuinely risky or confusing.
