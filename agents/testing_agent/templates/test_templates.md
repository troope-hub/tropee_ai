# Test Templates

Use these templates to scaffold test files. Copy → rename domain identifiers → fill in assertions.

---

## Template 1: Unit Test (Jest + TypeScript)

```typescript
// feature.service.test.ts
import { FeatureService } from './feature.service';
import { mockDatabaseClient, mockLogger } from '../mocks/mock_library';
import { DomainErrors } from '../../coding_agent/templates/error_handling';

describe('FeatureService', () => {
  let service: FeatureService;

  beforeEach(() => {
    service = new FeatureService(mockDatabaseClient(), mockLogger());
  });

  afterEach(() => jest.clearAllMocks());

  describe('create', () => {
    it('returns created entity on valid input', async () => {
      const result = await service.create({ name: 'test' }, 'user-1', 'corr-1');
      expect(result).toMatchObject({ name: 'test' });
    });

    it('throws VALIDATION error on empty name', async () => {
      await expect(service.create({ name: '' }, 'user-1', 'corr-1'))
        .rejects.toMatchObject({ statusCode: 422 });
    });

    it('throws CONFLICT error when duplicate exists', async () => {
      mockDatabaseClient().query.mockRejectedValueOnce({ code: 'UNIQUE_VIOLATION' });
      await expect(service.create({ name: 'dupe' }, 'user-1', 'corr-1'))
        .rejects.toMatchObject({ statusCode: 409 });
    });
  });

  describe('findById', () => {
    it('returns entity when found', async () => {
      const result = await service.findById('id-1', 'user-1', 'corr-1');
      expect(result.id).toBe('id-1');
    });

    it('throws NOT_FOUND when entity does not exist', async () => {
      mockDatabaseClient().query.mockResolvedValueOnce({ rows: [] });
      await expect(service.findById('missing', 'user-1', 'corr-1'))
        .rejects.toMatchObject({ statusCode: 404 });
    });
  });
});
```

---

## Template 2: Integration Test (Jest + Supertest)

```typescript
// feature.integration.test.ts
import request from 'supertest';
import { app } from '../../app';
import { getTestDatabaseClient, seedUser } from '../helpers/db';

describe('GET /features/:id', () => {
  let authToken: string;
  let createdId: string;

  beforeAll(async () => {
    const { token } = await seedUser();
    authToken = token;

    const createRes = await request(app)
      .post('/features')
      .set('Authorization', `Bearer ${authToken}`)
      .send({ name: 'integration-test-feature' });
    createdId = createRes.body.id;
  });

  afterAll(async () => {
    await getTestDatabaseClient().query('DELETE FROM features WHERE name LIKE \'integration-test%\'', []);
  });

  it('returns 200 with feature for valid id', async () => {
    const res = await request(app)
      .get(`/features/${createdId}`)
      .set('Authorization', `Bearer ${authToken}`);
    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ id: createdId, name: 'integration-test-feature' });
  });

  it('returns 404 for unknown id', async () => {
    const res = await request(app)
      .get('/features/00000000-0000-0000-0000-000000000000')
      .set('Authorization', `Bearer ${authToken}`);
    expect(res.status).toBe(404);
  });

  it('returns 401 without auth token', async () => {
    const res = await request(app).get(`/features/${createdId}`);
    expect(res.status).toBe(401);
  });
});
```

---

## Template 3: Auth Feature Test

```typescript
// auth.service.test.ts
describe('AuthService - 2FA', () => {
  describe('enable', () => {
    it('returns QR URI and backup codes on success', async () => { /* ... */ });
    it('throws CONFLICT when 2FA already enabled', async () => { /* ... */ });
    it('throws VALIDATION on unsupported factor type', async () => { /* ... */ });
  });

  describe('verify', () => {
    it('returns session token on valid OTP', async () => { /* ... */ });
    it('throws VALIDATION on invalid OTP', async () => { /* ... */ });
    it('throws RATE_LIMITED after 5 consecutive failures', async () => { /* ... */ });
    it('rejects a replayed (already-used) OTP', async () => { /* ... */ });
  });

  describe('disable', () => {
    it('disables 2FA when re-auth succeeds', async () => { /* ... */ });
    it('throws NOT_FOUND when 2FA not enabled', async () => { /* ... */ });
    it('throws UNAUTHORIZED when re-auth fails', async () => { /* ... */ });
  });
});
```

---

## Test Naming Convention

| Pattern | Example |
|---------|---------|
| Success | `returns {result} on valid {input}` |
| Validation | `throws VALIDATION error on {bad input}` |
| Not found | `throws NOT_FOUND when {entity} does not exist` |
| Auth | `returns 401 without auth token` |
| Rate limit | `throws RATE_LIMITED after {N} failures` |
| Idempotency | `returns same result on repeated call` |

## Coverage Targets by Feature Type

See `agents/testing_agent/templates/coverage_baselines.json` for unit/integration counts and coverage % targets.
