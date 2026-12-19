const COMMON_PASSWORDS = new Set([
  '123456',
  'password',
  '123456789',
  '12345678',
  '12345',
  'qwerty',
  'abc123',
  'football',
  '1234567',
  'monkey',
  'letmein',
  '111111',
  'mustang',
  'access',
  'shadow',
  'master',
  'michael',
  'superman',
  '696969',
  '123123',
  'batman',
  'trustno1',
  'iloveyou',
  'welcome',
  'admin',
  'login',
  'passw0rd',
  'p@ssw0rd',
  'qwerty123',
  '1q2w3e4r',
  'sunshine',
  'princess',
  'dragon',
  'baseball',
  'starwars',
  'whatever',
  'freedom',
  'changeme',
  'secret',
  'password1',
  'password123',
]);

const SEQUENCES = [
  'abcdefghijklmnopqrstuvwxyz',
  '0123456789',
  'qwertyuiop',
  'asdfghjkl',
  'zxcvbnm',
];

export interface StrengthCheck {
  id: string;
  label: string;
  passed: boolean;
}

export interface StrengthReport {
  score: 0 | 1 | 2 | 3 | 4;
  label: string;
  entropyBits: number;
  checks: StrengthCheck[];
  suggestions: string[];
}

function poolSize(password: string): number {
  let size = 0;
  if (/[a-z]/.test(password)) size += 26;
  if (/[A-Z]/.test(password)) size += 26;
  if (/[0-9]/.test(password)) size += 10;
  if (/[^A-Za-z0-9]/.test(password)) size += 33;
  return size;
}

function hasSequence(password: string): boolean {
  const lower = password.toLowerCase();
  for (const sequence of SEQUENCES) {
    for (let i = 0; i + 3 <= sequence.length; i += 1) {
      const slice = sequence.slice(i, i + 3);
      if (lower.includes(slice)) return true;
      const reversed = [...slice].reverse().join('');
      if (lower.includes(reversed)) return true;
    }
  }
  return false;
}

function hasRun(password: string): boolean {
  return /(.)\1\1/.test(password);
}

export function assessPassword(password: string): StrengthReport {
  const length = Array.from(password).length;
  const lower = password.toLowerCase();
  const checks: StrengthCheck[] = [
    { id: 'length', label: 'At least 12 characters', passed: length >= 12 },
    { id: 'long', label: 'At least 16 characters', passed: length >= 16 },
    { id: 'lower', label: 'Contains lowercase letters', passed: /[a-z]/.test(password) },
    { id: 'upper', label: 'Contains uppercase letters', passed: /[A-Z]/.test(password) },
    { id: 'digit', label: 'Contains numbers', passed: /[0-9]/.test(password) },
    { id: 'symbol', label: 'Contains symbols', passed: /[^A-Za-z0-9]/.test(password) },
    { id: 'no-repeat', label: 'No character repeated three times', passed: !hasRun(password) },
    { id: 'no-sequence', label: 'No keyboard or number sequence', passed: !hasSequence(password) },
    {
      id: 'not-common',
      label: 'Not a commonly used password',
      passed: !COMMON_PASSWORDS.has(lower) && !COMMON_PASSWORDS.has(lower.replace(/\d+$/, '')),
    },
  ];

  const size = poolSize(password);
  let entropy = length > 0 && size > 1 ? length * Math.log2(size) : 0;
  if (hasRun(password)) entropy *= 0.75;
  if (hasSequence(password)) entropy *= 0.7;
  if (COMMON_PASSWORDS.has(lower)) entropy = Math.min(entropy, 12);
  const entropyBits = Math.round(entropy);

  let score: StrengthReport['score'] = 0;
  if (entropyBits >= 28) score = 1;
  if (entropyBits >= 45) score = 2;
  if (entropyBits >= 65) score = 3;
  if (entropyBits >= 90) score = 4;
  if (length < 8) score = 0;

  const labels = ['Very weak', 'Weak', 'Fair', 'Strong', 'Very strong'];
  const suggestions: string[] = [];
  if (length < 12)
    suggestions.push('Use at least 12 characters. Length matters more than complexity.');
  else if (length < 16)
    suggestions.push('Sixteen characters or more makes offline guessing much harder.');
  if (!/[A-Z]/.test(password) || !/[a-z]/.test(password)) {
    suggestions.push('Mix uppercase and lowercase letters.');
  }
  if (!/[0-9]/.test(password)) suggestions.push('Add numbers, or better, use a longer passphrase.');
  if (!/[^A-Za-z0-9]/.test(password)) suggestions.push('Add a symbol such as - _ ! or #.');
  if (hasRun(password))
    suggestions.push('Avoid repeating the same character three times in a row.');
  if (hasSequence(password)) suggestions.push('Avoid sequences such as abc, 123 or qwerty.');
  if (COMMON_PASSWORDS.has(lower))
    suggestions.push('This password appears on public breach lists. Choose something unique.');
  if (suggestions.length === 0)
    suggestions.push('This looks strong. Store it in a password manager rather than reusing it.');

  return { score, label: labels[score] ?? 'Very weak', entropyBits, checks, suggestions };
}
