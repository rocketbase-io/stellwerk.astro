---
title: Loslegen
description: Stellwerk installieren, ein Projekt öffnen und die erste Claude-Session starten.
order: 2
---

## Was du brauchst

- Einen Mac mit Apple Silicon
- [Claude Code](https://docs.claude.com/de/docs/claude-code), angemeldet

Claude Code musst du nicht extra einrichten. Stellwerk liest, was Claude ohnehin lokal speichert.

## Installieren

**Vorabversion.** Unter den [GitHub-Releases](https://github.com/rocketbase-io/stellwerk/releases) liegt eine DMG
aus dem Entwicklungszweig, von Apple signiert und notarisiert. Öffne sie und zieh Stellwerk in den Ordner Programme.
Ab dann aktualisiert es sich selbst.

**Aus dem Quellcode.** Dafür brauchst du Node.js 24 oder neuer und pnpm.

```sh
git clone https://github.com/rocketbase-io/stellwerk.git
cd stellwerk
pnpm install       # baut auch node-pty für Electron
pnpm install:app   # prüft, baut und legt stellwerk.app nach /Applications
```

Neue Versionen holst du mit `git pull` und noch einmal `pnpm install:app`. Läuft Stellwerk dabei, wird es nach
`⌘Q` ersetzt und startet neu.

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
