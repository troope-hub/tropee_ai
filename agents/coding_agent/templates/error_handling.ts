/**
 * Error Handling Templates
 * Copy the relevant template, rename domain-specific identifiers.
 */

// ── Template 1: Express Route Error Handler ───────────────────────────────────
// Use as the last middleware in app.ts

import { Request, Response, NextFunction } from 'express';
import { AppError, logEvent } from '../snippets/library';

export const globalErrorHandler = (
  err: unknown,
  req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  const correlationId =
    (req.headers['x-correlation-id'] as string) ?? 'unknown';

  if (err instanceof AppError) {
    logEvent('error', 'handled_error', { path: req.path, statusCode: err.statusCode }, correlationId);
    res.status(err.statusCode).json(err.toJSON());
    return;
  }

  const message = err instanceof Error ? err.message : 'Unknown error';
  logEvent('error', 'unhandled_error', { path: req.path, message }, correlationId);
  res.status(500).json({ error: 'Internal server error', correlationId });
};

// ── Template 2: Service-Layer Error Wrapper ───────────────────────────────────
// Wraps an async service function; maps known domain errors to AppError.

export const wrapServiceCall = async <T>(
  fn: () => Promise<T>,
  correlationId: string,
): Promise<T> => {
  try {
    return await fn();
  } catch (err) {
    if (err instanceof AppError) throw err;
    const message = err instanceof Error ? err.message : 'Service error';
    logEvent('error', 'service_error', { message }, correlationId);
    throw new AppError(500, 'Service unavailable', correlationId);
  }
};

// ── Template 3: Domain Error Map ──────────────────────────────────────────────
// Extend this map when adding new domain errors.

export const DomainErrors = {
  NOT_FOUND: (resource: string, correlationId: string) =>
    new AppError(404, `${resource} not found`, correlationId),
  CONFLICT: (detail: string, correlationId: string) =>
    new AppError(409, detail, correlationId),
  VALIDATION: (detail: string, correlationId: string) =>
    new AppError(422, detail, correlationId),
  FORBIDDEN: (correlationId: string) =>
    new AppError(403, 'Forbidden', correlationId),
  UNAUTHORIZED: (correlationId: string) =>
    new AppError(401, 'Unauthorized', correlationId),
  RATE_LIMITED: (correlationId: string) =>
    new AppError(429, 'Too many requests', correlationId),
} as const;

// ── Template 4: External Service Error Handler ────────────────────────────────
// Use when wrapping calls to Twilio, SendGrid, Stripe, etc.

export const handleExternalError = (
  err: unknown,
  serviceName: string,
  correlationId: string,
): never => {
  const message = err instanceof Error ? err.message : 'External service error';
  logEvent('error', 'external_service_error', { service: serviceName, message }, correlationId);

  // Surface client errors (4xx) as-is; wrap server errors (5xx) as 503
  if (err instanceof AppError && err.statusCode < 500) throw err;
  throw new AppError(503, `${serviceName} unavailable`, correlationId);
};
