---
title: Loslegen
description: Stellwerk installieren, ein Projekt öffnen und die erste Claude-Session starten.
order: 2
---

## Was du brauchst

- Einen Mac mit Apple Silicon oder Linux auf x64 oder arm64
- [Claude Code](https://docs.claude.com/de/docs/claude-code), angemeldet

Claude Code musst du nicht extra einrichten. Stellwerk liest, was Claude ohnehin lokal speichert.

## Installieren

**Vorabversion.** [DMG laden](https://github.com/rocketbase-io/stellwerk/releases/download/develop-latest/stellwerk-develop-macos-arm64.dmg),
öffnen und Stellwerk in den Programme-Ordner ziehen. Sie entsteht aus dem Zweig `develop` und ist signiert und von
Apple notarisiert. Alle Versionen stehen unter den [GitHub-Releases](https://github.com/rocketbase-io/stellwerk/releases).

**Linux.** Dieselbe Vorabversion gibt es als AppImage und als `.deb`, jeweils für x64 und arm64. Die Pakete sind neu
und liefen bisher unter Ubuntu 24.04.

- **AppImage** ([x64](https://github.com/rocketbase-io/stellwerk/releases/download/develop-latest/stellwerk-develop-linux-x64.AppImage),
  [arm64](https://github.com/rocketbase-io/stellwerk/releases/download/develop-latest/stellwerk-develop-linux-arm64.AppImage)): mit
  `chmod +x stellwerk-develop-linux-x64.AppImage` ausführbar machen und starten. Es aktualisiert sich selbst wie die
  Mac-App. Ubuntu 24.04 braucht dafür `libfuse2t64`.
- **`.deb`** ([x64](https://github.com/rocketbase-io/stellwerk/releases/download/develop-latest/stellwerk-develop-linux-x64.deb), [arm64](https://github.com/rocketbase-io/stellwerk/releases/download/develop-latest/stellwerk-develop-linux-arm64.deb)):
  `sudo apt install ./stellwerk-develop-linux-x64.deb`. Sie aktualisiert sich nicht selbst; installier dafür die
  neue.

Das Diktat gibt es nur auf dem Mac. Gespeicherte Passwörter für Plugins und den Sync-Schlüssel legt Stellwerk nur mit
GNOME Keyring oder KWallet ab.

**Aus dem Quellcode.** Dafür brauchst du Node.js 24 und pnpm.

```sh
git clone https://github.com/rocketbase-io/stellwerk.git
cd stellwerk
pnpm install       # baut auch node-pty für Electron
pnpm install:app   # prüft, baut und legt stellwerk.app nach /Applications
```

Neue Versionen holst du mit `git pull` und noch einmal `pnpm install:app`. Läuft Stellwerk dabei, wird es nach
`⌘Q` ersetzt und startet neu.

## Updates

Die App aus den Releases schaut auf GitHub nach neuen Versionen und lädt sie im Hintergrund. Eingespielt werden sie
beim nächsten Beenden oder sofort, wenn du auf den Hinweis klickst und bestätigst. Tabs und Claude-Sessions kommen
nach dem Neustart wieder.

Im Menü **stellwerk**:

- **Update-Kanal**: **Stabil** bekommt die Releases von `main`, **Vorab (develop)** jede Vorabversion.
- **Nach Updates suchen…** prüft sofort.
- **Updates automatisch laden**: Abgeschaltet fragt Stellwerk GitHub gar nicht mehr.

Eine selbst gebaute App bekommt keine Updates; die holst du wie oben mit `git pull`.

## Erster Start

Stellwerk fragt, ob du es dunkel oder hell möchtest. Umstellen kannst du später unter **Darstellung ›
Erscheinungsbild**.

![Der Dialog beim ersten Start mit der Wahl zwischen dunkel und hell](../../../assets/docs/de/first-start.png)

## Dein erstes Projekt

1. Klick oben in der Seitenleiste auf **Projekt öffnen** (`⌘⇧T`) und wähl einen Projektordner.
2. Stellwerk öffnet einen Tab in diesem Ordner. Starte `claude` wie gewohnt.
3. Weitere Tabs im selben Projekt öffnest du mit dem **+** neben dem Projektnamen.

Der Tab zeigt jetzt Session-Name, Branch und Kontextgröße. Während Claude arbeitet, leuchtet der Punkt neben dem
Tab; braucht Claude eine Freigabe oder hat eine Frage, steht das im Tab, und eine kleine Benachrichtigung erscheint.

## Umstieg von pitstop

Stellwerk hieß früher pitstop. Beim ersten Start übernimmt Stellwerk Gruppen, Tabs, Zeiten und Einstellungen von
pitstop und trägt Statusline und Gruppen-Hook neu in Claudes `settings.json` ein. pitstop vorher beenden (`⌘Q`)
und danach löschen, sonst trägt es seine eigenen Einträge wieder ein.
