---
title: Data and privacy
nav: Data and privacy
description: Which local files Stellwerk reads, the two entries it writes to Claude's settings, what the editor downloads, and how to turn things off.
order: 10
---

Stellwerk **reads** Claude Code's local files and never writes into them, with two exceptions in `settings.json`
described below. There is no account, and your files stay on your Mac. Claude sessions leave it only
if you turn on sync or pair a second Mac, and then encrypted. The editor downloads its language servers, and the app asks GitHub for updates, see below.

The files are not documented and can change with Claude updates. That is why all reading happens in one place in
the code and copes with missing fields.

| What                                  | Source                                                      |
| ------------------------------------- | ----------------------------------------------------------- |
| Account, plan, limits                 | `~/.claude.json` (`oauthAccount`, `cachedUsageUtilization`) |
| Live limits                           | Stellwerk's own status line (`rate_limits`, see below)      |
| Session of a process, status, name    | `~/.claude/sessions/<pid>.json`                             |
| Tokens, title, messages, edited files | `~/.claude/projects/*/<sessionId>.jsonl`                    |
| Work blocks                           | the same transcripts, only from sessions in Stellwerk tabs  |

## What Stellwerk sends

Two features talk to a service of ours, and both are off until you turn them on:

- **[Sync](/docs/sync/)** stores projects, settings, open tabs and Claude sessions, encrypted on your Mac. The service cannot
  read them.
- **Anonymous usage data** (Shell menu) sends at most once a week which features are on, the version and ranges such as
  “4–7 projects”. It contains no names, paths or identifiers. The dialog shows exactly what would be sent.

## Live limits: a status line

Claude refreshes its cache in `~/.claude.json` only now and then. So Stellwerk registers a small script as
`statusLine` in `~/.claude/settings.json` on start. Claude calls it after every reply with the current limits,
which keeps the bars up to date. An existing status line stays in place and is still called.

Turn it off under **Shell › Read limits live (Claude status line)**. Stellwerk then restores the previous entry.

## Sessions in a project: a hook

Stellwerk also registers a hook (`SessionStart`, `UserPromptSubmit`) in `~/.claude/settings.json`. It tells each
Claude session in a project which other sessions work there. The text only changes when something relevant
happens, such as a conflict, so it does not cost tokens on every prompt.

Turn it off under **Shell › Coordinate sessions in a project (Claude hook)**.

## Time tracking texts

Titles and descriptions of work blocks are written by Claude (`claude -p --model haiku`, without tools and
without a saved session). Turn it off under **Shell › Summarize work blocks with Claude**; Stellwerk then uses
texts from your prompts and commits.

## Updates

The app from the GitHub releases asks GitHub for new versions on start and now and then while it runs, and loads
them from there. GitHub sees your IP address, as with any download. Turn it off under
**stellwerk › Download updates automatically**. A build from source never asks.

## Editor: downloads and local history

The editor downloads a language server the first time you open a project or file that needs it, in a fixed version
whose checksum Stellwerk verifies. The sources are npm, GitHub, Open VSX, the Eclipse Foundation and JetBrains (for
Kotlin, only after you agree). Servers go into Stellwerk's app data, never into your project. If a server is
already installed on your Mac, Stellwerk uses that one and downloads nothing.

Some servers fetch data themselves: the YAML, JSON and XML servers download schemas, such as the one for GitHub
workflows or `pom.xml`. The Maven support reads your local Maven repository and can query Maven Central like
Maven itself.

The **local history** of the editor keeps earlier versions of the files you edit for 30 days, also in the app data.
Breakpoints and editor settings stay on your Mac as well.

Plugins can talk to other services, for example the GitHub plugin through `gh`. See [Plugins](/docs/plugins/).
