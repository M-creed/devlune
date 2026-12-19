/**
 * GET /api/releases
 *
 * Returns the published GitHub releases for the repository, so the Releases
 * page can show real versions without the browser calling GitHub directly (the
 * site's Content-Security-Policy keeps connect-src to this domain only). The
 * answer is cached at the edge for a few minutes, which also keeps us well
 * inside GitHub's unauthenticated rate limit.
 */
import type { ApiRequest, ApiResponse } from './_lib/http.js';
import { clientAddress, elapsedSince, methodNotAllowed, nowIso, sendError } from './_lib/http.js';
import { allowRequest } from './_lib/net.js';

const REPO = 'M-creed/devlune';

export interface ReleaseEntry {
  tag: string;
  name: string | null;
  publishedAt: string | null;
  url: string;
  prerelease: boolean;
  draft: boolean;
  notes: string;
}

interface GithubRelease {
  tag_name?: string;
  name?: string | null;
  published_at?: string | null;
  html_url?: string;
  prerelease?: boolean;
  draft?: boolean;
  body?: string | null;
}

export default async function handler(req: ApiRequest, res: ApiResponse): Promise<void> {
  const startedAt = performance.now();
  if ((req.method ?? 'GET').toUpperCase() !== 'GET') {
    methodNotAllowed(res);
    return;
  }

  const caller = clientAddress(req);
  if (!allowRequest(`releases:${caller ?? 'unknown'}`, { limit: 30 })) {
    sendError(res, 429, 'RATE_LIMITED', 'Too many requests. Wait a minute and try again.');
    return;
  }

  try {
    const response = await fetch(`https://api.github.com/repos/${REPO}/releases?per_page=30`, {
      signal: AbortSignal.timeout(7000),
      headers: {
        accept: 'application/vnd.github+json',
        'user-agent': 'DevLuneBot/0.1 (+https://devlune-tool.vercel.app)',
        'x-github-api-version': '2022-11-28',
      },
    });

    if (response.status === 403 || response.status === 429) {
      sendError(
        res,
        503,
        'UPSTREAM_ERROR',
        'GitHub is rate-limiting release requests right now. Try again in a few minutes, or open the releases page on GitHub.',
      );
      return;
    }
    if (!response.ok) {
      sendError(res, 502, 'UPSTREAM_ERROR', `GitHub answered ${response.status}.`);
      return;
    }

    const body = (await response.json()) as GithubRelease[];
    const releases: ReleaseEntry[] = body
      .filter((release) => !release.draft)
      .map((release) => ({
        tag: release.tag_name ?? '',
        name: release.name ?? null,
        publishedAt: release.published_at ?? null,
        url: release.html_url ?? `https://github.com/${REPO}/releases`,
        prerelease: Boolean(release.prerelease),
        draft: false,
        notes: (release.body ?? '').trim(),
      }));

    res.status(200);
    res.setHeader('content-type', 'application/json; charset=utf-8');
    res.setHeader('cache-control', 'public, max-age=60, s-maxage=300, stale-while-revalidate=900');
    res.setHeader('x-content-type-options', 'nosniff');
    res.json({
      ok: true,
      data: { releases, repository: REPO },
      meta: {
        source: 'GitHub releases API',
        fetchedAt: nowIso(),
        durationMs: elapsedSince(startedAt),
      },
    });
  } catch (error) {
    const timedOut = error instanceof Error && error.name === 'TimeoutError';
    sendError(
      res,
      timedOut ? 504 : 502,
      timedOut ? 'UPSTREAM_TIMEOUT' : 'UPSTREAM_ERROR',
      timedOut
        ? 'GitHub did not answer within 7 seconds.'
        : 'The request to GitHub failed. Try again.',
    );
  }
}
