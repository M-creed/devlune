import { useEffect } from 'react';
import { absoluteUrl, site } from '../config/site';

export interface SeoOptions {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
  noindex?: boolean;
}

function setMeta(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

/**
 * Applies per-page metadata: title, description, canonical URL and Open Graph
 * tags. Single-page apps share one HTML shell, so this runs on navigation.
 */
export function useSeo({ title, description, path, type = 'website', noindex }: SeoOptions): void {
  useEffect(() => {
    const fullTitle = title === site.name ? title : `${title} - ${site.name}`;
    const url = absoluteUrl(path);
    const image = absoluteUrl(site.ogImage);
    document.title = fullTitle;

    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    setMeta('meta[property="og:url"]', 'property', 'og:url', url);
    setMeta('meta[property="og:type"]', 'property', 'og:type', type);
    setMeta('meta[property="og:site_name"]', 'property', 'og:site_name', site.name);
    setMeta('meta[property="og:image"]', 'property', 'og:image', image);
    setMeta(
      'meta[property="og:image:width"]',
      'property',
      'og:image:width',
      String(site.ogImageWidth),
    );
    setMeta(
      'meta[property="og:image:height"]',
      'property',
      'og:image:height',
      String(site.ogImageHeight),
    );
    setMeta('meta[property="og:image:alt"]', 'property', 'og:image:alt', site.ogImageAlt);
    setMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', image);
    setMeta('meta[name="twitter:image:alt"]', 'name', 'twitter:image:alt', site.ogImageAlt);
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    let robots = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (noindex) {
      if (!robots) {
        robots = document.createElement('meta');
        robots.setAttribute('name', 'robots');
        document.head.appendChild(robots);
      }
      robots.setAttribute('content', 'noindex, nofollow');
    } else if (robots) {
      robots.remove();
    }

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = url;
  }, [title, description, path, type, noindex]);
}
