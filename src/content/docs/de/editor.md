---
title: Editor und Sprachen
nav: Editor und Sprachen
description: Dateien bearbeiten mit Vervollständigung und Navigation für 30 Sprachen, Tests und Builds starten, Java debuggen.
order: 4
---

## Editor

`⌘E` schaltet für das aktuelle Projekt zwischen Terminal und **Editor** um. Der Editor ist Monaco, der Editor von
VS Code, mit einem Dateibaum, der geänderte und neue Dateien markiert.

![Der Editor mit Dateibaum und Git-Markierungen](../../../assets/docs/classic-dark-editor.png)

- `⌘P` öffnet eine Datei nach Namen, `⌘⇧F` sucht im ganzen Projekt, `⌘O` findet Klassen und Symbole.
- `⌘J` öffnet ein Terminal-Panel unter dem Editor. Sein erster Reiter, **Probleme**, listet Fehler und Warnungen
  der offenen Dateien.
- `⌘W` schließt die offene Datei; ist keine mehr offen, schließt es den Terminal-Tab.
- Dateien, die eine Claude-Session geändert hat, sind markiert, und der Editor kann der Session beim Bearbeiten folgen.

Beim Speichern formatiert immer der Formatierer des Projekts: Spotless für Java und Kotlin, sonst Biome oder
Prettier. Der Editor formatiert nie nach eigenem Geschmack.

## Sprachen

Für jede Sprache startet Stellwerk einen **Sprachserver**, dieselbe Art Programm, die auch VS Code nutzt. Er liefert
Vervollständigung mit automatischen Imports, Hover, Parameterhilfe, Gehe zu Definition (`⌘` + Klick),
Verwendungen, Umbenennen (`⇧F6`) und Quick Fixes (`⌥↩`). `⌃⌥O` entfernt ungenutzte Imports und sortiert den Rest.

| Sprache                                                                         | Sprachserver                                         |
| ------------------------------------------------------------------------------- | ---------------------------------------------------- |
| Java                                                                            | Eclipse jdtls, mit Lombok (braucht ein JDK ab 21)    |
| Spring Boot                                                                     | Spring Tools                                         |
| Kotlin                                                                          | JetBrains kotlin-lsp                                 |
| TypeScript, JavaScript                                                          | das TypeScript des Projekts                          |
| Vue, Svelte, Astro                                                              | ihre offiziellen Sprachwerkzeuge                     |
| ESLint, Tailwind CSS                                                            | neben TypeScript, wenn das Projekt sie nutzt         |
| Python                                                                          | Pyright, dazu Ruff, wenn das Projekt es konfiguriert |
| XML, `pom.xml`                                                                  | LemMinX mit Maven-Unterstützung                      |
| SQL                                                                             | Postgres Language Server                             |
| YAML, JSON, Shell, Dockerfile, Markdown                                         | die Server aus VS Code, marksman                     |
| Rust, PHP                                                                       | rust-analyzer, Phpactor (braucht PHP)                |
| C, C++, Objective-C, Swift                                                      | clangd und sourcekit-lsp aus Xcode                   |
| Go, Ruby, C#, Dart, Zig, Lua, Elixir, Haskell, Scala, Terraform, OCaml, Clojure | der Server deiner Toolchain                          |

Alle Server sind Open Source. Hast du einen installiert, nimmt Stellwerk deinen, damit die Version zu deiner
Toolchain passt. Sonst lädt es den Server, wenn du ihn das erste Mal brauchst, in fester Version mit Prüfsumme.
Kotlin fragt vorher, weil der Server 365 MB groß ist. Bei den Sprachen der letzten Zeile sagt die Statuszeile, wie du
den Server installierst, wenn er fehlt.

Die Statuszeile zeigt den Zustand des Servers für die offene Datei. Ein Klick startet ihn neu oder beendet ihn.

### Speicher

Ein Server startet, wenn das Projekt ihn braucht, etwa Java bei einer `pom.xml`, oder wenn du eine passende Datei
öffnest. Server, die nur eine einzelne Datei gestartet hat, beenden sich 10 Minuten nach dem Schließen der letzten
solchen Datei und starten beim nächsten Mal wieder. Java und TypeScript laufen weiter, weil das erneute Einlesen
eines großen Projekts dauert.

### Spring Boot

In Spring-Boot-Projekten vervollständigen `application.yml` und `application.properties` die Schlüssel aus deinen
Abhängigkeiten, mit Beschreibung und Typ. Auch `@Value("${…}")` in Java wird vervollständigt. `⌘O` findet
Request-Mappings mit `@/` und Beans mit `@+`.

### pom.xml

In der `pom.xml` werden Abhängigkeiten, Versionen und Plugins aus deinem lokalen Maven-Repository vervollständigt.
Hover zeigt, was ein Artefakt ist, und der Editor warnt, wenn du eine Version überschreibst, die ein Parent schon
verwaltet.

## Navigieren

- **Aufrufhierarchie** (`⌃⌥H`): wer diese Methode aufruft, oder was sie aufruft.
- **Typhierarchie** (`⌃H`): Unter- und Obertypen einer Klasse.
- **Verwendungen** über Deklarationen, etwa „3 Verwendungen“ oder „1 Implementierung“. Ein Klick listet sie.

Beide Hierarchien öffnen sich als Baum unter dem Editor. Ein Klick springt an die Stelle.

## Tests und Builds

Über Tests startet **▶ Ausführen** die Testklasse oder einen einzelnen Test in einem Terminal des Projekts. Das geht
für JUnit mit Maven oder Gradle, Vitest, Jest und pytest.

Das Panel **Builder & Scripts** in der Seitenleiste des Editors listet, was du im Projekt starten kannst:

- Scripts von npm, pnpm, yarn oder bun
- Maven-Goals, auch `spring-boot:run`
- Gradle-Tasks, auch `bootRun`
- Ziele aus Make und just
- Cargo, Go und Composer

Im Monorepo listet es auch die Pakete in Unterordnern. Ein Klick startet die Aufgabe in einem Terminal-Tab des
Projekts. Ein weiterer Klick nutzt diesen Tab wieder.

Verwendungen und **▶ Ausführen** lassen sich in den Editor-Einstellungen abschalten (**Code Lens**).

## Java debuggen

Über einer `main`-Methode startet **▶ Ausführen | Debuggen** das Programm im Debugger.

- Ein Klick links neben die Zeilennummern oder `⌘F8` setzt einen **Breakpoint**. Breakpoints wandern beim Bearbeiten
  mit dem Code mit.
- Hält das Programm an, zeigt der Reiter **Debug** unter dem Editor Aufrufstapel, Variablen und Konsole. In der
  Konsole kannst du Ausdrücke auswerten.
- `F9` setzt fort, `F8` springt über, `F7` hinein, `⇧F8` heraus, `⌘F2` beendet. Das sind dieselben Tasten wie in
  IntelliJ.
