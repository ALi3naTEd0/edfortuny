---
title: MiSalaTV
summary: Un historial de lo que ves, en tu propia casa. Todo lo que ves en la tele, el celular o el navegador llega a un solo historial y se manda a Trakt y Simkl por ID.
kind: product
years: "2026 · beta pública"
order: 1
languages: [Go, TypeScript, Kotlin]
stack: [Svelte 5, SQLite, Cloudflare Workers, D1, Durable Objects, Android TV, WebExtensions, Docker, GitHub Actions]
site: https://misalatv-api.edfortuny-66a.workers.dev
repo: https://github.com/ALi3naTEd0/misalatv
cover: /img/misalatv-now.webp
coverAlt: "Dashboard de MiSalaTV: lo que se está viendo a pantalla completa, con calidad, progreso y hora de fin"
icon: /img/misalatv-icon.png
role: "Diseño, código, infraestructura y empaquetado"
facts:
  - { k: "Dónde vive tu historial", v: "En tu computadora, nunca en la nube" }
  - { k: "Disponible para", v: "Linux · macOS · Windows · Docker · Android · Android TV" }
  - { k: "Paquetes por versión", v: ".deb · .rpm · Arch · .pkg · instalador de Windows · APK" }
  - { k: "Extensión", v: "Publicada en Chrome y Firefox" }
---

## El problema

Quien paga varias plataformas de streaming ve todo en la tele, y nada lleva el registro. Hay scrobblers, pero cada uno cubre una sola app o un solo navegador, y los servicios en la nube pueden cerrar y llevarse tu historial.

## Qué construí

- **Un binario en Go que corre en casa** (PC, Mac o NAS). Escucha a los Android TV por ADB y a Plex, Jellyfin, Emby y Kodi, separa y retoma sesiones, identifica los títulos con TMDB y guarda el historial en SQLite.
- **Identificación sin preguntar.** Lee lo que publica cada app y cruza servicio, país, nombre del episodio y duración. Para Netflix y Prime Video lo cruza con la actividad de la propia cuenta, sin contraseñas ni APIs privadas del reproductor.
- **Un dashboard en Svelte 5 dentro del binario:** lo que se está viendo con calidad y HDR, historial, "lo que sigue", dónde ver cada título en cada país, un resumen del año, el costo por hora de cada plataforma, y una lista que te avisa cuando un título llega a un servicio que ya pagas.
- **Apps en Kotlin para Android TV y celular.** La de la tele registra lo que se reproduce y lo guarda si la computadora está apagada. La del celular abre tu dashboard, trae un widget y manda títulos a la tele.
- **Una extensión para Chrome y Firefox,** con un solo código, para que lo que ves en la laptop llegue al mismo historial. Publicada en Chrome Web Store y Firefox Add-ons.
- **Un sitio en Cloudflare:** cuentas con passkey o enlace por correo, vinculación de cada casa con una llave firmada, y un relay por WebSocket en Durable Objects para abrir tu dashboard desde cualquier lugar sin abrir puertos. El historial nunca sale de la casa; la nube solo pasa las peticiones.

![Historial de MiSalaTV, día por día](/img/misalatv-history.webp)

![Estadísticas de MiSalaTV: horas por servicio y semana por semana](/img/misalatv-insights.webp)

## Arquitectura

![Arquitectura: el historial se queda en tu computadora; misala.tv solo inicia sesión y pasa peticiones por un WebSocket abierto desde casa](/img/misalatv-architecture.svg)

![Página de cuenta de misala.tv: entra con passkey o con un enlace por correo](/img/misalatv-account.webp)

## Cómo se publica

Un solo tag genera binarios para Linux, macOS y Windows, un `.pkg` para macOS, un instalador de Windows por usuario, paquetes `.deb`, `.rpm` y de Arch, una imagen de Docker y las dos apps de Android. Con el instalador de Windows o el archivo comprimido, MiSalaTV baja y verifica cada versión nueva y se actualiza solo mientras no se reproduce nada. Las apps de tele y celular también se actualizan solas, con tu permiso.
