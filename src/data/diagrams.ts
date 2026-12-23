import type { DNode, DEdge } from '../components/Diagram.astro';

type D = { title: string; width: number; height: number; nodes: DNode[]; edges: DEdge[] };

const base: Record<string, D> = {
  'membership-platform': {
    title: 'Membership platform: members reach the app through Cloudflare; the app uses Supabase for accounts and data, Mercado Pago for billing and Resend for email.',
    width: 780, height: 330,
    nodes: [
      { id: 'm', x: 10, y: 136, w: 130, label: 'Member', sub: 'any device' },
      { id: 'cf', x: 180, y: 136, w: 130, label: 'Cloudflare', sub: 'DNS · edge', kind: 'ext' },
      { id: 'app', x: 350, y: 126, w: 170, h: 78, label: 'Web app', sub: 'Vercel', kind: 'hub' },
      { id: 'sb', x: 590, y: 18, w: 180, label: 'Supabase', sub: 'auth · row-level isolation', kind: 'ext' },
      { id: 'st', x: 590, y: 136, w: 180, label: 'Mercado Pago', sub: '8 tiers · monthly', kind: 'ext' },
      { id: 'rs', x: 590, y: 254, w: 180, label: 'Resend', sub: 'mail from club domain', kind: 'ext' },
    ],
    edges: [
      { from: 'm', to: 'cf' }, { from: 'cf', to: 'app' },
      { from: 'app', to: 'sb', label: 'accounts' },
      { from: 'app', to: 'st', label: 'billing', dashed: true },
      { from: 'app', to: 'rs', label: 'receipts' },
    ],
  },
  'farm-operations': {
    title: 'Farm operations: field and office teams use two Python apps that sync a shared file through the GitHub API, with backups and exports.',
    width: 780, height: 330,
    nodes: [
      { id: 'z', x: 0, y: 0, w: 380, h: 330, label: 'Field + office', kind: 'zone' },
      { id: 'f', x: 20, y: 48, w: 160, label: 'Batch control', sub: 'Flet · Android/web', kind: 'hub' },
      { id: 'o', x: 20, y: 150, w: 160, label: 'In/out log', sub: 'Tkinter · desktop', kind: 'hub' },
      { id: 'x', x: 20, y: 252, w: 160, label: 'Exports', sub: 'CSV · Excel · PDF' },
      { id: 'c', x: 210, y: 150, w: 150, label: 'Local cache', sub: 'works offline' },
      { id: 'g', x: 470, y: 100, w: 200, h: 78, label: 'Shared file', sub: 'GitHub API · merge', kind: 'ext' },
      { id: 'b', x: 470, y: 240, w: 200, label: 'Auto backups', sub: 'every sync', kind: 'ext' },
      { id: 'a', x: 470, y: 8, w: 200, label: 'Asana', sub: '3 sites · templates', kind: 'ext' },
    ],
    edges: [
      { from: 'f', to: 'c' }, { from: 'o', to: 'c' }, { from: 'o', to: 'x' },
      { from: 'c', to: 'g', label: 'sync', dashed: true },
      { from: 'g', to: 'b' },
    ],
  },
  'automation-ai': {
    title: 'Automation and AI: n8n pulls from business tools and delivers WhatsApp alerts; an orchestrator routes requests to specialist agents with a shared profile.',
    width: 780, height: 360,
    nodes: [
      { id: 'z1', x: 0, y: 0, w: 780, h: 150, label: 'Workflows', kind: 'zone' },
      { id: 'src', x: 20, y: 52, w: 170, label: 'Business tools', sub: 'sheets · APIs · CRM' },
      { id: 'n8n', x: 300, y: 46, w: 180, h: 72, label: 'n8n', sub: 'self-hosted · Podman', kind: 'hub' },
      { id: 'wa', x: 590, y: 52, w: 170, label: 'WhatsApp', sub: 'alerts · summaries', kind: 'ext' },
      { id: 'z2', x: 0, y: 176, w: 780, h: 184, label: 'Multi-agent AI', kind: 'zone' },
      { id: 'u', x: 20, y: 236, w: 150, label: 'You', sub: 'one chat' },
      { id: 'or', x: 230, y: 230, w: 180, h: 72, label: 'Orchestrator', sub: 'routes · remembers', kind: 'hub' },
      { id: 'a1', x: 500, y: 200, w: 120, h: 46, label: 'Strategy' },
      { id: 'a2', x: 640, y: 200, w: 120, h: 46, label: 'Editing' },
      { id: 'a3', x: 500, y: 290, w: 120, h: 46, label: 'Analysis' },
      { id: 'a4', x: 640, y: 290, w: 120, h: 46, label: 'Research' },
    ],
    edges: [
      { from: 'src', to: 'n8n', label: 'schedule · webhook' },
      { from: 'n8n', to: 'wa', label: 'send', dashed: true },
      { from: 'u', to: 'or' },
      { from: 'or', to: 'a1' }, { from: 'or', to: 'a3' },
    ],
  },
};

