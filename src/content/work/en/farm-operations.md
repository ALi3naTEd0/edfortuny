---
title: Operations apps for a farm
summary: Cross-platform tools to register crop batches and track product in and out by batch and site, with exports and sync that work for field and office teams.
kind: client
years: "2025–2026"
order: 7
languages: [Python]
stack: [Flet, Tkinter, pandas, matplotlib, GitHub API, GitHub Actions, Asana]
role: "Apps, sync design, Asana rollout"
facts:
  - { k: "Platforms", v: "Desktop · web · Android" }
  - { k: "Server to maintain", v: "None" }
  - { k: "Offline", v: "Yes, syncs when back" }
---

## The situation

A growing farm with several sites tracked batches and stock in spreadsheets passed around by hand.

## What I built

- **Batch control:** one Python codebase (Flet) for desktop, web and Android. Create and edit batches by site, assign varieties and quantities, see summaries and charts, and export to CSV, Excel and PDF.
- **In/out log:** a desktop app to register product movements by batch and site, with filters, inline editing, per-batch reconciliation reports and charts.
- **Sync without a server:** both apps sync a shared file through the GitHub API, merge instead of overwriting, keep automatic backups, and keep working offline.
- **Process:** an Asana rollout across three sites, with projects, task templates and rules for field and office staff.
