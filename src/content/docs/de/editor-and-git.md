---
title: Editor und Git
description: Dateien bearbeiten, im Projekt suchen und committen, gleich neben dem Terminal desselben Projekts.
order: 4
---

## Editor

`⌘E` schaltet für das aktuelle Projekt zwischen Terminal und **Editor** um. Der Editor ist Monaco, der Editor von
VS Code, mit einem Dateibaum, der geänderte und neue Dateien markiert.

![Der Editor mit Dateibaum und Git-Markierungen](../../../assets/docs/classic-dark-editor.png)

- `⌘P` öffnet eine Datei nach Namen, `⌘⇧F` sucht im ganzen Projekt.
- **Änderungen** zeigt den Diff der offenen Datei gegen `HEAD`.
- Scripts aus `package.json` starten in einem neuen Tab des Projekts.
- `⌘J` öffnet ein Terminal-Panel unter dem Editor.

`⌘W` schließt die offene Datei; ist keine mehr offen, schließt es den Terminal-Tab.

## Git-Sicht

`⌘⇧G` zeigt Änderungen, Commits, Branches und Worktrees eines Projekts. Stagen, committen, pushen, pullen und mergen
gehen per Klick.

![Die Git-Sicht mit Arbeitsordnern, Branches und Änderungen](../../../assets/docs/classic-dark-git.png)

Alles, was Arbeit kosten könnte, etwa Änderungen verwerfen oder einen Branch löschen, fragt vorher nach, und noch
einmal, wenn in dem Ordner gerade eine Claude-Session arbeitet. `--force` und `reset --hard` gibt es in Stellwerk nicht.
