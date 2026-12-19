/**
 * Network guards for the server-side tools.
 *
 * The rules the tools follow, from the product spec:
 *   - validate every input;
 *   - refuse loopback, private, link-local and cloud metadata addresses;
 *   - resolve the host once and connect to the address that was checked, so a
 *     second DNS answer cannot redirect the request into a private network
 *     (DNS rebinding);
 *   - follow a small number of redirects and validate every destination the
 *     same way;
 *   - give every outbound call a hard timeout.
 */
import { isIP } from 'node:net';
import { lookup } from 'node:dns/promises';
import { request as httpRequest } from 'node:http';
import { request as httpsRequest } from 'node:https';
import { domainToASCII } from 'node:url';
import type { ErrorCode } from './http.js';

export class GuardError extends Error {
  readonly code: ErrorCode;

  constructor(code: ErrorCode, message: string) {
    super(message);
    this.name = 'GuardError';
    this.code = code;
  }
}

const BLOCKED_V4: ReadonlyArray<readonly [string, number]> = [
  ['0.0.0.0', 8], // "this network"
  ['10.0.0.0', 8], // private
  ['100.64.0.0', 10], // carrier-grade NAT
  ['127.0.0.0', 8], // loopback
  ['169.254.0.0', 16], // link-local, includes cloud metadata 169.254.169.254
  ['172.16.0.0', 12], // private
  ['192.0.0.0', 24], // IETF protocol assignments
  ['192.0.2.0', 24], // documentation
  ['192.88.99.0', 24], // 6to4 relay anycast
  ['192.168.0.0', 16], // private
  ['198.18.0.0', 15], // benchmarking
  ['198.51.100.0', 24], // documentation
  ['203.0.113.0', 24], // documentation
  ['224.0.0.0', 4], // multicast
  ['240.0.0.0', 4], // reserved, includes 255.255.255.255
];

function ipv4ToInt(address: string): number | null {
  const parts = address.split('.');
  if (parts.length !== 4) return null;
  let value = 0;
  for (const part of parts) {
    if (!/^\d{1,3}$/.test(part)) return null;
    const octet = Number(part);
    if (octet > 255) return null;
    value = value * 256 + octet;
  }
  return value;
}

export function isBlockedIpv4(address: string): boolean {
  const value = ipv4ToInt(address);
  if (value === null) return true;
  for (const [network, bits] of BLOCKED_V4) {
    const base = ipv4ToInt(network);
    if (base === null) continue;
    const size = 2 ** (32 - bits);
    if (value >= base && value < base + size) return true;
  }
  return false;
}

export function isBlockedIpv6(address: string): boolean {
  const normalized = address.toLowerCase().split('%')[0] ?? '';
  if (normalized === '::' || normalized === '::1') return true;
  const mapped = /^::ffff:(\d{1,3}(?:\.\d{1,3}){3})$/.exec(normalized);
  if (mapped?.[1]) return isBlockedIpv4(mapped[1]);
  const firstGroup = normalized.split(':')[0] ?? '';
  const value = Number.parseInt(firstGroup || '0', 16);
  if (Number.isNaN(value)) return true;
  if ((value & 0xfe00) === 0xfc00) return true; // unique local fc00::/7
  if ((value & 0xffc0) === 0xfe80) return true; // link-local fe80::/10
  if ((value & 0xff00) === 0xff00) return true; // multicast ff00::/8
  if (normalized.startsWith('2001:db8:')) return true; // documentation
  if (normalized.startsWith('64:ff9b:')) return true; // NAT64
  return false;
}

/** True when an address must never be contacted by a server-side tool. */
export function isBlockedAddress(address: string): boolean {
  const trimmed = address.trim().replace(/^\[|\]$/g, '');
  const version = isIP(trimmed);
  if (version === 4) return isBlockedIpv4(trimmed);
  if (version === 6) return isBlockedIpv6(trimmed);
  return true;
}

/** Lowercases, strips brackets and a trailing dot, and converts IDNs to ASCII. */
export function normalizeHostname(input: string): string {
  let host = input.trim().toLowerCase();
  if (host.startsWith('[') && host.endsWith(']')) host = host.slice(1, -1);
  host = host.replace(/\.$/, '');
  if (!host) return '';
  if (isIP(host)) return host;
  return domainToASCII(host);
}

export interface ResolvedHost {
  hostname: string;
  address: string;
  family: 4 | 6;
}

