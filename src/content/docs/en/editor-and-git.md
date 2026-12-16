---
title: Editor and Git
description: Edit files, search the project and commit, next to the terminal of the same project.
order: 4
---

## Editor

`⌘E` switches between terminal and **editor** for the current project. The editor is Monaco, the editor of
VS Code, with a file tree that marks changed and new files.

![The editor with file tree and Git markers](../../../assets/docs/classic-dark-editor.png)

- `⌘P` opens a file by name, `⌘⇧F` searches the whole project.
- **Changes** shows the diff of the open file against `HEAD`.
- Scripts from `package.json` start in a new tab of the project.
- `⌘J` opens a terminal panel below the editor.

`⌘W` closes the open file; once no file is open, it closes the terminal tab.

## Git view

`⌘⇧G` shows changes, commits, branches and worktrees of a project. Stage, commit, push, pull and merge with a
click.

![The Git view with working folders, branches and changes](../../../assets/docs/classic-dark-git.png)

Anything that could lose work, like discarding changes or deleting a branch, asks first, and asks again if a
Claude session is working in that folder. `--force` and `reset --hard` do not exist in Stellwerk.
