---
title: Plugins
description: Add views, commands, themes and language servers, see what a plugin may do, and write your own.
order: 8
---

Plugins add **views**, **commands**, **status bar items**, **themes** and **language servers** to Stellwerk without
changing the app. Four come with it:

- **GitHub** shows the GitHub Actions of a project: runs, jobs and logs, with re-run and cancel. It uses the login of
  the `gh` program.
- **Resources** shows memory and CPU per tab, including everything that runs in it.
- **Database** opens PostgreSQL, MySQL, MariaDB and SQLite.
- **REST** sends requests to your API and checks the answers.

Database and REST are off at first. Turn them on under **Plugins › Manage Plugins…**; each then appears as an icon below
the project name.

## Database

Stellwerk looks for connections in the project: in the Spring configuration, in `.env`, in `docker-compose` and as
SQLite files. Pick a suggestion or enter a connection yourself. It belongs to the project, and its password goes into
the macOS keychain.

![The database view with the tables of a shop and the rows of the table orders](../../../assets/docs/en/database.png)

- A click on a table shows its rows and its structure. The **WHERE** field filters them.
- `⌥⌘N` opens a console. `⌘↩` runs the statement at the cursor, `⇧⌘↩` runs all of them.
- In tables with a primary key you can edit, add and delete rows. Stellwerk collects the changes, shows you the SQL
  and runs it in one transaction.
- The **ER diagram** draws the tables of a schema with their relations and exports them as PNG, SVG or PDF.

Mark a connection as **read only** and the database itself refuses changes. Mark it as **production** and Stellwerk asks
before every change. SSH tunnels are still missing.

## REST

Requests are files in your project, in the format of [Bruno](https://www.usebruno.com): a folder with a `bruno.json`, with one
`.bru` file per request. You can commit and review them, and use them in Bruno as well.

![The REST view with a GET request, its parameters and the JSON answer](../../../assets/docs/en/rest.png)

- **Environments** hold variables such as `{{baseUrl}}`. Secret values are stored in the keychain; the file contains only their
  names.
- **Read OpenAPI** creates requests from a description. A pasted `curl` command becomes a request, and every request can be
  copied as `curl`.
- **Checks** compare the answer, for example `res.status` with `eq 200`. You can also run a whole folder in a row.

Stellwerk does not run scripts inside `.bru` files. It leaves them unchanged.

## Install and manage

**Plugins › Manage Plugins…** lists all plugins with their state, permissions and settings. There you can:

- install a plugin from GitHub with `owner/repo`, from the latest release;
- load one from a folder (**Plugins › Load from Folder…**), which is handy while you write it;
- turn plugins on and off, update, reload or remove them;
- read a plugin's log.

A plugin's views appear as icons below the project name (next to Terminal, Editor and Git) or in the sidebar. Its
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
