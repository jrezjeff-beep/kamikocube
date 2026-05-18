# CLAUDE.md — Kamiko Cube

## Project Overview

**Kamiko Cube** is a React SPA product landing page and storefront for a physical productivity timer. It integrates with the Shopify Storefront API for product data, cart management, and checkout.

- **Frontend only** — no backend, no database, no server-side code
- **Stack**: TypeScript + React 18 + Vite + Tailwind CSS
- **State**: Zustand (cart, persisted to localStorage) + TanStack React Query (Shopify product data)
- **Shopify store**: `umzt3q-qa.myshopify.com` (QA environment)

---

## Development Commands

```bash
# Install dependencies (project uses Bun as primary package manager)
bun install

# Start dev server (http://localhost:8080)
bun run dev

# Production build
bun run build

# Preview production build
bun run preview

# Lint
bun run lint

# Run unit tests (once)
bun run test

# Run unit tests in watch mode
bun run test:watch
```

---

## Repository Structure

```
src/
├── assets/              # Product images and visual assets
├── components/
│   ├── kamiko/          # 18 landing-page-specific components
│   └── ui/              # Reusable shadcn/ui primitives
├── hooks/               # Custom React hooks
├── lib/                 # Shopify API client and utilities
├── pages/               # Route-level page components
├── stores/              # Zustand state stores
├── test/                # Test setup and examples
├── App.tsx              # Router and top-level layout
├── main.tsx             # Vite entry point
└── index.css            # Tailwind directives + design tokens
```

---

## Architecture

### Routing (`src/App.tsx`)

Three routes defined with React Router v6:

| Route | Component | Purpose |
|---|---|---|
| `/` | `Index` | Landing page with home/product view toggled via hash |
| `/product/:handle` | `ProductDetail` | Full product detail page |
| `*` | `NotFound` | 404 fallback |

`Index.tsx` controls a secondary hash-based navigation (`#home` vs `#product`) without changing the URL route. Avoid adding new routing mechanisms — use the existing pattern.

### Shopify Integration (`src/lib/shopify.ts`)

Single entry point for all Shopify calls. Uses the **Storefront API** via GraphQL.

- `storefrontApiRequest(query, variables)` — central fetch wrapper
- Product queries: `getProducts`, `getProduct(handle)`
- Cart mutations: `createCart`, `addCartLines`, `updateCartLines`, `removeCartLines`

**Important**: The Storefront API token is embedded in `src/lib/shopify.ts`. This is a public-facing read-only token by design, but treat it carefully — do not log it or expose it further.

### State Management

| Store / Hook | Location | What it holds |
|---|---|---|
| `cartStore` | `src/stores/cartStore.ts` | Cart items, Shopify cart ID, checkout URL; persisted to localStorage |
| `useShopifyProducts` | `src/hooks/useShopifyProducts.ts` | React Query hooks wrapping Shopify product fetches |
| `useCartSync` | `src/hooks/useCartSync.ts` | Re-syncs cart when tab regains visibility |

Mutation pattern: always call Shopify API first, then update Zustand store. On "cart not found" errors, create a new cart and retry.

### Component Conventions

**Landing page components** (`src/components/kamiko/`) are self-contained sections:
- Each renders one full-page section
- Accept minimal props; source data from hooks or hardcoded content
- Use the `useReveal` hook for scroll-triggered animations

**UI components** (`src/components/ui/`) come from shadcn/ui — do not modify these directly unless patching a bug. Add new primitives via the shadcn CLI pattern.

---

## Styling

- **Tailwind CSS v3** with utility-first classes
- Custom design tokens are defined as CSS custom properties in `src/index.css`
- Color system uses HSL values on a ~40° earthy hue
- Custom utility classes: `section-padding`, `kamiko-container`
- Custom shadows: `shadow-kamiko`, `shadow-kamiko-md`
- Typography: DM Serif Display (headings), DM Sans (body), Cormorant Garamond (accent)
- Responsive breakpoints: default mobile-first, `md:` for tablet/desktop

---

## Testing

### Unit Tests (Vitest)

- Config: `vitest.config.ts`
- Environment: jsdom
- Setup file: `src/test/setup.ts` (adds `matchMedia` polyfill)
- File pattern: `src/**/*.{test,spec}.{ts,tsx}`

Write tests alongside source files. Use `@testing-library/react` for component tests.

### E2E Tests (Playwright)

- Config: `playwright.config.ts` with Lovable integration
- Fixtures: `playwright-fixture.ts`
- No CI pipeline currently configured; run manually

---

## Key Conventions

1. **No backend** — all data comes from Shopify Storefront API. Do not introduce server-side code.
2. **Bun is the primary package manager** — use `bun` commands; the `bun.lock` file is authoritative.
3. **No CI/CD** — there are no `.github/workflows`. Tests must be run locally before pushing.
4. **shadcn/ui components** live in `src/components/ui/` and should not be modified for feature work.
5. **Shopify cart errors**: always handle the "cart not found" case by recreating the cart — see `cartStore.ts` for the pattern.
6. **Scroll animations**: use the `useReveal` hook (IntersectionObserver-based) for entrance animations rather than adding new animation libraries.
7. **Form validation**: use React Hook Form + Zod for any forms added.
8. **TypeScript**: strict mode is on (`tsconfig.app.json`). Avoid `any`; use proper types for Shopify API responses.

---

## Lovable Integration

This project was scaffolded with [Lovable](https://lovable.dev). The `.lovable/plan.md` file contains the technical roadmap. The `@lovable-tagger/vite-plugin` plugin is active in `vite.config.ts` for component tracking. Do not remove it.

---

## Current Focus (as of last commits)

- Linking buy/CTA buttons directly to the Shopify store using pre-selected variant query parameters
- Replacing the Storefront API cart flow with direct Shopify product links where appropriate
- See `.lovable/plan.md` for the detailed strategy
