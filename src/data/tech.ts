import * as si from 'simple-icons';

// Logos from Simple Icons (CC0), keyed by the name shown on the site.
// Windows has no icon there, so it gets a plain four-pane glyph. Names without a logo show as text.
const windowsPath = 'M3 3h8.5v8.5H3zM12.5 3H21v8.5h-8.5zM3 12.5h8.5V21H3zM12.5 12.5H21V21h-8.5z';

const icons: Record<string, string> = {
  Claude: si.siClaude.path, MCP: si.siModelcontextprotocol.path,
  Go: si.siGo.path, Python: si.siPython.path, TypeScript: si.siTypescript.path, Kotlin: si.siKotlin.path, Dart: si.siDart.path,
  Svelte: si.siSvelte.path, 'Svelte 5': si.siSvelte.path, Flutter: si.siFlutter.path, React: si.siReact.path,
  'Next.js': si.siNextdotjs.path, 'Tailwind CSS': si.siTailwindcss.path, Astro: si.siAstro.path, pandas: si.siPandas.path,
  SQLite: si.siSqlite.path, PostgreSQL: si.siPostgresql.path, Supabase: si.siSupabase.path,
  Stripe: si.siStripe.path, 'Mercado Pago': si.siMercadopago.path, Resend: si.siResend.path,
  Cloudflare: si.siCloudflare.path, 'Cloudflare Workers': si.siCloudflareworkers.path, Vercel: si.siVercel.path,
  'GitHub Actions': si.siGithubactions.path, 'GitHub API': si.siGithub.path,
  Podman: si.siPodman.path, Docker: si.siDocker.path, AppImage: si.siAppimage.path, Flatpak: si.siFlatpak.path,
  Android: si.siAndroid.path, 'Android TV': si.siAndroid.path, Windows: windowsPath, Linux: si.siLinux.path,
  WhatsApp: si.siWhatsapp.path, Asana: si.siAsana.path, 'Google Workspace': si.siGoogle.path,
};

export const iconOf = (name: string): string | undefined => icons[name];

/** The moving strip on the home page: tools I actually use. */
export const strip = [
  'Claude', 'Go', 'Python', 'TypeScript', 'Kotlin', 'Dart', 'Svelte', 'Flutter', 'React', 'Next.js', 'Tailwind CSS', 'Astro',
  'SQLite', 'PostgreSQL', 'Supabase', 'Mercado Pago', 'Stripe', 'Resend', 'Cloudflare', 'Vercel', 'GitHub Actions',
  'Docker', 'Podman', 'MCP', 'n8n', 'WhatsApp', 'Asana', 'Android', 'Windows', 'Linux', 'Google Workspace',
];
