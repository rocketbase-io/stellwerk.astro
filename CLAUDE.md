# CLAUDE.md

Website für Stellwerk, das Open-Source-Terminal für Claude Code. Astro 7, Tailwind v4, TypeScript strict, pnpm, Node 24, statisch auf Netlify. Grundgerüst aus `tmbnch.astro` (timebench) und `campaignbench.astro`; Überblick und Befehle in `README.md`.

## Produkt und Quelle

- Die App lebt noch unter dem alten Namen **pitstop** in `/Users/marten/Development/github/pitstop` (Remote `phiaal/pitstop`). Das Repository zieht als `rocketbase-io/stellwerk` zu rocketbase um. Auf der Website heißt sie überall **Stellwerk**.
- Funktionen stehen in der README und `PLAN.md` dort. **Nur behaupten, was es gibt.** Getestet ist macOS mit Apple Silicon; Linux-Pakete (AppImage, deb, x64/arm64) gibt es seit Dezember 2026, bisher nur unter Ubuntu 24.04 gestartet. Windows ist vorbereitet, aber ungetestet.
- Stellwerk ist Open Source. Die Seite stellt Projekt und Idee vor und führt zu GitHub. Es gibt bewusst keine Warteliste, keinen Newsletter und keine Formulare.
- Die Adresse des Repositorys steht nur in `src/config/site.config.ts` (`repo`). Alle Links lesen sie von dort.
- Download-Links (DMG und Linux-Pakete der Vorabversion, Releases) stehen ebenfalls dort (`download`); der Download-Knopf oben stellt sich unter Linux per Skript auf das AppImage der Architektur um. GitHub-Sterne holt `src/lib/stars.ts` beim Build, Besucher fragen GitHub nie selbst; angezeigt erst ab `repo.showStarsFrom` (50). Aktuell hält sie ein täglicher Neubau (`.github/workflows/rebuild.yml`, Secret `NETLIFY_BUILD_HOOK`).

## Aufbau

- Zweisprachig: Englisch unter `/` (Standard), Deutsch unter `/de/`. Die Startseite ist `src/components/home/Home.astro` mit `lang`; `src/pages/index.astro` und `src/pages/de/index.astro` binden sie nur ein. Impressum, Datenschutz und 404 gibt es je einmal (Rechtstexte nur Deutsch, 404 Englisch mit deutscher Zeile).
- Texte: Startseite in `src/i18n/home.ts`, Navigation, Footer und Schalter in `src/i18n/ui.ts`. Jede Änderung in beiden Sprachen.
- Sprachwahl: Ein Kopfskript auf `/` schickt Browser, deren erste Sprache aus en/de Deutsch ist, nach `/de/`. Der Umschalter in der Navigation speichert die Wahl in `localStorage.lang`, die dann Vorrang hat. Beide Startseiten verweisen per `hreflang` aufeinander.
- Doku: Markdown in `src/content/docs/<en|de>/<seite>.md` (gleiche Dateinamen in beiden Sprachen, `order` im Frontmatter), Seitenvorlage `src/components/docs/DocsPage.astro`, Bilder je Sprache in `src/assets/docs/<en|de>/` (Aufnahmen aus der App per Dev-Hooks, 1440×860 bei doppelter Auflösung, Demo-Projekte stellwerk, commons-rest, rcktbs.astro und webshop). Menünamen wie in der App (`src/shared/locales/*/app.json` dort). OG-Bilder und `llms.txt` lesen die Doku selbst.
- Bei einer neuen Seite auch `src/pages/og/[...slug].ts` und `src/pages/llms.txt.ts` ergänzen, dann `pnpm og:capture <slug>`.
- Nutzungsstatistik (`/stats/`, `/de/stats/`, `src/components/stats/StatsPage.astro`, Texte `src/i18n/stats.ts`): die anonymen Zähler der App vom Sync-Dienst (`siteConfig.stats.url`, `/v1/stats/public`), beim Build geholt wie die Sterne (`src/lib/usage.ts`), Besucher fragen den Dienst nie selbst. Diagramme und Weltkarte sind SVG aus dem Build (`src/lib/worldmap.ts`, Ländergrenzen aus `world-atlas`), ohne Kartendienst; im Browser läuft nur der Hinweis beim Darüberfahren (`src/scripts/stats.ts`). Ohne Zahlen steht ein Satz statt der Diagramme. Plattformen tragen feste Farben, die Karte fünf Stufen von Gleisblau, je Theme eigene Werte in `src/styles/stats.css`. Die Länder stammen aus der Liste von DB-IP (CC BY 4.0): der Hinweis unter der Karte muss bleiben. Lokal mit Beispieldaten: `STATS_URL=http://127.0.0.1:8799 pnpm build`.
- Das App-Fenster im Hero ist klickbares HTML (`src/components/visuals/AppWindow.astro`), keine Aufnahme: Daten in `app-demo.ts` daneben, Verhalten in `src/scripts/app-window.ts`, Styles in `src/styles/app-window.css`. Alle Ansichten stehen fertig im HTML, das Skript blendet um. Das Diktat spielt einen Beispielsatz ab und greift nie auf das Mikrofon zu. Die Ausschnitte in den Funktionskarten stehen in `Home.astro`. Im Editor stehen unter den Beispieldateien echte Dateien aus stellwerk (`develop`) und commons-rest (`master`): `pnpm demo:sync` schreibt sie nach `demo-files.json`, `src/pages/demo/[file].astro` färbt sie beim Build ein, der Browser lädt sie erst beim Anklicken von der eigenen Domain. Projekte und Sessions sind dieselben wie in den Aufnahmen der Doku. Der Abschnitt „Datenbank, REST, Sync“ nutzt Ausschnitte der Aufnahmen aus `src/assets/home/<en|de>/`, je Theme eine.
- Styles: Tokens in `src/styles/tokens/primitives.css` und `src/styles/themes/stellwerk.css`, Seitenkomponenten in `src/styles/stellwerk.css`. Tailwind ist für Einzelfälle da.

