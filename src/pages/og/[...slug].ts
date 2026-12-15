import type { APIRoute, GetStaticPaths } from 'astro';
import { generateOGImage } from '@/lib/og';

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
  { slug: '404', title: 'Page not found' },
];

export const getStaticPaths: GetStaticPaths = () =>
  PAGES.map((p) => ({ params: { slug: `${p.slug}.png` }, props: p }));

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
