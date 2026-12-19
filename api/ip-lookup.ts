/**
 * GET /api/ip-lookup?ip=1.1.1.1
 *
 * Validates an IPv4 or IPv6 address and returns public network information for
 * it from a keyless geolocation source. Two sources are tried in order; the one
 * that answered is named in `meta.source` so the UI can say where the data came
 * from.
 */
import { isIP } from 'node:net';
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
import { allowRequest, GuardError, isBlockedAddress } from './_lib/net.js';

interface IpReport {
  ip: string;
  version: string;
  country: string | null;
  countryCode: string | null;
  region: string | null;
  city: string | null;
  asn: string | null;
  organization: string | null;
  isp: string | null;
  timezone: string | null;
  latitude: number | null;
  longitude: number | null;
}

interface IpWhoIsResponse {
  success?: boolean;
  message?: string;
  ip?: string;
  type?: string;
  country?: string;
  country_code?: string;
  region?: string;
  city?: string;
  latitude?: number;
  longitude?: number;
  timezone?: { id?: string };
  connection?: { asn?: number; org?: string; isp?: string };
}

interface IpApiResponse {
  status?: string;
  message?: string;
  query?: string;
  country?: string;
  countryCode?: string;
  regionName?: string;
  city?: string;
  lat?: number;
  lon?: number;
  timezone?: string;
  isp?: string;
  org?: string;
  as?: string;
}

function clean(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  return trimmed ? trimmed : null;
}

async function fromIpWhoIs(ip: string): Promise<IpReport> {
  const response = await fetch(
    `https://ipwho.is/${encodeURIComponent(ip)}?fields=ip,success,type,country,country_code,region,city,latitude,longitude,timezone,connection`,
    { signal: AbortSignal.timeout(7000), headers: { accept: 'application/json' } },
  );
  if (!response.ok) throw new GuardError('UPSTREAM_ERROR', `ipwho.is answered ${response.status}.`);
  const body = (await response.json()) as IpWhoIsResponse;
  if (body.success === false) {
    throw new GuardError(
      'UPSTREAM_ERROR',
      body.message ?? 'ipwho.is could not describe that address.',
    );
  }
  return {
    ip: clean(body.ip) ?? ip,
    version:
      body.type === 'IPv6'
        ? 'IPv6'
        : body.type === 'IPv4'
          ? 'IPv4'
          : isIP(ip) === 6
            ? 'IPv6'
            : 'IPv4',
    country: clean(body.country),
    countryCode: clean(body.country_code),
    region: clean(body.region),
    city: clean(body.city),
    asn: body.connection?.asn ? `AS${body.connection.asn}` : null,
    organization: clean(body.connection?.org),
    isp: clean(body.connection?.isp),
    timezone: clean(body.timezone?.id),
    latitude: typeof body.latitude === 'number' ? body.latitude : null,
    longitude: typeof body.longitude === 'number' ? body.longitude : null,
  };
}

async function fromIpApi(ip: string): Promise<IpReport> {
  const fields =
    'status,message,query,country,countryCode,regionName,city,lat,lon,timezone,isp,org,as';
  const response = await fetch(
    `http://ip-api.com/json/${encodeURIComponent(ip)}?fields=${fields}`,
    {
      signal: AbortSignal.timeout(7000),
      headers: { accept: 'application/json' },
    },
  );
  if (!response.ok)
    throw new GuardError('UPSTREAM_ERROR', `ip-api.com answered ${response.status}.`);
  const body = (await response.json()) as IpApiResponse;
  if (body.status !== 'success') {
    throw new GuardError(
      'UPSTREAM_ERROR',
      body.message ?? 'ip-api.com could not describe that address.',
    );
  }
  return {
    ip: clean(body.query) ?? ip,
    version: isIP(ip) === 6 ? 'IPv6' : 'IPv4',
    country: clean(body.country),
    countryCode: clean(body.countryCode),
    region: clean(body.regionName),
    city: clean(body.city),
    asn: clean(body.as),
    organization: clean(body.org),
    isp: clean(body.isp),
    timezone: clean(body.timezone),
    latitude: typeof body.lat === 'number' ? body.lat : null,
    longitude: typeof body.lon === 'number' ? body.lon : null,
  };
}

export default async function handler(req: ApiRequest, res: ApiResponse): Promise<void> {
  const startedAt = performance.now();
  if ((req.method ?? 'GET').toUpperCase() !== 'GET') {
    methodNotAllowed(res);
    return;
  }

  const caller = clientAddress(req);
  if (!allowRequest(`ip-lookup:${caller ?? 'unknown'}`, { limit: 20 })) {
    sendError(
      res,
      429,
      'RATE_LIMITED',
      'Too many lookups from this address. Wait a minute and try again.',
    );
    return;
  }

  const requested = queryParam(req, 'ip')?.trim();
  const ip = requested && requested.length > 0 ? requested : (caller ?? '');
  if (!ip) {
    sendError(res, 400, 'INVALID_INPUT', 'Enter an IPv4 or IPv6 address to look up.');
    return;
  }
  if (isIP(ip.replace(/^\[|\]$/g, '')) === 0) {
    sendError(res, 400, 'INVALID_INPUT', `"${ip}" is not a valid IPv4 or IPv6 address.`);
    return;
  }

  const normalized = ip.replace(/^\[|\]$/g, '');
  if (isBlockedAddress(normalized)) {
    sendError(
      res,
      400,
      'INVALID_INPUT',
      `${normalized} is a private, loopback or reserved address, so no public network information exists for it.`,
    );
    return;
  }
  try {
    let report: IpReport;
    let source = 'ipwho.is';
    try {
      report = await fromIpWhoIs(normalized);
    } catch {
      report = await fromIpApi(normalized);
      source = 'ip-api.com';
    }
    sendOk(
      res,
      { ...report, approximate: true },
      { source, fetchedAt: nowIso(), durationMs: elapsedSince(startedAt) },
    );
  } catch (error) {
    if (error instanceof GuardError) {
      const status = error.code === 'UPSTREAM_TIMEOUT' ? 504 : 502;
      sendError(res, status, error.code, error.message);
      return;
    }
    sendError(res, 500, 'INTERNAL', 'The lookup failed unexpectedly. Try again.');
  }
}
