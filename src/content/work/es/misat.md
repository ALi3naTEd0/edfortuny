---
title: MiSAT
summary: Te dice cómo estás con el SAT, qué sigue y cuándo, en español sencillo. Lee tus papeles en tu propio aparato. En desarrollo.
kind: product
years: "2026 · en desarrollo"
order: 4
languages: [Dart]
stack: [Flutter, Android, Windows, macOS, Linux, GitHub Actions, Cloudflare Workers]
icon: /img/misat-icon.png
role: "Solo: idea, diseño y código"
facts:
  - { k: "Estado", v: "Borrador de prueba, sin publicar" }
  - { k: "Tus papeles", v: "Se leen en el aparato, no se suben" }
  - { k: "Lo que calcula", v: "Reglas fijas, sin IA" }
---

## El problema

El SAT contesta en su idioma. Mucha gente no sabe si debe algo, qué le toca presentar ni para cuándo, y se entera cuando ya hay multa.

## Qué estoy construyendo

- **Una respuesta clara al abrir:** vas bien, te toca algo o estás atrasado, cada una con su color, y una lista ordenada de qué hacer primero.
- **Dos formas de empezar:** contestar unas preguntas, o abrir la constancia y la opinión de cumplimiento en PDF para que la app las lea ahí mismo.
- **Guías paso a paso** con cálculos aproximados de ISR e IVA y una explicación para cuando algo no se entiende.
- **Las facturas del mes** desde la descarga masiva del SAT, con la e.firma abierta solo en memoria. Hasta ahora probado con un SAT simulado.

![Una guía de MiSAT con el cálculo aproximado del mes](/img/misat-guia.webp)

## Reglas del proyecto

- Lo que no se sabe se pregunta; nunca se da por bueno.
- Si un caso no está cubierto, la app lo dice.
- El RFC y los PDF no se guardan; lo demás queda en un archivo cifrado en el aparato.

## Lo que falta

Que un contador revise las reglas y los textos, una revisión de seguridad y probar con papeles reales. Hasta entonces no se publica. No es una app del SAT.

*Las personas y cantidades de las capturas son inventadas.*