## Gestaltung

Die CI liegt in `brand/` (Übersicht `brand/ci/index.html` und `stellwerk-ci.pdf`, Icons, Szene). Ihre Werte stehen für die Website oben in `src/styles/tokens/primitives.css`. Änderungen an Icons oder Szene erst in `brand/`, dann `pnpm scene:sync`; die erzeugten Dateien in `src/` und `public/` nicht von Hand ändern.

- Farben: Papier `#f4f9fc` als heller Grund, Nacht `#18203a` als dunkler, Tinte `#131b2d` für Text und Konturen, Schiefer `#27324a` für Flächen. Gleisblau `#3f79d6` ist die Primärfarbe für Buttons und Links, Himmel `#84d7f7` die Markenfarbe (Icon, Szene, Akzenttext auf dunklem Grund).
- Signalfarben nur für Status: Grün `#3ee06b` läuft / fertig, Gelb `#ffc531` Rückfrage wartet, Rot `#ff4b4b` Fehler / blockiert, Aus `#3a4866`. Auf hellem Grund die dunklen Töne `#12924a`, `#a86a00`, `#d92d2d`. Nie als Dekoration oder für Buttons.
- Linienfarben für Projekte: Violett, Pink, Türkis, Koralle, Indigo, Silber.
- Schriften: Barlow Semi Condensed 700 für Überschriften und die Wortmarke, 600 in Versalien für Rubriken (`.eyebrow`); Inter für Text; JetBrains Mono für Code und alles aus dem Terminal.
- Hell und dunkel. Ohne Wahl gilt die Systemeinstellung, der Schalter speichert in `localStorage.theme`. App-Fenster und Ausschnitte folgen dem Seiten-Theme (die App bekommt ein helles Theme); nur der Shell-Kasten trägt `.theme-dark` und bleibt dunkel.
- Die App gibt es derzeit nur im Stil IDE (Grau wie IntelliJ, hell und dunkel); „wartet“ ist dort gelb wie in der CI. App-Fenster und Kartenausschnitt übernehmen Flächen und die 16 Projektfarben der App (`theme.css` und `shared/project.ts` dort), nicht die CI-Flächen der Website.
- Wortmarke klein: „stellwerk“ (Logo, Footer, OG-Bilder); im Fließtext „Stellwerk“.
- Icons kommen aus `brand/logo/` per `pnpm scene:sync`: `favicon.svg` (alle Lampen) als Favicon und Bildmarke in Navigation und Footer, das reduzierte Icon für PWA-Icons, `logo-tracks.svg` für die Ladeanzeige, `favicon-green|yellow|red.svg` als Status (404 nutzt Rot).
- Szene: Gleisfarben und Grund je Theme über Tokens (`--scene-*`), die CSS-Regeln am Ende von `stellwerk.css` überschreiben die Farben aus dem SVG. Scheinwerfer setzt `Scene.astro` zur Laufzeit an Loks und Straßenfahrzeuge (Stirnseite aus der Sprite-Kontur), sichtbar nur dunkel.
- Leuchteffekte sparsam: kein Glow um Text und Buttons, kein Raster im Hintergrund.
- Bildsprache Stellwerk/Bahn (Signal, Gleis, Fahrdienstleiter) sparsam einsetzen; sie erklärt die Idee, sie ersetzt keine Funktion.
- Bei 375 px darf die Seite nicht horizontal scrollen. Das App-Fenster zeigt mobil zuerst die Seitenleiste; ein Tab oder Symbol öffnet den Inhalt, der Pfeil oben links führt zurück.

## Texte

Englisch und Deutsch, jeweils Du-Ansprache (englisch „you“), Rechtstexte deutsch in Sie-Form. Konkrete Beispiele statt Superlativen. Den Namen Stellwerk nicht übersetzen; die englische Seite erklärt ihn einmal als „railway signal box“.

## Datenschutz

Die Seite setzt keine Cookies. Im localStorage liegen nur `theme` und `lang`, beides in der Datenschutzerklärung beschrieben. Plausible zählt cookielos, sobald `PUBLIC_PLAUSIBLE_SCRIPT_ID` gesetzt ist. Wer einen Dienst ergänzt, ergänzt im selben Commit `src/pages/datenschutz.astro`.
