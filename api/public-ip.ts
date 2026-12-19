/**
 * GET /api/public-ip
 *
 * Returns the address the request arrived from, as seen by this server. No
 * lookup service is involved and nothing is stored: the value comes from the
 * request headers Vercel sets.
 */
import { isIP } from 'node:net';
import type { ApiRequest, ApiResponse } from './_lib/http.js';
import {
  clientAddress,
  elapsedSince,
  methodNotAllowed,
  nowIso,
  sendError,
  sendOk,
} from './_lib/http.js';
import { allowRequest } from './_lib/net.js';

export default function handler(req: ApiRequest, res: ApiResponse): void {
  const startedAt = performance.now();
  if ((req.method ?? 'GET').toUpperCase() !== 'GET') {
    methodNotAllowed(res);
    return;
  }

  const address = clientAddress(req);
  if (!address) {
    sendError(
      res,
      502,
      'UPSTREAM_ERROR',
      'The request did not carry a client address, so there is nothing to show.',
    );
    return;
  }
  if (!allowRequest(`public-ip:${address}`, { limit: 60 })) {
    sendError(res, 429, 'RATE_LIMITED', 'Too many requests. Wait a minute and try again.');
    return;
  }

  const version = isIP(address);
  sendOk(
    res,
    {
      ip: address,
      version: version === 6 ? 'IPv6' : version === 4 ? 'IPv4' : 'unknown',
    },
    { source: 'request headers', fetchedAt: nowIso(), durationMs: elapsedSince(startedAt) },
  );
}
