/**
 * Pure tool metadata. No React imports here: the sitemap generator, the search
 * index and the UI all read from this single registry.
 */

export type CategoryId =
  'json' | 'encoding' | 'generators' | 'regex' | 'database' | 'linux' | 'security' | 'web';

export type ToolStatus = 'available' | 'planned';
export type ProcessingMode = 'local' | 'external';

export interface ToolMeta {
  slug: string;
  name: string;
  category: CategoryId;
  /** One line used on cards and in search results. */
  description: string;
  /** Longer copy used for the page intro and the meta description. */
  summary: string;
  keywords: string[];
  /** Where the data goes. Every shipped tool runs locally. */
  processing: ProcessingMode;
  status: ToolStatus;
  /** Set for tools that still need the serverless backend. */
  plannedNote?: string;
  isNew?: boolean;
  popular?: boolean;
}

export interface CategoryMeta {
  id: CategoryId;
  name: string;
  description: string;
  icon: string;
}

export const categories: CategoryMeta[] = [
  {
    id: 'json',
    name: 'JSON',
    description: 'Format, validate, minify and explore JSON documents.',
    icon: 'braces',
  },
  {
    id: 'encoding',
    name: 'Encoding',
    description: 'Base64, URL, HTML entities and Unicode conversion.',
    icon: 'binary',
  },
  {
    id: 'generators',
    name: 'Generators',
    description: 'UUIDs, passwords, hashes, colours, timestamps and placeholder text.',
    icon: 'wand',
  },
  {
    id: 'regex',
    name: 'Regex',
    description: 'Test patterns, inspect matches and capture groups.',
    icon: 'regex',
  },
  {
    id: 'database',
    name: 'Database',
    description: 'SQL formatting, query breakdown and MongoDB ObjectId decoding.',
    icon: 'database',
  },
  {
    id: 'linux',
    name: 'Linux',
    description: 'Cron schedules, file permissions, Nginx and command reference.',
    icon: 'terminal',
  },
  {
    id: 'security',
    name: 'Security',
    description: 'JWT inspection, password strength, hash identification and header reference.',
    icon: 'shield',
  },
  {
    id: 'web',
    name: 'Web & Network',
    description: 'URL parsing today; DNS, IP and TLS lookups once the backend ships.',
    icon: 'globe',
  },
];

