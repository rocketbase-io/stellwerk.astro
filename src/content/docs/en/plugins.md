---
title: Plugins
description: Add views, commands, themes and language servers, see what a plugin may do, and write your own.
order: 8
---

Plugins add **views**, **commands**, **status bar items**, **themes** and **language servers** to Stellwerk without
changing the app. Three come with it:

- **GitHub** shows the GitHub Actions of a project: runs, jobs and logs, with re-run and cancel. It uses the login of
  the `gh` program.
- **Resources** shows memory and CPU per tab, including everything that runs in it.
- **Database** opens PostgreSQL, MySQL/MariaDB and SQLite databases of a project: schemas and tables as a tree,
  table data in a grid and a console for SQL. It suggests connections it finds in the project (Spring config,
  `.env`, `docker-compose`, SQLite files) and keeps passwords in the macOS keychain. Rows of a table with a primary
  key can be edited; Stellwerk saves all changes in one transaction. A connection can be set to read-only. This
  plugin is off at first: turn it on under **Plugins › Manage Plugins…**.

## Install and manage

**Plugins › Manage Plugins…** lists all plugins with their state, permissions and settings. There you can:

- install a plugin from GitHub with `owner/repo`, from the latest release;
- load one from a folder (**Plugins › Load from Folder…**), which is handy while you write it;
- turn plugins on and off, update, reload or remove them;
- read a plugin's log.

A plugin's views appear in the switcher of a project (next to Terminal, Editor and Git) or in the sidebar. Its
commands appear in the command palette, and its themes under **View › Style**.

## Permissions

Before a plugin is turned on, you see what it asks for:

| Permission        | The plugin may                                             |
| ----------------- | ---------------------------------------------------------- |
| Read projects     | read name, folder, branch and Git remotes of your projects |
| Read tabs         | read names, folders and status of your tabs                |
| Open terminals    | open terminals and run commands in them                    |
| Store credentials | keep tokens encrypted in the macOS keychain                |
| Run a program     | start exactly that one program, such as `gh`               |

If a new version asks for more, the plugin stays off until you agree again.

Plugins never see terminal input and output, Claude's transcripts and settings, or the text Stellwerk gives to
Claude sessions. A plugin with code still runs with **your user rights**, like an extension in VS Code. The
permissions limit what it can ask Stellwerk for, not what its code can do on your Mac. Only install plugins you
trust. Themes and language servers contain no code.

## Language servers from plugins

A plugin can add a language server for a language Stellwerk does not know yet, such as a company DSL. The plugin
only names a program that is installed on your Mac. Stellwerk starts it once you allow **Run a program** for it, and
treats it like a built-in server, with completion, navigation and the status bar entry.

## Write your own

A plugin is a folder with a manifest, `stellwerk.plugin.json`, and, if it needs code, a JavaScript module.
**Writing plugins** in the repository describes the manifest, views, commands, settings, themes and language
servers, with examples: [docs/plugins.md on GitHub](https://github.com/rocketbase-io/stellwerk/blob/main/docs/plugins.md).
