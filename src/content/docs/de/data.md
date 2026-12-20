---
title: Daten und Datenschutz
description: Welche lokalen Dateien Stellwerk liest, welche zwei Einträge es in Claudes Einstellungen schreibt, was der Editor lädt und wie du es abschaltest.
order: 10
---

Stellwerk **liest** die lokalen Dateien von Claude Code und schreibt nie hinein, mit zwei Ausnahmen in
`settings.json`, siehe unten. Ein Konto gibt es nicht, und deine Dateien bleiben auf deinem Mac.
Claude-Sessions verlassen ihn nur, wenn du den Sync einschaltest oder einen zweiten Mac koppelst, und dann verschlüsselt.
Der Editor lädt seine Sprachserver, und die App fragt GitHub nach Updates, siehe unten.

Die Dateien sind nicht dokumentiert und können sich mit Claude-Updates ändern. Deshalb steckt alles Lesen an einer
Stelle im Code und verträgt fehlende Felder.

| Was                                   | Quelle                                                      |
| ------------------------------------- | ----------------------------------------------------------- |
| Konto, Plan, Limits                   | `~/.claude.json` (`oauthAccount`, `cachedUsageUtilization`) |
| Limits live                           | eigene Statusline (`rate_limits`, siehe unten)              |
| Session eines Prozesses, Status, Name | `~/.claude/sessions/<pid>.json`                             |
| Tokens, Titel, Nachrichten, Edits     | `~/.claude/projects/*/<sessionId>.jsonl`                    |
| Arbeitsblöcke                         | dieselben Transcripts, nur von Sessions in Stellwerk-Tabs   |

## Was Stellwerk sendet

Zwei Funktionen sprechen mit einem Dienst von uns, beide sind aus, bis du sie einschaltest:

- Der **[Sync](/de/docs/sync/)** speichert Projekte, Einstellungen, offene Tabs und Claude-Sessions, verschlüsselt auf deinem
  Mac. Der Dienst kann sie nicht lesen.
- **Anonyme Nutzungsdaten** (Menü Shell) nennen höchstens einmal pro Woche die eingeschalteten Funktionen, die Version und
  Bereiche wie „4–7 Projekte“. Namen, Pfade und Kennungen sind nie dabei. Der Dialog zeigt genau, was gesendet würde.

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

## Updates

Die App aus den GitHub-Releases fragt beim Start und ab und zu während des Laufs bei GitHub nach neuen Versionen und
lädt sie von dort. GitHub sieht dabei deine IP-Adresse, wie bei jedem Download. Abschalten unter
**stellwerk › Updates automatisch laden**. Eine selbst gebaute App fragt nie.

## Editor: Downloads und lokaler Verlauf

Der Editor lädt einen Sprachserver, wenn du zum ersten Mal ein Projekt oder eine Datei öffnest, die ihn braucht, in
fester Version, deren Prüfsumme Stellwerk prüft. Die Quellen sind npm, GitHub, Open VSX, die Eclipse Foundation und
JetBrains (für Kotlin, erst nach deiner Zustimmung). Die Server landen in den App-Daten von Stellwerk, nie in deinem
Projekt. Ist ein Server schon auf deinem Mac installiert, nimmt Stellwerk diesen und lädt nichts.

Einige Server holen selbst Daten: Die Server für YAML, JSON und XML laden Schemata, etwa das für GitHub-Workflows
oder für die `pom.xml`. Die Maven-Unterstützung liest dein lokales Maven-Repository und fragt wie Maven selbst bei
Maven Central nach.

Der **lokale Verlauf** des Editors hebt frühere Stände der Dateien, die du bearbeitest, 30 Tage lang auf, ebenfalls
in den App-Daten. Auch Breakpoints und Editor-Einstellungen bleiben auf deinem Mac.

Plugins können mit anderen Diensten sprechen, etwa das GitHub-Plugin über `gh`. Siehe [Plugins](/de/docs/plugins/).
