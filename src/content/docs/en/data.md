---
title: Data and privacy
nav: Data and privacy
description: Which local files Stellwerk reads, the two entries it writes to Claude's settings, and how to turn them off.
order: 8
---

Stellwerk **reads** Claude Code's local files and never writes into them, with two exceptions in `settings.json`
described below. Nothing leaves your Mac: Stellwerk has no server and no account of its own.

The files are not documented and can change with Claude updates. That is why all reading happens in one place in
the code and copes with missing fields.

| What                                  | Source                                                      |
| ------------------------------------- | ----------------------------------------------------------- |
| Account, plan, limits                 | `~/.claude.json` (`oauthAccount`, `cachedUsageUtilization`) |
| Live limits                           | Stellwerk's own status line (`rate_limits`, see below)      |
| Session of a process, status, name    | `~/.claude/sessions/<pid>.json`                             |
| Tokens, title, messages, edited files | `~/.claude/projects/*/<sessionId>.jsonl`                    |
| Work blocks                           | the same transcripts, only from sessions in Stellwerk tabs  |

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
