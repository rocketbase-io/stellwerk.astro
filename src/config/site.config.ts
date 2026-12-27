export interface SiteConfig {
  name: string;
  description: string;
  url: string;
  author: string;
  email: string;
  /** Betreiber laut Impressum */
  legalName: string;
  address?: {
    street: string;
    city: string;
    state: string;
    zip: string;
    country: string;
  };
  /** Quellcode von Stellwerk */
  repo: {
    url: string;
    /** Anzeige, z. B. "rocketbase-io/stellwerk" */
    label: string;
    /** GitHub-Sterne erscheinen erst ab dieser Zahl (src/lib/stars.ts) */
    showStarsFrom: number;
  };
  /** Fertige App aus den GitHub-Releases (Dateinamen fest, siehe release.yml im App-Repo) */
  download: {
    /** DMG der Vorabversion vom Zweig develop (Apple Silicon), wird bei jedem Vorab-Lauf ersetzt */
    preview: string;
    /** Linux-Pakete derselben Vorabversion je Architektur: AppImage aktualisiert sich selbst, .deb nicht */
    linux: Record<'x64' | 'arm64', { appImage: string; deb: string }>;
    /** Übersicht aller Releases */
    releases: string;
  };
  /** Sync-Dienst; seine öffentlichen Zähler zeigt die Seite Nutzungsstatistik (src/lib/usage.ts) */
  stats: {
    url: string;
  };
  socialLinks: string[];
  twitter?: {
    site: string;
    creator: string;
  };
  verification?: {
    google?: string;
    bing?: string;
  };
  branding: {
    logo: { alt: string };
    /** Favicon (liegt in public/) */
    favicon: { svg: string };
    colors: {
      /** Browser-Toolbar */
      themeColor: string;
      /** PWA-Splash-Hintergrund */
      backgroundColor: string;
      /** Grund des App-Icons; füllt dessen runde Ecken in den PNG-Icons */
      iconBackground: string;
    };
  };
}

const env = import.meta.env;

const REPO = 'https://github.com/rocketbase-io/stellwerk';
/** Dateien der Vorabversion `develop-latest`; die Namen legt release.yml im App-Repo fest. */
const PREVIEW = `${REPO}/releases/download/develop-latest`;

const siteConfig: SiteConfig = {
  name: 'Stellwerk',
  description:
    'Stellwerk is an open-source terminal for Claude Code. Vertical tabs show whether a session is working, done or waiting for you, along with branch, tokens and limits.',
  url: env.SITE_URL || 'https://stellwerkide.app',
  author: 'rocketbase.io software productions GmbH',
  email: 'info@rocketbase.io',
  legalName: 'rocketbase.io software productions GmbH',
  address: {
    street: 'Am Ortsfelde 24',
    city: 'Winsen (Luhe)',
    state: 'Niedersachsen',
    zip: '21423',
    country: 'DE',
  },
  // Alle Links der Seite lesen Repository und Downloads von hier.
  repo: {
    url: REPO,
    label: 'rocketbase-io/stellwerk',
    showStarsFrom: 50,
  },
  download: {
    preview: `${PREVIEW}/stellwerk-develop-macos-arm64.dmg`,
    linux: {
      x64: {
        appImage: `${PREVIEW}/stellwerk-develop-linux-x64.AppImage`,
        deb: `${PREVIEW}/stellwerk-develop-linux-x64.deb`,
      },
      arm64: {
        appImage: `${PREVIEW}/stellwerk-develop-linux-arm64.AppImage`,
        deb: `${PREVIEW}/stellwerk-develop-linux-arm64.deb`,
      },
    },
    releases: `${REPO}/releases`,
  },
  stats: {
    url: env.STATS_URL || 'https://sync.stellwerkide.app',
  },
  socialLinks: [],
  verification: {
    google: env.GOOGLE_SITE_VERIFICATION,
    bing: env.BING_SITE_VERIFICATION,
  },
  branding: {
    logo: { alt: 'Stellwerk' },
    favicon: { svg: '/favicon.svg' },
    colors: {
      themeColor: '#18203a',
      backgroundColor: '#18203a',
      iconBackground: '#84d7f7',
    },
  },
};

export default siteConfig;
