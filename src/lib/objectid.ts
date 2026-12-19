export interface ObjectIdParts {
  hex: string;
  timestamp: Date;
  timestampSeconds: number;
  randomValue: string;
  counter: number;
}

export type ObjectIdResult = { ok: true; value: ObjectIdParts } | { ok: false; error: string };

export function decodeObjectId(input: string): ObjectIdResult {
  const hex = input.trim().toLowerCase();
  if (!hex) return { ok: false, error: 'Enter a MongoDB ObjectId first.' };
  if (!/^[0-9a-f]{24}$/.test(hex)) {
    return {
      ok: false,
      error: `An ObjectId is exactly 24 hexadecimal characters. This input has ${hex.length}.`,
    };
  }
  const timestampSeconds = Number.parseInt(hex.slice(0, 8), 16);
  return {
    ok: true,
    value: {
      hex,
      timestamp: new Date(timestampSeconds * 1000),
      timestampSeconds,
      randomValue: hex.slice(8, 18),
      counter: Number.parseInt(hex.slice(18), 16),
    },
  };
}
