---
title: Time tracking
description: Work blocks from your Claude sessions, per project and across all projects.
order: 6
---

Stellwerk turns your Claude sessions into **work blocks** in a weekly calendar. A block ends after a break of
15 minutes or more. Only sessions in Stellwerk tabs count.

![The weekly calendar with the work blocks of four projects](../../../assets/docs/en/times.png)

## Per project and in total

- The stopwatch and the chart below a project name open its times and its report. `⌘⇧E` shows the one you opened last.
- **Time tracking** at the bottom of the sidebar (`⌘⇧U`) shows all projects together.

## Titles and descriptions

Stellwerk asks Claude to write a title and a short description for every closed block
(`claude -p --model haiku`, without tools and without a saved session). Long blocks can be split into up to
four tasks. You can change every text by hand.

If you switch this off in the **Shell** menu, Stellwerk builds the texts from your prompts and commits instead.

## Your own entries

Drag in the calendar to add an entry of your own. Your entries and changes are stored in Stellwerk's app data
(`time/time.json`).

## Report

The report shows the course of a period, the topics you worked on and your rhythm over the day.
