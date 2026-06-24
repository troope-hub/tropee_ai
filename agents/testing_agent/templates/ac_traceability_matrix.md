# AC-to-Test Traceability Matrix Template

Generate this matrix from the requirement packet's acceptance criteria and the PR test list.
Token saving: auto-generate this table (300 tokens) vs manual AC-to-test mapping (1,200 tokens).

---

## Template

```markdown
## Acceptance Criteria Coverage

| AC# | Acceptance Criterion | Test Type | Test Name | CI Status | Gap |
|-----|---------------------|-----------|-----------|-----------|-----|
| AC1 | {criterion text} | Unit | `test_{name}` | ✅ Pass | — |
| AC2 | {criterion text} | Integration | `test_{name}` | ✅ Pass | — |
| AC3 | {criterion text} | Unit | `test_{name}` | ❌ Fail | Missing assertion for {case} |
| AC4 | {criterion text} | — | — | — | ⚠️ No test found |

## Coverage Summary

- Total ACs: {N}
- Covered: {N}
- Partially covered: {N}
- Missing coverage: {N}

## Edge Cases

| Edge Case | Test Name | Status |
|-----------|-----------|--------|
| {description} | `test_{name}` | ✅ / ❌ / ⚠️ Missing |

## Regression Areas

| Area | Risk | Existing Test | Status |
|------|------|---------------|--------|
| {component} | LOW / MEDIUM / HIGH | `test_{name}` | ✅ Pass |
```

---

## Completion Rules

- **✅ Covered** — CI run has a passing test that directly exercises this criterion.
- **⚠️ Partial** — Test exists but does not cover all variants (e.g., covers success path only).
- **❌ Missing** — No test found; block the PR or add a follow-up task.
- Do not mark ✅ without explicit CI evidence.

---

## 2FA Example (filled in)

```markdown
## Acceptance Criteria Coverage

| AC# | Acceptance Criterion | Test Type | Test Name | CI Status | Gap |
|-----|---------------------|-----------|-----------|-----------|-----|
| AC1 | Enable 2FA (SMS/Email/TOTP) | Unit | `test_enable_2fa_sms`, `test_enable_2fa_email` | ✅ Pass | — |
| AC2 | Generate QR code + 8 backup codes | Unit | `test_qr_generation` | ✅ Pass | — |
| AC3 | Verify OTP in login flow | Integration | `test_login_with_2fa` | ✅ Pass | — |
| AC4 | Disable 2FA with security verification | Unit | `test_disable_2fa` | ✅ Pass | — |
| AC5 | Rate limit: 5 OTP failures = lockout | Unit | `test_rate_limit_5_failures` | ✅ Pass | — |
| AC6 | Non-2FA users unaffected | Regression | `test_login_without_2fa` | ✅ Pass | — |

## Coverage Summary
- Total ACs: 6 — Covered: 6 — Partial: 0 — Missing: 0

## Edge Cases

| Edge Case | Test Name | Status |
|-----------|-----------|--------|
| OTP replay attack | `test_otp_replay` | ✅ Pass |
| SMS delivery failure fallback | `test_sms_failure_fallback` | ⚠️ Missing — follow-up #48 |
| Concurrent login attempts | `test_concurrent_login` | ✅ Pass |
```
