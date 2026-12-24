// Full-colour logos live in public/tech (sources and licences in LICENSES.txt), keyed by the name shown on the site.
// Names without a logo show as text.
const icons: Record<string, string> = {
  Claude: 'claude', MCP: 'mcp', n8n: 'n8n',
  Go: 'go', Python: 'python', TypeScript: 'typescript', Kotlin: 'kotlin', Dart: 'dart',
  Svelte: 'svelte', 'Svelte 5': 'svelte', Flutter: 'flutter', React: 'react', Preact: 'preact', 'Next.js': 'nextjs',
  'Tailwind CSS': 'tailwind', Astro: 'astro', Vite: 'vite', pandas: 'pandas', WebSocket: 'websocket', PWA: 'pwa',
  SQLite: 'sqlite', PostgreSQL: 'postgresql', Supabase: 'supabase',
  Stripe: 'stripe', 'Mercado Pago': 'mercadopago', Resend: 'resend',
  Cloudflare: 'cloudflare', D1: 'cloudflare', 'Cloudflare Workers': 'workers', 'Durable Objects': 'workers', Vercel: 'vercel',
  'GitHub Actions': 'actions', 'GitHub API': 'github',
  Podman: 'podman', Docker: 'docker', AppImage: 'appimage', Flatpak: 'flatpak',
  Android: 'android', 'Android TV': 'android', Windows: 'windows', Linux: 'linux', macOS: 'apple',
  WhatsApp: 'whatsapp', Asana: 'asana', 'Google Workspace': 'google',
};

export const iconOf = (name: string): string | undefined => icons[name] && `/tech/${icons[name]}.svg`;

/** Logos that already spell the name, so the name is not repeated next to them. */
export const isWordmark = (name: string) => name === 'Go' || name === 'PWA';

/** The two moving rows on the home page: tools I actually use. */
export const strip = [
  ['Claude', 'Go', 'Python', 'TypeScript', 'Kotlin', 'Dart', 'Svelte', 'Flutter', 'React', 'Preact', 'Next.js', 'Tailwind CSS', 'Astro', 'SQLite', 'PostgreSQL', 'Supabase'],
  ['Mercado Pago', 'Stripe', 'Resend', 'Cloudflare', 'Vercel', 'GitHub Actions', 'Docker', 'Podman', 'MCP', 'n8n', 'WhatsApp', 'Asana', 'Android', 'Windows', 'Linux', 'macOS', 'Google Workspace'],
];
