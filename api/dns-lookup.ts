/**
 * GET /api/dns-lookup?name=example.com&type=A
 *
 * DNS answers come from a DNS-over-HTTPS resolver, because browsers cannot make
 * arbitrary DNS queries themselves. Google's resolver is tried first, then
 * Cloudflare's; `meta.source` names the one that answered.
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
import { allowRequest, GuardError, normalizeHostname } from './_lib/net.js';

export const DNS_TYPES = [
  'A',
  'AAAA',
  'CNAME',
  'MX',
  'TXT',
  'NS',
  'SOA',
  'CAA',
  'SRV',
  'PTR',
] as const;

export type DnsType = (typeof DNS_TYPES)[number];

const TYPE_NAMES: Record<number, string> = {
  1: 'A',
  2: 'NS',
  5: 'CNAME',
  6: 'SOA',
  12: 'PTR',
  15: 'MX',
  16: 'TXT',
  28: 'AAAA',
  33: 'SRV',
  257: 'CAA',
};

const STATUS_NAMES: Record<number, string> = {
  0: 'NOERROR',
  1: 'FORMERR',
  2: 'SERVFAIL',
  3: 'NXDOMAIN',
  4: 'NOTIMP',
  5: 'REFUSED',
};

interface DohAnswer {
  name?: string;
  type?: number;
  TTL?: number;
  data?: string;
}

interface DohResponse {
  Status?: number;
  Answer?: DohAnswer[];
  Authority?: DohAnswer[];
  Comment?: string;
}

export interface DnsRecord {
  name: string;
  type: string;
  ttl: number | null;
  value: string;
}

export interface DnsResult {
  name: string;
  type: string;
  status: string;
  records: DnsRecord[];
  /** Nameservers in the authority section, useful for NXDOMAIN explanations. */
  authority: DnsRecord[];
}

function toRecords(answers: DohAnswer[] | undefined): DnsRecord[] {
  if (!answers) return [];
  return answers.map((answer) => ({
    name: answer.name ?? '',
    type: TYPE_NAMES[answer.type ?? 0] ?? String(answer.type ?? ''),
    ttl: typeof answer.TTL === 'number' ? answer.TTL : null,
    value: answer.data ?? '',
  }));
}

async function queryGoogle(name: string, type: string): Promise<DnsResult> {
  const url = `https://dns.google/resolve?name=${encodeURIComponent(name)}&type=${encodeURIComponent(type)}`;
  const response = await fetch(url, {
    signal: AbortSignal.timeout(7000),
    headers: { accept: 'application/dns-json' },
  });
  if (!response.ok)
    throw new GuardError('UPSTREAM_ERROR', `The resolver answered ${response.status}.`);
  const body = (await response.json()) as DohResponse;
  return {
    name,
    type,
    status: STATUS_NAMES[body.Status ?? 0] ?? `STATUS_${body.Status ?? 'unknown'}`,
    records: toRecords(body.Answer),
    authority: toRecords(body.Authority),
  };
}

async function queryCloudflare(name: string, type: string): Promise<DnsResult> {
  const url = `https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(name)}&type=${encodeURIComponent(type)}`;
  const response = await fetch(url, {
    signal: AbortSignal.timeout(7000),
    headers: { accept: 'application/dns-json' },
  });
  if (!response.ok)
    throw new GuardError('UPSTREAM_ERROR', `The resolver answered ${response.status}.`);
  const body = (await response.json()) as DohResponse;
  return {
    name,
    type,
    status: STATUS_NAMES[body.Status ?? 0] ?? `STATUS_${body.Status ?? 'unknown'}`,
    records: toRecords(body.Answer),
    authority: toRecords(body.Authority),
  };
}

export function parseDnsType(raw: string | undefined): DnsType {
  const value = (raw ?? 'A').trim().toUpperCase();
  const found = DNS_TYPES.find((type) => type === value);
  if (!found) {
    throw new GuardError('INVALID_INPUT', `Record type must be one of ${DNS_TYPES.join(', ')}.`);
  }
  return found;
}

export default async function handler(req: ApiRequest, res: ApiResponse): Promise<void> {
  const startedAt = performance.now();
  if ((req.method ?? 'GET').toUpperCase() !== 'GET') {
    methodNotAllowed(res);
    return;
  }

  const caller = clientAddress(req);
  if (!allowRequest(`dns:${caller ?? 'unknown'}`, { limit: 20 })) {
    sendError(
      res,
      429,
      'RATE_LIMITED',
      'Too many lookups from this address. Wait a minute and try again.',
    );
    return;
  }

  try {
    const rawName = queryParam(req, 'name')?.trim();
    if (!rawName) {
      sendError(res, 400, 'INVALID_INPUT', 'Enter a domain name to look up.');
      return;
    }
    const name = normalizeHostname(rawName);
    if (!name || !/^[a-z0-9.-]+$/.test(name) || !name.includes('.')) {
      sendError(res, 400, 'INVALID_INPUT', `"${rawName}" is not a valid domain name.`);
      return;
    }
    const type = parseDnsType(queryParam(req, 'type'));

    let result: DnsResult;
    let source = 'Google Public DNS (DNS over HTTPS)';
    try {
      result = await queryGoogle(name, type);
    } catch {
      result = await queryCloudflare(name, type);
      source = 'Cloudflare DNS (DNS over HTTPS)';
    }

    sendOk(res, result, {
      source,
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
    sendError(res, 500, 'INTERNAL', 'The lookup failed unexpectedly. Try again.');
  }
}
