---
title: Plataforma de membresías para un club privado
summary: Cuentas, ocho niveles de membresía con cobro mensual, cambios de plan al instante y verificación de identidad, para un club que quería manejar sus membresías en línea.
kind: client
years: "2026"
order: 4
stack: [Next.js, Vercel, Supabase, Mercado Pago, Stripe, Cloudflare, Resend]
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
- Ocho niveles con cobro mensual automático por Mercado Pago, y cambios de nivel al instante: al subir se paga la diferencia entre planes y la fecha de cobro no cambia.
- Un panel del socio con su plan actual, historial de pagos y cancelación.
- Carga del documento de identidad desde el perfil del socio.
- Correos automáticos (confirmaciones, recibos, avisos) desde el dominio del propio club.

## Arquitectura

Vercel para la app, Supabase para la base de datos con aislamiento por fila entre usuarios, Mercado Pago para los pagos (sin datos de tarjeta en nuestros servidores), Cloudflare al frente y Resend para el correo. La primera versión se probó con Stripe; en producción quedó Mercado Pago.
