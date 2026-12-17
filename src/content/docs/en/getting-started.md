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

**Preview build.** [Download the DMG](https://github.com/rocketbase-io/stellwerk/releases/download/develop-latest/stellwerk-develop-macos-arm64.dmg),
open it and drag Stellwerk to Applications. It is built from the `develop` branch, signed and notarized by Apple.
All versions are on the [GitHub releases](https://github.com/rocketbase-io/stellwerk/releases) page.

**From source.** You need Node.js 24 and pnpm.

```sh
git clone https://github.com/rocketbase-io/stellwerk.git
cd stellwerk
pnpm install       # also builds node-pty for Electron
pnpm install:app   # checks, builds and puts stellwerk.app into /Applications
```

To update, run `git pull` and `pnpm install:app` again. If Stellwerk is running, it is replaced after you quit
it with `⌘Q` and starts again.

## Updates

The app from the releases looks for new versions on GitHub and loads them in the background. It installs them the
next time you quit, or right away when you click the notice and confirm. Tabs and Claude sessions come back after
the restart.

In the **stellwerk** menu:

- **Update channel**: **Stable** gets releases from `main`, **Preview (develop)** gets every preview build.
- **Check for updates…** checks right now.
- **Download updates automatically**: turned off, Stellwerk does not ask GitHub at all.

A build from source gets no updates; update it with `git pull` as above.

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
