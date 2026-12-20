// eslint-disable-next-line @typescript-eslint/triple-slash-reference
/// <reference path="../.astro/types.d.ts" />

interface ImportMetaEnv {
  /** Produktions-URL für Sitemap, Canonical und OG-Bilder */
  readonly SITE_URL?: string;
  /** Plausible-Skript-ID (`pa-…`); ohne sie lädt keine Analyse */
  readonly PUBLIC_PLAUSIBLE_SCRIPT_ID?: string;
  readonly GOOGLE_SITE_VERIFICATION?: string;
  readonly BING_SITE_VERIFICATION?: string;
  /** Optional, nur beim Build: hebt das Limit der GitHub-API für die Sternzahl an */
  readonly GITHUB_TOKEN?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

interface Window {
  plausible?: (
    event: string,
    options?: { props?: Record<string, string>; callback?: () => void }
  ) => void;
}
