export interface CronValidation {
  valid: boolean;
  error?: string;
  fields?: string[];
  note?: string;
}

const LIMITS: [number, number][] = [
  [0, 59],
  [0, 23],
  [1, 31],
  [1, 12],
  [0, 7],
];

const FIELD_NAMES = ['minute', 'hour', 'day of month', 'month', 'day of week'];

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

function validField(field: string, min: number, max: number): string | null {
  const parts = field.split(',');
  for (const part of parts) {
    if (part === '*') continue;
    const stepMatch = /^(\*|\d+(?:-\d+)?)\/(\d+)$/.exec(part);
    if (stepMatch) {
      const step = Number(stepMatch[2]);
      if (!Number.isInteger(step) || step <= 0) return `Invalid step "${part}".`;
      const base = stepMatch[1] ?? '*';
      if (base !== '*') {
        const range = base.split('-').map(Number);
        if (range.some((value) => value < min || value > max)) {
          return `Value out of range in "${part}" (allowed ${min}-${max}).`;
        }
      }
      continue;
    }
    const rangeMatch = /^(\d+)-(\d+)$/.exec(part);
    if (rangeMatch) {
      const start = Number(rangeMatch[1]);
      const end = Number(rangeMatch[2]);
      if (start < min || start > max || end < min || end > max) {
        return `Value out of range in "${part}" (allowed ${min}-${max}).`;
      }
      if (start > end) return `Range "${part}" starts after it ends.`;
      continue;
    }
    if (!/^\d+$/.test(part)) return `"${part}" is not a valid value.`;
    const value = Number(part);
    if (value < min || value > max) return `Value ${value} is outside ${min}-${max}.`;
  }
  return null;
}

export function validateCron(expression: string): CronValidation {
  const trimmed = expression.trim();
  if (!trimmed) return { valid: false, error: 'Enter a cron expression.' };
  if (trimmed.startsWith('@')) {
    return {
      valid: false,
      error:
        'Macros such as @daily and @reboot are extensions that not every cron implementation supports. Use the five-field form instead.',
    };
  }
  const fields = trimmed.split(/\s+/);
  if (fields.length === 6) {
    return {
      valid: false,
      error:
        'This looks like a six-field expression with a seconds field, which is a Quartz and systemd extension. Standard cron uses five fields.',
    };
  }
  if (fields.length !== 5) {
    return {
      valid: false,
      error: `Standard cron needs five fields (minute, hour, day of month, month, day of week). This has ${fields.length}.`,
    };
  }
  for (let i = 0; i < 5; i += 1) {
    const [min, max] = LIMITS[i] ?? [0, 59];
    const error = validField(fields[i] ?? '', min, max);
    if (error) return { valid: false, error: `${FIELD_NAMES[i]} field: ${error}` };
  }
  return {
    valid: true,
    fields,
    note: 'Day of month and day of week are combined with OR by cron: a job runs when either field matches.',
  };
}

function describeField(field: string, unit: string, names?: string[]): string {
  if (field === '*') return `every ${unit}`;
  const stepMatch = /^\*\/(\d+)$/.exec(field);
  if (stepMatch) return `every ${stepMatch[1]} ${unit}s`;
  const rangeMatch = /^(\d+)-(\d+)$/.exec(field);
  if (rangeMatch) {
    const start = rangeMatch[1] ?? '';
    const end = rangeMatch[2] ?? '';
    const label = (value: string) => (names ? (names[Number(value)] ?? value) : value);
    return `${label(start)} through ${label(end)}`;
  }
  if (field.includes(',')) {
    const parts = field.split(',');
    const label = (value: string) => (names ? (names[Number(value)] ?? value) : value);
    return parts.map(label).join(', ');
  }
  const label = names ? (names[Number(field)] ?? field) : field;
  return label;
}

export function describeCron(expression: string): string {
  const validation = validateCron(expression);
  if (!validation.valid || !validation.fields) return validation.error ?? 'Invalid expression.';
  const [minute = '*', hour = '*', dom = '*', month = '*', dow = '*'] = validation.fields;

  let time: string;
  if (minute === '*' && hour === '*') time = 'Every minute';
  else if (/^\*\/\d+$/.test(minute) && hour === '*') time = `Every ${minute.slice(2)} minutes`;
  else if (/^\d+$/.test(minute) && hour === '*') time = `At minute ${minute} of every hour`;
  else if (/^\d+$/.test(minute) && /^\d+$/.test(hour)) {
    time = `At ${hour.padStart(2, '0')}:${minute.padStart(2, '0')}`;
  } else if (/^\*\/\d+$/.test(hour) && /^\d+$/.test(minute)) {
    time = `Every ${hour.slice(2)} hours at minute ${minute}`;
  } else if (/^\d+$/.test(minute)) {
    time = `At minute ${minute} of hours ${describeField(hour, 'hour')}`;
  } else {
    time = `At ${describeField(minute, 'minute')} of ${describeField(hour, 'hour')}`;
  }

  const parts = [time];
  if (dom !== '*') parts.push(`on day ${describeField(dom, 'day')} of the month`);
  if (month !== '*') parts.push(`in ${describeField(month, 'month', MONTHS)}`);
  if (dow !== '*') parts.push(`on ${describeField(dow, 'day', DAYS)}`);
  if (dom === '*' && month === '*' && dow === '*') parts.push('every day');

  return `${parts.join(', ')}.`;
}

export function buildCron(fields: [string, string, string, string, string]): string {
  return fields.map((field) => field.trim() || '*').join(' ');
}

export const cronExamples: { expression: string; meaning: string }[] = [
  { expression: '*/5 * * * *', meaning: 'Every 5 minutes' },
  { expression: '0 * * * *', meaning: 'Every hour, on the hour' },
  { expression: '0 3 * * *', meaning: 'Every day at 03:00' },
  { expression: '30 2 * * 1', meaning: 'Every Monday at 02:30' },
  { expression: '0 0 1 * *', meaning: 'The first day of every month at midnight' },
  { expression: '0 9-17 * * 1-5', meaning: 'Every hour from 09:00 to 17:00, Monday to Friday' },
  { expression: '0 0 * * 0', meaning: 'Every Sunday at midnight' },
];
