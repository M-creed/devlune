export interface JwtParts {
  header: Record<string, unknown>;
  payload: Record<string, unknown>;
  signature: string;
  algorithm: string;
  expiresAt?: Date;
  issuedAt?: Date;
  notBefore?: Date;
  expired?: boolean;
  secondsUntilExpiry?: number;
}

export type JwtResult = { ok: true; value: JwtParts } | { ok: false; error: string };

function decodeSegment(segment: string): unknown {
  const normalized = segment.replace(/-/g, '+').replace(/_/g, '/');
  const padded = normalized.padEnd(Math.ceil(normalized.length / 4) * 4, '=');
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  const text = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  return JSON.parse(text) as unknown;
}

export function decodeJwt(token: string, now = new Date()): JwtResult {
  const trimmed = token.trim().replace(/^Bearer\s+/i, '');
  if (!trimmed) return { ok: false, error: 'Paste a JWT first.' };
  const parts = trimmed.split('.');
  if (parts.length !== 3) {
    return {
      ok: false,
      error: `A JWT has three dot-separated parts (header, payload, signature). This token has ${parts.length}.`,
    };
  }
  const [headerPart = '', payloadPart = '', signature = ''] = parts;

  let header: Record<string, unknown>;
  let payload: Record<string, unknown>;
  try {
    const decoded = decodeSegment(headerPart);
    if (!decoded || typeof decoded !== 'object' || Array.isArray(decoded)) {
      return { ok: false, error: 'The header is not a JSON object.' };
    }
    header = decoded as Record<string, unknown>;
  } catch {
    return { ok: false, error: 'The header is not valid Base64URL-encoded JSON.' };
  }
  try {
    const decoded = decodeSegment(payloadPart);
    if (!decoded || typeof decoded !== 'object' || Array.isArray(decoded)) {
      return { ok: false, error: 'The payload is not a JSON object.' };
    }
    payload = decoded as Record<string, unknown>;
  } catch {
    return { ok: false, error: 'The payload is not valid Base64URL-encoded JSON.' };
  }

  const toDate = (value: unknown): Date | undefined =>
    typeof value === 'number' && Number.isFinite(value) ? new Date(value * 1000) : undefined;

  const expiresAt = toDate(payload.exp);
  const issuedAt = toDate(payload.iat);
  const notBefore = toDate(payload.nbf);
  const result: JwtParts = {
    header,
    payload,
    signature,
    algorithm: typeof header.alg === 'string' ? header.alg : 'unknown',
  };
  if (expiresAt) {
    result.expiresAt = expiresAt;
    result.expired = expiresAt.getTime() <= now.getTime();
    result.secondsUntilExpiry = Math.round((expiresAt.getTime() - now.getTime()) / 1000);
  }
  if (issuedAt) result.issuedAt = issuedAt;
  if (notBefore) result.notBefore = notBefore;
  return { ok: true, value: result };
}