/**
 * Resolves a host name once and returns the address that passed the guard.
 * Callers connect to `address` (not to the name) so the checked address is the
 * one actually used.
 */
export async function resolvePublicHost(hostname: string): Promise<ResolvedHost> {
  const host = normalizeHostname(hostname);
  if (!host) throw new GuardError('INVALID_INPUT', 'Enter a valid host name.');

  const literal = isIP(host);
  if (literal === 4 || literal === 6) {
    if (isBlockedAddress(host)) {
      throw new GuardError(
        'BLOCKED_TARGET',
        'Private, loopback, link-local and metadata addresses are not allowed.',
      );
    }
    return { hostname: host, address: host, family: literal === 6 ? 6 : 4 };
  }

  if (
    !/^[a-z0-9.-]+$/.test(host) ||
    host.includes('..') ||
    host.startsWith('.') ||
    !host.includes('.')
  ) {
    throw new GuardError('INVALID_INPUT', `"${hostname.trim()}" is not a valid host name.`);
  }

  let records: Array<{ address: string; family: number }>;
  try {
    records = await lookup(host, { all: true, verbatim: true });
  } catch {
    throw new GuardError(
      'INVALID_INPUT',
      `Could not resolve ${host}. Check the name and try again.`,
    );
  }
  if (records.length === 0) {
    throw new GuardError('INVALID_INPUT', `Could not resolve ${host}.`);
  }
  for (const record of records) {
    if (isBlockedAddress(record.address)) {
      throw new GuardError(
        'BLOCKED_TARGET',
        `${host} resolves to a private or reserved address, so this tool will not contact it.`,
      );
    }
  }
  const first = records[0];
  if (!first) throw new GuardError('INVALID_INPUT', `Could not resolve ${host}.`);
  return { hostname: host, address: first.address, family: first.family === 6 ? 6 : 4 };
}

export interface ParsedTarget {
  url: URL;
  hostname: string;
  port: number;
  path: string;
}

/** Parses a user supplied URL and rejects anything that is not plain http(s). */
export function parseTargetUrl(input: string): ParsedTarget {
  const raw = input.trim();
  if (!raw) throw new GuardError('INVALID_INPUT', 'Enter a URL or host name.');
  if (raw.length > 2048) throw new GuardError('INVALID_INPUT', 'That URL is too long.');
  const withScheme = /^[a-z][a-z0-9+.-]*:\/\//i.test(raw) ? raw : `https://${raw}`;

  let url: URL;
  try {
    url = new URL(withScheme);
  } catch {
    throw new GuardError('INVALID_INPUT', `"${raw}" is not a valid URL.`);
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    throw new GuardError('INVALID_INPUT', 'Only http and https URLs can be checked.');
  }
  if (url.username || url.password) {
    throw new GuardError('INVALID_INPUT', 'URLs with a username or password are not accepted.');
  }
  const port = url.port ? Number(url.port) : url.protocol === 'https:' ? 443 : 80;
  if (!Number.isInteger(port) || port <= 0 || port > 65535) {
    throw new GuardError('INVALID_INPUT', 'That port number is not valid.');
  }
  return { url, hostname: url.hostname, port, path: `${url.pathname}${url.search}` };
}

export interface SafeResponse {
  finalUrl: string;
  status: number;
  statusText: string;
  headers: Record<string, string>;
  redirects: Array<{ from: string; to: string; status: number }>;
  address: string;
  elapsedMs: number;
}

const REDIRECT_STATUS = new Set([301, 302, 303, 307, 308]);
const USER_AGENT = 'DevLuneBot/0.1 (+https://devlune-tool.vercel.app)';

