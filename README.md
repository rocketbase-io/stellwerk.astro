# Stellwerk-Website

Landingpage für [Stellwerk](https://github.com/rocketbase-io/stellwerk), ein Open-Source-Terminal für Claude Code. Jeder Tab zeigt, ob eine Session arbeitet, fertig ist oder auf dich wartet. Die Seite stellt Idee und Funktionen vor und verlinkt das Repository. Sie ist englisch unter `/` und deutsch unter `/de/`, jeweils hell und dunkel.

Aufbau wie bei timebench.io und campaignbench.io: Astro 7, Tailwind v4, TypeScript, statisch auf Netlify. Die Seite läuft unter `https://stellwerkide.app`, so steht es auch als Vorgabe in `astro.config.mjs`.

## Befehle

```sh
pnpm install
pnpm dev            # http://localhost:4321
pnpm build          # → dist/
pnpm validate       # lint, astro check, build, externe Links
pnpm demo:sync      # Dateien für das App-Fenster aus den Repositorys holen
pnpm og:capture     # OG-Bilder als Screenshot nach public/og-screenshots/
```

## Offene Punkte

- **Repository-Adresse**: in `src/config/site.config.ts` unter `repo` eintragen. Bis dahin zeigen alle GitHub-Links auf einen Platzhalter.
- **Betreiber**: Impressum und Datenschutz nennen die rocketbase.io software productions GmbH.

## Aufbau

| Pfad                                       | Inhalt                                               |
| ------------------------------------------ | ---------------------------------------------------- |
| `src/components/home/Home.astro`           | Startseite: Hero, Idee, Funktionen, Daten, Mitmachen |
| `src/i18n/home.ts`, `src/i18n/ui.ts`       | Texte auf Englisch und Deutsch                       |
| `src/components/visuals/AppWindow.astro`   | klickbares App-Fenster im Hero                       |
| `src/config/site.config.ts`                | Name, Beschreibung, Betreiber, Repository            |
| `src/styles/stellwerk.css`                 | Seitenkomponenten                                    |
| `src/styles/tokens/`, `src/styles/themes/` | Farben und Schriften                                 |
| `src/pages/og/[...slug].ts`                | generierte OG-Bilder, falls kein Screenshot da ist   |

Variablen stehen mit Kommentar in `.env.example`.
