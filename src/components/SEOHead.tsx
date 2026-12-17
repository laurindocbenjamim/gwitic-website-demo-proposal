import { useEffect } from 'react';
import { sanitizeTextInput } from '../utils/contactSecurity';

interface SEOHeadProps {
  title: string;
  description: string;
  path: string;
  schemaType?: 'WebPage' | 'EducationalOrganization' | 'Course' | 'ContactPage' | 'CollectionPage';
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function SEOHead({ title, description, path, schemaType = 'WebPage' }: SEOHeadProps) {
  useEffect(() => {
    const cleanPath = path.startsWith('/') ? path.replace(/[^A-Za-z0-9\-._~/#?=]/g, '') : '/';
    const safeTitle = sanitizeTextInput(title, 180, false);
    const safeDescription = sanitizeTextInput(description, 400, false);
    const fullUrl = `${window.location.origin}${cleanPath}`;

    document.title = safeTitle;

    upsertMeta('name', 'description', safeDescription);
    upsertMeta('property', 'og:title', safeTitle);
    upsertMeta('property', 'og:description', safeDescription);
    upsertMeta('property', 'og:url', fullUrl);
    upsertMeta('name', 'twitter:title', safeTitle);
    upsertMeta('name', 'twitter:description', safeDescription);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', fullUrl);

    const scriptId = 'gwitc-route-jsonld';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }

    const serialized = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': schemaType,
      name: safeTitle,
      description: safeDescription,
      url: fullUrl,
      publisher: {
        '@type': 'EducationalOrganization',
        name: 'GWITC – Green Ward International Training & Consultancy',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Entrada do Xyami Kilamba, a 200 metros da entrada da SUAVE',
          addressLocality: 'Luanda',
          addressCountry: 'AO',
        },
      },
    })
      .replace(/</g, '\\u003c')
      .replace(/>/g, '\\u003e')
      .replace(/&/g, '\\u0026');

    scriptEl.textContent = serialized;
  }, [title, description, path, schemaType]);

  return null;
}
