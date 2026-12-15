# CLAUDE.md

Website für Stellwerk, das Open-Source-Terminal für Claude Code. Astro 7, Tailwind v4, TypeScript strict, pnpm, Node 24, statisch auf Netlify. Grundgerüst aus `tmbnch.astro` (timebench) und `campaignbench.astro`; Überblick und Befehle in `README.md`.

## Produkt und Quelle

- Die App lebt noch unter dem alten Namen **pitstop** in `/Users/marten/Development/github/pitstop` (Remote `phiaal/pitstop`). Das Repository zieht als `rocketbase-io/stellwerk` zu rocketbase um. Auf der Website heißt sie überall **Stellwerk**.
- Funktionen stehen in der README und `PLAN.md` dort. **Nur behaupten, was es gibt.** Getestet ist nur macOS mit Apple Silicon; Linux und Windows sind vorbereitet, aber ungetestet.
- Stellwerk ist Open Source. Die Seite stellt Projekt und Idee vor und führt zu GitHub. Es gibt bewusst keine Warteliste, keinen Newsletter und keine Formulare.
- Die Adresse des Repositorys steht nur in `src/config/site.config.ts` (`repo`). Alle Links lesen sie von dort.

## Aufbau

- Eine Startseite (`src/pages/index.astro`) plus Impressum, Datenschutz und 404, alle über `src/layouts/SiteLayout.astro`.
- Navigation und Footer kommen aus `src/data/navigation.ts`.
- Bei einer neuen Seite auch `src/pages/og/[...slug].ts` und `src/pages/llms.txt.ts` ergänzen, dann `pnpm og:capture <slug>`.
- Das App-Fenster im Hero ist HTML (`src/components/visuals/AppWindow.astro`), keine Aufnahme. Die Ausschnitte in den Funktionskarten stehen direkt in `index.astro`. Beispieldaten aus den Demo-Screenshots der App (Projekt „webshop“).
- Styles: Tokens in `src/styles/tokens/primitives.css` und `src/styles/themes/stellwerk.css`, Seitenkomponenten in `src/styles/stellwerk.css`. Tailwind ist für Einzelfälle da.

## Gestaltung

- Dunkel wie die App, Farben aus deren `theme.css`. Die Signalfarben haben feste Bedeutung: Grün = arbeitet / fertig, Blau = wartet auf dich, Rot = Konflikt, Bernstein = Warnung. Primäraktionen sind Signalgrün.
- Schriften: Space Grotesk für Text und Überschriften, JetBrains Mono für alles, was aus dem Terminal kommt.
- Bildsprache Stellwerk/Bahn (Signal, Gleis, Fahrdienstleiter) sparsam einsetzen; sie erklärt die Idee, sie ersetzt keine Funktion.
- Bei 375 px darf die Seite nicht horizontal scrollen. Das App-Fenster zeigt mobil nur die Seitenleiste.

## Texte

Deutsch, Du-Ansprache, Rechtstexte in Sie-Form. Konkrete Beispiele statt Superlativen.

## Datenschutz

Die Seite setzt keine Cookies. Plausible zählt cookielos, sobald `PUBLIC_PLAUSIBLE_SCRIPT_ID` gesetzt ist. Wer einen Dienst ergänzt, ergänzt im selben Commit `src/pages/datenschutz.astro`.
