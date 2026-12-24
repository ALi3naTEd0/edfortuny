---
title: CatchMe
summary: A desktop download manager that pauses, resumes and survives restarts, with installers for Linux, Windows and macOS.
kind: product
years: "2025–2026"
order: 5
languages: [Go, Dart]
stack: [Flutter, WebSocket, Linux, Windows, macOS, GitHub Actions, AppImage, Inno Setup]
repo: https://github.com/ALi3naTEd0/CatchMe
cover: /img/catchme.webp
coverAlt: "CatchMe on macOS: downloads view with a link field and engine connected"
icon: /img/catchme-icon.png
role: "Engine rewrite, app, CI and installers"
facts:
  - { k: "Engine", v: "Go, parallel byte ranges" }
  - { k: "Survives", v: "Restarts, drops, stalls" }
  - { k: "Tested on", v: "Linux · macOS · Windows in CI" }
---

## What it is

A Flutter desktop app that starts its own Go engine and talks to it over a local WebSocket protected with a token.

## The rewrite

Version 2.0 is a full rewrite of the engine in idiomatic Go:

- Downloads split into byte ranges fetched in parallel, written to a single `.part` file.
- Retries with backoff, an inactivity watchdog, and progress saved to disk so a download survives a restart.
- Typed events fanned out to the app in real time.

## Quality

Table tests, fuzzing, benchmarks, race and goroutine-leak checks run in CI on Linux, macOS and Windows. The installers are tested on clean machines before each release.
