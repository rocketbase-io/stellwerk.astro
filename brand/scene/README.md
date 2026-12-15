# Stellwerk-Szene

- `index.html`: Demo, Szene auf 100vw x 100vh mit fahrenden Zügen, Autos und schaltenden Signalen.
- `stellwerk.svg`: die Szene. Gleise, Weichen, Straßen, Signale, Prellböcke und Gebäude sind Vektoren, die Fahrzeuge und Bäume sind als WebP aus `sprites/` eingebunden.
- `stellwerk.css`: Animationen und Signalzustände.

## Einbau

1. SVG inline ins HTML setzen (als `<img>` laden Browser die verlinkten Sprites nicht).
2. `sprites/` so ablegen, dass der relative Pfad `sprites/…` stimmt, oder die `href`-Präfixe im SVG anpassen.
3. `stellwerk.css` einbinden. Ohne CSS ist die Szene statisch.

Der Hintergrund ist transparent, die Farbe kommt von der Seite (Vorlage: `#84d7f7`).

## Struktur im SVG

- Linienfarben: `violet`, `coral`, `indigo`, `teal`, `pink`, `graphite`, `silver`.
- `g.train.main#train-<farbe>`: Zug auf dem Hauptgleis, fährt per CSS aus und wieder ein. `--exit`, `--enter`, `--dur`, `--delay` stehen inline.
- `g.train.parked#parked-<farbe>-<gleis>`: abgestellte Garnitur auf einem Nebengleis. Mit Klasse `shunt` rangiert sie um `--d` Einheiten vor und zurück.
- `g.car`: Straßenfahrzeug, fährt in Dauerschleife.
- `g.signal#signal-<n>`: Signal mit drei Lampen. Welche leuchtet, bestimmt die Klasse `is-green`, `is-yellow` oder `is-red`. Gelb blinkt immer. `data-line` nennt die Farbe des Gleises.
  - `.auto`: Signale am Hauptgleis. Sie schalten passend zum Zug ihrer Farbe: Rot, solange der Zug davor wartet, Gelb und Grün kurz vor der Abfahrt, Rot, während er vorbeifährt. Streckensignale zeigen Grün, Gelb kurz vor dem Zug und Rot, solange er sie passiert.
  - `.shunting`: Signale rangierender Garnituren. Rot in Ruhe, Gelb und Grün während der Fahrt.
  - `.cycle`: Signale stehender Garnituren. Sie laufen in der Demo durch einen langsamen Statuswechsel.
  - `.fixed`: Signale an den Bahnübergängen, dauerhaft Rot.
- `g.building#leitstelle`, `#werkstatt`, `#pruefstand`: die drei Gebäude.

## Signale aus der App steuern

Klassen `auto`, `shunting` bzw. `cycle` entfernen, dann gilt nur noch der gesetzte Zustand:

```js
const s = document.querySelector('#signal-12')
s.classList.remove('auto', 'cycle', 'shunting', 'is-green', 'is-yellow', 'is-red')
s.classList.add('is-yellow')
```

## Ruhige Zone

Unten links (etwa x 150 bis 2100, y ab 1540 im viewBox 4800 x 2400) stehen keine Züge, Signale oder Gebäude. Dort liegt auf der Website die Überschrift.
