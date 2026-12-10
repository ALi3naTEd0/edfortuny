---
title: MiSalaTV
summary: A self-hosted watch history. Everything you watch on the TV or in the browser lands in one history at home, and goes to Trakt and Simkl by ID.
kind: product
years: "2026 · public beta"
order: 1
stack: [Go, SQLite, Svelte 5, Cloudflare Workers, D1, Durable Objects, WebExtensions, GitHub Actions]
repo: https://github.com/ALi3naTEd0/misalatv
cover: /img/misalatv-landing.webp
coverAlt: "MiSalaTV landing page: Everything you watch, logged by itself, with a now-playing card"
icon: /img/misalatv-icon.png
role: "Design, code, infrastructure, packaging"
facts:
  - { k: "Where your history lives", v: "Your computer, never the cloud" }
  - { k: "Ships to", v: "Linux · macOS · Windows" }
  - { k: "Packages per release", v: ".deb · .rpm · Arch · .pkg · Windows installer" }
  - { k: "Browser extension", v: "Chrome + Firefox, one codebase" }
---

## The problem

People who pay for several streaming services watch everything on the TV, and nothing keeps track of it. Scrobblers exist, but each one covers a single app or a single browser, and hosted trackers can close and take your history with them.

## What I built

- **A Go binary that runs at home** (PC, Mac or NAS). It listens to Android TV boxes over ADB and to Plex, splits and resumes sessions, identifies titles with TMDB, and keeps the history in SQLite.
- **Identification without asking.** It reads what each app publishes and matches by service, country, episode name and runtime. For Netflix and Prime Video it matches against the account's own activity, without passwords or private player APIs.
- **A Svelte 5 dashboard embedded in the binary:** now playing with quality and HDR, history, "up next", a yearly recap, cost per hour of each service, and a watchlist that tells you when a title lands on a service you pay for.
- **A browser extension for Chrome and Firefox,** built from one codebase, so what you watch on a laptop lands in the same history. Submitted to both stores.
- **misala.tv on Cloudflare:** accounts with passkeys or email links, linking each home with a signed key, and a WebSocket relay on Durable Objects to open your dashboard from anywhere without opening ports. The history never leaves the house; the cloud only passes requests.

## Architecture

![Architecture: the history stays on your computer; misala.tv only signs you in and relays requests over a WebSocket opened from home](/img/misalatv-architecture.svg)

![misala.tv account page: sign in with a passkey or an email link](/img/misalatv-account.webp)

## How it ships

One tag builds binaries for Linux, macOS and Windows, a macOS `.pkg`, a per-user Windows installer, and `.deb`, `.rpm` and Arch packages, all installed and tested in CI.