const es: Record<string, string> = {
  // titles
  'Membership platform: members reach the app through Cloudflare; the app uses Supabase for accounts and data, Mercado Pago for billing and Resend for email.':
    'Plataforma de membresías: los socios entran a la app a través de Cloudflare; la app usa Supabase para cuentas y datos, Mercado Pago para cobros y Resend para correo.',
  'Farm operations: field and office teams use two Python apps that sync a shared file through the GitHub API, with backups and exports.':
    'Operación agrícola: campo y oficina usan dos apps en Python que sincronizan un archivo compartido por la API de GitHub, con respaldos y exportaciones.',
  'Automation and AI: n8n pulls from business tools and delivers WhatsApp alerts; an orchestrator routes requests to specialist agents with a shared profile.':
    'Automatización e IA: n8n toma datos de las herramientas del negocio y manda avisos por WhatsApp; un orquestador reparte cada petición entre agentes especialistas con un perfil compartido.',
  // nodes and edges
  Member: 'Socio', 'any device': 'cualquier dispositivo', 'Web app': 'App web',
  'auth · row-level isolation': 'auth · aislamiento por fila', '8 tiers · monthly': '8 niveles · mensual',
  'mail from club domain': 'correo del dominio del club', accounts: 'cuentas', billing: 'cobros', receipts: 'recibos',
  'Field + office': 'Campo + oficina', 'Batch control': 'Control de lotes', 'In/out log': 'Entradas y salidas',
  Exports: 'Exportaciones', 'Local cache': 'Caché local', 'works offline': 'funciona sin red',
  'Shared file': 'Archivo compartido', 'Auto backups': 'Respaldos', 'every sync': 'en cada sync',
  '3 sites · templates': '3 sitios · plantillas', sync: 'sync',
  Workflows: 'Flujos', 'Business tools': 'Herramientas', 'sheets · APIs · CRM': 'hojas · APIs · CRM',
  'alerts · summaries': 'avisos · resúmenes', 'Multi-agent AI': 'IA multiagente', You: 'Tú', 'one chat': 'un solo chat',
  Orchestrator: 'Orquestador', 'routes · remembers': 'reparte · recuerda', Strategy: 'Estrategia', Editing: 'Edición',
  Analysis: 'Análisis', Research: 'Investigación', 'schedule · webhook': 'horario · webhook', send: 'envía',
  'GitHub API · merge': 'API de GitHub · fusiona', 'self-hosted · Podman': 'en casa · Podman', 'Tkinter · desktop': 'Tkinter · escritorio',
};

const tr = (lang: 'en' | 'es', s?: string) => (s && lang === 'es' ? es[s] ?? s : s);

export function diagramsFor(lang: 'en' | 'es'): Record<string, D> {
  return Object.fromEntries(
    Object.entries(base).map(([k, d]) => [k, {
      ...d,
      title: tr(lang, d.title)!,
      nodes: d.nodes.map((n) => ({ ...n, label: tr(lang, n.label)!, sub: tr(lang, n.sub) })),
      edges: d.edges.map((e) => ({ ...e, label: tr(lang, e.label) })),
    }]),
  );
}
