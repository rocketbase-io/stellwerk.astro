---
title: Projekte auf einem Server
nav: Server und Container
description: Ein Projekt per SSH, in einem Container, einem Dev Container oder in WSL öffnen. Das Fenster bleibt bei dir, Claude arbeitet dort weiter, auch wenn du den Laptop zuklappst.
order: 3.5
---

Stellwerk öffnet auch Projekte, die auf einem Server, in einem Container oder in WSL liegen. Das Fenster bleibt auf deinem
Rechner. Dateien, Git, Sprachserver und Claude Code laufen dort, wo das Projekt liegt. Die Funktion ist **Beta** und
steckt in der Vorabversion.

![Ein Projekt in einem Container: das Schild am Projekt nennt den Rechner, die Claude-Session arbeitet dort](../../../assets/docs/de/remote-projects.png)

## Öffnen

Ein Klick auf **Projekt öffnen** in der Seitenleiste zeigt drei Wege. Dieselben Einträge stehen im Menü **Shell**.

- **Auf anderem Rechner** listet, was dein Rechner schon kennt: Ziele aus `~/.ssh/config`, laufende Docker-Container
  und unter Windows die WSL-Distributionen. Jedes andere SSH-Ziel tippst du ein, zum Beispiel `ich@server` oder
  `ich@server:2222`. Bei einem gewählten SSH-Ziel zeigt **Container auf diesem Rechner …** die Container, die dort laufen.
  Danach wählst du den Projektordner auf dem Server.
- **Im Dev Container** nimmt einen Ordner auf deinem Rechner mit einer `.devcontainer/devcontainer.json`, baut und startet
  den Container und öffnet das Projekt darin. Stellwerk ruft dafür die offizielle CLI auf, die du einmal installierst:
  `npm install -g @devcontainers/cli`.

Verlangt der Server ein Passwort, eine Passphrase oder die Bestätigung seines Schlüssels, öffnet Stellwerk ein Terminal
dafür und macht danach von selbst weiter. Am Projekt steht in der Seitenleiste, auf welchem Rechner es liegt und ob die
Verbindung steht.

## Was der Server braucht

| Nötig                        | Wofür                                                                |
| ---------------------------- | -------------------------------------------------------------------- |
| Linux                        | Ein Mac als Ziel geht noch nicht.                                    |
| Node.js ab 20                | Für Stellwerks Helfer. Fehlt es, bietet Stellwerk an, Node zu laden. |
| Claude Code, dort angemeldet | Claude läuft auf dem Server, nicht auf deinem Rechner.               |
| `python3`                    | Für Terminals, die einen Verbindungsabbruch überleben (siehe unten). |
| git                          | Für Branch-Anzeige, Git-Sicht und Markierungen im Editor.            |

Stellwerk legt einen Helfer von rund 1 MB nach `~/.stellwerk-server` und startet ihn über dieselbe SSH-Verbindung, über
`docker exec` oder `wsl.exe`. Einen eigenen Port öffnet es nicht. Löschst du den Ordner, ist alles weg, was Stellwerk
dort abgelegt hat. Das Nachladen von Node geht auf x64 und arm64 mit glibc, auf Alpine also nicht.

## Claude arbeitet weiter

Liegt auf dem Server `python3`, gehören die Terminals einem kleinen Prozess dort und hängen nicht an der Verbindung.
Klappst du den Laptop zu, fällt das WLAN aus oder beendest du Stellwerk, läuft die Claude-Session weiter. Sobald der Server
wieder erreichbar ist, hängt sich der Tab von selbst an und zeigt, was du verpasst hast.

Ohne `python3` endet das Terminal mit der Verbindung. Der Tab bleibt stehen und setzt seine Claude-Session nach dem
Verbinden fort.

Ein Terminal läuft auf dem Server, bis du den Tab schließt oder die Shell verlässt.

## Was dort läuft

- **Editor:** Dateibaum, Suche, Speichern mit Konfliktprüfung, lokaler Verlauf, Formatieren und die Sprachserver.
- **Git-Sicht** mit allen Aktionen.
- **Startprofile:** Der Dev-Server läuft auf dem Server. Seine Seite erreichst du über einen weitergeleiteten lokalen
  Port, mit derselben Nummer, wenn sie frei ist. Vorschau und Java-Debugger nutzen dieselbe Weiterleitung.
- **Zeiterfassung** aus den Sessions auf dem Server.
- **Dateien aus dem Finder** ziehst du wie gewohnt in den Dateibaum; Stellwerk überträgt sie.

## Was noch fehlt

Plugins arbeiten nur mit Ordnern auf deinem Rechner. Projekte auf einem Server bleiben außerhalb des Syncs zwischen
Geräten. Die Limits in der Seitenleiste kommen von Claude Code auf deinem Rechner. WSL ist gebaut, aber noch nicht unter
Windows erprobt.
