# UpNexa

موقع UpNexa الرسمي لعرض المنتجات الرقمية والخدمات المؤسسية، مع صفحات مستقلة لفني وسبندي وموعد.

## Run & Operate

- `npx --yes pnpm@9.15.4 install --frozen-lockfile` — install workspace dependencies in environments where the system pnpm version differs
- `npx --yes pnpm@9.15.4 --filter @workspace/upnexa run dev` — run the UpNexa website
- `npx --yes pnpm@9.15.4 --filter @workspace/upnexa run typecheck` — typecheck the website
- `npx --yes pnpm@9.15.4 --filter @workspace/upnexa run build` — build the website for production
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- The website is served from `artifacts/upnexa` and uses the root preview path `/`.
- The Maw3ed page is available at `/products/maw3ed`.

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9, React, Vite, Tailwind CSS
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `artifacts/upnexa/src/pages/` — website pages, including `Maw3edPage.tsx`
- `artifacts/upnexa/src/App.tsx` — application routes and page metadata
- `artifacts/upnexa/src/index.css` — shared visual system and product-specific styles
- `artifacts/upnexa/public/maw3ed/` — Maw3ed product screenshots and logo
- `artifacts/upnexa/src/i18n/translations.ts` — Arabic and English shared copy

## Architecture decisions

- Keep Maw3ed as a product page inside the existing UpNexa React/Vite site rather than creating a separate app.
- Use `/products/maw3ed` as the canonical product route and preserve the existing Arabic/English language context.
- Keep external Maw3ed URLs configurable through `VITE_MAW3ED_APP_URL` and `VITE_MAW3ED_GOOGLE_PLAY_URL`.
- Do not invent a Google Play URL; the page shows a coming-soon state until the real store link is supplied.

## Product

UpNexa presents three products: Fanni for home maintenance services, Spendy for personal finance, and Maw3ed for appointment-led businesses. The Maw3ed page covers appointments, services, staff, customers, reports, payments, notifications, integrations, and public booking.

## User preferences

The site should preserve UpNexa's existing visual identity and provide complete Arabic and English copy for public-facing pages.

## Gotchas

- The system pnpm may try to install the project-pinned version and hang in the sandbox; use `npx --yes pnpm@9.15.4` for project commands.
- Product screenshots are served from `/maw3ed/`; keep filenames and paths stable when updating the gallery.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
