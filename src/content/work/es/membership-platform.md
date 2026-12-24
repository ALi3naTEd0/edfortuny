---
title: Plataforma de membresías para un club privado
summary: Cuentas, ocho niveles de membresía con cobro mensual, cambios de plan al instante y verificación de identidad, para un club que quería manejar sus membresías en línea.
kind: client
years: "2026"
order: 6
languages: [TypeScript]
stack: [Next.js, React, Supabase, PostgreSQL, Mercado Pago, MCP, Tailwind CSS, Vercel, Cloudflare, Resend, Stripe]
role: "Arquitectura y desarrollo completo"
facts:
  - { k: "Niveles", v: "8, con cobro mensual" }
  - { k: "Datos de tarjeta en nuestros servidores", v: "Ninguno" }
  - { k: "Cambios de plan", v: "Inmediatos, sin mover la fecha de cobro" }
---

## Lo que el club necesitaba

Los socios tenían que registrarse, elegir un nivel, pagar cada mes y administrar su membresía desde cualquier dispositivo, sin que nadie manejara datos de tarjeta a mano.

## Qué construí

- Cuentas con verificación de correo y recuperación de contraseña.
- Ocho niveles con cobro mensual automático por Mercado Pago, y cambios de nivel al instante: al subir se paga la diferencia entre planes y la fecha de cobro no cambia; al bajar, el cobro se reduce desde el siguiente pago.
- Una membresía en línea se activa solo cuando el cobro queda aprobado, y cada pago de cambio de plan vale una sola vez. Un proceso diario concilia las suscripciones.
- Un panel del socio con su plan actual, historial de pagos y cancelación.
- Carga del documento de identidad desde el perfil del socio y firma del registro en PDF.
- Un panel para la directiva: socios, eventos con registro de entrada por QR y avisos si un pago no se aplicó.
- Un conector MCP de solo lectura: la directiva le pregunta a Claude por membresías y pagos, con acceso solo para administradores y bitácora de cada consulta.
- Correos de confirmación y recuperación de cuenta desde el dominio del propio club.

## Arquitectura

Vercel para la app, Supabase para la base de datos con aislamiento por fila entre usuarios, Mercado Pago para los pagos (sin datos de tarjeta en nuestros servidores), Cloudflare al frente y Resend para el correo. La primera versión se probó con Stripe; en producción quedó Mercado Pago.
