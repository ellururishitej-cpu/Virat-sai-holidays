import { useEffect } from 'react';

/**
 * Sets the document title and meta description for the current page.
 * Keeps each route's browser tab / search snippet distinct without
 * pulling in a head-management dependency.
 */
export default function usePageMeta(title: string, description: string) {
  useEffect(() => {
    document.title = title;

    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'description';
      document.head.appendChild(meta);
    }
    meta.content = description;
  }, [title, description]);
}
