---
slug: walkthrough
title: walkthrough
tagline: Record one Mac app while Claude drives it in the background, then render a demo with a cursor on every click.
techStack:
  - Swift
  - ScreenCaptureKit
  - AVFoundation
  - Core Image
  - Claude Code
liveUrl: null
githubUrl: 'https://github.com/itsalexi/walkthrough'
image: /images/projects/walkthrough.webp
featured: true
order: -1
---

## Who’s moving the mouse?

I wanted a video of someone splitting a bill in [Hati](/projects/hati). I also wanted to keep using my Mac while the demo ran.

Claude can drive the app in the background, but there’s a catch. The pointer on my screen is still mine. A recording can show a button changing state without showing anyone clicking it.

## A cursor for the video

walkthrough uses ScreenCaptureKit to record one Mac app. You can also pick a single window with `--window`. A Claude Code hook logs the clicks. When the recording ends, the renderer lines those events up with the frames and draws a cursor into the exported MP4.

In the demo, Claude works through a bill split in the iOS Simulator. You can follow each tap while my real pointer stays free.

## Running it locally

The recorder runs on your Mac and needs Screen Recording permission. Keep the target window visible enough to keep drawing. Some apps stop rendering when they’re minimized or completely covered.

[Watch the demo and try the CLI](https://github.com/itsalexi/walkthrough)
