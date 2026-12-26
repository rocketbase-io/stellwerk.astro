/**
 * Weltkarte als SVG-Pfade, beim Build aus mitgelieferten Ländergrenzen gezeichnet (Natural Earth über `world-atlas`).
 * Keine Kacheln, kein Kartendienst: Besucher laden nichts von Dritten.
 */
import { geoEqualEarth, geoPath } from 'd3-geo';
import countries from 'i18n-iso-countries';
import de from 'i18n-iso-countries/langs/de.json';
import en from 'i18n-iso-countries/langs/en.json';
import { feature } from 'topojson-client';
import type { GeometryCollection, Topology } from 'topojson-specification';
import world from 'world-atlas/countries-110m.json';
import type { Lang } from '@/i18n/ui';

countries.registerLocale(en);
countries.registerLocale(de);

export const MAP_WIDTH = 960;
export const MAP_HEIGHT = 470;

export interface MapCountry {
  /** ISO 3166-1 alpha-2; '' für Gebiete ohne Kennung. */
  code: string;
  d: string;
}

let shapes: MapCountry[] | undefined;

/** Alle Länder der Karte, ohne Antarktis. */
export function mapCountries(): MapCountry[] {
  if (shapes) return shapes;
  const topology = world as unknown as Topology<{ countries: GeometryCollection }>;
  const all = feature(topology, topology.objects.countries).features.filter((f) => f.id !== '010');
  const projection = geoEqualEarth().fitSize([MAP_WIDTH, MAP_HEIGHT], {
    type: 'FeatureCollection',
    features: all,
  });
  const path = geoPath(projection);
  shapes = all.flatMap((f) => {
    const d = path(f);
    // Auf eine Nachkommastelle: die Karte ist klein, jede weitere Stelle wäre nur Gewicht.
    return d
      ? [
          {
            code: (f.id && countries.numericToAlpha2(String(f.id))) || '',
            d: d.replace(/\d+\.\d+/g, (n) => String(Math.round(Number(n) * 10) / 10)),
          },
        ]
      : [];
  });
  return shapes;
}

/** Name eines Landes in der Sprache der Seite; unbekannte Kennungen bleiben, wie sie sind. */
export function countryName(code: string, lang: Lang): string {
  return countries.getName(code, lang) ?? code;
}
