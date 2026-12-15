# Stellwerk – Erscheinungsbild

Farben, Schrift, Icons und die animierte Szene. Die Website holt sich Icons und Szene mit `pnpm scene:sync` von hier; was dort erzeugt wird, nicht von Hand ändern.

| Ordner   | Inhalt                                                                                          |
| -------- | ----------------------------------------------------------------------------------------------- |
| `ci/`    | Übersicht als Seite (`index.html`), PDF und Bild, dazu die Schriften für die Übersicht          |
| `logo/`  | App-Icon voll und reduziert, Wortbild mit zwei und drei Gleisen, Favicons samt Status-Varianten |
| `scene/` | die Szene: `stellwerk.svg`, `stellwerk.css`, Fahrzeuge und Bäume als WebP in `sprites/`         |

`ci/index.html` und `scene/index.html` lassen sich direkt im Browser öffnen.

## Farben

**Grundfarben.** Tinte `#131b2d` für Text und Konturen, Nacht `#18203a` als dunkler Grund, Schiefer `#27324a` für Flächen und Tabs. Gleisblau `#3f79d6` ist die Primärfarbe für Links und Buttons, Himmel `#84d7f7` die Markenfarbe für Icon und Illustration. Stahl hell `#d2f0f6` für Schienen und helle Flächen, Papier `#f4f9fc` als heller Grund.

**Signalfarben**, nur für Status: Grün `#3ee06b` läuft oder ist fertig, Gelb `#ffc531` heißt Rückfrage wartet, Rot `#ff4b4b` Fehler oder blockiert, Aus `#3a4866` inaktiv. Für Text und kleine Zeichen auf hellem Grund gelten die dunkleren Töne `#12924a`, `#a86a00` und `#d92d2d`.

**Linienfarben** unterscheiden Projekte: Violett `#9b5de5`, Pink `#f0509b`, Türkis `#14b8a6`, Koralle `#ff7a3d`, Indigo `#5b6cf0`, Silber `#b8c4d4`.

## Schrift

- **Barlow Semi Condensed**: 700 für Überschriften und die Wortmarke, 600 in Versalien für Rubriken und Schilder. Sie ist an Verkehrsschilder angelehnt und der DIN verwandt.
- **Inter**: 400 und 600 für Oberfläche und Fließtext.
- **JetBrains Mono**: 400 für Code und Konsole.

Alle drei stehen unter der SIL Open Font License 1.1. Die Dateien in `ci/` stammen aus den Fontsource-Paketen.
