const UUID_V4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const UUID_ANY = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function generateUuidV4(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  bytes[6] = ((bytes[6] ?? 0) & 0x0f) | 0x40;
  bytes[8] = ((bytes[8] ?? 0) & 0x3f) | 0x80;
  const hex = [...bytes].map((byte) => byte.toString(16).padStart(2, '0')).join('');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

export function generateUuids(count: number): string[] {
  const safeCount = Math.max(1, Math.min(Math.floor(count) || 1, 500));
  return Array.from({ length: safeCount }, () => generateUuidV4());
}

export interface UuidInfo {
  valid: boolean;
  version?: number;
  variant?: string;
  reason?: string;
}

export function inspectUuid(value: string): UuidInfo {
  const trimmed = value.trim();
  if (!trimmed) return { valid: false, reason: 'Enter a UUID to validate.' };
  if (UUID_V4.test(trimmed)) return { valid: true, version: 4, variant: 'RFC 4122' };
  if (UUID_ANY.test(trimmed)) {
    const version = Number(trimmed[14]);
    return { valid: true, version, variant: 'RFC 4122' };
  }
  if (/^[0-9a-f]{32}$/i.test(trimmed)) {
    return {
      valid: false,
      reason: 'This is 32 hexadecimal characters without hyphens, not a canonical UUID.',
    };
  }
  if (/^[0-9a-f-]{36}$/i.test(trimmed)) {
    return {
      valid: false,
      reason: 'The structure is right but the version or variant nibble is not valid.',
    };
  }
  return {
    valid: false,
    reason: 'This is not a UUID: expected 8-4-4-4-12 hexadecimal characters.',
  };
}
