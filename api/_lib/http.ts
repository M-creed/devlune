/**
 * Shared request and response helpers for the DevLune serverless endpoints.
 *
 * Every endpoint answers with the same envelope so the client only has to
 * understand one shape:
 *
 *   200 { ok: true,  data: ..., meta: { source, fetchedAt, durationMs } }
 *   4xx { ok: false, error: { code, message } }
 *
 * Nothing here stores anything. The endpoints are stateless apart from the
 * in-memory rate limiter in ./net.ts.
 */

export interface ApiRequest {
  method?: string;
  url?: string;
  query?: Record<string, string | string[] | undefined>;
  headers?: Record<string, string | string[] | undefined>;
}

export interface ApiResponse {
  status(code: number): ApiResponse;
  setHeader(name: string, value: string): void;
  json(body: unknown): void;
  end(body?: string): void;
}

export interface ApiMeta {
  /** Human readable name of the data source, shown in the UI. */
  source: string;
  /** ISO timestamp of when the answer was produced. */
  fetchedAt: string;
  /** Wall clock time the endpoint spent, in milliseconds. */
  durationMs: number;
}

export type ErrorCode =
  | 'BAD_REQUEST'
  | 'INVALID_INPUT'
  | 'BLOCKED_TARGET'
  | 'UPSTREAM_TIMEOUT'
  | 'UPSTREAM_ERROR'
  | 'RATE_LIMITED'
  | 'METHOD_NOT_ALLOWED'
  | 'INTERNAL';

export function sendJson(res: ApiResponse, status: number, body: unknown): void {
  res.status(status);
  res.setHeader('content-type', 'application/json; charset=utf-8');
  res.setHeader('cache-control', 'no-store');
  res.setHeader('x-content-type-options', 'nosniff');
  res.json(body);
}

export function sendOk(res: ApiResponse, data: unknown, meta: ApiMeta): void {
  sendJson(res, 200, { ok: true, data, meta });
}

export function sendError(
  res: ApiResponse,
  status: number,
  code: ErrorCode,
  message: string,
): void {
  sendJson(res, status, { ok: false, error: { code, message } });
}

export function methodNotAllowed(res: ApiResponse): void {
  res.setHeader('allow', 'GET');
  sendError(res, 405, 'METHOD_NOT_ALLOWED', 'This endpoint only accepts GET requests.');
}

export function headerValue(req: ApiRequest, name: string): string | undefined {
  const headers = req.headers ?? {};
  const wanted = name.toLowerCase();
  for (const key of Object.keys(headers)) {
    if (key.toLowerCase() !== wanted) continue;
    const value = headers[key];
    if (Array.isArray(value)) return value[0];
    return value;
  }
  return undefined;
}

function queryFromUrl(rawUrl: string | undefined): URLSearchParams {
  if (!rawUrl) return new URLSearchParams();
  const queryStart = rawUrl.indexOf('?');
  if (queryStart === -1) return new URLSearchParams();
  return new URLSearchParams(rawUrl.slice(queryStart + 1));
}

/**
 * Reads one query parameter. Vercel normally parses `req.query` for the Node
 * runtime, but the raw URL is used as a fallback so the endpoints behave the
 * same when they are called directly from a test harness.
 */
export function queryParam(req: ApiRequest, name: string): string | undefined {
  const fromQuery = req.query?.[name];
  if (Array.isArray(fromQuery)) return fromQuery[0];
  if (typeof fromQuery === 'string') return fromQuery;
  return queryFromUrl(req.url).get(name) ?? undefined;
}

/**
 * The address the request reached us from. Vercel puts the visitor address
 * first in `x-forwarded-for`.
 */
export function clientAddress(req: ApiRequest): string | undefined {
  const forwarded = headerValue(req, 'x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  const real = headerValue(req, 'x-real-ip');
  if (real) return real.trim();
  const vercel = headerValue(req, 'x-vercel-forwarded-for');
  if (vercel) {
    const first = vercel.split(',')[0]?.trim();
    if (first) return first;
  }
  return undefined;
}

export function elapsedSince(startedAt: number): number {
  return Math.max(0, Math.round(performance.now() - startedAt));
}

export function nowIso(): string {
  return new Date().toISOString();
}
