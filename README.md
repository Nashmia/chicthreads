# Chic Threads

Storefront for the Chic Threads SS26 collection, built with Next.js (App Router), TypeScript and Tailwind CSS.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Where things are

- `src/app` — pages: home, `/about`, `/auth`, `/checkout`, `/products/[id]`
- `src/components` — Ticker, Navbar, Hero, InfoRow, ProofStrip, Manifesto, ProductGrid, ProductCard, Reviews, Footer
- `src/data/products.ts` — the product list
- `src/context` — cart and (demo-only) login state, kept in the browser via `src/lib/browserStore.ts`
- `design/` — the original static design this site was built from

This is a demo store: checkout takes no payment, and login accepts any email and never saves the password.

The reviews section (`src/components/Reviews.tsx`) is built but not shown on the home page. Fill in its `[PLACEHOLDER]` text with real reviews, then add `<Reviews />` back to `src/app/page.tsx`.
