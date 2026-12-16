---
title: Editor and languages
nav: Editor and languages
description: Edit files with completion and navigation for 30 languages, run tests and builds, and debug Java.
order: 4
---

## Editor

`⌘E` switches between terminal and **editor** for the current project. The editor is Monaco, the editor of
VS Code, with a file tree that marks changed and new files.

![The editor with file tree and Git markers](../../../assets/docs/classic-dark-editor.png)

- `⌘P` opens a file by name, `⌘⇧F` searches the whole project, `⌘O` finds classes and symbols.
- `⌘J` opens a terminal panel below the editor. Its first tab, **Problems**, lists errors and warnings of the open
  files.
- `⌘W` closes the open file; once no file is open, it closes the terminal tab.
- Files that a Claude session changed are marked, and the editor can follow the session as it edits.

Saving always uses the formatter of the project: Spotless for Java and Kotlin, otherwise Biome or Prettier. The
editor never formats in its own style.

## Languages

For each language, Stellwerk starts a **language server**, the same kind of program that VS Code uses. It gives
you completion with automatic imports, hover, parameter help, go to definition (`⌘` + click), find usages,
rename (`⇧F6`) and quick fixes (`⌥↩`). `⌃⌥O` removes unused imports and sorts the rest.

| Language                                                                        | Language server                                    |
| ------------------------------------------------------------------------------- | -------------------------------------------------- |
| Java                                                                            | Eclipse jdtls, with Lombok (needs JDK 21 or newer) |
| Spring Boot                                                                     | Spring Tools                                       |
| Kotlin                                                                          | JetBrains kotlin-lsp                               |
| TypeScript, JavaScript                                                          | the project's TypeScript                           |
| Vue, Svelte, Astro                                                              | their official language tools                      |
| ESLint, Tailwind CSS                                                            | next to TypeScript, when the project uses them     |
| Python                                                                          | Pyright, plus Ruff when the project configures it  |
| XML, `pom.xml`                                                                  | LemMinX with Maven support                         |
| SQL                                                                             | Postgres language server                           |
| YAML, JSON, Shell, Dockerfile, Markdown                                         | the servers known from VS Code, marksman           |
| Rust, PHP                                                                       | rust-analyzer, Phpactor (needs PHP)                |
| C, C++, Objective-C, Swift                                                      | clangd and sourcekit-lsp from Xcode                |
| Go, Ruby, C#, Dart, Zig, Lua, Elixir, Haskell, Scala, Terraform, OCaml, Clojure | the server of your toolchain                       |

All servers are open source. If you have one installed, Stellwerk uses yours, so the version matches your
toolchain. Otherwise it downloads the server the first time you need it, in a fixed version with a checksum. Kotlin
asks first, because its server is 365 MB. For languages in the last row, the status bar tells you how to install
the server when it is missing.

The status bar shows the state of the server for the open file. Click it to restart or stop the server.

### Memory

A server starts when the project needs it, for example Java for a `pom.xml`, or when you open a matching file.
Servers that a single file started stop 10 minutes after you close the last such file, and start again the
next time. Java and TypeScript keep running, because reading a large project again takes a while.

### Spring Boot

In Spring Boot projects, `application.yml` and `application.properties` complete keys from your dependencies,
with their description and type. `@Value("${…}")` completes in Java too. `⌘O` finds request mappings with `@/` and
beans with `@+`.

### pom.xml

In `pom.xml`, dependencies, versions and plugins complete from your local Maven repository. Hover shows what an
artifact is, and the editor warns when you override a version that a parent already manages.

## Navigate

- **Call hierarchy** (`⌃⌥H`): who calls this method, or what it calls.
- **Type hierarchy** (`⌃H`): subtypes and supertypes of a class.
- **Usages** above declarations, such as “3 usages” or “1 implementation”. A click lists them.

Both hierarchies open as a tree below the editor. A click jumps to the place.

## Tests and builds

Above tests, **▶ Run** starts the test class or a single test in a terminal of the project. This works for JUnit
with Maven or Gradle, Vitest, Jest and pytest.

The **Builder & Scripts** panel in the editor sidebar lists what you can run in the project:

- npm, pnpm, yarn or bun scripts
- Maven goals, including `spring-boot:run`
- Gradle tasks, including `bootRun`
- targets from Make and just
- Cargo, Go and Composer

In a monorepo it lists the packages in subfolders too. A click starts the task in a terminal tab of the project.
Clicking again reuses that tab.

You can turn off usages and **▶ Run** in the editor settings (**Code lens**).

## Debugging Java

Above a `main` method, **▶ Run | Debug** starts the program in the debugger.

- Click left of the line numbers, or press `⌘F8`, to set a **breakpoint**. Breakpoints move with the code as you
  edit.
- When the program stops, the **Debug** tab below the editor shows the call stack, the variables and the console.
  In the console you can evaluate expressions.
- `F9` resumes, `F8` steps over, `F7` steps into, `⇧F8` steps out and `⌘F2` stops. These are the same keys as in
  IntelliJ.
