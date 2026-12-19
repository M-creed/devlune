import { describe, expect, it, beforeEach } from 'vitest';
import {
  allowRequest,
  fetchHeaders,
  isBlockedAddress,
  isBlockedIpv4,
  normalizeHostname,
  parseTargetUrl,
  resetRateLimiter,
  GuardError,
} from '../../api/_lib/net';
import { parseDnsType } from '../../api/dns-lookup';
import { clientAddress, queryParam } from '../../api/_lib/http';
import publicIpHandler from '../../api/public-ip';

describe('address guard', () => {
  it('blocks loopback, private, link-local and metadata addresses', () => {
    for (const address of [
      '127.0.0.1',
      '127.9.9.9',
      '10.1.2.3',
      '192.168.1.1',
      '169.254.169.254',
      '100.64.0.1',
      '0.0.0.0',
      '224.0.0.1',
      '::1',
      '::',
      'fe80::1',
      'fd00::1',
      '::ffff:127.0.0.1',
      '::ffff:169.254.169.254',
    ]) {
      expect(isBlockedAddress(address), address).toBe(true);
    }
  });

  it('allows ordinary public addresses', () => {
    for (const address of ['1.1.1.1', '8.8.8.8', '93.184.216.34', '2606:4700:4700::1111']) {
      expect(isBlockedAddress(address), address).toBe(false);
    }
  });

  it('treats the private range boundaries exactly', () => {
    expect(isBlockedIpv4('172.15.255.255')).toBe(false);
    expect(isBlockedIpv4('172.16.0.0')).toBe(true);
    expect(isBlockedIpv4('172.31.255.255')).toBe(true);
    expect(isBlockedIpv4('172.32.0.0')).toBe(false);
  });

  it('rejects anything that is not an address', () => {
    expect(isBlockedAddress('example.com')).toBe(true);
    expect(isBlockedAddress('')).toBe(true);
  });
});

describe('host names', () => {
  it('normalises case, brackets, a trailing dot and international names', () => {
    expect(normalizeHostname('Example.COM.')).toBe('example.com');
    expect(normalizeHostname('[::1]')).toBe('::1');
    expect(normalizeHostname('münich.de')).toBe('xn--mnich-kva.de');
    expect(normalizeHostname('   ')).toBe('');
  });
});

describe('target URLs', () => {
  it('upgrades a bare host to https and keeps the port', () => {
    expect(parseTargetUrl('example.com').url.toString()).toBe('https://example.com/');
    expect(parseTargetUrl('http://example.com:8080/a?b=1').port).toBe(8080);
  });

  it('refuses other schemes and embedded credentials', () => {
    expect(() => parseTargetUrl('ftp://example.com')).toThrow(GuardError);
    expect(() => parseTargetUrl('https://user:pass@example.com')).toThrow(GuardError);
    expect(() => parseTargetUrl('')).toThrow(GuardError);
  });

  it('refuses to fetch a private address without making a request', async () => {
    await expect(fetchHeaders('http://127.0.0.1/admin')).rejects.toBeInstanceOf(GuardError);
    await expect(fetchHeaders('http://169.254.169.254/latest/meta-data')).rejects.toBeInstanceOf(
      GuardError,
    );
    await expect(fetchHeaders('http://localhost:3000')).rejects.toBeInstanceOf(GuardError);
  });
});

describe('record types', () => {
  it('accepts the supported types in any case', () => {
    expect(parseDnsType('a')).toBe('A');
    expect(parseDnsType('MX')).toBe('MX');
    expect(parseDnsType(undefined)).toBe('A');
  });

  it('rejects anything else', () => {
    expect(() => parseDnsType('ANY')).toThrow(GuardError);
    expect(() => parseDnsType('HTTPS')).toThrow(GuardError);
  });
});

describe('request helpers', () => {
  it('reads the first forwarded address', () => {
    expect(clientAddress({ headers: { 'x-forwarded-for': '203.0.113.9, 10.0.0.1' } })).toBe(
      '203.0.113.9',
    );
    expect(clientAddress({ headers: {} })).toBeUndefined();
  });

  it('reads a query parameter from the raw URL when req.query is absent', () => {
    expect(queryParam({ url: '/api/x?name=example.com&type=MX' }, 'name')).toBe('example.com');
    expect(queryParam({ query: { type: 'MX' } }, 'type')).toBe('MX');
    expect(queryParam({ url: '/api/x' }, 'missing')).toBeUndefined();
  });
});

describe('rate limiter', () => {
  beforeEach(() => resetRateLimiter());

  it('allows the configured number of requests and then refuses', () => {
    expect(allowRequest('k', { limit: 2 })).toBe(true);
    expect(allowRequest('k', { limit: 2 })).toBe(true);
    expect(allowRequest('k', { limit: 2 })).toBe(false);
    expect(allowRequest('other', { limit: 2 })).toBe(true);
  });
});

interface FakeResponse {
  statusCode: number;
  headers: Record<string, string>;
  body: unknown;
}

function fakeResponse(): { res: FakeResponse & Record<string, unknown>; out: FakeResponse } {
  const out: FakeResponse = { statusCode: 0, headers: {}, body: null };
  const res = {
    status(code: number) {
      out.statusCode = code;
      return res;
    },
    setHeader(name: string, value: string) {
      out.headers[name.toLowerCase()] = value;
    },
    json(body: unknown) {
      out.body = body;
    },
    end() {
      /* not used by these endpoints */
    },
  } as unknown as FakeResponse & Record<string, unknown>;
  return { res, out };
}

describe('public IP endpoint', () => {
  it('returns the caller address in the shared envelope', () => {
    const { res, out } = fakeResponse();
    publicIpHandler(
      { method: 'GET', headers: { 'x-forwarded-for': '198.51.100.7, 10.0.0.1' } },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      res as any,
    );
    expect(out.statusCode).toBe(200);
    const body = out.body as { ok: boolean; data: { ip: string; version: string } };
    expect(body.ok).toBe(true);
    expect(body.data.ip).toBe('198.51.100.7');
    expect(body.data.version).toBe('IPv4');
  });

  it('refuses a non-GET request', () => {
    const { res, out } = fakeResponse();
    publicIpHandler(
      { method: 'POST', headers: { 'x-forwarded-for': '198.51.100.7' } },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      res as any,
    );
    expect(out.statusCode).toBe(405);
    expect((out.body as { ok: boolean }).ok).toBe(false);
  });
});
