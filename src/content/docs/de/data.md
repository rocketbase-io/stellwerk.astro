---
title: Daten und Datenschutz
description: Welche lokalen Dateien Stellwerk liest, welche zwei Einträge es in Claudes Einstellungen schreibt und wie du sie abschaltest.
order: 8
---

Stellwerk **liest** die lokalen Dateien von Claude Code und schreibt nie hinein, mit zwei Ausnahmen in
`settings.json`, siehe unten. Nichts verlässt deinen Mac: Stellwerk hat keinen Server und kein eigenes Konto.

Die Dateien sind nicht dokumentiert und können sich mit Claude-Updates ändern. Deshalb steckt alles Lesen an einer
Stelle im Code und verträgt fehlende Felder.

| Was                                   | Quelle                                                      |
| ------------------------------------- | ----------------------------------------------------------- |
| Konto, Plan, Limits                   | `~/.claude.json` (`oauthAccount`, `cachedUsageUtilization`) |
| Limits live                           | eigene Statusline (`rate_limits`, siehe unten)              |
| Session eines Prozesses, Status, Name | `~/.claude/sessions/<pid>.json`                             |
| Tokens, Titel, Nachrichten, Edits     | `~/.claude/projects/*/<sessionId>.jsonl`                    |
| Arbeitsblöcke                         | dieselben Transcripts, nur von Sessions in Stellwerk-Tabs   |

## Limits live: eine Statusline

Claude frischt seinen Cache in `~/.claude.json` nur gelegentlich auf. Deshalb trägt Stellwerk beim Start ein kleines
Skript als `statusLine` in `~/.claude/settings.json` ein. Claude ruft es nach jeder Antwort mit den aktuellen Limits
auf, so bleiben die Balken aktuell. Eine vorhandene Statusline bleibt erhalten und wird weiter aufgerufen.

Abschalten unter **Shell › Limits live mitlesen (Claude-Statusline)**. Stellwerk stellt dann den alten Eintrag wieder her.

## Sessions in einem Projekt: ein Hook

Stellwerk trägt außerdem einen Hook (`SessionStart`, `UserPromptSubmit`) in `~/.claude/settings.json` ein. Er sagt
jeder Claude-Session in einem Projekt, welche anderen Sessions dort arbeiten. Der Text ändert sich nur, wenn etwas
Wichtiges passiert, etwa ein Konflikt; so kostet er nicht bei jedem Prompt Tokens.

Abschalten unter **Shell › Sessions einer Gruppe abstimmen (Claude-Hook)**.

## Texte der Zeiterfassung

Titel und Beschreibungen der Arbeitsblöcke schreibt Claude (`claude -p --model haiku`, ohne Tools und ohne
gespeicherte Session). Abschalten unter **Shell › Zeitblöcke von Claude zusammenfassen**; dann nimmt Stellwerk
Texte aus deinen Prompts und Commits.
