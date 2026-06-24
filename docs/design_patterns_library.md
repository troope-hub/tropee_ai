# Architecture Pattern Library

## Usage

1. Identify feature type → search for a pattern match.
2. If match ≥ 85% similar → adapt template (20% of full design effort).
3. If no match → design from scratch and add the new pattern below.

---

## Pattern 1: Simple CRUD Service
**Name:** `crud-service`  
**Saves:** 40% of design time when matched

### When to Use
- Single domain entity (users, settings, content)
- ≤ 5 REST endpoints
- Straightforward SQL Server storage
- No complex workflows or async processing

### Components
- HTTP Controller — validates input, formats response
- Service Layer — business logic and authorization
- Repository Layer — parameterized SQL queries

### API Template
```
POST   /resources         → Create (201)
GET    /resources/:id     → Read (200 | 404)
GET    /resources         → List (200, optional ?page & ?limit)
PATCH  /resources/:id     → Update (200 | 404 | 422)
DELETE /resources/:id     → Soft-delete (204 | 404)
```

### Database Template
```sql
CREATE TABLE resources (
  id          UNIQUEIDENTIFIER PRIMARY KEY DEFAULT NEWID(),
  user_id     UNIQUEIDENTIFIER NOT NULL,
  name        NVARCHAR(255)    NOT NULL,
  description NVARCHAR(MAX),
  is_deleted  BIT              NOT NULL DEFAULT 0,
  created_at  DATETIME2        NOT NULL DEFAULT GETUTCDATE(),
  updated_at  DATETIME2        NOT NULL DEFAULT GETUTCDATE()
);
CREATE INDEX ix_resources_user_created ON resources (user_id, created_at);
```

### Estimated Implementation
- Development: 4–6 hours
- Testing: 2–3 hours
- Total: 6–9 hours

---

## Pattern 2: Authentication Feature
**Name:** `auth-feature`  
**Saves:** 60% of design time when matched

### When to Use
- Login, registration, password reset
- 2FA / MFA flows
- API key or token issuance
- Session management

### Components
- Auth Service — credential verification, token issuance
- Token Manager — JWT signing/verification, expiry
- Auth Guard — Express middleware, role assertions
- Audit Logger — structured log on every auth event

### Security Requirements (always apply)
- Parameterized SQL — no string-concatenated queries
- bcrypt + salt for all stored secrets
- Rate limiting on all auth endpoints (max 5 failures / 15 min)
- Replay protection for OTPs (store used tokens until expiry)
- Audit log on enable, disable, success, failure

### API Template
```
POST /auth/enable          → Enable factor, returns setup payload
POST /auth/verify          → Verify OTP, returns session token
POST /auth/disable         → Disable factor (requires re-auth)
POST /auth/login           → Standard login (integrates factor check)
```

### Estimated Implementation
- Development: 2–3 days
- Testing: 1 day
- Security review: 0.5 day
- Total: 3–4 days

---

## Pattern 3: Async Job / Message Queue
**Name:** `async-jobs`  
**Saves:** 50% of design time when matched

### When to Use
- Long-running operations (> 2 seconds)
- Bulk operations (export, import, batch update)
- Email / SMS / webhook fanout
- Report generation, document processing

### Components
- Job Submission API — accepts request, returns `job_id`
- Job Status API — polling endpoint returns `queued | running | done | failed`
- Message Queue — decouples submission from processing
- Worker Process — idempotent, retryable processing
- Dead Letter Queue — captures failed jobs for inspection

### API Template
```
POST /jobs/:type           → Submit job, returns { job_id, status: "queued" }
GET  /jobs/:job_id         → Poll status and partial result
GET  /jobs/:job_id/result  → Download completed result
DELETE /jobs/:job_id       → Cancel pending job
```

### Estimated Implementation
- Development: 3–5 days
- Testing: 1.5 days
- Total: 4–6 days

---

## Pattern 4: External API Integration
**Name:** `api-integration`  
**Saves:** 45% of design time when matched

### When to Use
- SMS (Twilio), email (SendGrid), payments (Stripe)
- Third-party webhooks inbound or outbound
- Data sync with external systems

### Components
- Integration Client — wraps SDK, surfaces typed errors
- Retry Handler — exponential backoff, max 3 retries, jitter
- Circuit Breaker — open on 5 consecutive failures, half-open after 60 s
- Event Logger — log every external call with duration and status code

### Error Handling Contract
```
Transient (5xx, timeout) → retry with backoff
Client error (4xx)       → surface to caller, no retry
Auth error (401/403)     → alert ops, halt integration
```

### Estimated Implementation
- Development: 1–2 days
- Testing: 0.5 day
- Total: 1.5–2.5 days

---

## Pattern 5: Feature Flag / Gradual Rollout
**Name:** `feature-flag`  
**Saves:** 35% of design time when matched

### When to Use
- Dark launches to internal users first
- A/B experiments with percentage rollout
- Kill switch for risky features

### Components
- Flag Store — persistent flag definitions (name, enabled %, target users)
- Flag Evaluator — evaluates flag for a given user context
- Flag Middleware — injects evaluated flags into request context
- Admin API — CRUD for flags (restricted to admin role)

### Database Template
```sql
CREATE TABLE feature_flags (
  id          UNIQUEIDENTIFIER PRIMARY KEY DEFAULT NEWID(),
  name        NVARCHAR(100) NOT NULL UNIQUE,
  enabled_pct TINYINT       NOT NULL DEFAULT 0,  -- 0–100
  target_ids  NVARCHAR(MAX),                      -- JSON array of user IDs
  created_at  DATETIME2     NOT NULL DEFAULT GETUTCDATE()
);
```

### Estimated Implementation
- Development: 1–2 days
- Testing: 0.5 day
- Total: 1.5–2.5 days

---

## Adding a New Pattern

When a feature does not match any existing pattern with > 85% similarity:

1. Design the architecture from scratch (full effort).
2. After implementation, add an entry here using the template below.
3. Link the new pattern to at least one real example in the codebase.

```markdown
## Pattern N: {Name}
**Name:** `{slug}`
**Saves:** {X}% of design time when matched

### When to Use
### Components
### API Template (if applicable)
### Database Template (if applicable)
### Estimated Implementation
```
