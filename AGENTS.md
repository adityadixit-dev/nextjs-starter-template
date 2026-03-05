# AGENTS

This document describes how agentic coding assistants should work in this repo.
It captures build/lint/test commands and the current coding conventions.

## Project overview
- Framework: Next.js 16 (App Router) with MDX support.
- Styling: Tailwind CSS 4 + shadcn utilities, CSS variables in `src/app/globals.css`.
- UI primitives: shadcn-style `Button`, `Separator`, custom `LightDarkButton`, Sonner toasts.
- Data layer: Drizzle ORM + Drizzle Kit (Postgres).

## Commands

### Install
```bash
npm install
```

### Development
```bash
npm run dev
```

### Build
```bash
npm run build
```

### Start (production)
```bash
npm run start
```

### Lint
```bash
npm run lint
```

### Database (Drizzle)
```bash
npm run db:generate:dev
npm run db:migrate:dev
npm run db:check:dev
npm run db:dev

npm run db:generate:prod
npm run db:migrate:prod
npm run db:check:prod
npm run db:prod
```

### Tests
- No test runner is configured in this repository.
- If tests are added later, update this file with:
  - The primary test command.
  - The single-test or single-file command (e.g. a `--testNamePattern` or file path).

## Cursor/Copilot rules
- No `.cursor/rules`, `.cursorrules`, or `.github/copilot-instructions.md` found.
- If any are added later, copy the relevant constraints into this file.

## Repository layout
- `src/app`: App Router pages, layouts, and special routes (`error.tsx`, `loading.tsx`, `not-found.tsx`).
- `src/components`: UI components and helpers.
- `src/providers`: Global providers (`next-themes`, Sonner).
- `src/lib`: Shared utilities and data access.
- `src/mdx-components.tsx`: MDX component overrides.
- `drizzle.config.*.ts`: Drizzle Kit configurations for local/prod.

## TypeScript and linting
- TypeScript strict mode is enabled (`tsconfig.json`).
- Use path aliases: `@/*` maps to `src/*`.
- ESLint uses `eslint-config-next` (core web vitals + TypeScript). Respect lint errors.

## Code style guidelines

### Imports
- Order imports as: external modules, then internal aliases (`@/...`).
- Use the `@/*` alias for internal imports instead of relative paths when possible.
- Keep blank lines between external and internal import groups.

### Formatting
- Match the existing file's style; do not reformat unrelated lines.
- Most files use double quotes for strings; keep consistency in the file you edit.
- Indentation is 2 spaces in TS/TSX and CSS.
- Some files omit semicolons (shadcn components); others include them. Follow the local style.

### Naming
- React components: PascalCase (e.g., `RootLayout`, `LightDarkButton`).
- Functions/variables: camelCase.
- Files: PascalCase for components, kebab/lowercase for config.
- Keep exported names stable to avoid breaking imports.

### Types
- Prefer explicit prop typing for exported components.
- Use `React.ComponentProps<...>` patterns for wrapper components (see `Button`, `Separator`).
- Keep `strict` TypeScript constraints; avoid `any` unless unavoidable and documented.

### Client vs server
- Put "use client" at the top of files that use hooks, browser APIs, or `next-themes`.
- Error boundaries (`src/app/error.tsx`) must be client components.
- Avoid importing server-only modules into client components.

### Error handling
- `src/lib/config.ts` throws when required env vars are missing.
- Surface errors via the `error.tsx` boundary and Sonner toasts where appropriate.
- Avoid swallowing errors; either handle or rethrow with context.

### Environment variables
- `DATABASE_URL` is required for local/dev.
- `DATABASE_PROD_URL` is used by prod Drizzle config when available.
- `process.loadEnvFile()` is used in `src/lib/config.ts` to load envs; keep it server-only.

### Database conventions (Drizzle)
- Place schema files under `src/lib/db/schema`.
- Local migrations output to `src/lib/db/migrations/local`.
- Production migrations output to `src/lib/db/migrations/prod`.
- Connection uses SSL when `NODE_ENV` is not `development`.

### MDX conventions
- MDX page extensions are enabled in `next.config.ts`.
- Extend `src/mdx-components.tsx` for custom component mappings.
- Use the `Pre` helper for code blocks with copy support.

### UI components
- Use shadcn components first; only create custom components when no shadcn component fits the need.
- Reuse `Button`, `Separator`, and `LightDarkButton` from `src/components`.
- Use the `cn` helper (`src/lib/utils.ts`) to merge Tailwind classes.
- Keep Tailwind utility classes readable; prefer `cn` over manual string concatenation.

### Styling
- Global theme tokens live in `src/app/globals.css` as CSS variables.
- `next-themes` toggles the `dark` class; keep dark mode styles on the `.dark` selector.

## Documentation updates
- Update `README.md` if you add new scripts, tooling, or required env vars.
- Keep this file updated when you add testing frameworks or new conventions.
