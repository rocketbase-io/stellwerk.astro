---
title: Sync between devices
nav: Sync
description: The same projects and settings on all your Macs, and Claude sessions you continue on the other one. Encrypted, without an account.
order: 8.5
---

With sync, all your Macs have the same projects and settings. You can also continue your work on the other one, with
the tabs and Claude sessions you had open there. Sync is in **beta** and off until you set it up.

![Sync between devices with the button “Continue here”](../../../assets/docs/en/sync.png)

## Set up

1. On the first Mac, open **Shell › Sync Between Devices…** and turn sync on.
2. Show the **sync code** and copy it.
3. Open the same view on the other Mac, paste the code and join.

Stellwerk matches projects by their folder, then by their Git repository. If it finds neither, you choose the folder.

The sync code is the key to everything. Whoever has it can read your synced data, so keep it in a password manager.

## Continue here

One Mac is active at a time. On the other one, Stellwerk shows where you are working. **Continue here** opens the tabs
and continues their Claude sessions. If something is running in a terminal on this Mac, that tab stays as it is.

Your code is not part of it. Commit and push before you switch, so that Claude finds the same state on the other Mac.

## What is synced

| Included                                                    | Not included                              |
| ----------------------------------------------------------- | ----------------------------------------- |
| Projects with color, symbol, subgroups                      | Files and commits                         |
| Run profiles with their environment variables               | Terminal output and running programs      |
| Settings                                                    | Passwords, sign-ins and installed plugins |
| Open tabs and Claude sessions of the Mac you are working on | Tracked time                              |

Stellwerk encrypts everything on your Mac. The service sees only size and time, and deletes a mailbox nobody has used for
180 days. Its Claude sessions go after 45 days. **Turn off sync…** can also delete everything on the service right away.

## Your own service

The service is open source and small: one program with one SQLite file. On a server with a domain, this starts it
including HTTPS, with the `compose.yaml` from the repository:

```sh
SYNC_DOMAIN=sync.example.com docker compose up -d
```

Enter its address as the service when you set up the first Mac. The sync code contains the address, so the other Macs only
need the code. The [service's README](https://github.com/rocketbase-io/stellwerk/tree/develop/services/sync) describes all
options.
