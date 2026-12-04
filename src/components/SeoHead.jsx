import { useEffect } from 'react';
import { buildRouteStructuredData, ROUTE_SEO } from '../config/seoConfig';

function upsertMeta(selector, attrs) {
  let tag = document.head.querySelector(selector);
  if (!tag) {
    tag = document.createElement('meta');
    document.head.appendChild(tag);
  }
  Object.entries(attrs).forEach(([key, value]) => {
    tag.setAttribute(key, value);
  });
}

export default function SeoHead({ pathname }) {
  useEffect(() => {
    const seo = ROUTE_SEO[pathname] || ROUTE_SEO['/'];
    document.title = seo.title;

    upsertMeta('meta[name="description"]', { name: 'description', content: seo.description });
    upsertMeta('meta[name="keywords"]', { name: 'keywords', content: seo.keywords });
    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: seo.title });
    upsertMeta('meta[property="og:description"]', {
      property: 'og:description',
      content: seo.description,
    });
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: seo.canonical });
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: seo.title });
    upsertMeta('meta[name="twitter:description"]', {
      name: 'twitter:description',
      content: seo.description,
    });

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', seo.canonical);

    let ldJson = document.getElementById('page-jsonld');
    if (!ldJson) {
      ldJson = document.createElement('script');
      ldJson.type = 'application/ld+json';
      ldJson.id = 'page-jsonld';
      document.head.appendChild(ldJson);
    }
    ldJson.textContent = JSON.stringify(buildRouteStructuredData(pathname));
  }, [pathname]);

  return null;
}
