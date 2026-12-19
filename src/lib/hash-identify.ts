export interface HashGuess {
  algorithm: string;
  confidence: 'likely' | 'possible';
  note?: string;
}

export type HashIdentifyResult =
  { ok: true; guesses: HashGuess[]; length: number } | { ok: false; error: string };

const BY_LENGTH: Record<number, HashGuess[]> = {
  8: [
    {
      algorithm: 'CRC-32',
      confidence: 'possible',
      note: 'CRC-32 is a checksum, not a cryptographic hash.',
    },
  ],
  13: [{ algorithm: 'DES crypt', confidence: 'possible', note: 'Legacy Unix password hash.' }],
  16: [{ algorithm: 'MySQL323 / CRC-64', confidence: 'possible' }],
  32: [
    { algorithm: 'MD5', confidence: 'likely' },
    { algorithm: 'NTLM', confidence: 'possible' },
    { algorithm: 'MD4', confidence: 'possible' },
  ],
  40: [
    { algorithm: 'SHA-1', confidence: 'likely' },
    { algorithm: 'RIPEMD-160', confidence: 'possible' },
    { algorithm: 'MySQL5', confidence: 'possible' },
  ],
  56: [{ algorithm: 'SHA-224', confidence: 'likely' }],
  64: [
    { algorithm: 'SHA-256', confidence: 'likely' },
    { algorithm: 'BLAKE2s-256', confidence: 'possible' },
    { algorithm: 'Keccak-256', confidence: 'possible' },
  ],
  96: [{ algorithm: 'SHA-384', confidence: 'likely' }],
  128: [
    { algorithm: 'SHA-512', confidence: 'likely' },
    { algorithm: 'Whirlpool', confidence: 'possible' },
    { algorithm: 'BLAKE2b-512', confidence: 'possible' },
  ],
};

export function identifyHash(input: string): HashIdentifyResult {
  const value = input.trim();
  if (!value) return { ok: false, error: 'Paste a hash first.' };

  const prefixed: HashGuess[] = [];
  if (/^\$2[aby]?\$\d{2}\$/.test(value)) {
    prefixed.push({
      algorithm: 'bcrypt',
      confidence: 'likely',
      note: 'The $2 prefix and cost factor identify bcrypt.',
    });
  }
  if (/^\$argon2(id|i|d)\$/.test(value)) {
    prefixed.push({
      algorithm: 'Argon2',
      confidence: 'likely',
      note: 'The $argon2 prefix identifies the variant.',
    });
  }
  if (/^\$6\$/.test(value)) prefixed.push({ algorithm: 'SHA-512 crypt', confidence: 'likely' });
  if (/^\$5\$/.test(value)) prefixed.push({ algorithm: 'SHA-256 crypt', confidence: 'likely' });
  if (/^\$1\$/.test(value)) prefixed.push({ algorithm: 'MD5 crypt', confidence: 'likely' });
  if (/^\$P\$|^\$H\$/.test(value)) prefixed.push({ algorithm: 'phpass', confidence: 'likely' });
  if (/^pbkdf2[-_]?sha256\$/i.test(value))
    prefixed.push({ algorithm: 'PBKDF2-HMAC-SHA256', confidence: 'likely' });
  if (/^\{SSHA\}/.test(value)) prefixed.push({ algorithm: 'SSHA', confidence: 'likely' });

  if (prefixed.length > 0) return { ok: true, guesses: prefixed, length: value.length };

  if (!/^[0-9a-fA-F]+$/.test(value)) {
    if (/^[A-Za-z0-9+/=]+$/.test(value)) {
      return {
        ok: true,
        guesses: [
          {
            algorithm: 'Base64-encoded digest',
            confidence: 'possible',
            note: `Decoded length would be about ${Math.round((value.replace(/=+$/, '').length * 3) / 4)} bytes.`,
          },
        ],
        length: value.length,
      };
    }
    return { ok: false, error: 'This does not look like a hex digest or a known crypt format.' };
  }

  const guesses = BY_LENGTH[value.length];
  if (!guesses) {
    return {
      ok: true,
      guesses: [],
      length: value.length,
    };
  }
  return { ok: true, guesses, length: value.length };
}
