---
title: Sync zwischen Geräten
nav: Sync
description: Dieselben Projekte und Einstellungen auf allen deinen Macs, dazu Claude-Sessions, die du am anderen fortsetzt. Verschlüsselt und ohne Konto.
order: 8.5
---

Mit dem Sync haben alle deine Macs dieselben Projekte und Einstellungen. Außerdem setzt du deine Arbeit am anderen Rechner
fort, mit den Tabs und Claude-Sessions, die dort offen waren. Der Sync ist **Beta** und aus, bis du ihn einrichtest.

![Sync zwischen Geräten mit dem Knopf „Hier weitermachen“](../../../assets/docs/de/sync.png)

## Einrichten

1. Öffne am ersten Mac **Shell › Sync zwischen Geräten…** und schalte den Sync ein.
2. Lass dir den **Sync-Code** zeigen und kopiere ihn.
3. Öffne am anderen Mac dieselbe Ansicht, füge den Code ein und tritt bei.

Projekte ordnet Stellwerk über ihren Ordner zu, sonst über ihr Git-Repository. Passt beides nicht, wählst du den Ordner.

Der Sync-Code ist der Schlüssel zu allem. Wer ihn hat, kann deine abgeglichenen Daten lesen. Bewahr ihn deshalb im
Passwortmanager auf.

## Hier weitermachen

Aktiv ist immer ein Mac. Am anderen zeigt Stellwerk, wo du gerade arbeitest. **Hier weitermachen** öffnet die Tabs und
setzt ihre Claude-Sessions fort. Läuft in einem Terminal an diesem Mac noch etwas, bleibt der Tab, wie er ist.

Dein Code kommt nicht mit. Committe und pushe vor dem Wechsel, damit Claude am anderen Mac denselben Stand findet.

## Was mitkommt

| Dabei                                                         | Nicht dabei                                   |
| ------------------------------------------------------------- | --------------------------------------------- |
| Projekte mit Farbe, Symbol und Untergruppen                   | Dateien und Commits                           |
| Startprofile mit ihren Umgebungsvariablen                     | Terminal-Ausgabe und laufende Programme       |
| Einstellungen                                                 | Passwörter, Anmeldungen, installierte Plugins |
| offene Tabs und Claude-Sessions des Macs, an dem du arbeitest | Zeiten                                        |

Stellwerk verschlüsselt alles auf deinem Mac. Der Dienst sieht nur Größe und Zeitpunkt und löscht ein Postfach, das 180 Tage
niemand benutzt hat. Die Claude-Sessions darin gehen schon nach 45 Tagen. Über **Sync beenden…** löschst du auf Wunsch
sofort alles, was beim Dienst liegt.

## Eigener Dienst

Der Dienst ist Open Source und klein: ein Programm mit einer SQLite-Datei. Auf einem Server mit Domain startet ihn die
`compose.yaml` aus dem Repository, HTTPS inklusive:

```sh
SYNC_DOMAIN=sync.example.com docker compose up -d
```

Trag seine Adresse beim Einrichten am ersten Mac als Dienst ein. Der Sync-Code enthält sie schon, die anderen Macs brauchen
also nur den Code. Alle Optionen stehen in der
[README des Dienstes](https://github.com/rocketbase-io/stellwerk/tree/develop/services/sync).
