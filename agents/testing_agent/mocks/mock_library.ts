/**
 * Mock Library
 * Reusable Jest mocks for common dependencies.
 * Import in test files to avoid repeating setup boilerplate.
 */

import { DatabaseClient } from '../../coding_agent/snippets/library';

// ── Database Client Mock ──────────────────────────────────────────────────────

export const mockDatabaseClient = (): jest.Mocked<DatabaseClient> => ({
  query: jest.fn().mockResolvedValue({ rows: [] }),
});

export const mockDatabaseClientWithRows = (rows: unknown[]): jest.Mocked<DatabaseClient> => ({
  query: jest.fn().mockResolvedValue({ rows }),
});

// ── Logger Mock ───────────────────────────────────────────────────────────────

export const mockLogger = () => ({
  info: jest.fn(),
  warn: jest.fn(),
  error: jest.fn(),
  debug: jest.fn(),
});

// ── HTTP Client Mock (fetch / axios) ──────────────────────────────────────────

export const mockHttpClient = (statusCode = 200, body: unknown = {}) => ({
  get: jest.fn().mockResolvedValue({ status: statusCode, data: body }),
  post: jest.fn().mockResolvedValue({ status: statusCode, data: body }),
  put: jest.fn().mockResolvedValue({ status: statusCode, data: body }),
  delete: jest.fn().mockResolvedValue({ status: statusCode, data: body }),
});

export const mockHttpClientError = (statusCode: number, message = 'Error') => ({
  get: jest.fn().mockRejectedValue({ response: { status: statusCode, data: { error: message } } }),
  post: jest.fn().mockRejectedValue({ response: { status: statusCode, data: { error: message } } }),
  put: jest.fn().mockRejectedValue({ response: { status: statusCode, data: { error: message } } }),
  delete: jest.fn().mockRejectedValue({ response: { status: statusCode, data: { error: message } } }),
});

// ── GitHub API Mock ───────────────────────────────────────────────────────────

export const mockGitHubIssue = (overrides: Record<string, unknown> = {}) => ({
  number: 42,
  title: 'Test issue',
  body: 'Test body with requirement keywords: must, should',
  labels: [{ name: 'feature' }],
  user: { login: 'author', id: 1 },
  get_comments: jest.fn().mockReturnValue([
    { body: 'This must be implemented', user: { login: 'author', id: 1 } },
    { body: 'Unrelated comment', user: { login: 'other', id: 2 } },
  ]),
  ...overrides,
});

export const mockGitHubPR = (overrides: Record<string, unknown> = {}) => ({
  number: 99,
  title: 'Implement feature',
  body: 'Closes #42',
  head: { sha: 'abc123', ref: 'feat/my-feature' },
  base: { ref: 'main' },
  get_files: jest.fn().mockReturnValue([]),
  ...overrides,
});

// ── Auth Mock ─────────────────────────────────────────────────────────────────

export const mockAuthContext = (overrides: Record<string, unknown> = {}) => ({
  userId: 'user-00000000',
  roles: ['user'],
  correlationId: 'test-corr-id',
  ...overrides,
});

export const mockAdminAuthContext = () =>
  mockAuthContext({ roles: ['user', 'admin'] });

// ── Rate Limiter Mock ─────────────────────────────────────────────────────────

export const mockRateLimiterAllowed = () => ({
  isAllowed: jest.fn().mockReturnValue(true),
});

export const mockRateLimiterBlocked = () => ({
  isAllowed: jest.fn().mockReturnValue(false),
});

// ── Cache Mock ────────────────────────────────────────────────────────────────

export const mockCache = (hitValue?: unknown) => ({
  get: jest.fn().mockResolvedValue(hitValue ?? null),
  set: jest.fn().mockResolvedValue(undefined),
  del: jest.fn().mockResolvedValue(undefined),
});
