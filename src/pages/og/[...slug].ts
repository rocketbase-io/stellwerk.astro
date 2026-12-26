import type { APIRoute, GetStaticPaths } from 'astro';
import { generateOGImage } from '@/lib/og';
import { getCollection } from 'astro:content';
import { docHref, docParts } from '@/lib/docs';

/** Ein OG-Bild pro Seite; der Slug entspricht dem Pfad (siehe components/seo/SEO.astro). */
const PAGES = [
  {
    slug: 'index',
    title: 'Four sessions, three projects. One Stellwerk.',
    description:
      'The open-source terminal for Claude Code: every tab shows whether Claude is working, done or waiting for you.',
  },
  {
    slug: 'de',
    eyebrow: 'Open Source · für Claude Code',
    title: 'Vier Sessions, drei Projekte. Ein Stellwerk.',
    description:
      'Das Open-Source-Terminal für Claude Code: Jeder Tab zeigt, ob Claude arbeitet, fertig ist oder auf dich wartet.',
  },
  { slug: 'impressum', eyebrow: 'Open Source · für Claude Code', title: 'Impressum' },
  { slug: 'datenschutz', eyebrow: 'Open Source · für Claude Code', title: 'Datenschutz' },
  {
    slug: 'stats',
    eyebrow: 'Open numbers',
    title: 'How Stellwerk is used',
    description: 'Reports per week, platforms, operating systems, countries and features.',
  },
  {
    slug: 'de/stats',
    eyebrow: 'Offene Zahlen',
    title: 'Wie Stellwerk genutzt wird',
    description: 'Berichte je Woche, Plattformen, Betriebssysteme, Länder und Funktionen.',
  },
  { slug: '404', title: 'Page not found' },
];

// Doku-Seiten: Slug = Pfad ohne Schrägstriche (wie in SEO.astro), Titel und Beschreibung aus dem Frontmatter.
async function docPages() {
  return (await getCollection('docs')).map((e) => {
    const { lang, page } = docParts(e);
    return {
      // Übersicht als `docs/overview`: `index` streicht Astro aus Pfaden, und `docs.png` neben dem Ordner `docs/` landet falsch (siehe SEO.astro).
      slug:
        page === 'index'
          ? `${docHref(lang, page).replace(/^\/|\/$/g, '')}/overview`
          : docHref(lang, page).replace(/^\/|\/$/g, ''),
      eyebrow: lang === 'de' ? 'Doku' : 'Docs',
      title: e.data.title,
      description: e.data.description,
    };
  });
}

export const getStaticPaths: GetStaticPaths = async () =>
  [...PAGES, ...(await docPages())].map((p) => ({ params: { slug: `${p.slug}.png` }, props: p }));

export const GET: APIRoute = async ({ props }) => {
  const p = props as { title: string; description?: string; eyebrow?: string };
  const buffer = await generateOGImage({
    title: p.title,
    description: p.description,
    eyebrow: p.eyebrow,
  });
  return new Response(new Uint8Array(buffer), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
};
