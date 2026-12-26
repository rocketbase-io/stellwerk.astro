/**
 * Anonyme Nutzungszahlen der App, einmal beim Build vom Sync-Dienst geholt (`/v1/stats/public`). Besucher fragen den
 * Dienst nie selbst; aktuell hält die Zahlen der tägliche Neubau. Was die App sendet, steht in `src/shared/stats.ts`
 * im App-Repo; der Dienst nennt einen Wert erst, wenn ihn genug Berichte einer Woche teilen, sonst heißt er `other`.
 */
import siteConfig from '@/config/site.config';

export interface UsageWeek {
  /** Montag der Woche, `2026-12-14`. */
  week: string;
  /** Die laufende Woche wird noch gezählt. */
  complete: boolean;
  reports: number;
  /** Angabe → Wert → Anzahl der Berichte. */
  counts: Record<string, Record<string, number>>;
}

export interface Usage {
  /** Ab so vielen Berichten je Woche steht ein Wert beim Namen. */
  minimum: number;
  /** Abgeschlossene Wochen, älteste zuerst; gibt es keine, die laufende. */
  weeks: UsageWeek[];
}

const isCounts = (v: unknown): v is Record<string, Record<string, number>> =>
  typeof v === 'object' &&
  v !== null &&
  Object.values(v).every(
    (x) =>
      typeof x === 'object' && x !== null && Object.values(x).every((n) => typeof n === 'number')
  );

/** Prüft die Antwort des Dienstes; alles Unerwartete fällt weg. */
export function parseUsage(raw: unknown): Usage | null {
  if (typeof raw !== 'object' || raw === null) return null;
  const { minimum, weeks } = raw as { minimum?: unknown; weeks?: unknown };
  if (!Array.isArray(weeks)) return null;
  const all = weeks.flatMap((w: unknown): UsageWeek[] => {
    if (typeof w !== 'object' || w === null) return [];
    const { week, complete, reports, counts } = w as Record<string, unknown>;
    return typeof week === 'string' &&
      /^\d{4}-\d{2}-\d{2}$/.test(week) &&
      typeof reports === 'number' &&
      isCounts(counts)
      ? [{ week, complete: complete === true, reports, counts }]
      : [];
  });
  all.sort((a, b) => a.week.localeCompare(b.week));
  const done = all.filter((w) => w.complete);
  return {
    minimum: typeof minimum === 'number' ? minimum : 5,
    weeks: done.length ? done : all,
  };
}

let request: Promise<Usage | null> | undefined;

async function load(): Promise<Usage | null> {
  try {
    const res = await fetch(`${siteConfig.stats.url}/v1/stats/public`, {
      headers: { 'User-Agent': 'stellwerk-website-build' },
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return parseUsage(await res.json());
  } catch (e) {
    // Ohne Netz oder solange der Dienst die Zahlen nicht freigibt, baut die Seite trotzdem, nur ohne Zahlen.
    console.warn(`[usage] Nutzungszahlen nicht geladen: ${String(e)}`);
    return null;
  }
}

/** Die Zahlen, oder null, wenn es (noch) keine gibt. */
export async function usage(): Promise<Usage | null> {
  request ??= load();
  const data = await request;
  return data && data.weeks.length ? data : null;
}

export const PLATFORMS = ['macos', 'linux', 'windows', 'other'] as const;
export type Platform = (typeof PLATFORMS)[number];

/** Berichte einer Woche je Plattform; ältere App-Versionen nannten keine und zählen als `other`. */
export function platformsOf(w: UsageWeek): Record<Platform, number> {
  const c = w.counts.platform ?? {};
  const macos = c.macos ?? 0;
  const linux = c.linux ?? 0;
  const windows = c.windows ?? 0;
  return { macos, linux, windows, other: Math.max(0, w.reports - macos - linux - windows) };
}

const RANGES = ['0', '1-3', '4-7', '8-15', '16-31', '32+'];

export interface UsageRow {
  value: string;
  n: number;
  /** Anteil in Prozent, gerundet. */
  share: number;
  /** Länge des Balkens, 0–100, gemessen am größten Wert. */
  width: number;
}

/**
 * Werte einer Angabe für die Anzeige. `count`: häufigste zuerst; `range`: in der Reihenfolge der Bereiche;
 * `version`: neueste zuerst; `share`: Anteil an allen Berichten (ein Bericht nennt mehrere Werte). `other` steht
 * immer am Ende.
 */
export function rowsOf(
  w: UsageWeek,
  name: string,
  order: 'count' | 'range' | 'version' | 'share' = 'count'
): UsageRow[] {
  const entries = Object.entries(w.counts[name] ?? {}).filter(([, n]) => n > 0);
  if (!entries.length) return [];
  const total = order === 'share' ? w.reports : entries.reduce((sum, [, n]) => sum + n, 0);
  const max = Math.max(...entries.map(([, n]) => n));
  entries.sort(([a, an], [b, bn]) => {
    if (a === 'other' || b === 'other') return a === b ? 0 : a === 'other' ? 1 : -1;
    if (order === 'range') return RANGES.indexOf(a) - RANGES.indexOf(b);
    if (order === 'version') return b.localeCompare(a, 'en', { numeric: true });
    return bn - an || a.localeCompare(b);
  });
  return entries.map(([value, n]) => ({
    value,
    n,
    share: total ? Math.round((n / total) * 100) : 0,
    width: (n / max) * 100,
  }));
}

/** Obergrenze einer Achse: die nächste runde Zahl. */
export function niceMax(v: number): number {
  if (v <= 5) return 5;
  const pow = 10 ** Math.floor(Math.log10(v));
  return [1, 2, 2.5, 5, 10].map((m) => m * pow).find((m) => m >= v) ?? v;
}
