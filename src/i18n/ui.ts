/**
 * Sprachen der Website. Englisch liegt unter /, Deutsch unter /de/.
 * Impressum und Datenschutz gibt es nur auf Deutsch (/impressum/, /datenschutz/).
 */
import siteConfig from '@/config/site.config';

export const LANGS = ['en', 'de'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'en';

export function isLang(value: unknown): value is Lang {
  return typeof value === 'string' && (LANGS as readonly string[]).includes(value);
}

/** Startseite einer Sprache. */
export function homePath(lang: Lang): string {
  return lang === DEFAULT_LANG ? '/' : `/${lang}/`;
}

/** Texte rund um die Seite: Navigation, Footer, Schalter. */
export const ui = {
  en: {
    homeLabel: 'Stellwerk home',
    navLabel: 'Main navigation',
    menu: 'Menu',
    skip: 'Skip to content',
    themeToggle: 'Switch between light and dark',
    langSwitch: 'Deutsch',
    langSwitchShort: 'DE',
    nav: [
      { hash: 'idea', label: 'The idea' },
      { hash: 'features', label: 'Features' },
      { hash: 'data', label: 'Your data' },
      { hash: 'open-source', label: 'Open source' },
      { href: '/docs/', label: 'Docs' },
    ],
    footerText:
      'A terminal for Claude Code that keeps every session in view. Open source, runs locally on your Mac.',
    footerProject: 'Project',
    footerContribute: 'Contribute',
    footerSource: 'Source code',
    footerIssues: 'Issues',
    footerStats: 'Usage statistics',
    footerLegal: 'Legal',
    imprint: 'Imprint (German)',
    privacy: 'Privacy policy (German)',
    docs: 'Docs',
    docsNav: 'Documentation',
    docsPrev: 'Previous',
    docsNext: 'Next',
  },
  de: {
    homeLabel: 'Stellwerk Startseite',
    navLabel: 'Hauptnavigation',
    menu: 'Menü',
    skip: 'Zum Inhalt springen',
    themeToggle: 'Zwischen hell und dunkel wechseln',
    langSwitch: 'English',
    langSwitchShort: 'EN',
    nav: [
      { hash: 'idea', label: 'Die Idee' },
      { hash: 'features', label: 'Funktionen' },
      { hash: 'data', label: 'Deine Daten' },
      { hash: 'open-source', label: 'Open Source' },
      { href: '/de/docs/', label: 'Doku' },
    ],
    footerText:
      'Ein Terminal für Claude Code, das jede Session im Blick behält. Quelloffen, läuft lokal auf deinem Mac.',
    footerProject: 'Projekt',
    footerContribute: 'Mitmachen',
    footerSource: 'Quellcode',
    footerIssues: 'Issues',
    footerStats: 'Nutzungsstatistik',
    footerLegal: 'Rechtliches',
    imprint: 'Impressum',
    privacy: 'Datenschutz',
    docs: 'Doku',
    docsNav: 'Dokumentation',
    docsPrev: 'Zurück',
    docsNext: 'Weiter',
  },
} satisfies Record<Lang, unknown>;

/** Hauptnavigation einer Sprache: Sprungmarken auf die Startseite oder eigene Seiten (Doku). */
export function mainLinks(lang: Lang) {
  const home = homePath(lang);
  return ui[lang].nav.map((l) => ({
    href: 'href' in l ? l.href : `${home}#${l.hash}`,
    label: l.label,
  }));
}

export function footerColumns(lang: Lang) {
  const t = ui[lang];
  const links = mainLinks(lang);
  return [
    { title: t.footerProject, links: [...links.slice(0, 3), links[4]] },
    {
      title: t.footerContribute,
      links: [
        { href: siteConfig.repo.url, label: t.footerSource },
        { href: `${siteConfig.repo.url}/issues`, label: t.footerIssues },
        { href: lang === 'de' ? '/de/stats/' : '/stats/', label: t.footerStats },
      ],
    },
    {
      title: t.footerLegal,
      links: [
        { href: '/impressum/', label: t.imprint },
        { href: '/datenschutz/', label: t.privacy },
      ],
    },
  ];
}
