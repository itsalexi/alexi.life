---
slug: pilot
title: Pilot
tagline: A command-line tool that sends simulated first-time users through an app and shows where they get stuck.
techStack:
  - python
  - playwright
  - MCP
  - Claude Code
  - Codex
liveUrl: null
githubUrl: 'https://github.com/itsalexi/pilot-ux'
image: /images/projects/pilot.webp
featured: true
order: 0
---

## I already know where to click

When I test [Hati](/projects/hati), I know exactly how to split a bill. I put the buttons there. I wanted a way to see what might trip someone up the first time they opened it.

Pilot gives a simulated user a goal and a fresh browser. It sees screenshots of the interface and has to work out the next step from what’s on screen.

## Did it actually work?

A separate verifier checks the session screenshots against the task. I can open the offline HTML report, step through the run and see where it went sideways. Pilot also writes a fix plan I can take back to my coding agent.

## Testing a redesign

I ran six personas through three tasks, three times each. Before the redesign, they completed **18 of 54** runs. Afterward, they completed **49 of 54**.

Those numbers describe a simulation. The payments were simulated too. I use the results to decide which parts of the flow deserve a closer look with real people.

[See the report and try Pilot](https://github.com/itsalexi/pilot-ux)