export const tools: ToolMeta[] = [
  {
    slug: 'json-formatter',
    name: 'JSON Formatter',
    category: 'json',
    description: 'Pretty-print JSON with configurable indentation and syntax validation.',
    summary:
      'Paste JSON and get a clean, indented document. Choose the indentation, sort keys if you want, and see exactly where a syntax error sits.',
    keywords: ['json beautify', 'pretty print json', 'json indent', 'format json online'],
    processing: 'local',
    status: 'available',
    popular: true,
  },
  {
    slug: 'json-validator',
    name: 'JSON Validator',
    category: 'json',
    description: 'Check JSON syntax and get a readable error with line and column.',
    summary:
      'Validate a JSON document and get a plain-English error message with the line, column and character offset when parsing fails.',
    keywords: ['json validate', 'json syntax check', 'json error', 'json lint'],
    processing: 'local',
    status: 'available',
    popular: true,
  },
  {
    slug: 'json-minifier',
    name: 'JSON Minifier',
    category: 'json',
    description: 'Strip whitespace from JSON without changing values or types.',
    summary:
      'Compress a JSON document by removing every unnecessary space, tab and newline. The document is validated first, so broken input is never minified.',
    keywords: ['json minify', 'compress json', 'json compact'],
    processing: 'local',
    status: 'available',
  },
  {
    slug: 'json-viewer',
    name: 'JSON Viewer',
    category: 'json',
    description: 'Explore JSON as a collapsible tree with types and node counts.',
    summary:
      'Browse a JSON document as an expandable tree. Objects and arrays collapse, values show their type, and large documents stay responsive.',
    keywords: ['json tree', 'json explorer', 'view json', 'json collapse'],
    processing: 'local',
    status: 'available',
  },
  {
    slug: 'base64-encoder',
    name: 'Base64 Encoder and Decoder',
    category: 'encoding',
    description: 'Convert text to Base64 and back, including full Unicode.',
    summary:
      'Encode text to Base64 or decode it back to text with correct UTF-8 handling. Malformed input is reported instead of silently producing garbage.',
    keywords: ['base64 encode', 'base64 decode', 'base64 converter', 'utf-8 base64'],
    processing: 'local',
    status: 'available',
    popular: true,
  },
  {
    slug: 'url-encoder',
    name: 'URL Encoder and Decoder',
    category: 'encoding',
    description: 'Percent-encode URL components or whole URLs, and decode them again.',
    summary:
      'Encode text for use in a URL query string or path, or decode a percent-encoded string. The page explains the difference between component and full-URL encoding.',
    keywords: ['url encode', 'url decode', 'percent encoding', 'uriencode', 'querystring'],
    processing: 'local',
    status: 'available',
  },
  {
    slug: 'html-entity-encoder',
    name: 'HTML Entity Encoder',
    category: 'encoding',
    description: 'Escape HTML special characters and decode named or numeric entities.',
    summary:
      'Escape characters that are unsafe in HTML text, or decode entities such as &amp;amp; and &amp;#169; back into characters. Output is always treated as text, never rendered as HTML.',
    keywords: ['html escape', 'html entities', 'htmlencode', 'html decode', 'xss escape'],
    processing: 'local',
    status: 'available',
  },
  {
    slug: 'unicode-converter',
    name: 'Unicode Converter',
    category: 'encoding',
    description: 'Convert text to Unicode code points and escape sequences, and back.',
    summary:
      'Turn text into code points or \\u escape sequences, or convert escape sequences back to readable text. Surrogate pairs and characters outside the Basic Multilingual Plane are handled correctly.',
    keywords: ['unicode converter', 'code points', 'unicode escape', '\\u', 'utf-16'],
    processing: 'local',
    status: 'available',
  },
  {
    slug: 'uuid-generator',
    name: 'UUID Generator',
    category: 'generators',
    description: 'Generate UUID v4 values from a cryptographically secure source.',
    summary:
      'Generate one or many RFC 4122 version 4 UUIDs using the browser crypto API, and validate an existing UUID while you are here.',
    keywords: ['uuid generator', 'guid', 'uuid v4', 'random id'],
    processing: 'local',
    status: 'available',
    popular: true,
  },
  {
    slug: 'password-generator',
    name: 'Password Generator',
    category: 'generators',
    description: 'Build strong passwords with your choice of characters and length.',
    summary:
      'Generate passwords with crypto.getRandomValues, control the length and character sets, exclude ambiguous characters, and copy the result. Nothing leaves your device.',
    keywords: ['password generator', 'strong password', 'random password', 'secure password'],
    processing: 'local',
    status: 'available',
    popular: true,
  },
  {
    slug: 'lorem-ipsum-generator',
    name: 'Lorem Ipsum Generator',
    category: 'generators',
    description: 'Generate placeholder paragraphs, sentences or words.',
    summary:
      'Produce classic Lorem Ipsum placeholder text by paragraph, sentence or word count, with an option to start with the traditional opening line.',
    keywords: ['lorem ipsum', 'placeholder text', 'dummy text', 'filler text'],
    processing: 'local',
    status: 'available',
  },
  {
    slug: 'timestamp-converter',
    name: 'Timestamp Converter',
    category: 'generators',
    description: 'Convert Unix timestamps to dates and dates to timestamps.',
    summary:
      'Turn a Unix timestamp in seconds or milliseconds into a readable date in UTC and your local time zone, or convert a date back into a timestamp.',
    keywords: ['unix timestamp', 'epoch converter', 'date to timestamp', 'timestamp to date'],
    processing: 'local',
    status: 'available',
    popular: true,
  },
  {
    slug: 'color-converter',
    name: 'Color Converter',
    category: 'generators',
    description: 'Convert colours between HEX, RGB, HSL and their alpha variants.',
    summary:
      'Convert a colour between HEX, RGB, RGBA, HSL and HSLA, preview it, and copy any format. Invalid values are reported with the reason.',
    keywords: ['hex to rgb', 'rgb to hsl', 'color converter', 'hsl converter', 'rgba'],
    processing: 'local',
    status: 'available',
  },
  {
    slug: 'hash-generator',
    name: 'Hash Generator',
    category: 'generators',
    description: 'Generate SHA-256, SHA-384 and SHA-512 digests of text.',
    summary:
      'Compute SHA-256, SHA-384 or SHA-512 hashes of any text with the Web Crypto API. Hashing is one-way and is not encryption.',
    keywords: ['sha256', 'sha512', 'hash generator', 'checksum', 'digest'],
    processing: 'local',
    status: 'available',
  },
  {
    slug: 'regex-tester',
    name: 'Regex Tester',
    category: 'regex',
    description: 'Test a regular expression against text and inspect every match.',
    summary:
      'Run a JavaScript regular expression against sample text, highlight matches, list capture groups and named groups, and get clear syntax errors. Input size is capped to keep the page responsive.',
    keywords: ['regex tester', 'regular expression', 'regex match', 'capture groups', 'regex101'],
    processing: 'local',
    status: 'available',
    popular: true,
  },
  {
    slug: 'sql-formatter',
    name: 'SQL Formatter',
    category: 'database',
    description: 'Reformat SQL queries with consistent keywords, indentation and line breaks.',
    summary:
      'Paste a SQL query and get it back formatted: uppercase keywords, one clause per line, indented subqueries and preserved string literals and comments.',
    keywords: ['sql formatter', 'format sql', 'sql beautifier', 'pretty sql', 'mysql postgres'],
    processing: 'local',
    status: 'available',
  },
  {
    slug: 'mongodb-objectid-decoder',
    name: 'MongoDB ObjectId Decoder',
    category: 'database',
    description: 'Decode a MongoDB ObjectId into its timestamp, machine and counter parts.',
    summary:
      'Break a 24-character ObjectId into the embedded creation timestamp, the random process value and the incrementing counter, and see the timestamp as a UTC date.',
    keywords: ['objectid', 'mongodb id', 'objectid timestamp', 'bson objectid'],
    processing: 'local',
    status: 'available',
  },
  {
    slug: 'sql-explainer',
    name: 'SQL Query Explainer',
    category: 'database',
    description: 'Break a SELECT statement into clauses and explain what each part does.',
    summary:
      'A reading aid for SQL: it splits a query into its clauses, lists the tables and columns it touches, and explains the execution order. It never connects to a database or executes anything.',
    keywords: ['sql explain', 'sql syntax', 'query breakdown', 'sql learning'],
    processing: 'local',
    status: 'available',
  },
  {
    slug: 'cron-generator',
    name: 'Cron Expression Generator',
    category: 'linux',
    description: 'Build and validate five-field cron schedules in plain English.',
    summary:
      'Set minute, hour, day, month and weekday fields to build a standard five-field cron expression, read it back as a sentence, and check an existing expression.',
    keywords: ['cron generator', 'crontab', 'cron expression', 'schedule builder'],
    processing: 'local',
    status: 'available',
    popular: true,
  },
  {
    slug: 'file-permissions-calculator',
    name: 'File Permissions Calculator',
    category: 'linux',
    description: 'Convert between chmod numeric and symbolic permission notation.',
    summary:
      'Tick read, write and execute for owner, group and others to get the octal and symbolic modes, or type 755 or rwxr-xr-x and see the permissions broken down.',
    keywords: ['chmod calculator', 'file permissions', '755', '644', 'unix permissions'],
    processing: 'local',
    status: 'available',
  },
  {
    slug: 'nginx-config-helper',
    name: 'Nginx Configuration Helper',
    category: 'linux',
    description: 'Generate server block templates for static sites, proxies and HTTPS.',
    summary:
      'Pick a scenario and fill in the domain and upstream to get a commented Nginx server block for static files, a reverse proxy, or HTTPS with a redirect. Always review it for your environment.',
    keywords: ['nginx config', 'server block', 'reverse proxy', 'nginx ssl', 'vhost'],
    processing: 'local',
    status: 'available',
  },
  {
    slug: 'linux-command-reference',
    name: 'Linux Command Reference',
    category: 'linux',
    description: 'Search common Linux commands, their flags and safe examples.',
    summary:
      'A searchable reference of everyday Linux commands with descriptions, common options, practical examples and warnings for destructive ones. Nothing is executed.',
    keywords: [
      'linux commands',
      'bash reference',
      'cheat sheet',
      'terminal commands',
      'chmod grep find',
    ],
    processing: 'local',
    status: 'available',
  },
  {
    slug: 'jwt-decoder',
    name: 'JWT Decoder',
    category: 'security',
    description: 'Decode a JWT header and payload and check its expiry.',
    summary:
      'Split a JSON Web Token into its header and payload, show the claims in a readable form and flag the expiration time. Decoding is not verification: the signature is never trusted here.',
    keywords: ['jwt decoder', 'json web token', 'decode jwt', 'jwt payload', 'jwt expiry'],
    processing: 'local',
    status: 'available',
    popular: true,
  },
  {
    slug: 'password-strength-checker',
    name: 'Password Strength Checker',
    category: 'security',
    description: 'Estimate password strength from length, variety and common patterns.',
    summary:
      'Get a local estimate of password strength with concrete suggestions: length, character variety, repetition, sequences and a check against the most common passwords. Nothing is transmitted or stored.',
    keywords: ['password strength', 'password checker', 'how strong is my password', 'entropy'],
    processing: 'local',
    status: 'available',
  },
  {
    slug: 'security-headers-reference',
    name: 'Security Headers Reference',
    category: 'security',
    description: 'Understand CSP, HSTS, frame options, referrer policy and permissions policy.',
    summary:
      'A reference for the HTTP security headers that matter most, with example values, what each one protects against and the trade-offs to know before shipping them.',
    keywords: [
      'security headers',
      'csp',
      'hsts',
      'x-frame-options',
      'referrer-policy',
      'permissions-policy',
    ],
    processing: 'local',
    status: 'available',
  },
  {
    slug: 'hash-identifier',
    name: 'Hash Identifier',
    category: 'security',
    description: "Guess likely hash algorithms from a digest's length and format.",
    summary:
      'Paste a hash and get the algorithms that could have produced it. Length narrows the field but never proves an algorithm, and the page says so plainly.',
    keywords: ['hash identifier', 'identify hash', 'what hash is this', 'md5 sha1'],
    processing: 'local',
    status: 'available',
  },
  {
    slug: 'url-parser',
    name: 'URL Parser',
    category: 'web',
    description: 'Break a URL into protocol, host, port, path, query parameters and fragment.',
    summary:
      'Parse any URL into its components, list query parameters as a table, and see the decoded values. Relative or malformed URLs are reported with the reason.',
    keywords: ['url parser', 'parse url', 'query string parser', 'url components'],
    processing: 'local',
    status: 'available',
  },
  {
    slug: 'dns-lookup',
    name: 'DNS Lookup',
    category: 'web',
    description: 'Query A, AAAA, CNAME, MX, TXT, NS, SOA and CAA records for a domain.',
    summary:
      'Look up DNS records for a domain through a DNS-over-HTTPS resolver, with record types, values and TTLs.',
    keywords: ['dns lookup', 'mx record', 'txt record', 'dns checker'],
    processing: 'external',
    status: 'planned',
    plannedNote: 'Needs the serverless backend so requests are validated and rate-limited.',
  },
  {
    slug: 'ip-lookup',
    name: 'IP Lookup',
    category: 'web',
    description: 'Inspect an IPv4 or IPv6 address and its public network information.',
    summary:
      'Validate an IPv4 or IPv6 address and show its version plus approximate network information such as ASN, organisation and country.',
    keywords: ['ip lookup', 'ipv4', 'ipv6', 'asn', 'ip geolocation'],
    processing: 'external',
    status: 'planned',
    plannedNote: 'Needs the serverless backend and a geolocation data source.',
  },
  {
    slug: 'http-headers-checker',
    name: 'HTTP Headers Checker',
    category: 'web',
    description: 'Inspect the response headers a URL returns, including security headers.',
    summary:
      'Fetch a URL through a server-side proxy and display the status code, content type and security headers it returns.',
    keywords: ['http headers', 'response headers', 'security headers check'],
    processing: 'external',
    status: 'planned',
    plannedNote: 'Needs the serverless backend: browsers cannot read arbitrary response headers.',
  },
  {
    slug: 'ssl-certificate-checker',
    name: 'SSL/TLS Certificate Checker',
    category: 'web',
    description: "Read a certificate's issuer, subject and validity dates.",
    summary:
      'Inspect the TLS certificate a host presents: issuer, subject, validity dates and chain information where available.',
    keywords: ['ssl certificate', 'tls certificate', 'certificate expiry', 'https check'],
    processing: 'external',
    status: 'planned',
    plannedNote: 'Needs the serverless backend to open the TLS connection.',
  },
  {
    slug: 'my-public-ip',
    name: 'My Public IP',
    category: 'web',
    description: 'Show the public IP address your connection is using.',
    summary:
      'Display the public IP address your browser is using, with a clear note about the external request it makes.',
    keywords: ['what is my ip', 'public ip', 'my ip address'],
    processing: 'external',
    status: 'planned',
    plannedNote: 'Needs the serverless backend so the lookup goes through one audited endpoint.',
  },
];

export const availableTools = tools.filter((tool) => tool.status === 'available');
export const plannedTools = tools.filter((tool) => tool.status === 'planned');

export function getTool(slug: string): ToolMeta | undefined {
  return tools.find((tool) => tool.slug === slug);
}

export function getCategory(id: CategoryId): CategoryMeta | undefined {
  return categories.find((category) => category.id === id);
}

export function toolsInCategory(id: CategoryId): ToolMeta[] {
  return tools.filter((tool) => tool.category === id);
}
