---
title: Finanzas
summary: "An app that answers one question: how much can I spend today and still cover what is due? It works offline, and the server never sees your numbers."
kind: product
years: "2026 · in use, by invitation"
order: 2
languages: [TypeScript]
stack: [Preact, Vite, PWA, Cloudflare Workers, D1, MCP]
icon: /img/finanzas-icon.svg
role: "Solo: idea, design, code and encryption"
facts:
  - { k: "What the server stores", v: "Encrypted data only" }
  - { k: "Offline", v: "Opens, records, syncs when back" }
  - { k: "Signing in", v: "Code or passkey, and a QR for another device" }
---

## The problem

Expense apps tell you where the money went. The decision comes earlier: at the till, without knowing how much of what is in the account is already spoken for.

## What I built

- **One figure when it opens.** It takes away what is due before the next payday, sets aside for what comes later, and says how much is left for today and for each day.
- **"Can I afford this?"** Type a price and see how the day would look before buying.
- **Bills, cards and a debt plan:** a calendar of due dates, payments in parts, interest with VAT, and what paying a little more saves.
- **Bank transactions from a CSV,** without duplicates, in categories that remember your corrections.
- **Three themes,** light and dark, and a button that hides the amounts.

![Finanzas on a computer, with invented data: what can be spent today, the next bills and the week](/img/finanzas-desk.webp)

## Private by design

Data is encrypted on the device before it leaves. The server (a Cloudflare Worker with D1) checks who is signing in and stores text it cannot read. The price of that: without the code, the devices or the backup, nobody can recover it, and the app says so when you create the account.

## Claude as one more device

A local MCP server links the way a phone does: it pulls the encrypted data, opens it on the computer, and lets Claude answer "how much can I spend?" or record an expense. Every change can be undone, and if another device touched the same thing at the same time, nothing is saved and it says so.

*Screenshots use invented data.*
