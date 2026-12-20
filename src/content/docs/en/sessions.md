---
title: Sessions and projects
nav: Sessions and projects
description: See at a glance which session works, which is done and which waits for you, sorted by project.
order: 3
---

## Status in every tab

Each tab shows whether Claude is **working**, **done** or **waiting for you**, together with the session name,
the branch and the context size. When Claude waits for an approval, the tab says **approval**, and the project
header counts how many sessions are working or waiting. Collapsed projects keep showing those counts.

Hover over the context size to see context, output and total tokens of the session.

## Projects and subgroups

Tabs are grouped into **projects**, one per project folder. Create one with **Open project** (`⌘⇧T`), add tabs
with the **+** next to its name, and reorder projects by drag and drop. Inside a project you can create
**subgroups** from the project's context menu and drag tabs into them.

## Colors and symbols

Every project has its own **color** and a **symbol**: the logo from the project folder, an emoji or initials. The
color runs along all tabs of the project in the sidebar and returns in the bar below the terminal. That bar also
names the project and the track, which is the number of the tab within the project. One look while typing tells you
whose terminal you are in. When you switch to another project, its symbol shows up briefly in the middle.

The icons below the project name open its times, its report, the views of plugins and the **settings**. There you
choose one of 16 colors, the symbol, and whether it appears as a watermark in the terminal.

![Project settings with 16 colors and the choice between logo, emoji and initials](../../../assets/docs/en/project-settings.png)

Right-click the icons to hide or reorder them, or to move them behind the project name.

## Sessions that know about each other

Claude sessions in the same project know which other sessions work there: name, topic, folder and branch.
They only have to coordinate when there is a real conflict. If two sessions change the same file that is not
committed yet, Stellwerk reports a **conflict** in both tabs and names the file and the other session.

Messages that sessions send each other appear in the header above the terminal. Messages that start with
“Agreement:” are listed there as **agreements**.

You can switch this off in the **Shell** menu.

## Dictation

Press `⌘⇧D`, or click the microphone at the bottom right of the terminal, and speak. Stellwerk shows what it
understands as you talk. `↩` puts the text into Claude's prompt without sending it, `esc` cancels. If the prompt
already has text, the dictation starts on a new line.

![Dictation: the recognized text above the bar below the terminal](../../../assets/docs/en/dictation.png)

Dictation uses the speech recognition of macOS, on your Mac where the language supports it, in the language of the
app. The first time, macOS asks for access to the microphone and to speech recognition.

## Notifications

When a session finishes or needs an approval while you look at another tab, a small notification appears at
the top right. Click it to jump straight into the session.

## Limits

At the bottom of the sidebar you see your account, your plan and the **5-hour** and **weekly limit** as bars with
their reset time. Stellwerk updates them after every Claude reply; “2 min ago” below tells you how fresh they are.

## Sessions survive restarts

When you quit, Stellwerk remembers the Claude session of every tab and continues it on the next start with
`claude --resume`. Sessions you closed land in the **Resume** drawer, with search.

## Not only Claude

Stellwerk also recognises **Codex**, **Gemini CLI**, **Aider** and **opencode**. Without an AI tool it is a fast
terminal with WebGL rendering, truecolor, clickable links and drag and drop for files and images.
