# edfortuny

Personal site and portfolio of Eduardo Fortuny, independent IT & software consultant in Mérida, Mexico.

Spanish at `/`, English at `/en/`. Static site built with [Astro](https://astro.build): no JavaScript frameworks, no trackers, self-hosted fonts.

## Develop

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
npx wrangler deploy   # publish dist/ to Cloudflare (static assets, no server code)
```

Live at https://edfortuny.edfortuny-66a.workers.dev until the custom domain is connected.

## Content

- Case studies: `src/content/work/{es,en}/*.md` (same file name in both languages).
- Project scenes (animated): `src/components/Stage.astro`. Logos: `public/tech/`, mapped in `src/data/tech.ts`.
- Architecture diagrams: `src/data/diagrams.ts` (Spanish labels in the same file).
- UI strings: `src/i18n/index.ts`.
