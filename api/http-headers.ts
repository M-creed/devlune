/**
 * GET /api/http-headers?url=https://example.com
 *
 * Fetches a URL server-side and returns its status line and response headers.
 * The body is never read. Every guard in ./_lib/net.ts applies: only http(s),
 * no credentials in the URL, no loopback or private addresses, at most three
 * redirects with each destination validated, and a hard timeout.
 */
import type { ApiRequest, ApiResponse } from './_lib/http.js';
import {
  clientAddress,
  elapsedSince,
  methodNotAllowed,
  nowIso,
  queryParam,
  sendError,
  sendOk,
} from './_lib/http.js';
import { allowRequest, fetchHeaders, GuardError, parseTargetUrl } from './_lib/net.js';

/** Headers worth calling out, in the order the UI shows them. */
export const SECURITY_HEADERS = [
  'strict-transport-security',
  'content-security-policy',
  'x-content-type-options',
  'x-frame-options',
  'referrer-policy',
  'permissions-policy',
  'cross-origin-opener-policy',
  'cross-origin-embedder-policy',
  'cross-origin-resource-policy',
  'x-xss-protection',
] as const;

export interface HeaderRow {
  name: string;
  value: string;
}

export interface HeadersResult {
  requestedUrl: string;
  finalUrl: string;
  status: number;
  statusText: string;
  contentType: string | null;
  server: string | null;
  redirects: Array<{ from: string; to: string; status: number }>;
  security: HeaderRow[];
  missingSecurity: string[];
  headers: HeaderRow[];
  /** Names only: cookie values are never returned to the browser. */
  cookieNames: string[];
  elapsedMs: number;
}

export default async function handler(req: ApiRequest, res: ApiResponse): Promise<void> {
  const startedAt = performance.now();
  if ((req.method ?? 'GET').toUpperCase() !== 'GET') {
    methodNotAllowed(res);
    return;
  }

  const caller = clientAddress(req);
  if (!allowRequest(`headers:${caller ?? 'unknown'}`, { limit: 20 })) {
    sendError(
      res,
      429,
      'RATE_LIMITED',
      'Too many checks from this address. Wait a minute and try again.',
    );
    return;
  }

  try {
    const raw = queryParam(req, 'url')?.trim();
    if (!raw) {
      sendError(
        res,
        400,
        'INVALID_INPUT',
        'Enter a URL to check, for example https://example.com.',
      );
      return;
    }
    const target = parseTargetUrl(raw);
    const response = await fetchHeaders(raw, { timeoutMs: 8000, maxRedirects: 3 });

    const headerRows: HeaderRow[] = Object.keys(response.headers)
      .sort()
      .map((name) => ({ name, value: response.headers[name] ?? '' }));

    const security = SECURITY_HEADERS.filter((name) => response.headers[name]).map((name) => ({
      name,
      value: response.headers[name] ?? '',
    }));
    const missingSecurity = SECURITY_HEADERS.filter((name) => !response.headers[name]).map(
      (name) => name,
    );

    const setCookie = response.headers['set-cookie'];
    const cookieNames = setCookie
      ? setCookie
          .split(/,(?=[^;]+?=)/)
          .map((cookie) => cookie.split('=')[0]?.trim() ?? '')
          .filter(Boolean)
      : [];

    const result: HeadersResult = {
      requestedUrl: target.url.toString(),
      finalUrl: response.finalUrl,
      status: response.status,
      statusText: response.statusText,
      contentType: response.headers['content-type'] ?? null,
      server: response.headers['server'] ?? null,
      redirects: response.redirects,
      security,
      missingSecurity,
      headers: headerRows,
      cookieNames,
      elapsedMs: response.elapsedMs,
    };

    sendOk(res, result, {
      source: `direct request from our server to ${new URL(response.finalUrl).hostname}`,
      fetchedAt: nowIso(),
      durationMs: elapsedSince(startedAt),
    });
  } catch (error) {
    if (error instanceof GuardError) {
      const status =
        error.code === 'UPSTREAM_TIMEOUT' ? 504 : error.code === 'INVALID_INPUT' ? 400 : 502;
      sendError(res, status, error.code, error.message);
      return;
    }
    sendError(res, 500, 'INTERNAL', 'The check failed unexpectedly. Try again.');
  }
}
