const WORDS = [
  'lorem',
  'ipsum',
  'dolor',
  'sit',
  'amet',
  'consectetur',
  'adipiscing',
  'elit',
  'sed',
  'do',
  'eiusmod',
  'tempor',
  'incididunt',
  'ut',
  'labore',
  'et',
  'dolore',
  'magna',
  'aliqua',
  'enim',
  'ad',
  'minim',
  'veniam',
  'quis',
  'nostrud',
  'exercitation',
  'ullamco',
  'laboris',
  'nisi',
  'aliquip',
  'ex',
  'ea',
  'commodo',
  'consequat',
  'duis',
  'aute',
  'irure',
  'in',
  'reprehenderit',
  'voluptate',
  'velit',
  'esse',
  'cillum',
  'fugiat',
  'nulla',
  'pariatur',
  'excepteur',
  'sint',
  'occaecat',
  'cupidatat',
  'non',
  'proident',
  'sunt',
  'culpa',
  'qui',
  'officia',
  'deserunt',
  'mollit',
  'anim',
  'id',
  'est',
  'laborum',
  'curabitur',
  'pretium',
  'tincidunt',
  'lacus',
  'nulla',
  'gravida',
  'orci',
  'a',
  'odio',
  'nullam',
  'varius',
  'turpis',
  'commodo',
  'hendrerit',
  'dolor',
  'vulputate',
  'vehicula',
];

export type LoremUnit = 'paragraphs' | 'sentences' | 'words';

function pick<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)] as T;
}

function sentence(): string {
  const length = 8 + Math.floor(Math.random() * 10);
  const words = Array.from({ length }, () => pick(WORDS));
  const text = words.join(' ');
  return `${text.charAt(0).toUpperCase()}${text.slice(1)}.`;
}

export function generateWords(count: number): string {
  const safe = Math.max(1, Math.min(Math.floor(count) || 1, 2000));
  return Array.from({ length: safe }, () => pick(WORDS)).join(' ');
}

export function generateSentences(count: number): string {
  const safe = Math.max(1, Math.min(Math.floor(count) || 1, 200));
  return Array.from({ length: safe }, () => sentence()).join(' ');
}

export function generateParagraphs(count: number, startWithLorem = true): string {
  const safe = Math.max(1, Math.min(Math.floor(count) || 1, 100));
  const paragraphs = Array.from({ length: safe }, () => {
    const sentences = 4 + Math.floor(Math.random() * 4);
    return Array.from({ length: sentences }, () => sentence()).join(' ');
  });
  if (startWithLorem) {
    paragraphs[0] = `Lorem ipsum dolor sit amet, consectetur adipiscing elit. ${paragraphs[0]}`;
  }
  return paragraphs.join('\n\n');
}

export function generateLorem(unit: LoremUnit, count: number, startWithLorem = true): string {
  if (unit === 'words') return generateWords(count);
  if (unit === 'sentences') return generateSentences(count);
  return generateParagraphs(count, startWithLorem);
}
