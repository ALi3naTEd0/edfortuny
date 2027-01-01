---
title: misala.tv
summary: "The dashboard for everything you watch, on the TV or in the browser: what's playing, what's next, where to find it and what it costs you. It fills itself in and stays at home."
kind: product
years: "2026 · public beta"
order: 1
languages: [Go, TypeScript, Kotlin]
stack: [Svelte 5, SQLite, Cloudflare Workers, D1, Durable Objects, Android TV, WebExtensions, Docker, GitHub Actions]
site: https://misala.tv
repo: https://github.com/ALi3naTEd0/misalatv
stores:
  - { id: microsoft, url: "https://apps.microsoft.com/detail/9N2NGKQZN9P2" }
  - { id: chrome, url: "https://chromewebstore.google.com/detail/misalatv/npeodimajnbbafihhmaddnoeoofninfj" }
  - { id: firefox, url: "https://addons.mozilla.org/firefox/addon/misalatv/" }
  - { id: aur, url: "https://aur.archlinux.org/packages/misalatv-bin" }
cover: /img/misalatv-now.webp
coverAlt: "misala.tv dashboard: what is playing, full width, with quality, progress and end time"
icon: /img/misalatv-icon.svg
role: "Design, code, infrastructure, packaging"
facts:
  - { k: "Where your history lives", v: "Your computer, never the cloud" }
  - { k: "Ships to", v: "Linux · macOS · Windows · Docker · Android · Android TV" }
  - { k: "Packages per release", v: ".deb · .rpm · Arch · .pkg · Windows installer · APK" }
  - { k: "Published in", v: "Microsoft Store · Chrome · Firefox · AUR" }
---

## The problem

People who pay for several streaming services watch everything on the TV, and nothing keeps track of it. Scrobblers exist, but each one covers a single app or a single browser, and hosted trackers can close and take your history with them.

## What I built

- **A Go binary that runs at home** (PC, Mac or NAS). It listens to Android TV boxes over ADB to Plex, Jellyfin, Emby and Kodi, and to the computer's own players (VLC, mpv); it splits and resumes sessions, identifies titles with TMDB, and keeps the history in SQLite.
- **Identification without asking.** It reads what each app publishes and matches by service, country, episode name and runtime. For Netflix and Prime Video it matches against the account's own activity, without passwords or private player APIs.
- **A Svelte 5 dashboard embedded in the binary:** now playing with quality and HDR, history, "up next", where to watch each title in every country, a yearly recap, cost per hour of each service, and a list that tells you when a title lands on a service you pay for.
- **Kotlin apps for Android TV and phones.** The TV app records what plays and keeps it while the computer is off. The phone app opens your dashboard, has a widget and sends titles to the TV.
- **A browser extension for Chrome and Firefox,** built from one codebase, so what you watch on a laptop lands in the same history. It is in the Chrome Web Store and Firefox Add-ons.
- **misala.tv, on Cloudflare:** accounts open to everyone, with passkeys or email links, linking each home with a signed key, and a WebSocket relay on Durable Objects to open your dashboard from anywhere without opening ports. The history never leaves the house; the cloud only passes requests.

![misala.tv history, day by day](/img/misalatv-history.webp)

![misala.tv insights: hours per service and week by week](/img/misalatv-insights.webp)

## Architecture

![Architecture: the history stays on your computer; misala.tv only signs you in and relays requests over a WebSocket opened from home](/img/misalatv-architecture.svg)

![misala.tv account page: sign in with a passkey or an email link](/img/misalatv-account.webp)

## How it ships

One tag builds binaries for Linux, macOS and Windows, a macOS `.pkg`, a per-user Windows installer, `.deb`, `.rpm` and Arch packages, a Docker image and both Android apps. On Windows it also installs from the Microsoft Store; on Ubuntu, Debian or Fedora its own repository brings each version with the system's updates, and on Arch it is in the AUR. Installed with the Windows installer or from an archive, misala.tv downloads and checks each new version and updates itself while nothing plays. The TV and phone apps update themselves too, once you allow it.