function singleRequest(
  target: ParsedTarget,
  address: string,
  timeoutMs: number,
): Promise<{ status: number; statusText: string; headers: Record<string, string> }> {
  return new Promise((resolve, reject) => {
    const secure = target.url.protocol === 'https:';
    const options = {
      host: address,
      port: target.port,
      path: target.path || '/',
      method: 'GET',
      headers: {
        host: target.url.host,
        'user-agent': USER_AGENT,
        accept: '*/*',
        connection: 'close',
      },
      timeout: timeoutMs,
      ...(secure ? { servername: target.hostname } : {}),
    };

    const request = secure ? httpsRequest(options) : httpRequest(options);
    let settled = false;
    const finish = (
      error: Error | null,
      value?: { status: number; statusText: string; headers: Record<string, string> },
    ) => {
      if (settled) return;
      settled = true;
      request.destroy();
      if (error) reject(error);
      else if (value) resolve(value);
    };

    request.on('response', (response) => {
      const headers: Record<string, string> = {};
      for (const [key, value] of Object.entries(response.headers)) {
        if (value === undefined) continue;
        headers[key.toLowerCase()] = Array.isArray(value) ? value.join(', ') : value;
      }
      finish(null, {
        status: response.statusCode ?? 0,
        statusText: response.statusMessage ?? '',
        headers,
      });
      response.destroy();
    });
    request.on('timeout', () => {
      finish(
        new GuardError(
          'UPSTREAM_TIMEOUT',
          `The server did not answer within ${timeoutMs / 1000}s.`,
        ),
      );
    });
    request.on('error', (error: NodeJS.ErrnoException) => {
      if (error.code === 'ETIMEDOUT' || error.code === 'ESOCKETTIMEDOUT') {
        finish(
          new GuardError(
            'UPSTREAM_TIMEOUT',
            `The server did not answer within ${timeoutMs / 1000}s.`,
          ),
        );
        return;
      }
      if (error.code === 'ENOTFOUND') {
        finish(new GuardError('UPSTREAM_ERROR', 'That host name could not be found.'));
        return;
      }
      if (error.code === 'ECONNREFUSED') {
        finish(new GuardError('UPSTREAM_ERROR', 'The server refused the connection on that port.'));
        return;
      }
      if (
        error.code === 'CERT_HAS_EXPIRED' ||
        error.code === 'ERR_TLS_CERT_ALTNAME_INVALID' ||
        error.code === 'UNABLE_TO_VERIFY_LEAF_SIGNATURE' ||
        error.code === 'DEPTH_ZERO_SELF_SIGNED_CERT'
      ) {
        finish(
          new GuardError(
            'UPSTREAM_ERROR',
            `The TLS certificate was rejected (${error.code}). Use the certificate checker for details.`,
          ),
        );
        return;
      }
      finish(
        new GuardError('UPSTREAM_ERROR', `The request failed (${error.code ?? error.message}).`),
      );
    });
    request.end();
  });
}

/**
 * Fetches response headers with every guard applied. The body is never read:
 * the tools only need the status line and the headers.
 */
export async function fetchHeaders(
  input: string,
  options: { timeoutMs?: number; maxRedirects?: number } = {},
): Promise<SafeResponse> {
  const timeoutMs = options.timeoutMs ?? 8000;
  const maxRedirects = options.maxRedirects ?? 3;
  const startedAt = performance.now();

  let target = parseTargetUrl(input);
  const redirects: Array<{ from: string; to: string; status: number }> = [];

  for (let hop = 0; hop <= maxRedirects; hop += 1) {
    const resolved = await resolvePublicHost(target.hostname);
    const response = await singleRequest(target, resolved.address, timeoutMs);

    const location = response.headers.location;
    if (REDIRECT_STATUS.has(response.status) && location) {
      const nextUrl = new URL(location, target.url);
      redirects.push({
        from: target.url.toString(),
        to: nextUrl.toString(),
        status: response.status,
      });
      target = parseTargetUrl(nextUrl.toString());
      continue;
    }

    return {
      finalUrl: target.url.toString(),
      status: response.status,
      statusText: response.statusText,
      headers: response.headers,
      redirects,
      address: resolved.address,
      elapsedMs: Math.max(0, Math.round(performance.now() - startedAt)),
    };
  }

  throw new GuardError(
    'UPSTREAM_ERROR',
    `More than ${maxRedirects} redirects, so the check stopped.`,
  );
}

const buckets = new Map<string, { count: number; resetAt: number }>();

function prune(now: number): void {
  for (const [key, bucket] of buckets) {
    if (bucket.resetAt <= now) buckets.delete(key);
  }
}

/**
 * Best-effort rate limiting. The counters live in one function instance, so the
 * limit is per instance, not global; it stops a single caller hammering one
 * endpoint from one warm instance. Documented as such in the UI.
 */
export function allowRequest(
  key: string,
  options: { limit?: number; windowMs?: number } = {},
): boolean {
  const limit = options.limit ?? 30;
  const windowMs = options.windowMs ?? 60_000;
  const now = Date.now();
  if (buckets.size > 2000) prune(now);
  const bucket = buckets.get(key);
  if (!bucket || bucket.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (bucket.count >= limit) return false;
  bucket.count += 1;
  return true;
}

export function resetRateLimiter(): void {
  buckets.clear();
}
