import { lazy } from 'react';
import type { ComponentType, LazyExoticComponent } from 'react';

/**
 * Lazy tool modules. Each tool is its own chunk so the first page load stays
 * small and a tool's code is only fetched when it is opened.
 */
export const toolComponents: Record<string, LazyExoticComponent<ComponentType>> = {
  'json-formatter': lazy(() => import('../features/json-tools/JsonFormatter')),
  'json-validator': lazy(() => import('../features/json-tools/JsonValidator')),
  'json-minifier': lazy(() => import('../features/json-tools/JsonMinifier')),
  'json-viewer': lazy(() => import('../features/json-tools/JsonViewer')),
  'base64-encoder': lazy(() => import('../features/encoding-tools/Base64Tool')),
  'url-encoder': lazy(() => import('../features/encoding-tools/UrlEncoderTool')),
  'html-entity-encoder': lazy(() => import('../features/encoding-tools/HtmlEntityTool')),
  'unicode-converter': lazy(() => import('../features/encoding-tools/UnicodeTool')),
  'uuid-generator': lazy(() => import('../features/generators/UuidGenerator')),
  'password-generator': lazy(() => import('../features/generators/PasswordGenerator')),
  'lorem-ipsum-generator': lazy(() => import('../features/generators/LoremIpsumGenerator')),
  'timestamp-converter': lazy(() => import('../features/generators/TimestampConverter')),
  'color-converter': lazy(() => import('../features/generators/ColorConverter')),
  'hash-generator': lazy(() => import('../features/generators/HashGenerator')),
  'regex-tester': lazy(() => import('../features/regex-tools/RegexTester')),
  'sql-formatter': lazy(() => import('../features/database-tools/SqlFormatter')),
  'mongodb-objectid-decoder': lazy(() => import('../features/database-tools/ObjectIdDecoder')),
  'sql-explainer': lazy(() => import('../features/database-tools/SqlExplainer')),
  'cron-generator': lazy(() => import('../features/linux-tools/CronGenerator')),
  'file-permissions-calculator': lazy(
    () => import('../features/linux-tools/PermissionsCalculator'),
  ),
  'nginx-config-helper': lazy(() => import('../features/linux-tools/NginxHelper')),
  'linux-command-reference': lazy(() => import('../features/linux-tools/LinuxCommandReference')),
  'jwt-decoder': lazy(() => import('../features/security-tools/JwtDecoder')),
  'password-strength-checker': lazy(() => import('../features/security-tools/PasswordStrength')),
  'security-headers-reference': lazy(() => import('../features/security-tools/SecurityHeaders')),
  'hash-identifier': lazy(() => import('../features/security-tools/HashIdentifier')),
  'url-parser': lazy(() => import('../features/web-tools/UrlParser')),
  'dns-lookup': lazy(() => import('../features/web-tools/DnsLookup')),
  'ip-lookup': lazy(() => import('../features/web-tools/IpLookup')),
  'http-headers-checker': lazy(() => import('../features/web-tools/HttpHeadersChecker')),
  'ssl-certificate-checker': lazy(() => import('../features/web-tools/SslCertificateChecker')),
  'my-public-ip': lazy(() => import('../features/web-tools/MyPublicIp')),
};
