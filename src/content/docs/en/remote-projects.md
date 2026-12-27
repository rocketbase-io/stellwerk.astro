---
title: Projects on a server
nav: Servers and containers
description: Open a project over SSH, in a container, a dev container or WSL. The window stays with you, and Claude keeps working there even when you close the laptop.
order: 3.5
---

Stellwerk also opens projects that live on a server, in a container or in WSL. The window stays on your computer. Files,
Git, language servers and Claude Code run where the project is. The feature is **beta** and ships in the preview build.

![A project in a container: the badge on the project names the machine, and the Claude session works there](../../../assets/docs/en/remote-projects.png)

## Opening one

Clicking **Open project** in the sidebar offers three ways. The same entries are in the **Shell** menu.

- **On another machine** lists what your computer already knows: hosts from `~/.ssh/config`, running Docker containers
  and, on Windows, the WSL distributions. Type any other SSH target, for example `me@server` or `me@server:2222`. With an
  SSH target selected, **Containers on this machine …** shows the containers running there. After that you pick the
  project folder on the server.
- **In a dev container** takes a folder on your computer with a `.devcontainer/devcontainer.json`, builds and starts the
  container and opens the project inside it. Stellwerk calls the official CLI for this; install it once with
  `npm install -g @devcontainers/cli`.

If the server asks for a password, a passphrase or a host key confirmation, Stellwerk opens a terminal for it and carries
on afterwards. The project in the sidebar shows which machine it lives on and whether the connection is up.

## What the server needs

| Needed                       | What for                                                                |
| ---------------------------- | ----------------------------------------------------------------------- |
| Linux                        | A Mac as the target does not work yet.                                  |
| Node.js 20 or newer          | For Stellwerk's helper. If it is missing, Stellwerk offers to fetch it. |
| Claude Code, signed in there | Claude runs on the server, not on your computer.                        |
| `python3`                    | For terminals that survive a dropped connection (see below).            |
| git                          | For the branch display, the Git view and the marks in the editor.       |

Stellwerk puts a helper of about 1 MB into `~/.stellwerk-server` and starts it over the same SSH connection, `docker exec`
or `wsl.exe`. It opens no port of its own. Delete the folder and everything Stellwerk stored there is gone. Fetching Node
works on x64 and arm64 with glibc, so not on Alpine.

## Claude keeps working

If the server has `python3`, terminals belong to a small process there and do not hang on the connection. Close the
laptop, lose the Wi-Fi or quit Stellwerk, and the Claude session carries on. Once the server is reachable again the tab
reattaches by itself and shows what you missed.

Without `python3` the terminal ends with the connection. The tab stays and resumes its Claude session after reconnecting.

A terminal runs on the server until you close the tab or leave the shell.

## What runs there

- **Editor:** file tree, search, saving with a conflict check, local history, formatting and the language servers.
- **Git view** with all its actions.
- **Run profiles:** the dev server runs on the server. Its page reaches you through a forwarded local port, with the
  same number if it is free. The preview and the Java debugger use the same forwarding.
- **Time tracking** from the sessions on the server.
- **Files from Finder** go into the file tree by dragging as usual; Stellwerk transfers them.

## What is still missing

Plugins work with folders on your computer only. Projects on a server stay out of the sync between devices. The limits in
the sidebar come from Claude Code on your computer. WSL is built but has not been tried on Windows yet.
