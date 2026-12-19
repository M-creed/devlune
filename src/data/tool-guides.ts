/**
 * Short, tool-specific instructions shown under each tool page.
 * Every statement here describes behaviour the tool actually has.
 */
export interface ToolGuide {
  steps: string[];
  notes?: string[];
}

export const toolGuides: Record<string, ToolGuide> = {
  'json-formatter': {
    steps: [
      'Paste or type a JSON document in the input panel.',
      'Pick an indentation of 2, 4 or 8 spaces, or use tabs.',
      'Press Format to pretty-print the document, then copy the result.',
    ],
    notes: [
      'Formatting parses the document first, so invalid JSON is reported with the line and column instead of being reformatted.',
    ],
  },
  'json-validator': {
    steps: [
      'Paste the JSON you want to check.',
      'Press Validate.',
      'Read the result: either a valid summary with the root type and key count, or an error with its position.',
    ],
  },
  'json-minifier': {
    steps: [
      'Paste a JSON document.',
      'Press Minify to remove every unnecessary space and newline.',
      'Copy the compact result, or check the size comparison to see how much was saved.',
    ],
    notes: ['The document is validated before minifying, so broken JSON is never compressed.'],
  },
  'json-viewer': {
    steps: [
      'Paste a JSON document.',
      'Press Load to build the tree.',
      'Expand or collapse any object or array. Use Expand all and Collapse all for large documents.',
    ],
    notes: ['Documents are capped at 2 MB so the page stays responsive.'],
  },
  'base64-encoder': {
    steps: [
      'Choose Encode or Decode.',
      'Paste your text or Base64 string.',
      'Press Convert, then copy the output.',
    ],
    notes: [
      'Encoding is UTF-8 safe: non-ASCII characters round-trip correctly.',
      'Base64 is an encoding, not encryption, and it cannot represent arbitrary binary data faithfully as text.',
    ],
  },
  'url-encoder': {
    steps: [
      'Choose Encode or Decode.',
      'Choose Component for a query value or path segment, or Full URL to keep :/?&=# intact.',
      'Paste the value and press Convert.',
    ],
    notes: [
      'Component mode uses encodeURIComponent, which escapes reserved characters such as & and =.',
      'Full URL mode uses encodeURI, which leaves the URL structure readable.',
    ],
  },
  'html-entity-encoder': {
    steps: [
      'Choose Encode or Decode.',
      'Paste the text or HTML entities.',
      'Press Convert and copy the result.',
    ],
    notes: [
      'Decoded output is shown as text only; it is never inserted into the page as HTML.',
      'Numeric entities such as &#169; and &#x1F600; are supported alongside named entities.',
    ],
  },
  'unicode-converter': {
    steps: [
      'Choose the direction: text to code points, text to escapes, or escapes to text.',
      'Paste the input.',
      'Press Convert and copy the result.',
    ],
    notes: [
      'Escapes use the \\uXXXX form; characters outside the Basic Multilingual Plane become a surrogate pair.',
    ],
  },
  'uuid-generator': {
    steps: [
      'Choose how many UUIDs you need.',
      'Press Generate.',
      'Copy a single value or copy all of them at once.',
    ],
    notes: [
      'Values are version 4 UUIDs generated with crypto.getRandomValues.',
      'The validator accepts any RFC 4122 UUID and reports its version and variant.',
    ],
  },
  'password-generator': {
    steps: [
      'Set the length and choose the character sets to include.',
      'Press Generate.',
      'Copy the password you want to use.',
    ],
    notes: [
      'Randomness comes from crypto.getRandomValues, not Math.random.',
      'Generated passwords are never stored, logged or sent anywhere.',
    ],
  },
  'lorem-ipsum-generator': {
    steps: [
      'Choose paragraphs, sentences or words.',
      'Set how many you need and press Generate.',
      'Copy the text into your design or document.',
    ],
  },
  'timestamp-converter': {
    steps: [
      'Paste a Unix timestamp, or pick a date and time in the other panel.',
      'Choose seconds or milliseconds for timestamps.',
      'Press Convert to see UTC, your local time and ISO 8601 output.',
    ],
    notes: ['Use the Now button to fill the current time.'],
  },
  'color-converter': {
    steps: [
      'Paste a colour in HEX, RGB or HSL form.',
      'Press Convert.',
      'Copy any of the resulting formats, or use the preview swatch to check it.',
    ],
    notes: ['Alpha is preserved in RGBA and HSLA output.'],
  },
  'hash-generator': {
    steps: [
      'Paste the text to hash.',
      'Choose SHA-256, SHA-384 or SHA-512.',
      'Press Hash and copy the hex digest.',
    ],
    notes: [
      'Hashes are computed with the Web Crypto API.',
      'Hashing is one-way and is not encryption; never use a bare hash to store passwords.',
    ],
  },
  'regex-tester': {
    steps: [
      'Enter a pattern without the surrounding slashes.',
      'Set the flags you need: g, i, m, s, u and y.',
      'Paste the test text and press Test to see matches, positions and capture groups.',
    ],
    notes: [
      'Patterns and test text are limited in size, and the match count is capped, to protect the page from catastrophic backtracking.',
      'The tester runs JavaScript regular expressions in your browser; it does not use a backend engine.',
    ],
  },
  'sql-formatter': {
    steps: [
      'Paste a SQL query.',
      'Choose the indentation and whether keywords should be uppercased.',
      'Press Format and copy the result.',
    ],
    notes: [
      'String literals, quoted identifiers and comments are preserved exactly.',
      'The formatter does not validate SQL; it reformats tokens it recognises and leaves the rest untouched.',
    ],
  },
  'mongodb-objectid-decoder': {
    steps: [
      'Paste a 24-character ObjectId.',
      'Press Decode.',
      'Read the timestamp, the 5-byte random value and the 3-byte counter.',
    ],
    notes: [
      'The timestamp is accurate to the second. It reflects when the id was generated, which is usually, but not always, when the document was created.',
    ],
  },
  'sql-explainer': {
    steps: [
      'Paste a SELECT statement.',
      'Press Explain.',
      'Read the clause breakdown, the tables and columns found, and the logical execution order.',
    ],
    notes: ['Nothing is executed and no database connection is opened.'],
  },
  'cron-generator': {
    steps: [
      'Set the minute, hour, day of month, month and day of week fields.',
      'Read the generated expression and its plain-English description.',
      'Copy the expression, or paste an existing one into the validator.',
    ],
    notes: [
      'This builds standard five-field cron expressions. Extensions such as @reboot or seconds fields are implementation-specific and are reported as unsupported.',
    ],
  },
  'file-permissions-calculator': {
    steps: [
      'Tick read, write and execute for owner, group and others.',
      'Read the octal value, for example 755, and the symbolic form, for example rwxr-xr-x.',
      'Or type an octal or symbolic value in the other panel to see it broken down.',
    ],
  },
  'nginx-config-helper': {
    steps: [
      'Choose a scenario: static site, reverse proxy, or HTTPS with a redirect.',
      'Fill in the domain, root path or upstream address.',
      'Copy the generated server block and review it for your environment.',
    ],
    notes: [
      'Generated configuration is a starting template. It is not guaranteed to work unchanged on your server, and it does not test your certificates.',
    ],
  },
  'linux-command-reference': {
    steps: [
      'Search by command name, for example chmod, or by what you want to do, for example find files.',
      'Open a command to see its description, common options and examples.',
      'Copy an example and adapt the paths before running it.',
    ],
    notes: ['Nothing is executed here. Commands marked destructive are flagged with a warning.'],
  },
  'jwt-decoder': {
    steps: [
      'Paste a JSON Web Token.',
      'Press Decode to see the header and payload.',
      'Check the exp claim against the current time to see whether the token has expired.',
    ],
    notes: [
      'Decoding is not verification. This page never validates a signature, so a decoded token is not proof that it is authentic.',
      'Tokens are never sent anywhere.',
    ],
  },
  'password-strength-checker': {
    steps: [
      'Type a password.',
      'Read the strength estimate and the suggestions.',
      'Adjust the password and watch the estimate change.',
    ],
    notes: [
      'The estimate is a local heuristic based on length, character variety, repetition and a list of very common passwords. It cannot guarantee that a password is safe.',
      'The password is never stored or transmitted.',
    ],
  },
  'security-headers-reference': {
    steps: [
      'Search or scroll to a header.',
      'Read what it protects against, an example value and the trade-offs.',
      'Copy the example into your server configuration and test it before deploying.',
    ],
  },
  'hash-identifier': {
    steps: [
      'Paste a hash.',
      'Press Identify.',
      'Read the list of algorithms whose output length and format match.',
    ],
    notes: [
      'Length narrows the possibilities but never proves the algorithm. Hashes of the same length can come from different algorithms, and a prefix such as $2b$ is a strong hint but not a guarantee.',
    ],
  },
  'url-parser': {
    steps: ['Paste a URL.', 'Press Parse.', 'Read each component and the query parameter table.'],
    notes: ['Relative URLs are reported as such, because they have no origin of their own.'],
  },

  'dns-lookup': {
    steps: [
      'Type a domain name, for example example.com.',
      'Pick the record type you want: A, AAAA, CNAME, MX, TXT, NS, SOA, CAA, SRV or PTR.',
      'Press Look up and read the records, their TTL values and the resolver status.',
    ],
    notes: [
      'Browsers cannot make DNS queries themselves, so the lookup runs through a DevLune endpoint that asks a DNS-over-HTTPS resolver: Google Public DNS first, Cloudflare as a fallback.',
      'NXDOMAIN means the name does not exist. An empty answer with NOERROR means the name exists but has no record of that type.',
    ],
  },
  'ip-lookup': {
    steps: [
      'Enter an IPv4 address such as 1.1.1.1, or an IPv6 address such as 2606:4700:4700::1111.',
      'Press Look up.',
      'Read the address version, country, region, city, ASN, organisation and ISP.',
    ],
    notes: [
      'The address is validated before anything is sent, and an invalid address is rejected without a request.',
      'Geolocation is approximate and usually resolves to a city or an ISP. It is often wrong for mobile networks and VPNs, and it never reveals a street address.',
    ],
  },
  'http-headers-checker': {
    steps: [
      'Enter a URL, or just a host name, which is upgraded to https.',
      'Press Check.',
      'Read the status line, the final URL after redirects, the security headers that are present and the ones that are missing.',
    ],
    notes: [
      "A browser cannot read another site's response headers, so the request is made by a DevLune endpoint. Only the status line and headers are returned: the page body is never downloaded and cookie values are never sent back, only their names.",
      'The endpoint refuses loopback, private, link-local and cloud metadata addresses, follows at most three redirects and validates each one.',
    ],
  },
  'ssl-certificate-checker': {
    steps: [
      'Enter a host name, for example example.com.',
      'Press Check.',
      'Read the subject, issuer, validity dates, days remaining, hostname check and the certificate chain.',
    ],
    notes: [
      "The report says exactly what was observed. A trusted chain means the certificate verified against the server's trust store; if it did not, the reason is shown rather than hidden.",
      'Port 443 is always used, and private or internal addresses are refused before any connection is opened.',
    ],
  },
  'my-public-ip': {
    steps: [
      'Open the tool: the address is read automatically.',
      'Press Check again after switching networks or a VPN.',
      'Use Copy to take the address with you.',
    ],
    notes: [
      'The address is the one the server sees, which may be a router, a mobile network or a VPN rather than your device.',
      'Nothing is stored: the endpoint reads the address from the connection and returns it in the same response.',
    ],
  },
};
