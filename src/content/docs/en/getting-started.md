---
title: Getting started
description: Install Stellwerk, open a project and start your first Claude session.
order: 2
---

## What you need

- A Mac with Apple Silicon
- [Claude Code](https://docs.claude.com/en/docs/claude-code), signed in

Stellwerk needs no setup in Claude Code. It reads what Claude stores locally anyway.

## Install

**Preview build.** The [GitHub releases](https://github.com/rocketbase-io/stellwerk/releases) contain a DMG built
from the development branch. It is not notarized yet, so macOS asks once: open it with right-click › Open.

**From source.** You need Node.js 22 or newer and pnpm.

```sh
git clone https://github.com/rocketbase-io/stellwerk.git
cd stellwerk
pnpm install       # also builds node-pty for Electron
pnpm install:app   # checks, builds and puts stellwerk.app into /Applications
```

To update, run `git pull` and `pnpm install:app` again. If Stellwerk is running, it is replaced after you quit
it with `⌘Q` and starts again.

## First start

Stellwerk asks whether you want Classic dark or Classic light. Both follow the same layout; you can switch later
under **View › Appearance**, and pick one of five more styles under **View › Style**.

![The first-start dialog with Classic dark and Classic light](../../../assets/docs/first-start.png)

## Your first project

1. Click **New project** at the top of the sidebar (`⌘⇧T`) and pick a project folder.
2. Stellwerk opens a tab in that folder. Start `claude` as usual.
3. Open more tabs in the same project with the **+** next to the project name.

The tab now shows the session name, the branch and the context size. While Claude works, the dot next to the tab
is lit; when Claude needs an approval or has a question, the tab says so, and a small notification appears.

## Coming from pitstop

Stellwerk used to be called pitstop. On its first start, Stellwerk takes over groups, tabs, times and settings
from pitstop and registers its statusline and group hook in Claude's `settings.json` again. Quit pitstop before
(`⌘Q`) and delete it afterwards, otherwise it writes its own entries back.
