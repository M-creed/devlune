export type TimestampUnit = 'seconds' | 'milliseconds';

export interface DateBreakdown {
  iso: string;
  utc: string;
  local: string;
  relative: string;
  timestampSeconds: number;
  timestampMilliseconds: number;
  dayOfWeek: string;
  timeZone: string;
}

export type DateResult = { ok: true; value: DateBreakdown } | { ok: false; error: string };

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export function describeDate(date: Date, now = new Date()): DateBreakdown {
  const diffMs = date.getTime() - now.getTime();
  const abs = Math.abs(diffMs);
  const minute = 60_000;
  const hour = 60 * minute;
  const day = 24 * hour;
  const year = 365.25 * day;

  let relative: string;
  if (abs < minute) relative = 'less than a minute';
  else if (abs < hour) relative = `${Math.round(abs / minute)} minutes`;
  else if (abs < day) relative = `${Math.round(abs / hour)} hours`;
  else if (abs < year) relative = `${Math.round(abs / day)} days`;
  else relative = `${(abs / year).toFixed(1)} years`;
  relative = diffMs >= 0 ? `in ${relative}` : `${relative} ago`;

  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'local time';

  return {
    iso: date.toISOString(),
    utc: date.toUTCString(),
    local: date.toLocaleString(undefined, { dateStyle: 'full', timeStyle: 'medium' }),
    relative,
    timestampSeconds: Math.floor(date.getTime() / 1000),
    timestampMilliseconds: date.getTime(),
    dayOfWeek: DAYS[date.getDay()] ?? '',
    timeZone,
  };
}

export function fromTimestamp(raw: string, unit: TimestampUnit): DateResult {
  const trimmed = raw.trim();
  if (!trimmed) return { ok: false, error: 'Enter a timestamp first.' };
  if (!/^-?\d+(\.\d+)?$/.test(trimmed)) {
    return {
      ok: false,
      error: 'A Unix timestamp must contain digits only, optionally with a decimal point.',
    };
  }
  const numeric = Number(trimmed);
  if (!Number.isFinite(numeric)) return { ok: false, error: 'That number is out of range.' };
  const ms = unit === 'seconds' ? numeric * 1000 : numeric;
  if (Math.abs(ms) > 8.64e15) {
    return {
      ok: false,
      error: 'That timestamp is outside the range JavaScript dates can represent.',
    };
  }
  return { ok: true, value: describeDate(new Date(ms)) };
}

export function fromDateInput(raw: string): DateResult {
  const trimmed = raw.trim();
  if (!trimmed) return { ok: false, error: 'Enter a date first.' };
  const parsed = new Date(trimmed);
  if (Number.isNaN(parsed.getTime())) {
    return {
      ok: false,
      error: 'That date could not be read. Use an ISO form such as 2026-12-19T18:30 or 2026-12-19.',
    };
  }
  return { ok: true, value: describeDate(parsed) };
}

export function currentTimestamp(unit: TimestampUnit): string {
  const now = Date.now();
  return unit === 'seconds' ? String(Math.floor(now / 1000)) : String(now);
}
