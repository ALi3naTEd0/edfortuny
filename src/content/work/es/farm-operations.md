---
title: Apps de operación para una granja
summary: Herramientas multiplataforma para registrar lotes de cultivo y controlar entradas y salidas por lote y por sitio, con exportaciones y una sincronización que funciona para campo y oficina.
kind: client
years: "2025–2026"
order: 5
languages: [Python]
stack: [Flet, Tkinter, pandas, matplotlib, GitHub API, GitHub Actions, Asana]
role: "Apps, diseño de la sincronización, implementación de Asana"
facts:
  - { k: "Plataformas", v: "Escritorio · web · Android" }
  - { k: "Servidor que mantener", v: "Ninguno" }
  - { k: "Sin internet", v: "Sí, sincroniza al volver" }
---

## La situación

Una granja en crecimiento, con varios sitios, llevaba lotes e inventario en hojas de cálculo que se pasaban a mano.

## Qué construí

- **Control de lotes:** un solo código en Python (Flet) para escritorio, web y Android. Alta y edición de lotes por sitio, variedades y cantidades, resúmenes y gráficas, y exportación a CSV, Excel y PDF.
- **Entradas y salidas:** una app de escritorio para registrar movimientos de producto por lote y sitio, con filtros, edición directa, reportes de conciliación por lote y gráficas.
- **Sincronización sin servidor:** las dos apps sincronizan un archivo compartido por la API de GitHub, combinan cambios en lugar de sobrescribir, guardan respaldos automáticos y siguen funcionando sin internet.
- **Proceso:** implementación de Asana en tres sitios, con proyectos, plantillas de tareas y reglas para el personal de campo y de oficina.
