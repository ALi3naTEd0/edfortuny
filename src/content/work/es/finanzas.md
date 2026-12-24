---
title: Finanzas
summary: "Una app que contesta una sola pregunta: ¿cuánto puedo gastar hoy sin dejar de cubrir lo que vence? Funciona sin internet y el servidor nunca ve tus números."
kind: product
years: "2026 · en uso, por invitación"
order: 2
languages: [TypeScript]
stack: [Preact, Vite, PWA, Cloudflare Workers, D1, MCP]
icon: /img/finanzas-icon.svg
role: "Solo: idea, diseño, código y cifrado"
facts:
  - { k: "Lo que guarda el servidor", v: "Solo datos cifrados" }
  - { k: "Sin internet", v: "Abre, anota y sincroniza al volver" }
  - { k: "Entrar", v: "Código o passkey, y un QR para otro aparato" }
---

## El problema

Las apps de gastos te cuentan en qué se te fue el dinero. La decisión, en cambio, se toma antes: frente a la caja, sin saber cuánto de lo que hay en la cuenta ya tiene dueño.

## Qué construí

- **Una cifra al abrir.** Resta lo que vence antes del siguiente pago, aparta lo que viene después y dice cuánto queda para hoy y para cada día.
- **"¿Me alcanza?"** Escribes un precio y te dice cómo quedaría el día antes de comprar.
- **Pagos, tarjetas y plan de deuda:** calendario de vencimientos, pagos en partes, intereses con IVA y cuánto se ahorra pagando un poco más.
- **Movimientos del banco por CSV,** sin duplicados y con categorías que recuerdan tus correcciones.
- **Tres temas,** claro y oscuro, y un botón para ocultar los montos.

![Finanzas en la computadora, con datos inventados: lo que se puede gastar hoy, los próximos pagos y la semana](/img/finanzas-desk.webp)

## Privacidad desde el diseño

Los datos se cifran en el aparato antes de salir. El servidor (un Worker de Cloudflare con D1) comprueba quién entra y guarda texto que no puede leer. A cambio, sin el código, los aparatos ni el respaldo no hay forma de recuperarlos, y la app lo dice al crear la cuenta.

## Claude como un aparato más

Un servidor MCP local se vincula igual que un celular: baja los datos cifrados, los abre en la computadora y deja que Claude conteste "¿cuánto puedo gastar?" o anote un gasto. Todo cambio se puede deshacer, y si otro aparato tocó lo mismo a la vez, no se guarda nada y avisa.

*Las capturas usan datos inventados.*
