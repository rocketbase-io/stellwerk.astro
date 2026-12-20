---
title: Zeiterfassung
description: Arbeitsblöcke aus deinen Claude-Sessions, je Projekt und über alle Projekte.
order: 6
---

Stellwerk macht aus deinen Claude-Sessions **Arbeitsblöcke** in einem Wochenkalender. Ein Block endet nach einer
Pause von 15 Minuten oder mehr. Es zählen nur Sessions in Stellwerk-Tabs.

![Der Wochenkalender mit den Arbeitsblöcken von vier Projekten](../../../assets/docs/de/times.png)

## Je Projekt und gesamt

- Die Stoppuhr und das Diagramm unter dem Projektnamen öffnen seine Zeiten und seinen Report. `⌘⇧E` zeigt, was du
  zuletzt offen hattest.
- **Zeiterfassung** unten in der Seitenleiste (`⌘⇧U`) zeigt alle Projekte zusammen.

## Titel und Beschreibungen

Für jeden abgeschlossenen Block lässt Stellwerk Claude einen Titel und eine kurze Beschreibung schreiben
(`claude -p --model haiku`, ohne Tools und ohne gespeicherte Session). Lange Blöcke kann Claude in bis zu vier
Aufträge teilen. Jeden Text kannst du von Hand ändern.

Schaltest du das im Menü **Shell** ab, baut Stellwerk die Texte aus deinen Prompts und Commits.

## Eigene Einträge

Zieh im Kalender mit der Maus auf, um einen eigenen Eintrag anzulegen. Eigene Einträge und Änderungen liegen in den
App-Daten von Stellwerk (`time/time.json`).

## Report

Der Report zeigt den Verlauf eines Zeitraums, die Themen, an denen du gearbeitet hast, und deinen Rhythmus über den Tag.
