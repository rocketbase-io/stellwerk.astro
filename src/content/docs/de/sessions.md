---
title: Sessions und Projekte
description: Auf einen Blick sehen, welche Session arbeitet, welche fertig ist und welche auf dich wartet, nach Projekten sortiert.
order: 3
---

## Status in jedem Tab

Jeder Tab zeigt, ob Claude **arbeitet**, **fertig** ist oder **auf dich wartet**, dazu Session-Name, Branch und
Kontextgröße. Wartet Claude auf eine Freigabe, steht im Tab **Freigabe**, und der Projektkopf zählt, wie viele
Sessions arbeiten oder warten. Eingeklappte Projekte zeigen diese Zahlen weiter an.

Fährst du mit der Maus über die Kontextgröße, siehst du Kontext, Output und alle Tokens der Session.

## Projekte und Untergruppen

Tabs stehen in **Projekten**, eines je Projektordner. Ein Projekt legst du mit **Projekt öffnen** (`⌘⇧T`) an,
Tabs kommen mit dem **+** neben dem Namen dazu, und Projekte sortierst du per Drag & Drop. Innerhalb eines
Projekts kannst du über das Kontextmenü **Untergruppen** anlegen und Tabs hineinziehen.

## Farben und Symbole

Jedes Projekt hat eine eigene **Farbe** und ein **Symbol**: das Logo aus dem Projektordner, ein Emoji oder ein Kürzel.
Die Farbe zieht sich in der Seitenleiste an allen Tabs des Projekts entlang und kehrt in der Leiste unter dem Terminal
wieder. Dort stehen auch der Projektname und das Gleis, also die Nummer des Tabs im Projekt. Ein Blick beim Tippen
zeigt dir, in wessen Terminal du gerade bist. Wechselst du in ein anderes Projekt, erscheint sein Symbol kurz in der
Mitte.

Die Symbole unter dem Projektnamen öffnen Zeiten, Report, die Ansichten der Plugins und die **Einstellungen**. Dort
wählst du eine von 16 Farben, das Symbol und ob es als Wasserzeichen im Terminal steht.

![Projekt-Einstellungen mit 16 Farben und der Wahl zwischen Logo, Emoji und Kürzel](../../../assets/docs/de/project-settings.png)

Per Rechtsklick auf die Symbole blendest du sie aus, ordnest sie um oder setzt sie hinter den Projektnamen.

## Sessions wissen voneinander

Claude-Sessions im selben Projekt wissen, welche anderen Sessions dort arbeiten: Name, Thema, Ordner und Branch.
Abstimmen müssen sie sich nur bei einem echten Konflikt. Ändern zwei Sessions dieselbe Datei, die noch nicht
committet ist, meldet Stellwerk in beiden Tabs einen **Konflikt** und nennt Datei und andere Session.

Nachrichten, die sich Sessions schicken, stehen in der Kopfzeile über dem Terminal. Nachrichten, die mit
„Absprache:“ beginnen, erscheinen dort als **Absprachen**.

Abschalten kannst du das im Menü **Shell**.

## Diktieren

Drück `⌘⇧D` oder klick auf das Mikrofon unten rechts im Terminal und sprich. Stellwerk zeigt schon beim Sprechen, was
es verstanden hat. `↩` setzt den Text in Claudes Eingabe, ohne ihn abzuschicken, `esc` bricht ab. Steht in der
Eingabe schon etwas, beginnt das Diktat in einer neuen Zeile.

![Diktat: der erkannte Text über der Leiste unter dem Terminal](../../../assets/docs/de/dictation.png)

Das Diktat nutzt die Spracherkennung von macOS, auf deinem Mac, wo die Sprache es unterstützt, und in der Sprache der
App. Beim ersten Mal fragt macOS nach Zugriff auf Mikrofon und Spracherkennung.

## Benachrichtigungen

Wird eine Session fertig oder braucht eine Freigabe, während du in einem anderen Tab bist, erscheint oben rechts
eine kleine Benachrichtigung. Ein Klick springt direkt in die Session.

## Limits

Unten in der Seitenleiste stehen Konto, Plan sowie **5h-** und **Wochenlimit** als Balken mit Reset-Zeit. Stellwerk
aktualisiert sie nach jeder Claude-Antwort; „vor 2 min“ darunter zeigt, wie frisch die Werte sind.

## Sessions überleben Neustarts

Beim Beenden merkt sich Stellwerk die Claude-Session jedes Tabs und setzt sie beim nächsten Start mit
`claude --resume` fort. Geschlossene Sessions liegen in der Schublade **Wiederaufnehmen**, mit Suche.

## Nicht nur Claude

Stellwerk erkennt auch **Codex**, **Gemini CLI**, **Aider** und **opencode**. Ohne KI-Tool ist es ein schnelles
Terminal mit WebGL, Truecolor, klickbaren Links und Drag & Drop für Dateien und Bilder.
