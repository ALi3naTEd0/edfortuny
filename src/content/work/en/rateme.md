---
title: Rate Me!
summary: An open-source app to rate albums track by track, organize them in lists and share them. Now on F-Droid and Flathub.
kind: product
years: "2024–2026"
order: 3
languages: [Dart]
stack: [Flutter, SQLite, Android, Flatpak, GitHub Actions]
site: https://ali3nated0.github.io/RateMe/
repo: https://github.com/ALi3naTEd0/RateMe
stores:
  - { id: fdroid, url: "https://f-droid.org/packages/com.ali3nated0.rateme/" }
  - { id: flathub, url: "https://flathub.org/apps/io.github.ali3nated0.RateMe" }
cover: /img/rateme-album.webp
coverAlt: "Rate Me! 2.0: an album page in the color of its cover, with a rating for every track"
icon: /img/rateme-icon.png
role: "Solo: design, code, releases"
facts:
  - { k: "Sources", v: "Apple Music, Spotify, Deezer, Discogs, Bandcamp" }
  - { k: "Published in", v: "F-Droid · Flathub" }
  - { k: "Runs on", v: "Android · Linux · Windows · macOS" }
---

## What it does

Rate Me! lets music lovers rate every song of an album on a 0–10 scale and get an overall view of the album. Albums come from Apple Music, Spotify, Deezer, Discogs and Bandcamp, and can be organized into custom lists with personal notes. The collection works offline.

## Version 2.0

- **A full redesign:** a fixed menu with Collection, Search and Lists that adapts to phones and narrow windows. Every album takes the true color of its cover.
- **Fewer steps:** an album saves itself with its first rating, note or list.
- **One complete backup:** an import either completes or changes nothing.
- **Spotify links without keys:** the app finds the same album on Apple Music or Deezer.

## How it's built

One Flutter codebase for Android, Linux, Windows and macOS, with the data in SQLite. GitHub Actions runs the tests, builds the installers and checks that the app opens on each system before it is published.

Both free-software stores reviewed and accepted it: F-Droid for Android and Flathub for Linux. Installed from there, every new version arrives by itself.

![Rate Me! 2.0 collection: covers with their rating, search and sorting](/img/rateme-collection.webp)
