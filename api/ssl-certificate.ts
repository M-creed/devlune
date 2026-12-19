/**
 * GET /api/ssl-certificate?host=example.com
 *
 * Opens a real TLS connection to the host and reads the certificate it
 * presents. It reports exactly what it saw: chain verification against the
 * system trust store, the hostname check, the validity window and the chain.
 * It never claims a full validation it did not perform.
 */
import { checkServerIdentity, connect } from 'node:tls';
import type { DetailedPeerCertificate, TLSSocket } from 'node:tls';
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
import { allowRequest, GuardError, normalizeHostname, resolvePublicHost } from './_lib/net.js';

export interface ChainEntry {
  subject: string;
  issuer: string;
  validFrom: string;
  validTo: string;
  selfSigned: boolean;
}

export interface CertificateResult {
  host: string;
  port: number;
  address: string;
  subject: string;
  issuer: string;
  validFrom: string;
  validTo: string;
  daysRemaining: number;
  expired: boolean;
  serialNumber: string;
  fingerprintSha256: string;
  subjectAltName: string;
  /** True when the chain verified against the server's trust store. */
  chainTrusted: boolean;
  /** Reason the chain was rejected, when it was. */
  chainError: string | null;
  /** True when the certificate covers the host name. */
  hostnameMatches: boolean;
  hostnameError: string | null;
  chain: ChainEntry[];
  protocol: string | null;
}

function formatName(record: DetailedPeerCertificate['subject'] | undefined): string {
  const entries: string[] = [];
  if (record?.CN) entries.push(`CN=${record.CN}`);
  if (record?.O) entries.push(`O=${record.O}`);
  if (record?.OU) entries.push(`OU=${record.OU}`);
  if (record?.C) entries.push(`C=${record.C}`);
  return entries.length > 0 ? entries.join(', ') : '(not provided)';
}

function chainFrom(leaf: DetailedPeerCertificate): ChainEntry[] {
  const chain: ChainEntry[] = [];
  let current: DetailedPeerCertificate | undefined = leaf;
  const seen = new Set<string>();
  while (current && chain.length < 5) {
    const fingerprint = current.fingerprint256 ?? '';
    if (fingerprint && seen.has(fingerprint)) break;
    if (fingerprint) seen.add(fingerprint);
    chain.push({
      subject: formatName(current.subject),
      issuer: formatName(current.issuer),
      validFrom: current.valid_from ? new Date(current.valid_from).toISOString() : '',
      validTo: current.valid_to ? new Date(current.valid_to).toISOString() : '',
      selfSigned: current.subject?.CN === current.issuer?.CN,
    });
    const next: DetailedPeerCertificate | undefined = current.issuerCertificate;
    if (!next || next === current) break;
    current = next;
  }
  return chain;
}

export function readCertificate(hostname: string, timeoutMs = 8000): Promise<CertificateResult> {
  return new Promise((resolve, reject) => {
    let settled = false;
    let socket: TLSSocket | undefined;

    const done = (error: Error | null, value?: CertificateResult) => {
      if (settled) return;
      settled = true;
      socket?.destroy();
      if (error) reject(error);
      else if (value) resolve(value);
    };

    void resolvePublicHost(hostname)
      .then((target) => {
        socket = connect(
          {
            host: target.address,
            port: 443,
            servername: target.hostname,
            rejectUnauthorized: false,
            timeout: timeoutMs,
            ALPNProtocols: ['http/1.1'],
          },
          () => {
            const active = socket;
            if (!active) {
              done(
                new GuardError('UPSTREAM_ERROR', 'The TLS connection closed before it was ready.'),
              );
              return;
            }
            try {
              const leaf = active.getPeerCertificate(true);
              if (!leaf || Object.keys(leaf).length === 0) {
                done(new GuardError('UPSTREAM_ERROR', 'The server did not present a certificate.'));
                return;
              }
              const validTo = leaf.valid_to ? new Date(leaf.valid_to) : new Date(0);
              const daysRemaining = Math.round((validTo.getTime() - Date.now()) / 86_400_000);
              const identityError = checkServerIdentity(target.hostname, leaf);
              const result: CertificateResult = {
                host: target.hostname,
                port: 443,
                address: target.address,
                subject: formatName(leaf.subject),
                issuer: formatName(leaf.issuer),
                validFrom: leaf.valid_from ? new Date(leaf.valid_from).toISOString() : '',
                validTo: validTo.toISOString(),
                daysRemaining,
                expired: daysRemaining < 0,
                serialNumber: leaf.serialNumber ?? '',
                fingerprintSha256: leaf.fingerprint256 ?? '',
                subjectAltName: leaf.subjectaltname ?? '',
                chainTrusted: active.authorized,
                chainError: active.authorized
                  ? null
                  : String(active.authorizationError ?? 'unknown'),
                hostnameMatches: !identityError,
                hostnameError: identityError ? identityError.message : null,
                chain: chainFrom(leaf),
                protocol: active.getProtocol(),
              };
              done(null, result);
            } catch (error) {
              done(
                new GuardError(
                  'UPSTREAM_ERROR',
                  `Reading the certificate failed (${(error as Error).message}).`,
                ),
              );
            }
          },
        );

        socket.on('timeout', () => {
          done(
            new GuardError(
              'UPSTREAM_TIMEOUT',
              `The server did not complete the TLS handshake within ${timeoutMs / 1000}s.`,
            ),
          );
        });
        socket.on('error', (error: NodeJS.ErrnoException) => {
          if (error.code === 'ECONNREFUSED') {
            done(
              new GuardError('UPSTREAM_ERROR', 'The server refused the connection on port 443.'),
            );
            return;
          }
          done(
            new GuardError(
              'UPSTREAM_ERROR',
              `The TLS connection failed (${error.code ?? error.message}).`,
            ),
          );
        });
      })
      .catch((error: unknown) => {
        done(error instanceof Error ? error : new Error('Could not resolve that host.'));
      });
  });
}

export default async function handler(req: ApiRequest, res: ApiResponse): Promise<void> {
  const startedAt = performance.now();
  if ((req.method ?? 'GET').toUpperCase() !== 'GET') {
    methodNotAllowed(res);
    return;
  }

  const caller = clientAddress(req);
  if (!allowRequest(`ssl:${caller ?? 'unknown'}`, { limit: 20 })) {
    sendError(
      res,
      429,
      'RATE_LIMITED',
      'Too many checks from this address. Wait a minute and try again.',
    );
    return;
  }

  try {
    const raw = queryParam(req, 'host')?.trim();
    if (!raw) {
      sendError(res, 400, 'INVALID_INPUT', 'Enter a host name, for example example.com.');
      return;
    }
    const withoutScheme = raw.replace(/^https?:\/\//i, '').replace(/\/.*$/, '');
    const host = normalizeHostname(withoutScheme);
    if (!host) {
      sendError(res, 400, 'INVALID_INPUT', `"${raw}" is not a valid host name.`);
      return;
    }
    const result = await readCertificate(host);
    sendOk(res, result, {
      source: `direct TLS handshake with ${host}:443`,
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
