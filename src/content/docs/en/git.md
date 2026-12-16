---
title: Git
description: The Git view for commits, branches and worktrees, plus blame, file history and local history in the editor.
order: 5
---

## Git view

`⌘⇧G` shows changes, commits, branches and worktrees of a project. Stage, commit, push, pull and merge with a
click.

![The Git view with working folders, branches and changes](../../../assets/docs/classic-dark-git.png)

Anything that could lose work, like discarding changes or deleting a branch, asks first, and asks again if a
Claude session is working in that folder. `--force` and `reset --hard` do not exist in Stellwerk.

## Git in the editor

The margin of the editor marks added, changed and deleted lines. The context menu of the editor has a Git section:

- **Show changes** opens the diff of the file against `HEAD`.
- **Roll back selected lines** (`⌥⌘Z`) undoes the changes in the selected lines only.
- **Roll back file to last commit** does that for the whole file. It only changes the editor, so `⌘Z` brings your
  version back until you save.
- **Stage file** adds the file to the next commit.
- **Annotate (Git Blame)** shows date and author of every line next to the line numbers. Hover for the commit
  message.
- **File History** lists the commits that changed the file, across renames too. A click compares that version
  with the current one.
- **Compare with Branch** compares the file with another branch or tag.

In the file tree you can show the changes of several files at once, or discard them.

## Local history

Stellwerk keeps earlier versions of a file, separate from Git:

- every time you save;
- before you roll back a file;
- whenever a Claude session changes a file on disk while it is open in the editor.

Open them under **File History › Local**. A click compares that version with the current one, so you can get back
anything Claude overwrote, even if it never reached a commit. Stellwerk keeps up to 60 versions per file for 30
days, in its own app data and never in the project.
