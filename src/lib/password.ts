export interface PasswordOptions {
  length: number;
  uppercase: boolean;
  lowercase: boolean;
  numbers: boolean;
  symbols: boolean;
  excludeAmbiguous: boolean;
}

export const DEFAULT_PASSWORD_OPTIONS: PasswordOptions = {
  length: 20,
  uppercase: true,
  lowercase: true,
  numbers: true,
  symbols: true,
  excludeAmbiguous: false,
};

const SETS = {
  uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lowercase: 'abcdefghijklmnopqrstuvwxyz',
  numbers: '0123456789',
  symbols: '!@#$%^&*()-_=+[]{};:,.?/',
};

const AMBIGUOUS = new Set(['O', '0', 'o', 'l', '1', 'I', '|', '`', "'", '"']);

/** Uniform integer in [0, max) using rejection sampling, so there is no modulo bias. */
export function randomInt(max: number): number {
  if (max <= 0) throw new Error('max must be positive');
  const limit = Math.floor(0x100000000 / max) * max;
  const buffer = new Uint32Array(1);
  for (;;) {
    crypto.getRandomValues(buffer);
    const value = buffer[0] ?? 0;
    if (value < limit) return value % max;
  }
}

export function poolFor(options: PasswordOptions): string {
  let pool = '';
  if (options.uppercase) pool += SETS.uppercase;
  if (options.lowercase) pool += SETS.lowercase;
  if (options.numbers) pool += SETS.numbers;
  if (options.symbols) pool += SETS.symbols;
  if (options.excludeAmbiguous) {
    pool = [...pool].filter((char) => !AMBIGUOUS.has(char)).join('');
  }
  return pool;
}

export function generatePassword(options: PasswordOptions): string {
  const length = Math.max(4, Math.min(Math.floor(options.length) || 4, 128));
  const groups: string[] = [];
  for (const key of ['uppercase', 'lowercase', 'numbers', 'symbols'] as const) {
    if (!options[key]) continue;
    let group = SETS[key];
    if (options.excludeAmbiguous) {
      group = [...group].filter((char) => !AMBIGUOUS.has(char)).join('');
    }
    if (group.length > 0) groups.push(group);
  }
  if (groups.length === 0) throw new Error('Select at least one character set.');

  const pool = groups.join('');
  const characters: string[] = [];

  // Guarantee at least one character from each selected set.
  for (const group of groups) {
    characters.push(group[randomInt(group.length)] ?? group[0] ?? '');
  }
  while (characters.length < length) {
    characters.push(pool[randomInt(pool.length)] ?? '');
  }

  // Fisher-Yates shuffle so the guaranteed characters are not always first.
  for (let i = characters.length - 1; i > 0; i -= 1) {
    const j = randomInt(i + 1);
    const temp = characters[i] ?? '';
    characters[i] = characters[j] ?? '';
    characters[j] = temp;
  }
  return characters.slice(0, length).join('');
}

export function passwordEntropyBits(length: number, poolSize: number): number {
  if (poolSize <= 1 || length <= 0) return 0;
  return Math.round(length * Math.log2(poolSize));
}
