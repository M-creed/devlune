export type HashAlgorithm = 'SHA-256' | 'SHA-384' | 'SHA-512';

export const hashAlgorithms: HashAlgorithm[] = ['SHA-256', 'SHA-384', 'SHA-512'];

export async function hashText(text: string, algorithm: HashAlgorithm): Promise<string> {
  const bytes = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest(algorithm, bytes);
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

export async function hashAll(text: string): Promise<Record<HashAlgorithm, string>> {
  const entries = await Promise.all(
    hashAlgorithms.map(async (algorithm) => [algorithm, await hashText(text, algorithm)] as const),
  );
  return Object.fromEntries(entries) as Record<HashAlgorithm, string>;
}
