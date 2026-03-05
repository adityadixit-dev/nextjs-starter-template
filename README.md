# nextjs-starter-template

Opinionated Next.js 16+ starter with MDX, Tailwind 4, Sonner toasts, and a simple Drizzle/Postgres setup. It is meant to stay lean while giving you the foundations for documents, a theme-ready layout, and database migrations out of the box.

## Features

- Next.js 16.1.6 with MDX support (`@next/mdx` + `remark`/`rehype` plugins) to render docs and blog-style pages alongside React components.
- Tailwind CSS 4 plus the official shadcn utilities, `tailwind-merge`, and animated helpers (`tw-animate-css`) for expressive layouts.
- a custom theme + toast provider stack: `next-themes`, `sonner`, reusable `Button`, `Separator`, and a `Pre` component with copy button.
- Drizzle ORM/Drizzle Kit configured for Postgres with local and prod migration targets alongside helper scripts.
- Utility helpers (`cn`, MDX component overrides, providers) already wired so you can focus on features.

## Getting started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` (create one if needed) and provide `DATABASE_URL` at minimum. Production builds can override with `DATABASE_PROD_URL`.
3. Run the dev server:
   ```bash
   npm run dev
   ```
4. Build and preview:
   ```bash
   npm run build
   npm run start
   ```

## Scripts you can rely on

- `npm run dev` – start the Next.js dev server with real-time MDX support.
- `npm run build` / `npm run start` – build/serve for production.
- `npm run lint` – run `eslint` (Next.js 16 preset).
- `npm run db:generate:{dev|prod}` – run `drizzle-kit generate` for the configured schema.
- `npm run db:migrate:{dev|prod}` – apply migration files to your Postgres database.
- `npm run db:check:{dev|prod}` – validate connection + schema info.
- `npm run db:{dev|prod}` – run the generate,migrate and check scripts.

## Layout + styling

- Fonts: Geist Sans + Geist Mono loaded via `next/font` and applied at the root.
- Tailwind 4 with CSS variables for colors, `@tailwindcss/typography`, and a dark-mode custom variant.
- `Providers` wraps the app with `next-themes`, Sonner toasts, and exposes a `LightDarkButton` component you can drop anywhere.
- `globals.css` defines the base theme palette and utility customizations so you can build UI without reinventing the basics.

## MDX + components

- MDX files live side-by-side with React/TSX pages thanks to `pageExtensions` in `next.config.ts`.
- Custom MDX components (`src/mdx-components.tsx`) override `<pre>` blocks to add a copy button and keep your documentation interactive.

## Database + Drizzle

- Drizzle ORM (`drizzle-orm`) connects to Postgres with SSL enabled outside of `development`.
- `drizzle.config.local.ts` and `drizzle.config.prod.ts` target different migration folders and credential inputs so you can isolate environments.
- Keep your connection string in `DATABASE_URL` (and optionally `DATABASE_PROD_URL`) for prod builds.

## Tooling

- `next-devtools` and `shadcn` MCP integrations are configured via `.mcp.json`/`opencode.json` for faster scaffolding and diagnostics.
- `shiki`, `rehype-pretty-code`, and `rehype-slug` are pre-installed to render syntax-highlighted MDX if you extend the stack.

## Next steps

- Create your first page or MDX document inside `src/app` (or, once you add a `src/content` directory). Wrap interactive sections with the `Providers` tree that already ships `next-themes`, Sonner toasts, and the `LightDarkButton`. Use the `Button`, `Separator`, and `Pre` helpers alongside the `cn` utility from `src/lib/utils.ts` when you need merged Tailwind classes, and extend `src/mdx-components.tsx` if you want more MDX overrides.
- Drop Drizzle schema definitions under `src/lib/db/schema`, then use the bundled scripts (`npm run db:generate:dev`, `npm run db:migrate:dev`, `npm run db:check:dev`) to keep `src/lib/db/migrations/local` aligned. The shared `src/lib/config.ts` loader ensures `DATABASE_URL` is present (and `DATABASE_PROD_URL` for production builds), and `src/lib/db/index.ts` turns those values into a PostgreSQL connection with SSL outside of `development`.
- Customize the layout by tweaking `src/app/layout.tsx` metadata, adding shared sections/components, and tuning the palette in `globals.css`. All palette variables are declared in that file, so modify the CSS variables there or add new ones; the theme provider and toaster already respect the colors via CSS custom properties, so your UI will stay cohesive as you restyle the starter.
