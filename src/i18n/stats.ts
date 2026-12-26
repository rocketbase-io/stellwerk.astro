/**
 * Texte der Seite Nutzungsstatistik (/stats/, /de/stats/). Die Zahlen selbst kommen aus `src/lib/usage.ts`.
 */
import type { Lang } from './ui';

export function statsPath(lang: Lang): string {
  return lang === 'de' ? '/de/stats/' : '/stats/';
}

export const stats = {
  en: {
    title: 'Usage statistics',
    description:
      'How Stellwerk is used: reports per week, platforms, operating systems, countries and features, from the anonymous reports of everyone who opted in.',
    eyebrow: 'Open numbers',
    heading: 'How Stellwerk is used',
    intro:
      'Stellwerk can send an anonymous report once a week, and only if you turned it on (Shell › Anonymous Usage Data). A report holds ranges and switches, never names, paths or an identifier. The service adds one to a counter per week and value and drops the report. Everything it has counted is on this page.',
    caveat:
      'Reporting is off by default, so the numbers are a lower bound: they show how Stellwerk is used by those who opted in. A value appears by name once at least {min} reports of a week share it; rarer ones count as “Other”.',
    empty:
      'There are no numbers yet. They appear here once the first reports of a full week are in.',
    updated: 'Numbers up to the week of {week}. The page is rebuilt once a day.',
    tileReports: 'Reports last week',
    tileReportsNote: 'week of {week}',
    tileChange: 'Change to the week before',
    tileChangeNote: '{n} reports before',
    tileChangeNone: 'needs two weeks',
    tileCountries: 'Countries named',
    tileCountriesNote: 'with at least {min} reports',
    tileWeeks: 'Weeks counted',
    tileWeeksNote: 'since {week}',
    reports: 'Reports per week',
    reportsSub: 'One report is one installation that opted in and ran that week.',
    platforms: 'Reports by platform',
    platformsSub: 'Older versions did not report their platform.',
    map: 'Where the reports come from',
    mapSub:
      'The report never names a country. The service derives it from the address of the request, counts the country and does not store the address.',
    mapLegend: 'Reports last week',
    mapNone: 'No reports named',
    mapCredit: 'Country from the address:',
    week: 'Week of {week}',
    detail: 'Last week in detail',
    table: 'Show the numbers as a table',
    weekOf: 'Week of',
    all: 'All',
    reportsLabel: 'Reports',
    of: '{n} of {total} reports',
    nothing: 'Nothing reported.',
    other: 'Other',
    platformNames: {
      macos: 'macOS',
      linux: 'Linux',
      windows: 'Windows',
      other: 'Other or not reported',
    },
    lists: {
      os: ['Operating system', 'with its major version'],
      version: ['App version', ''],
      pkg: ['Package', 'how Stellwerk was installed'],
      display: ['Display server', 'Linux only'],
      arch: ['Processor', ''],
      lang: ['Language', 'of the interface'],
      appearance: ['Appearance', ''],
      projects: ['Projects', 'open in the sidebar'],
      tabs: ['Tabs', 'most open at the same time'],
      plugins: ['Bundled plugins', 'share of reports with the plugin on'],
      otherPlugins: ['Plugins from elsewhere', 'how many are installed'],
      on: ['Features', 'share of reports with the feature on'],
    },
    values: {
      dmg: 'DMG (macOS)',
      appimage: 'AppImage',
      deb: '.deb',
      wayland: 'Wayland',
      x11: 'X11',
      arm64: 'ARM 64-bit',
      x64: 'x86 64-bit',
      dark: 'Dark',
      light: 'Light',
      system: 'Like the system',
      notifications: 'Notifications',
      liveLimits: 'Live limits',
      groupSync: 'Session coordination',
      timeSummaries: 'Time summaries',
      devices: 'Devices on the network',
      sync: 'Sync between devices',
      runs: 'Run profiles',
    },
    sources: 'Check it yourself',
    sourcesText:
      'What a report contains and how the service counts is in the source code. The raw numbers behind this page are public as well.',
    sourceReport: 'What a report contains',
    sourceService: 'How the service counts',
    sourceRaw: 'Raw numbers',
  },
  de: {
    title: 'Nutzungsstatistik',
    description:
      'Wie Stellwerk genutzt wird: Berichte je Woche, Plattformen, Betriebssysteme, Länder und Funktionen, aus den anonymen Berichten aller, die zugestimmt haben.',
    eyebrow: 'Offene Zahlen',
    heading: 'Wie Stellwerk genutzt wird',
    intro:
      'Stellwerk kann einmal pro Woche einen anonymen Bericht senden, und nur, wenn du es eingeschaltet hast (Shell › Anonyme Nutzungsdaten). Ein Bericht enthält Bereiche und Schalter, nie Namen, Pfade oder eine Kennung. Der Dienst zählt je Woche und Wert eins hoch und wirft den Bericht weg. Alles, was er gezählt hat, steht auf dieser Seite.',
    caveat:
      'Die Berichte sind ab Werk aus, die Zahlen sind also eine Untergrenze: Sie zeigen, wie Stellwerk bei denen läuft, die zugestimmt haben. Ein Wert steht erst beim Namen, wenn ihn mindestens {min} Berichte einer Woche teilen; seltenere zählen als „Andere“.',
    empty:
      'Noch gibt es keine Zahlen. Sie stehen hier, sobald die ersten Berichte einer vollen Woche da sind.',
    updated: 'Zahlen bis zur Woche ab {week}. Die Seite wird einmal am Tag neu gebaut.',
    tileReports: 'Berichte letzte Woche',
    tileReportsNote: 'Woche ab {week}',
    tileChange: 'Veränderung zur Vorwoche',
    tileChangeNote: 'davor {n} Berichte',
    tileChangeNone: 'braucht zwei Wochen',
    tileCountries: 'Länder beim Namen',
    tileCountriesNote: 'mit mindestens {min} Berichten',
    tileWeeks: 'Gezählte Wochen',
    tileWeeksNote: 'seit {week}',
    reports: 'Berichte je Woche',
    reportsSub: 'Ein Bericht ist eine Installation, die zugestimmt hat und in der Woche lief.',
    platforms: 'Berichte nach Plattform',
    platformsSub: 'Ältere Versionen haben ihre Plattform nicht genannt.',
    map: 'Woher die Berichte kommen',
    mapSub:
      'Der Bericht nennt nie ein Land. Der Dienst leitet es aus der Adresse der Anfrage ab, zählt das Land und speichert die Adresse nicht.',
    mapLegend: 'Berichte letzte Woche',
    mapNone: 'Keine Berichte beim Namen',
    mapCredit: 'Land aus der Adresse:',
    week: 'Woche ab {week}',
    detail: 'Die letzte Woche im Einzelnen',
    table: 'Zahlen als Tabelle zeigen',
    weekOf: 'Woche ab',
    all: 'Alle',
    reportsLabel: 'Berichte',
    of: '{n} von {total} Berichten',
    nothing: 'Nichts gemeldet.',
    other: 'Andere',
    platformNames: {
      macos: 'macOS',
      linux: 'Linux',
      windows: 'Windows',
      other: 'Andere oder nicht genannt',
    },
    lists: {
      os: ['Betriebssystem', 'mit Hauptversion'],
      version: ['App-Version', ''],
      pkg: ['Paket', 'wie Stellwerk installiert wurde'],
      display: ['Anzeigedienst', 'nur Linux'],
      arch: ['Prozessor', ''],
      lang: ['Sprache', 'der Oberfläche'],
      appearance: ['Erscheinungsbild', ''],
      projects: ['Projekte', 'offen in der Seitenleiste'],
      tabs: ['Tabs', 'höchstens gleichzeitig offen'],
      plugins: ['Mitgelieferte Plugins', 'Anteil der Berichte mit eingeschaltetem Plugin'],
      otherPlugins: ['Plugins von anderswo', 'wie viele installiert sind'],
      on: ['Funktionen', 'Anteil der Berichte mit eingeschalteter Funktion'],
    },
    values: {
      dmg: 'DMG (macOS)',
      appimage: 'AppImage',
      deb: '.deb',
      wayland: 'Wayland',
      x11: 'X11',
      arm64: 'ARM 64 Bit',
      x64: 'x86 64 Bit',
      dark: 'Dunkel',
      light: 'Hell',
      system: 'Wie das System',
      notifications: 'Benachrichtigungen',
      liveLimits: 'Limits live',
      groupSync: 'Abstimmung der Sessions',
      timeSummaries: 'Zusammenfassungen der Zeiten',
      devices: 'Geräte im Netz',
      sync: 'Sync zwischen Geräten',
      runs: 'Startprofile',
    },
    sources: 'Selbst nachprüfen',
    sourcesText:
      'Was ein Bericht enthält und wie der Dienst zählt, steht im Quellcode. Auch die Rohzahlen hinter dieser Seite sind öffentlich.',
    sourceReport: 'Was ein Bericht enthält',
    sourceService: 'Wie der Dienst zählt',
    sourceRaw: 'Rohzahlen',
  },
} satisfies Record<Lang, unknown>;

const OS_NAMES: Record<string, string> = {
  macos: 'macOS',
  windows: 'Windows',
  linuxmint: 'Linux Mint',
  pop: 'Pop!_OS',
  opensuse: 'openSUSE',
  nixos: 'NixOS',
  endeavouros: 'EndeavourOS',
  rhel: 'RHEL',
  centos: 'CentOS',
  almalinux: 'AlmaLinux',
  elementary: 'elementary OS',
};

const cap = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);

/** Anzeigename eines gezählten Werts. */
export function valueLabel(lang: Lang, name: string, value: string): string {
  const t = stats[lang];
  if (value === 'other') return t.other;
  if (name === 'os') {
    const [id = '', version] = value.split('-');
    const label = OS_NAMES[id] ?? cap(id);
    return version ? `${label} ${version}` : label;
  }
  if (name === 'version') return `v${value}`;
  if (name === 'plugins') return cap(value.replace(/^rocketbase\./, ''));
  if (name === 'lang')
    return cap(new Intl.DisplayNames([lang], { type: 'language' }).of(value) ?? value);
  if (['projects', 'tabs', 'otherPlugins'].includes(name)) return value.replace('-', '–');
  return (t.values as Record<string, string>)[value] ?? cap(value);
}
