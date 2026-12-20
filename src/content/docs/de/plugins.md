---
title: Plugins
description: Ansichten, Befehle, Themes und Sprachserver ergänzen, sehen, was ein Plugin darf, und eigene schreiben.
order: 8
---

Plugins ergänzen Stellwerk um **Ansichten**, **Befehle**, **Einträge in der Statusleiste**, **Themes** und
**Sprachserver**, ohne die App zu ändern. Vier sind dabei:

- **GitHub** zeigt die GitHub Actions eines Projekts: Läufe, Jobs und Logs, mit erneut starten und abbrechen. Es
  nutzt die Anmeldung des Programms `gh`.
- **Ressourcen** zeigt Arbeitsspeicher und CPU je Tab, samt allem, was darin läuft.
- **Datenbank** öffnet PostgreSQL, MySQL, MariaDB und SQLite.
- **REST** sendet Anfragen an deine API und prüft die Antworten.

Datenbank und REST sind anfangs aus. Einschalten kannst du sie unter **Plugins › Plugins verwalten …**, danach stehen
sie als Symbol unter dem Projektnamen.

## Datenbank

Stellwerk sucht Verbindungen im Projekt: in der Spring-Konfiguration, in `.env`, in `docker-compose` und als
SQLite-Dateien. Nimm einen Vorschlag oder trag eine Verbindung selbst ein. Sie gehört zum Projekt, ihr Passwort landet im
Schlüsselbund von macOS.

![Die Datenbank-Ansicht mit den Tabellen eines Shops und den Zeilen der Tabelle orders](../../../assets/docs/de/database.png)

- Ein Klick auf eine Tabelle zeigt Zeilen und Struktur. Das Feld **WHERE** filtert.
- `⌥⌘N` öffnet eine Konsole. `⌘↩` führt die Anweisung am Cursor aus, `⇧⌘↩` alle.
- In Tabellen mit Primärschlüssel kannst du Zeilen bearbeiten, anlegen und löschen. Stellwerk sammelt die Änderungen,
  zeigt dir das SQL und führt es in einer Transaktion aus.
- Das **ER-Diagramm** zeichnet die Tabellen eines Schemas mit ihren Beziehungen und exportiert sie als PNG, SVG oder PDF.

Markierst du eine Verbindung als **nur lesen**, lehnt schon die Datenbank Änderungen ab. Bei einer als **produktiv**
markierten fragt Stellwerk vor jeder Änderung. SSH-Tunnel fehlen noch.

## REST

Anfragen sind Dateien in deinem Projekt, im Format von [Bruno](https://www.usebruno.com): ein Ordner mit einer `bruno.json`,
darin je Anfrage eine `.bru`-Datei. Du kannst sie committen, im Review ansehen und genauso in Bruno öffnen.

![Die REST-Ansicht mit einer GET-Anfrage, ihren Parametern und der JSON-Antwort](../../../assets/docs/de/rest.png)

- **Umgebungen** enthalten Variablen wie `{{baseUrl}}`. Geheime Werte liegen im Schlüsselbund, in der Datei steht nur ihr
  Name.
- **OpenAPI einlesen** legt Anfragen aus einer Beschreibung an. Ein eingefügter `curl`-Befehl wird zur Anfrage, und jede
  Anfrage lässt sich als `curl` kopieren.
- **Prüfungen** vergleichen die Antwort, etwa `res.status` mit `eq 200`. Auch ein ganzer Ordner läuft nacheinander durch.

Skripte in `.bru`-Dateien führt Stellwerk nicht aus und lässt sie unverändert.

## Installieren und verwalten

**Plugins › Plugins verwalten …** listet alle Plugins mit Zustand, Rechten und Einstellungen. Dort kannst du:

- ein Plugin von GitHub mit `owner/repo` installieren, aus dem neuesten Release;
- eines aus einem Ordner laden (**Plugins › Aus Ordner laden …**), praktisch, während du es schreibst;
- Plugins ein- und ausschalten, aktualisieren, neu laden oder entfernen;
- das Log eines Plugins lesen.

Die Ansichten eines Plugins erscheinen als Symbol unter dem Projektnamen oder unten in der Seitenleiste. Seine Befehle stehen in der Befehlspalette, seine Themes unter **Darstellung › Stil**.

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
