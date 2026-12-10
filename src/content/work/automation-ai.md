---
title: Automation and AI agents
summary: Self-hosted workflows that send the right message to WhatsApp at the right time, and teams of AI agents coordinated by an orchestrator.
kind: client
years: "2025–2026"
order: 6
stack: [n8n, Podman, WhatsApp, Claude, respond.io]
role: "Design, hosting, training"
facts:
  - { k: "Hosting", v: "Self-hosted, containers" }
  - { k: "Delivery", v: "WhatsApp" }
  - { k: "Extra infra for AI v1", v: "None" }
---

## Workflow automation

I run n8n self-hosted in Podman containers and build workflows that pull data from the tools a business already uses and deliver alerts and daily summaries to WhatsApp. For a real estate agency I set up WhatsApp Business on respond.io: a unified inbox, contact tags, routing, saved replies and simple automations, and trained the team to use it.

## Multi-agent AI

For people who want an AI "team" rather than a single chat, I design setups where an orchestrator decides which specialized agent answers (strategy, editing, analysis, research), keeps a profile of the person that grows with use, and works only with the data they provide. The first version runs inside the client's own AI subscription, with no extra infrastructure.
