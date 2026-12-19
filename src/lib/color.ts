export interface Rgba {
  r: number;
  g: number;
  b: number;
  a: number;
}

export type ColorResult = { ok: true; value: Rgba } | { ok: false; error: string };

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

function parseHex(input: string): ColorResult | null {
  const hex = input.replace(/^#/, '');
  if (!/^[0-9a-fA-F]+$/.test(hex)) return null;
  if (![3, 4, 6, 8].includes(hex.length)) {
    return { ok: false, error: 'A hex colour needs 3, 4, 6 or 8 digits.' };
  }
  const expand = (value: string) => (value.length === 1 ? value + value : value);
  const parts = hex.length <= 4 ? hex.split('').map(expand) : (hex.match(/.{2}/g) ?? []);
  const [r = '00', g = '00', b = '00', a = 'ff'] = parts;
  return {
    ok: true,
    value: {
      r: Number.parseInt(r, 16),
      g: Number.parseInt(g, 16),
      b: Number.parseInt(b, 16),
      a: Number.parseFloat((Number.parseInt(a, 16) / 255).toFixed(3)),
    },
  };
}

function parseRgb(input: string): ColorResult | null {
  const match = /^rgba?\(([^)]+)\)$/i.exec(input.trim());
  if (!match?.[1]) return null;
  const parts = match[1].split(/[,/\s]+/).filter(Boolean);
  if (parts.length < 3) return { ok: false, error: 'RGB needs three values: red, green and blue.' };
  const channels = parts.slice(0, 3).map((part) => Number.parseFloat(part));
  if (channels.some((value) => Number.isNaN(value))) {
    return { ok: false, error: 'RGB channels must be numbers.' };
  }
  if (channels.some((value) => value < 0 || value > 255)) {
    return { ok: false, error: 'RGB channels must be between 0 and 255.' };
  }
  let alpha = 1;
  if (parts[3] !== undefined) {
    const raw = parts[3];
    alpha = raw.endsWith('%') ? Number.parseFloat(raw) / 100 : Number.parseFloat(raw);
    if (Number.isNaN(alpha) || alpha < 0 || alpha > 1) {
      return { ok: false, error: 'Alpha must be between 0 and 1, or a percentage.' };
    }
  }
  return {
    ok: true,
    value: {
      r: Math.round(channels[0] ?? 0),
      g: Math.round(channels[1] ?? 0),
      b: Math.round(channels[2] ?? 0),
      a: alpha,
    },
  };
}

function hslToRgb(h: number, s: number, l: number): { r: number; g: number; b: number } {
  const saturation = s / 100;
  const lightness = l / 100;
  const c = (1 - Math.abs(2 * lightness - 1)) * saturation;
  const hp = (((h % 360) + 360) % 360) / 60;
  const x = c * (1 - Math.abs((hp % 2) - 1));
  let r: number;
  let g: number;
  let b: number;
  if (hp < 1) {
    [r, g, b] = [c, x, 0];
  } else if (hp < 2) {
    [r, g, b] = [x, c, 0];
  } else if (hp < 3) {
    [r, g, b] = [0, c, x];
  } else if (hp < 4) {
    [r, g, b] = [0, x, c];
  } else if (hp < 5) {
    [r, g, b] = [x, 0, c];
  } else {
    [r, g, b] = [c, 0, x];
  }
  const m = lightness - c / 2;
  return {
    r: Math.round((r + m) * 255),
    g: Math.round((g + m) * 255),
    b: Math.round((b + m) * 255),
  };
}

function parseHsl(input: string): ColorResult | null {
  const match = /^hsla?\(([^)]+)\)$/i.exec(input.trim());
  if (!match?.[1]) return null;
  const parts = match[1].split(/[,/\s]+/).filter(Boolean);
  if (parts.length < 3) return { ok: false, error: 'HSL needs hue, saturation and lightness.' };
  const hue = Number.parseFloat(parts[0] ?? '');
  const saturation = Number.parseFloat((parts[1] ?? '').replace('%', ''));
  const lightness = Number.parseFloat((parts[2] ?? '').replace('%', ''));
  if ([hue, saturation, lightness].some((value) => Number.isNaN(value))) {
    return { ok: false, error: 'HSL values must be numbers.' };
  }
  if (saturation < 0 || saturation > 100 || lightness < 0 || lightness > 100) {
    return { ok: false, error: 'Saturation and lightness must be between 0 and 100.' };
  }
  let alpha = 1;
  if (parts[3] !== undefined) {
    alpha = parts[3].endsWith('%')
      ? Number.parseFloat(parts[3]) / 100
      : Number.parseFloat(parts[3]);
    if (Number.isNaN(alpha) || alpha < 0 || alpha > 1) {
      return { ok: false, error: 'Alpha must be between 0 and 1, or a percentage.' };
    }
  }
  const { r, g, b } = hslToRgb(hue, saturation, lightness);
  return { ok: true, value: { r, g, b, a: alpha } };
}

export function parseColor(input: string): ColorResult {
  const trimmed = input.trim();
  if (!trimmed) return { ok: false, error: 'Enter a colour first.' };
  const result = trimmed.startsWith('#')
    ? parseHex(trimmed)
    : /^rgba?\(/i.test(trimmed)
      ? parseRgb(trimmed)
      : /^hsla?\(/i.test(trimmed)
        ? parseHsl(trimmed)
        : parseHex(trimmed);
  if (result) return result;
  return {
    ok: false,
    error:
      'Unrecognised colour. Use #4f46e5, rgb(79 70 229), rgba(79, 70, 229, 0.6) or hsl(243 75% 59%).',
  };
}

export function toHex(color: Rgba): string {
  const hex = (value: number) => clamp(Math.round(value), 0, 255).toString(16).padStart(2, '0');
  const base = `#${hex(color.r)}${hex(color.g)}${hex(color.b)}`;
  return color.a < 1 ? `${base}${hex(color.a * 255)}` : base;
}

export function toRgb(color: Rgba): string {
  return color.a < 1
    ? `rgba(${color.r}, ${color.g}, ${color.b}, ${Number(color.a.toFixed(3))})`
    : `rgb(${color.r}, ${color.g}, ${color.b})`;
}

export function toHsl(color: Rgba): string {
  const r = color.r / 255;
  const g = color.g / 255;
  const b = color.b / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;
  const lightness = (max + min) / 2;

  let hue = 0;
  if (delta !== 0) {
    if (max === r) hue = ((g - b) / delta) % 6;
    else if (max === g) hue = (b - r) / delta + 2;
    else hue = (r - g) / delta + 4;
    hue *= 60;
    if (hue < 0) hue += 360;
  }
  const saturation = delta === 0 ? 0 : delta / (1 - Math.abs(2 * lightness - 1));

  const h = Math.round(hue);
  const s = Math.round(saturation * 100);
  const l = Math.round(lightness * 100);
  return color.a < 1
    ? `hsla(${h}, ${s}%, ${l}%, ${Number(color.a.toFixed(3))})`
    : `hsl(${h}, ${s}%, ${l}%)`;
}

export function relativeLuminance(color: Rgba): number {
  const channel = (value: number) => {
    const scaled = value / 255;
    return scaled <= 0.03928 ? scaled / 12.92 : ((scaled + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(color.r) + 0.7152 * channel(color.g) + 0.0722 * channel(color.b);
}
