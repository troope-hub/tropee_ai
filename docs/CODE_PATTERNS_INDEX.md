# Code Patterns Index

Use this index to find a reusable pattern before reading code files from scratch.

**Workflow:** Search index (50 tokens) → read target file section (400 tokens) → copy + customize (300 tokens) = **750 tokens total** vs 2,500 tokens reading and writing from scratch.

---

## Pattern Index

| Pattern | File | Lines | Reuse % | Notes |
|---------|------|-------|---------|-------|
| Error handling (Express middleware) | `agents/coding_agent/templates/error_handling.ts` | 1–80 | 100% | Copy `globalErrorHandler`, place last in `app.ts` |
| Domain error map | `agents/coding_agent/templates/error_handling.ts` | 50–70 | 100% | `DomainErrors.NOT_FOUND(…)` etc. |
| Input validation (email, phone, password) | `agents/coding_agent/snippets/library.ts` | 12–26 | 100% | Regex-based, no external deps |
| Password / secret hashing | `agents/coding_agent/snippets/library.ts` | 30–38 | 100% | bcrypt wrapper, `saltRounds=10` default |
| Random token / OTP generation | `agents/coding_agent/snippets/library.ts` | 40–46 | 100% | Uses `crypto.randomBytes` / `randomInt` |
| Rate limiter (in-memory, per-key) | `agents/coding_agent/snippets/library.ts` | 50–80 | 95% | Adjust `maxAttempts` + `windowMs` |
| Structured JSON logging | `agents/coding_agent/snippets/library.ts` | 84–96 | 100% | `logEvent(level, event, data, correlationId)` |
| Correlation ID extraction | `agents/coding_agent/snippets/library.ts` | 98–101 | 100% | Reads `x-correlation-id` header or generates |
| AppError class | `agents/coding_agent/snippets/library.ts` | 105–122 | 100% | Serializes as `{ error, statusCode, correlationId }` |
| Parameterized DB query | `agents/coding_agent/snippets/library.ts` | 135–148 | 95% | Logs query prefix on error, never logs params |
| Transaction handler | `agents/coding_agent/snippets/library.ts` | 150–162 | 100% | `BEGIN / COMMIT / ROLLBACK` wrapper |
| Retry with exponential backoff | `agents/coding_agent/snippets/library.ts` | 170–183 | 95% | `maxAttempts=3`, `baseDelayMs=200` |
| Unit test scaffold | `agents/testing_agent/templates/test_templates.md` | Template 1 | 90% | Copy `describe` block, rename service |
| Integration test scaffold | `agents/testing_agent/templates/test_templates.md` | Template 2 | 90% | Copy `beforeAll`/`afterAll` pattern |
| Auth test scaffold (enable/verify/disable) | `agents/testing_agent/templates/test_templates.md` | Template 3 | 90% | 2FA / auth feature pattern |
| Mock database client | `agents/testing_agent/mocks/mock_library.ts` | 12–18 | 100% | `jest.fn().mockResolvedValue({ rows: [] })` |
| Mock HTTP client (success / error) | `agents/testing_agent/mocks/mock_library.ts` | 24–38 | 100% | Covers axios-style API |
| Mock GitHub issue / PR | `agents/testing_agent/mocks/mock_library.ts` | 44–60 | 90% | Override via spread |
| Mock rate limiter (allowed / blocked) | `agents/testing_agent/mocks/mock_library.ts` | 70–78 | 100% | Swap to simulate lockout |

---

## Architecture Patterns

For higher-level design patterns (CRUD service, auth feature, async jobs, API integration, feature flag) see [docs/design_patterns_library.md](design_patterns_library.md).

---

## Adding a New Pattern

When you write a new reusable utility, add a row to this index immediately. Include:
- Exact file path and line range
- Reuse percentage (how often future features can use it as-is)
- One-line note on what to customize
