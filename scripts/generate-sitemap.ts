/**
 * Generates public/sitemap.xml and public/robots.txt from the tool registry
 * and one configurable site URL. Run with `npm run sitemap`; the build script
 * runs it first, so changing VITE_SITE_URL updates every absolute URL.
 */
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { availableTools } from '../src/data/tool-meta';

const baseUrl = (process.env.VITE_SITE_URL ?? 'https://devlune-tool.vercel.app').replace(
  /\/+$/,
  '',
);
const today = new Date().toISOString().slice(0, 10);

const staticPaths = [
  '/',
  '/tools',
  '/categories',
  '/guide',
  '/changelog',
  '/releases',
  '/about',
  '/privacy',
  '/terms',
  '/license',
  '/contact',
];
const toolPaths = availableTools.map((tool) => `/tools/${tool.slug}`);

const entries = [...staticPaths, ...toolPaths].map((path) => {
  const priority = path === '/' ? '1.0' : path.startsWith('/tools/') ? '0.8' : '0.5';
  return [
    '  <url>',
    `    <loc>${baseUrl}${path === '/' ? '/' : path}</loc>`,
    `    <lastmod>${today}</lastmod>`,
    '    <changefreq>monthly</changefreq>',
    `    <priority>${priority}</priority>`,
    '  </url>',
  ].join('\n');
});

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...entries,
  '</urlset>',
  '',
].join('\n');

const robots = ['User-agent: *', 'Allow: /', '', `Sitemap: ${baseUrl}/sitemap.xml`, ''].join('\n');

writeFileSync(resolve(process.cwd(), 'public/sitemap.xml'), sitemap);
writeFileSync(resolve(process.cwd(), 'public/robots.txt'), robots);

console.log(`sitemap.xml: ${entries.length} URLs for ${baseUrl}`);
console.log('robots.txt: written');
