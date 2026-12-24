---
title: CatchMe
summary: Un gestor de descargas de escritorio que pausa, reanuda y sobrevive a reinicios, con instaladores para Linux, Windows y macOS.
kind: product
years: "2025–2026"
order: 5
languages: [Go, Dart]
stack: [Flutter, WebSocket, Linux, Windows, macOS, GitHub Actions, AppImage, Inno Setup]
repo: https://github.com/ALi3naTEd0/CatchMe
cover: /img/catchme.webp
coverAlt: "CatchMe en macOS: vista de descargas con el campo para pegar un enlace y el motor conectado"
icon: /img/catchme-icon.png
role: "Reescritura del motor, app, CI e instaladores"
facts:
  - { k: "Motor", v: "Go, rangos de bytes en paralelo" }
  - { k: "Aguanta", v: "Reinicios, cortes y bloqueos" }
  - { k: "Probado en", v: "Linux · macOS · Windows en CI" }
---

## Qué es

Una app de escritorio en Flutter que arranca su propio motor en Go y habla con él por un WebSocket local protegido con un token.

## La reescritura

La versión 2.0 reescribe por completo el motor en Go idiomático:

- Las descargas se parten en rangos de bytes que se bajan en paralelo y se escriben en un solo archivo `.part`.
- Reintentos con backoff, un vigilante de inactividad y el progreso guardado en disco, para que una descarga sobreviva a un reinicio.
- Eventos tipados que llegan a la app en tiempo real.

## Calidad

Pruebas por tabla, fuzzing, benchmarks y detección de race conditions y de goroutines perdidas corren en CI en Linux, macOS y Windows. Los instaladores se prueban en máquinas limpias antes de cada versión.
