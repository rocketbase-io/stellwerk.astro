import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '@/i18n/ui';

export type DocEntry = CollectionEntry<'docs'>;

/** Sprache und Seitenname aus dem Dateipfad (`en/getting-started.md`); `index` ist die Übersicht. */
export function docParts(entry: DocEntry): { lang: Lang; page: string } {
  const [lang, ...rest] = entry.id.split('/');
  // Astro vergibt für `en/index.md` die id `en`: leerer Rest = Übersicht.
  return { lang: lang as Lang, page: rest.join('/') || 'index' };
}

/** Pfad einer Doku-Seite: `/docs/…/` (Englisch) bzw. `/de/docs/…/`. */
export function docHref(lang: Lang, page: string): string {
  const base = lang === 'en' ? '/docs/' : `/${lang}/docs/`;
  return page === 'index' ? base : `${base}${page}/`;
}

/** Alle Seiten einer Sprache, sortiert nach `order`. */
export async function docsFor(lang: Lang): Promise<DocEntry[]> {
  const all = await getCollection('docs', (e) => docParts(e).lang === lang);
  return all.sort((a, b) => a.data.order - b.data.order);
}

/** Parameter für `getStaticPaths` einer Sprache (`slug` undefined = Übersicht). */
export async function docPaths(lang: Lang) {
  return (await docsFor(lang)).map((entry) => {
    const { page } = docParts(entry);
    return { params: { slug: page === 'index' ? undefined : page }, props: { entry } };
  });
}
