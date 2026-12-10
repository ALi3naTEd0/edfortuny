---
title: Plataforma de membresías para un club privado
summary: Cuentas, cinco niveles de membresía con cobro mensual, cambios de plan con prorrateo y verificación de identidad, para un club que quería manejar sus membresías en línea.
kind: client
years: "2026"
order: 4
stack: [Next.js, Vercel, Supabase, Stripe, Cloudflare, Resend]
role: "Arquitectura y desarrollo completo"
facts:
  - { k: "Niveles", v: "5, con cobro mensual" }
  - { k: "Datos de tarjeta en nuestros servidores", v: "Ninguno" }
  - { k: "Cambios de plan", v: "Inmediatos, con prorrateo" }
---

## Lo que el club necesitaba

Los socios tenían que registrarse, elegir un nivel, pagar cada mes y administrar su membresía desde cualquier dispositivo, sin que nadie manejara datos de tarjeta a mano.

## Qué construí

- Cuentas con verificación de correo y recuperación de contraseña.
- Cinco niveles con cobro mensual automático por Stripe, y cambios de nivel al instante, con prorrateo.
- Un panel del socio con su plan actual, historial de pagos y cancelación.
- Carga del documento de identidad desde el perfil del socio.
- Correos automáticos (confirmaciones, recibos, avisos) desde el dominio del propio club.

## Arquitectura

Vercel para la app, Supabase para la base de datos con aislamiento por fila entre usuarios, Stripe para los pagos (sin datos de tarjeta en nuestros servidores), Cloudflare al frente y Resend para el correo.
