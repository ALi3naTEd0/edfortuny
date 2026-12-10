---
title: Automatización y agentes de IA
summary: Flujos propios que mandan el mensaje correcto por WhatsApp en el momento correcto, y equipos de agentes de IA coordinados por un orquestador.
kind: client
years: "2025–2026"
order: 6
stack: [n8n, Podman, WhatsApp, Claude, respond.io]
role: "Diseño, hospedaje y capacitación"
facts:
  - { k: "Hospedaje", v: "Propio, en contenedores" }
  - { k: "Entrega", v: "WhatsApp" }
  - { k: "Infraestructura extra para la IA v1", v: "Ninguna" }
---

## Automatización de flujos

Corro n8n en mis propios contenedores de Podman y armo flujos que toman datos de las herramientas que el negocio ya usa y mandan avisos y resúmenes diarios por WhatsApp. Para una inmobiliaria configuré WhatsApp Business en respond.io: bandeja unificada, etiquetas de contactos, asignación, respuestas guardadas y automatizaciones sencillas, y capacité al equipo para usarlo.

## IA multiagente

Para quien quiere un "equipo" de IA en lugar de un solo chat, diseño configuraciones donde un orquestador decide qué agente especialista responde (estrategia, edición, análisis, investigación), lleva un perfil de la persona que crece con el uso y trabaja solo con los datos que ella le da. La primera versión corre dentro de la propia suscripción de IA del cliente, sin infraestructura extra.
