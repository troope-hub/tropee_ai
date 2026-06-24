# Security Risk Taxonomy

Use this taxonomy to classify a PR's risk in under 100 tokens BEFORE running the full security checklist.
This determines how deep the review needs to go, saving 60–70% of analysis time for low-risk changes.

---

## Risk Classification

### HIGH — Deep Review Required (~2,000 tokens)
Run the full `agents/security_agent/checklists/security_checklist.md`.

Triggered by any of:
- New or modified authentication mechanism (login, token issuance, session management)
- New or modified cryptography (hashing, signing, key management)
- New data storage for PII, credentials, or financial data
- New or modified authorization / RBAC / permission check
- New or modified payment or billing flow
- Database migration affecting sensitive tables
- New GitHub Actions workflow with elevated permissions

### MEDIUM — Standard Review (~1,000 tokens)
Run sections 1–4 of the security checklist (auth, input validation, SQL safety, secrets). Skip sections 5–8 unless signals warrant.

Triggered by:
- New REST endpoint (no auth changes)
- New external API integration (Twilio, SendGrid, Stripe)
- New database table (non-sensitive data)
- New inbound webhook handler
- New npm dependency (direct)

### LOW — Automated Check Only (~200 tokens)
Run only secret scanning and dependency check (checklist items 4.1, 6.1). No manual review required.

Triggered by:
- React component or page changes (no auth logic)
- CSS / styling changes
- Configuration value updates (non-secret)
- Documentation or comment changes
- Test-only changes
- Logging format / label changes

---

## Classification Examples

| PR Description | Classification | Reason |
|---------------|---------------|--------|
| Add 2FA via SMS/TOTP | HIGH | New auth mechanism |
| Add user profile export endpoint | MEDIUM | New endpoint, no auth change |
| Update button label in settings UI | LOW | Frontend-only, no logic |
| Add Twilio SMS integration | MEDIUM | External API, no auth change |
| Encrypt stored phone numbers | HIGH | New cryptography + PII storage |
| Add pagination to `/users` list | LOW | No auth, no data change |
| New GitHub Actions deploy workflow | HIGH | Elevated permissions |

---

## Quick Classification Algorithm

```
1. Scan PR title + changed file paths for HIGH triggers → if match: HIGH
2. Scan PR description + diff summary for MEDIUM triggers → if match: MEDIUM
3. Otherwise: LOW
```

Apply this classification in step 1 of the security prompt instructions before opening the full checklist.
