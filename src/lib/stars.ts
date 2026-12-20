/**
 * GitHub-Sterne des Repositorys, einmal beim Build geholt. Besucher fragen GitHub nie selbst.
 * Aktuell hält die Zahl ein täglicher Neubau (.github/workflows/rebuild.yml).
 */
import siteConfig from '@/config/site.config';

let request: Promise<number | null> | undefined;

async function load(): Promise<number | null> {
  const name = new URL(siteConfig.repo.url).pathname.replace(/^\/|\/$/g, '');
  const token = import.meta.env.GITHUB_TOKEN;
  try {
    const res = await fetch(`https://api.github.com/repos/${name}`, {
      headers: {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'stellwerk-website-build',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as { stargazers_count?: unknown };
    return typeof data.stargazers_count === 'number' ? data.stargazers_count : null;
  } catch (e) {
    // Ohne Netz oder bei Limit baut die Seite trotzdem, nur ohne Zahl.
    console.warn(`[stars] GitHub-Sterne nicht geladen: ${String(e)}`);
    return null;
  }
}

/** Sterne für die Anzeige, oder null, solange es weniger als `repo.showStarsFrom` sind. */
export async function visibleStars(): Promise<number | null> {
  request ??= load();
  const stars = await request;
  return stars !== null && stars >= siteConfig.repo.showStarsFrom ? stars : null;
}

/** 1234 → „1.2k“, darunter die Zahl selbst. */
export function formatStars(n: number): string {
  return n < 1000 ? String(n) : `${(n / 1000).toFixed(n < 10_000 ? 1 : 0).replace(/\.0$/, '')}k`;
}
