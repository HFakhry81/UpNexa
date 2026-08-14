import { useEffect } from 'react';
import type { Lang } from '@/i18n/translations';

type PageMeta = {
  title: string;
  description: string;
  path: string;
};

export function usePageMeta(lang: Lang, meta: PageMeta) {
  useEffect(() => {
    const siteName = 'UpNexa';
    const fullTitle = `${meta.title} | ${siteName}`;
    document.title = fullTitle;

    const setMeta = (selector: string, content: string, attribute: 'name' | 'property' = 'name') => {
      let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${selector}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, selector);
        document.head.appendChild(element);
      }
      element.content = content;
    };

    setMeta('description', meta.description);
    setMeta('og:title', fullTitle, 'property');
    setMeta('og:description', meta.description, 'property');
    setMeta('og:url', `https://upnexa.com${meta.path}`, 'property');
    setMeta('og:locale', lang === 'ar' ? 'ar_EG' : 'en_US', 'property');
    setMeta('twitter:title', fullTitle);
    setMeta('twitter:description', meta.description);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = `https://upnexa.com${meta.path}`;
  }, [lang, meta]);
}