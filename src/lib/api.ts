/**
 * Client for the DevLune serverless endpoints.
 *
 * Every endpoint answers with one envelope, so this module is the only place
 * that knows how a network failure, a timeout or a rejected input is turned
 * into something a person can read.
 */
export interface ApiMeta {
  source: string;
  fetchedAt: string;
  durationMs: number;
}

export interface ApiSuccess<T> {
  ok: true;
  data: T;
  meta: ApiMeta;
}

export interface ApiFailure {
  ok: false;
  error: { code: string; message: string };
}

export type ApiResult<T> = ApiSuccess<T> | ApiFailure;

/** The endpoints give up after 8s; this is the client's own backstop. */
const REQUEST_TIMEOUT_MS = 15_000;

function failure(code: string, message: string): ApiFailure {
  return { ok: false, error: { code, message } };
}

export async function callApi<T>(
  endpoint: string,
  params: Record<string, string | undefined> = {},
): Promise<ApiResult<T>> {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== '') search.set(key, value);
  }
  const query = search.toString();
  const url = query ? `${endpoint}?${query}` : endpoint;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: { accept: 'application/json' },
    });

    const contentType = response.headers.get('content-type') ?? '';
    if (!contentType.includes('application/json')) {
      return failure(
        'ENDPOINT_UNAVAILABLE',
        'The server endpoint did not answer with JSON. The server-side tools only run on the deployed site, not in a local preview build.',
      );
    }

    const body = (await response.json()) as unknown;
    if (typeof body !== 'object' || body === null || !('ok' in body)) {
      return failure('BAD_RESPONSE', 'The server sent an answer this page did not understand.');
    }
    return body as ApiResult<T>;
  } catch (error) {
    if (controller.signal.aborted) {
      return failure('TIMEOUT', 'The request took longer than 15 seconds and was cancelled.');
    }
    return failure(
      'NETWORK',
      error instanceof Error
        ? `The request could not be completed (${error.message}).`
        : 'The request could not be completed.',
    );
  } finally {
    clearTimeout(timer);
  }
}
