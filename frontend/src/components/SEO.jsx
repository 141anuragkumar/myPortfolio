import { useEffect } from 'react';

/**
 * SEO — sets document title + meta description per page without extra deps.
 */
export default function SEO({ title, description }) {
  useEffect(() => {
    const fullTitle = title ? `${title} · Anurag Sharma` : 'Anurag Sharma — Software Engineer & AI Developer';
    document.title = fullTitle;

    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'description';
      document.head.appendChild(meta);
    }
    if (description) meta.content = description;

    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = fullTitle;
  }, [title, description]);

  return null;
}
