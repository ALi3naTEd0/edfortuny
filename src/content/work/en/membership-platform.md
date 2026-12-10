---
title: Membership platform for a private club
summary: Accounts, five membership tiers billed monthly, plan changes with proration and identity checks, built for a club that wanted to run memberships online.
kind: client
years: "2026"
order: 4
stack: [Next.js, Vercel, Supabase, Stripe, Cloudflare, Resend]
role: "Architecture and full build"
facts:
  - { k: "Tiers", v: "5, billed monthly" }
  - { k: "Card data on our servers", v: "None" }
  - { k: "Plan changes", v: "Instant, prorated" }
---

## What the club needed

Members had to sign up, choose a tier, pay every month and manage their membership from any device, without anyone handling card data by hand.

## What I built

- Accounts with email verification and password recovery.
- Five tiers with automatic monthly billing through Stripe, and instant upgrades or downgrades with proration.
- A member dashboard with the current plan, billing history and cancellation.
- Identity document upload from the member's profile.
- Transactional email (confirmations, receipts, notices) from the club's own domain.

## Architecture

Vercel for the app, Supabase for the database with row-level isolation between users, Stripe for payments (no card data on our servers), Cloudflare in front, and Resend for email.
