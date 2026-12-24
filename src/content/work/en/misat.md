---
title: MiSAT
summary: Tells you where you stand with SAT, Mexico's tax authority, what comes next and when, in plain Spanish. It reads your papers on your own device. In development.
kind: product
years: "2026 · in development"
order: 4
languages: [Dart]
stack: [Flutter, Android, Windows, macOS, Linux, GitHub Actions, Cloudflare Workers]
icon: /img/misat-icon.png
role: "Solo: idea, design and code"
facts:
  - { k: "Status", v: "Test draft, not released" }
  - { k: "Your papers", v: "Read on the device, never uploaded" }
  - { k: "How it calculates", v: "Fixed rules, no AI" }
---

## The problem

The tax authority answers in its own language. Many people don't know whether they owe anything, what they have to file or by when, and find out once there is a fine.

## What I'm building

- **A clear answer when it opens:** you're fine, something is due, or you're behind, each in its own colour, with an ordered list of what to do first.
- **Two ways to start:** answer a few questions, or open the tax certificate and compliance PDFs and let the app read them right there.
- **Step-by-step guides** with rough income tax and VAT figures, and an explanation for anything that isn't clear.
- **The month's invoices** from SAT's bulk download service, with the e-signature opened in memory only. So far tested against a simulated SAT.

![A MiSAT guide with the month's estimate](/img/misat-guia.webp)

## House rules

- What isn't known is asked, never assumed.
- If a case isn't covered, the app says so.
- The tax ID and the PDFs are not stored; the rest stays in an encrypted file on the device.

## What's missing

An accountant's review of the rules and wording, a security review, and tests with real papers. Until then it stays unreleased. It is not a SAT app.

*The people and amounts in the screenshots are invented.*
