---
title: Git
description: Die Git-Sicht für Commits, Branches und Worktrees, dazu Blame, Dateiverlauf und lokaler Verlauf im Editor.
order: 5
---

## Git-Sicht

`⌘⇧G` zeigt Änderungen, Commits, Branches und Worktrees eines Projekts. Stagen, committen, pushen, pullen und mergen
gehen per Klick.

![Die Git-Sicht mit Arbeitsordnern, Branches und Änderungen](../../../assets/docs/classic-dark-git.png)

Alles, was Arbeit kosten könnte, etwa Änderungen verwerfen oder einen Branch löschen, fragt vorher nach, und noch
einmal, wenn in dem Ordner gerade eine Claude-Session arbeitet. `--force` und `reset --hard` gibt es in Stellwerk nicht.

## Git im Editor

Der Rand des Editors markiert neue, geänderte und gelöschte Zeilen. Das Kontextmenü des Editors hat einen Git-Teil:

- **Änderungen anzeigen** öffnet den Diff der Datei gegen `HEAD`.
- **Ausgewählte Zeilen zurücksetzen** (`⌥⌘Z`) nimmt nur die Änderungen in den markierten Zeilen zurück.
- **Datei auf letzten Commit zurücksetzen** macht das für die ganze Datei. Es ändert nur den Editor, `⌘Z` holt
  deine Version also zurück, bis du speicherst.
- **Datei stagen** nimmt die Datei in den nächsten Commit auf.
- **Annotieren (Git Blame)** zeigt Datum und Autor jeder Zeile neben den Zeilennummern. Beim Überfahren erscheint
  die Commit-Nachricht.
- **Verlauf der Datei** listet die Commits, die die Datei geändert haben, auch über Umbenennungen hinweg. Ein Klick
  vergleicht diesen Stand mit dem aktuellen.
- **Mit Branch vergleichen** vergleicht die Datei mit einem anderen Branch oder Tag.

Im Dateibaum kannst du die Änderungen mehrerer Dateien auf einmal anzeigen oder verwerfen.

## Lokaler Verlauf

Stellwerk hebt frühere Stände einer Datei auf, unabhängig von Git:

- bei jedem Speichern;
- bevor du eine Datei zurücksetzt;
- immer, wenn eine Claude-Session eine Datei auf der Platte ändert, während sie im Editor offen ist.

Du findest sie unter **Verlauf der Datei › Lokal**. Ein Klick vergleicht den Stand mit dem aktuellen. So holst du
alles zurück, was Claude überschrieben hat, auch wenn es nie in einem Commit war. Stellwerk behält bis zu 60 Stände
je Datei für 30 Tage, in seinen eigenen App-Daten und nie im Projekt.
