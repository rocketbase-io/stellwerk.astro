# CLAUDE.md

Website für Stellwerk, das Open-Source-Terminal für Claude Code. Astro 7, Tailwind v4, TypeScript strict, pnpm, Node 24, statisch auf Netlify. Grundgerüst aus `tmbnch.astro` (timebench) und `campaignbench.astro`; Überblick und Befehle in `README.md`.

## Produkt und Quelle

- Die App lebt noch unter dem alten Namen **pitstop** in `/Users/marten/Development/github/pitstop` (Remote `phiaal/pitstop`). Das Repository zieht als `rocketbase-io/stellwerk` zu rocketbase um. Auf der Website heißt sie überall **Stellwerk**.
- Funktionen stehen in der README und `PLAN.md` dort. **Nur behaupten, was es gibt.** Getestet ist nur macOS mit Apple Silicon; Linux und Windows sind vorbereitet, aber ungetestet.
- Stellwerk ist Open Source. Die Seite stellt Projekt und Idee vor und führt zu GitHub. Es gibt bewusst keine Warteliste, keinen Newsletter und keine Formulare.
- Die Adresse des Repositorys steht nur in `src/config/site.config.ts` (`repo`). Alle Links lesen sie von dort.

## Aufbau

- Zweisprachig: Englisch unter `/` (Standard), Deutsch unter `/de/`. Die Startseite ist `src/components/home/Home.astro` mit `lang`; `src/pages/index.astro` und `src/pages/de/index.astro` binden sie nur ein. Impressum, Datenschutz und 404 gibt es je einmal (Rechtstexte nur Deutsch, 404 Englisch mit deutscher Zeile).
- Texte: Startseite in `src/i18n/home.ts`, Navigation, Footer und Schalter in `src/i18n/ui.ts`. Jede Änderung in beiden Sprachen.
- Sprachwahl: Ein Kopfskript auf `/` schickt Browser, deren erste Sprache aus en/de Deutsch ist, nach `/de/`. Der Umschalter in der Navigation speichert die Wahl in `localStorage.lang`, die dann Vorrang hat. Beide Startseiten verweisen per `hreflang` aufeinander.
- Bei einer neuen Seite auch `src/pages/og/[...slug].ts` und `src/pages/llms.txt.ts` ergänzen, dann `pnpm og:capture <slug>`.
- Das App-Fenster im Hero ist HTML (`src/components/visuals/AppWindow.astro`), keine Aufnahme. Die Ausschnitte in den Funktionskarten stehen in `Home.astro`. Beispieldaten aus den Demo-Screenshots der App (Projekt „webshop“).
- Styles: Tokens in `src/styles/tokens/primitives.css` und `src/styles/themes/stellwerk.css`, Seitenkomponenten in `src/styles/stellwerk.css`. Tailwind ist für Einzelfälle da.

## Gestaltung

- Hell und dunkel. Dunkel nimmt die Farben aus der `theme.css` der App, hell ist eine eigene Palette (beide in `primitives.css`). Ohne Wahl gilt die Systemeinstellung, der Schalter speichert in `localStorage.theme`. Ausschnitte der App tragen `.theme-dark` und bleiben immer dunkel, weil es die App nur dunkel gibt.
- Leuchteffekte sparsam: kein Glow um Text und Buttons, kein Raster im Hintergrund.
- Die Signalfarben haben feste Bedeutung: Grün = arbeitet / fertig, Blau = wartet auf dich, Rot = Konflikt, Bernstein = Warnung. Primäraktionen sind Signalgrün.
- Schriften: Space Grotesk für Text und Überschriften, JetBrains Mono für alles, was aus dem Terminal kommt.
- Bildsprache Stellwerk/Bahn (Signal, Gleis, Fahrdienstleiter) sparsam einsetzen; sie erklärt die Idee, sie ersetzt keine Funktion.
- Bei 375 px darf die Seite nicht horizontal scrollen. Das App-Fenster zeigt mobil nur die Seitenleiste.

## Texte

Englisch und Deutsch, jeweils Du-Ansprache (englisch „you“), Rechtstexte deutsch in Sie-Form. Konkrete Beispiele statt Superlativen. Den Namen Stellwerk nicht übersetzen; die englische Seite erklärt ihn einmal als „railway signal box“.

## Datenschutz

Die Seite setzt keine Cookies. Im localStorage liegen nur `theme` und `lang`, beides in der Datenschutzerklärung beschrieben. Plausible zählt cookielos, sobald `PUBLIC_PLAUSIBLE_SCRIPT_ID` gesetzt ist. Wer einen Dienst ergänzt, ergänzt im selben Commit `src/pages/datenschutz.astro`.
