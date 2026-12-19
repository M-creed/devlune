export type Base64Result = { ok: true; value: string } | { ok: false; error: string };

const STANDARD_ALPHABET = /^[A-Za-z0-9+/]*={0,2}$/;

export function encodeBase64(text: string): Base64Result {
  if (text === '') return { ok: true, value: '' };
  try {
    const bytes = new TextEncoder().encode(text);
    let binary = '';
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
    }
    return { ok: true, value: btoa(binary) };
  } catch {
    return { ok: false, error: 'Could not encode this text as Base64.' };
  }
}

export function decodeBase64(input: string): Base64Result {
  const trimmed = input.replace(/\s+/g, '');
  if (trimmed === '') return { ok: true, value: '' };

  // Accept URL-safe input as well, because copy-pasted tokens often use it.
  const normalized = trimmed.replace(/-/g, '+').replace(/_/g, '/');
  if (!STANDARD_ALPHABET.test(normalized)) {
    return {
      ok: false,
      error:
        'This is not valid Base64. It contains characters outside the Base64 alphabet (A-Z, a-z, 0-9, +, /, =).',
    };
  }
  if (normalized.length % 4 === 1) {
    return { ok: false, error: 'This is not valid Base64: the length is not a multiple of 4.' };
  }
  const padded = normalized.padEnd(Math.ceil(normalized.length / 4) * 4, '=');

  let binary: string;
  try {
    binary = atob(padded);
  } catch {
    return { ok: false, error: 'This is not valid Base64: the data could not be decoded.' };
  }

  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);

  try {
    return { ok: true, value: new TextDecoder('utf-8', { fatal: true }).decode(bytes) };
  } catch {
    return {
      ok: false,
      error:
        'The decoded bytes are not valid UTF-8 text, so they cannot be shown as text. They are probably binary data such as an image or a compressed file.',
    };
  }
}
