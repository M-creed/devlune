export type UrlResult = { ok: true; value: string } | { ok: false; error: string };

export function encodeUrlComponent(text: string): UrlResult {
  try {
    return { ok: true, value: encodeURIComponent(text) };
  } catch {
    return { ok: false, error: 'This text contains an unpaired surrogate and cannot be encoded.' };
  }
}

export function decodeUrlComponent(text: string): UrlResult {
  try {
    return { ok: true, value: decodeURIComponent(text) };
  } catch {
    return {
      ok: false,
      error: 'Malformed percent-encoding: a % is not followed by two hexadecimal digits.',
    };
  }
}

export function encodeFullUrl(text: string): UrlResult {
  try {
    return { ok: true, value: encodeURI(text) };
  } catch {
    return { ok: false, error: 'This text contains an unpaired surrogate and cannot be encoded.' };
  }
}

export function decodeFullUrl(text: string): UrlResult {
  try {
    return { ok: true, value: decodeURI(text) };
  } catch {
    return {
      ok: false,
      error: 'Malformed percent-encoding: a % is not followed by two hexadecimal digits.',
    };
  }
}

export interface ParsedUrl {
  href: string;
  protocol: string;
  hostname: string;
  port: string;
  origin: string;
  pathname: string;
  search: string;
  hash: string;
  username: string;
  parameters: { key: string; value: string; decodedKey: string; decodedValue: string }[];
}

export type ParseUrlResult = { ok: true; value: ParsedUrl } | { ok: false; error: string };

export function parseUrl(input: string): ParseUrlResult {
  const trimmed = input.trim();
  if (!trimmed) return { ok: false, error: 'Enter a URL first.' };

  let url: URL;
  try {
    url = new URL(trimmed);
  } catch {
    if (!/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed)) {
      return {
        ok: false,
        error:
          'This is a relative URL, so it has no protocol or host of its own. Add a scheme such as https:// to parse it in full.',
      };
    }
    return { ok: false, error: 'This is not a valid absolute URL.' };
  }

  const parameters = [...url.searchParams.entries()].map(([key, value]) => ({
    key,
    value,
    decodedKey: safeDecode(key),
    decodedValue: safeDecode(value),
  }));

  return {
    ok: true,
    value: {
      href: url.href,
      protocol: url.protocol.replace(/:$/, ''),
      hostname: url.hostname,
      port: url.port,
      origin: url.origin,
      pathname: url.pathname,
      search: url.search,
      hash: url.hash,
      username: url.username,
      parameters,
    },
  };
}

function safeDecode(value: string): string {
  try {
    return decodeURIComponent(value.replace(/\+/g, ' '));
  } catch {
    return value;
  }
}
