export interface SecurityHeader {
  name: string;
  summary: string;
  example: string;
  protects: string;
  notes: string;
  category: 'transport' | 'content' | 'isolation' | 'privacy';
}

export const securityHeaders: SecurityHeader[] = [
  {
    name: 'Content-Security-Policy',
    summary: 'Restricts where scripts, styles, images and other resources may come from.',
    example:
      "Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; object-src 'none'; base-uri 'none'; frame-ancestors 'none'",
    protects:
      'Cross-site scripting, injected third-party scripts, data exfiltration through injected code.',
    notes:
      'The single most effective header against XSS, and the easiest to break a site with. Start with Content-Security-Policy-Report-Only, collect reports, then enforce. Avoid unsafe-inline in script-src: use nonces or hashes instead.',
    category: 'content',
  },
  {
    name: 'Strict-Transport-Security',
    summary: 'Tells browsers to use HTTPS for this domain for a set period.',
    example: 'Strict-Transport-Security: max-age=63072000; includeSubDomains; preload',
    protects: 'Protocol downgrade attacks, cookie theft over plain HTTP, SSL stripping.',
    notes:
      'Only meaningful over HTTPS. includeSubDomains applies to every subdomain, so make sure they all serve HTTPS before adding it. Preload submits the domain to browsers\u2019 built-in list and is hard to undo.',
    category: 'transport',
  },
  {
    name: 'X-Content-Type-Options',
    summary: 'Stops browsers from guessing a response\u2019s content type.',
    example: 'X-Content-Type-Options: nosniff',
    protects: 'MIME confusion attacks where a text file is executed as a script.',
    notes: 'One value only: nosniff. It has no downside for correctly served assets.',
    category: 'content',
  },
  {
    name: 'Referrer-Policy',
    summary: 'Controls how much of the current URL is sent to other sites.',
    example: 'Referrer-Policy: strict-origin-when-cross-origin',
    protects: 'Leaking tokens, internal paths or search terms through the Referer header.',
    notes:
      'strict-origin-when-cross-origin sends only the origin to other sites and nothing on HTTPS to HTTP. no-referrer is stricter but breaks some analytics and partner attribution.',
    category: 'privacy',
  },
  {
    name: 'Permissions-Policy',
    summary: 'Enables or disables browser features such as camera, microphone and geolocation.',
    example: 'Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()',
    protects: 'Unwanted access to device capabilities, including by embedded third-party frames.',
    notes:
      'Empty parentheses disable a feature for the page and its frames. Set only what you use; enabling a feature you do not need widens the attack surface.',
    category: 'privacy',
  },
  {
    name: 'X-Frame-Options',
    summary: 'Prevents the page from being embedded in a frame on another site.',
    example: 'X-Frame-Options: DENY',
    protects: 'Clickjacking, where invisible frames trick users into clicking something else.',
    notes:
      'Superseded by the frame-ancestors directive in Content-Security-Policy, which is more flexible. Keep X-Frame-Options for older browsers and use DENY or SAMEORIGIN.',
    category: 'isolation',
  },
  {
    name: 'Cross-Origin-Opener-Policy',
    summary: 'Isolates the browsing context from cross-origin windows.',
    example: 'Cross-Origin-Opener-Policy: same-origin',
    protects: 'Cross-window attacks such as Spectre-style side channels and window.opener abuse.',
    notes:
      'Pair with Cross-Origin-Embedder-Policy when you need crossOriginIsolated features such as SharedArrayBuffer. same-origin breaks popup-based OAuth flows unless they are handled carefully.',
    category: 'isolation',
  },
  {
    name: 'Cross-Origin-Resource-Policy',
    summary: 'Restricts which origins may load this resource.',
    example: 'Cross-Origin-Resource-Policy: same-origin',
    protects:
      'Cross-origin reads of resources that should stay private, and some side-channel attacks.',
    notes:
      'Use same-site or cross-origin only when you intentionally serve assets to other sites. Set per resource, not just on HTML documents.',
    category: 'isolation',
  },
  {
    name: 'X-XSS-Protection',
    summary: 'Legacy header for old Internet Explorer and Chrome XSS filters.',
    example: 'X-XSS-Protection: 0',
    protects: 'Nothing on modern browsers.',
    notes:
      'Deprecated. Setting 0 is the recommended value because the old filters introduced vulnerabilities of their own. Rely on Content-Security-Policy instead.',
    category: 'content',
  },
  {
    name: 'Cache-Control (for sensitive responses)',
    summary: 'Prevents private responses from being stored by shared caches or the browser.',
    example: 'Cache-Control: no-store, private',
    protects: 'Sensitive data being left in a shared cache or on disk.',
    notes:
      'Use no-store on authenticated pages and API responses that contain personal data. Static assets should be cached aggressively with a content hash in the filename.',
    category: 'privacy',
  },
];
