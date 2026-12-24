import { getCollection } from 'astro:content';

export type Lang = 'en' | 'es';
export const langs: Lang[] = ['en', 'es'];

/** Default language: Spanish lives at the root, English under /en/. */
export const defaultLang: Lang = 'es';

/** Prefix a site path with the language. */
export const href = (lang: Lang, path: string) => (lang === defaultLang ? path : `/en${path}`);

export const langOf = (pathname: string): Lang => (pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'es');

/** The same page in the other language. */
export function alternate(pathname: string): { lang: Lang; path: string } {
  if (langOf(pathname) === 'en') return { lang: 'es', path: pathname.replace(/^\/en/, '') || '/' };
  return { lang: 'en', path: `/en${pathname}` };
}

const slugOf = (id: string) => id.split('/').slice(1).join('/');

export async function getWork(lang: Lang) {
  const all = await getCollection('work', (e) => e.id.startsWith(`${lang}/`));
  return all.map((e) => ({ ...e, slug: slugOf(e.id) })).sort((a, b) => a.data.order - b.data.order);
}

export const ui = {
  en: {
    skip: 'Skip to content',
    nav: { work: 'Work', services: 'Services', contact: 'Contact' },
    available: 'Available',
    switchLabel: 'Leer en español',
    footEyebrow: 'Next step',
    footTitle: ['Got a process that eats your ', 'week', '?'],
    footLede: "Tell me how it works today. I'll tell you what I'd build, what it costs to keep running, and what I wouldn't automate.",
    footCta: 'Message me on WhatsApp',
    footFine: 'Mérida, Yucatán, Mexico',
    footBuilt: 'Built with Astro · static · no trackers',
    still: 'Pause animations', moving: 'Play animations',
    titleDefault: 'Eduardo Fortuny — Independent IT & software consultant',
    descDefault: 'I build and ship software end to end and automate the busywork. Go, Python, Svelte, Flutter, Cloudflare, CI/CD and AI automation. Mérida, Mexico.',
  },
  es: {
    skip: 'Saltar al contenido',
    nav: { work: 'Proyectos', services: 'Servicios', contact: 'Contacto' },
    available: 'Disponible',
    switchLabel: 'Read in English',
    footEyebrow: 'Siguiente paso',
    footTitle: ['¿Hay un proceso que se come tu ', 'semana', '?'],
    footLede: 'Cuéntame cómo funciona hoy. Te digo qué construiría, cuánto cuesta mantenerlo y qué no automatizaría.',
    footCta: 'Escríbeme por WhatsApp',
    footFine: 'Mérida, Yucatán, México',
    footBuilt: 'Hecho con Astro · estático · sin rastreadores',
    still: 'Pausar animaciones', moving: 'Activar animaciones',
    titleDefault: 'Eduardo Fortuny — Consultor independiente de TI y software',
    descDefault: 'Construyo software de punta a punta y automatizo el trabajo repetitivo. Go, Python, Svelte, Flutter, Cloudflare, CI/CD y automatización con IA. Mérida, México.',
  },
} as const;
