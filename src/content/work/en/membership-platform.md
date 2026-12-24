---
title: Membership platform for a private club
summary: Accounts, eight membership tiers billed monthly, instant plan changes and identity checks, built for a club that wanted to run memberships online.
kind: client
years: "2026"
order: 6
languages: [TypeScript]
stack: [Next.js, React, Supabase, PostgreSQL, Mercado Pago, MCP, Tailwind CSS, Vercel, Cloudflare, Resend, Stripe]
role: "Architecture and full build"
facts:
  - { k: "Tiers", v: "8, billed monthly" }
  - { k: "Card data on our servers", v: "None" }
  - { k: "Plan changes", v: "Instant, same billing date" }
---

## What the club needed

Members had to sign up, choose a tier, pay every month and manage their membership from any device, without anyone handling card data by hand.

## What I built

- Accounts with email verification and password recovery.
- Eight tiers with automatic monthly billing through Mercado Pago, and instant upgrades or downgrades: an upgrade charges the difference between plans and the billing date stays the same; a downgrade lowers the charge from the next payment.
- An online membership turns on only when the charge is approved, and each plan-change payment counts once. A daily job reconciles subscriptions.
- A member dashboard with the current plan, billing history and cancellation.
- Identity document upload from the member's profile, and a signed registration in PDF.
- A board panel: members, events with QR check-in, and a warning when a payment was not applied.
- A read-only MCP connector: the board asks Claude about memberships and payments, with admin-only access and a log of every query.
- Account confirmation and recovery email from the club's own domain.

## Architecture

Vercel for the app, Supabase for the database with row-level isolation between users, Mercado Pago for payments (no card data on our servers), Cloudflare in front, and Resend for email. The first version was tested with Stripe; production runs on Mercado Pago.
