/**
 * Code Snippets Library
 * Token savings: copy (300 tokens) vs write from scratch (1,500 tokens)
 *
 * Usage: copy the relevant snippet, rename identifiers, remove unused parts.
 */

import bcrypt from 'bcrypt';
import crypto from 'crypto';
import { Request } from 'express';

// ── Input Validation ──────────────────────────────────────────────────────────

export const validateEmail = (email: string): boolean =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export const validatePhoneE164 = (phone: string): boolean =>
  /^\+?1?\d{9,15}$/.test(phone.replace(/\D/g, ''));

export const validatePassword = (password: string, minLength = 8): boolean => {
  return (
    /[A-Z]/.test(password) &&
    /[a-z]/.test(password) &&
    /\d/.test(password) &&
    password.length >= minLength
  );
};

// ── Security ──────────────────────────────────────────────────────────────────

export const hashSecret = (secret: string, saltRounds = 10): Promise<string> =>
  bcrypt.hash(secret, saltRounds);

export const verifySecret = (secret: string, hash: string): Promise<boolean> =>
  bcrypt.compare(secret, hash);

export const generateRandomToken = (length = 32): string =>
  crypto.randomBytes(length).toString('hex');

export const generateOTP = (digits = 6): string =>
  String(crypto.randomInt(0, 10 ** digits)).padStart(digits, '0');

// ── Rate Limiting ─────────────────────────────────────────────────────────────

export class RateLimiter {
  private readonly attempts = new Map<string, number[]>();

  constructor(
    private readonly maxAttempts = 5,
    private readonly windowMs = 15 * 60 * 1000,
  ) {}

  isAllowed(key: string): boolean {
    const now = Date.now();
    const recent = (this.attempts.get(key) ?? []).filter(
      (t) => now - t < this.windowMs,
    );
    if (recent.length >= this.maxAttempts) return false;
    recent.push(now);
    this.attempts.set(key, recent);
    if (this.attempts.size > 10_000) this.cleanup();
    return true;
  }

  private cleanup(): void {
    const now = Date.now();
    for (const [key, times] of this.attempts) {
      if (!times.some((t) => now - t < this.windowMs)) {
        this.attempts.delete(key);
      }
    }
  }
}

// ── Logging ───────────────────────────────────────────────────────────────────

export const logEvent = (
  level: 'info' | 'warn' | 'error' | 'debug',
  event: string,
  data: Record<string, unknown>,
  correlationId: string,
): void => {
  process.stdout.write(
    JSON.stringify({ timestamp: new Date().toISOString(), level, event, correlationId, ...data }) + '\n',
  );
};

export const getCorrelationId = (req: Request): string =>
  (req.headers['x-correlation-id'] as string) ??
  `gen-${Date.now()}-${crypto.randomBytes(4).toString('hex')}`;

// ── Error Handling ────────────────────────────────────────────────────────────

export class AppError extends Error {
  constructor(
    public readonly statusCode: number,
    message: string,
    public readonly correlationId: string,
    public readonly details?: Record<string, unknown>,
  ) {
    super(message);
    this.name = 'AppError';
  }

  toJSON() {
    return {
      error: this.message,
      statusCode: this.statusCode,
      correlationId: this.correlationId,
      ...(this.details && { details: this.details }),
    };
  }
}

export const handleError = (
  err: unknown,
  correlationId: string,
): { statusCode: number; error: string } => {
  if (err instanceof AppError) {
    logEvent('error', 'app_error', { message: err.message, statusCode: err.statusCode }, correlationId);
    return { statusCode: err.statusCode, error: err.message };
  }
  const message = err instanceof Error ? err.message : 'Unknown error';
  logEvent('error', 'unexpected_error', { message }, correlationId);
  return { statusCode: 500, error: 'Internal server error' };
};

// ── Database ──────────────────────────────────────────────────────────────────

export interface DatabaseClient {
  query(sql: string, params: unknown[]): Promise<{ rows: unknown[] }>;
}

export const queryDatabase = async (
  client: DatabaseClient,
  sql: string,
  params: unknown[],
): Promise<unknown[]> => {
  try {
    const result = await client.query(sql, params);
    return result.rows;
  } catch (err) {
    const message = err instanceof Error ? err.message : 'DB error';
    logEvent('error', 'db_query_error', { message, query: sql.substring(0, 60) }, 'db');
    throw new AppError(500, 'Database error', 'db');
  }
};

export const runInTransaction = async (
  client: DatabaseClient,
  operations: (client: DatabaseClient) => Promise<void>,
): Promise<void> => {
  await client.query('BEGIN', []);
  try {
    await operations(client);
    await client.query('COMMIT', []);
  } catch (err) {
    await client.query('ROLLBACK', []);
    throw err;
  }
};

// ── Utilities ─────────────────────────────────────────────────────────────────

export const sleep = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

export const withRetry = async <T>(
  fn: () => Promise<T>,
  maxAttempts = 3,
  baseDelayMs = 200,
): Promise<T> => {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (err) {
      if (attempt === maxAttempts) throw err;
      await sleep(baseDelayMs * 2 ** (attempt - 1));
    }
  }
  throw new Error('Unreachable');
};
