---
title: Plugins
description: Ansichten, Befehle, Themes und Sprachserver ergänzen, sehen, was ein Plugin darf, und eigene schreiben.
order: 8
---

Plugins ergänzen Stellwerk um **Ansichten**, **Befehle**, **Einträge in der Statusleiste**, **Themes** und
**Sprachserver**, ohne die App zu ändern. Drei sind dabei:

- **GitHub** zeigt die GitHub Actions eines Projekts: Läufe, Jobs und Logs, mit erneut starten und abbrechen. Es
  nutzt die Anmeldung des Programms `gh`.
- **Ressourcen** zeigt Arbeitsspeicher und CPU je Tab, samt allem, was darin läuft.
- **Datenbank** öffnet PostgreSQL-, MySQL/MariaDB- und SQLite-Datenbanken eines Projekts: Schemas und Tabellen als
  Baum, Tabellendaten in einem Raster und eine Konsole für SQL. Verbindungen, die es im Projekt findet
  (Spring-Konfiguration, `.env`, `docker-compose`, SQLite-Dateien), schlägt es vor, Passwörter liegen im
  macOS-Schlüsselbund. Zeilen einer Tabelle mit Primärschlüssel lassen sich bearbeiten; Stellwerk speichert alle
  Änderungen in einer Transaktion. Eine Verbindung lässt sich auf Nur-Lesen stellen. Das Plugin ist anfangs aus:
  einschalten unter **Plugins › Plugins verwalten …**.

## Installieren und verwalten

**Plugins › Plugins verwalten …** listet alle Plugins mit Zustand, Rechten und Einstellungen. Dort kannst du:

- ein Plugin von GitHub mit `owner/repo` installieren, aus dem neuesten Release;
- eines aus einem Ordner laden (**Plugins › Aus Ordner laden …**), praktisch, während du es schreibst;
- Plugins ein- und ausschalten, aktualisieren, neu laden oder entfernen;
- das Log eines Plugins lesen.

Die Ansichten eines Plugins erscheinen im Umschalter eines Projekts (neben Terminal, Editor und Git) oder in der
Seitenleiste. Seine Befehle stehen in der Befehlspalette, seine Themes unter **Darstellung › Stil**.

## Rechte

Bevor ein Plugin eingeschaltet wird, siehst du, was es verlangt:

| Recht                  | Das Plugin darf                                            |
| ---------------------- | ---------------------------------------------------------- |
| Projekte lesen         | Name, Ordner, Branch und Git-Remotes deiner Projekte lesen |
| Tabs lesen             | Namen, Ordner und Status deiner Tabs lesen                 |
| Terminals öffnen       | Terminals öffnen und darin Befehle ausführen               |
| Zugangsdaten speichern | Tokens verschlüsselt im macOS-Schlüsselbund ablegen        |
| Ein Programm ausführen | genau dieses eine Programm starten, etwa `gh`              |

Verlangt eine neue Version mehr, bleibt das Plugin aus, bis du erneut zustimmst.

Terminal-Ein- und -Ausgabe, Claudes Transcripts und Einstellungen und der Text, den Stellwerk den Claude-Sessions
gibt, sieht ein Plugin nie. Ein Plugin mit Code läuft trotzdem mit **deinen Benutzerrechten**, wie eine Erweiterung
in VS Code. Die Rechte begrenzen, was es von Stellwerk verlangen kann, nicht, was sein Code auf deinem Mac tun kann.
Installiere nur Plugins, denen du vertraust. Themes und Sprachserver enthalten keinen Code.

## Sprachserver aus Plugins

Ein Plugin kann einen Sprachserver für eine Sprache ergänzen, die Stellwerk noch nicht kennt, etwa eine eigene DSL
im Unternehmen. Das Plugin nennt nur ein Programm, das auf deinem Mac installiert ist. Stellwerk startet es, sobald
du dafür **Ein Programm ausführen** erlaubst, und behandelt es wie einen eingebauten Server, mit Vervollständigung,
Navigation und Eintrag in der Statuszeile.

## Selbst schreiben

Ein Plugin ist ein Ordner mit einem Manifest, `stellwerk.plugin.json`, und, wenn es Code braucht, einem
JavaScript-Modul. **Writing plugins** im Repository beschreibt Manifest, Ansichten, Befehle, Einstellungen, Themes
und Sprachserver mit Beispielen (Englisch):
[docs/plugins.md auf GitHub](https://github.com/rocketbase-io/stellwerk/blob/main/docs/plugins.md).
