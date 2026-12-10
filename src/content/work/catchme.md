---
title: CatchMe
summary: A desktop download manager that pauses, resumes and survives restarts, with installers for Linux, Windows and macOS.
kind: product
years: "2025–2026"
order: 2
stack: [Go, Flutter, WebSocket, GitHub Actions, AppImage, Inno Setup]
repo: https://github.com/ALi3naTEd0/CatchMe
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
