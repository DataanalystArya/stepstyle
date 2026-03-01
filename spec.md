# StepStyle Shoes — Vercel-Ready Restructure

## Current State

The project is a Caffeine (ICP) full-stack app. The frontend lives at `src/frontend/` and:
- Uses `useActor` hook to create an ICP backend actor (canister calls)
- Uses `useInternetIdentity` / `InternetIdentityProvider` for ICP auth
- Uses `useQueries.ts` hooks that call `actor.getAllProducts()`, `actor.getFeaturedProducts()`, etc.
- Depends on `config.ts` and `backend.ts` (ICP canister config/bindings — restricted read)
- Has ICP-specific env plugins in `vite.config.js` (vite-plugin-environment for CANISTER_*, DFX_*, II_URL)
- Has no `vercel.json`
- All product images are already at `src/frontend/public/assets/generated/` using absolute paths `/assets/generated/...` — correct for Vercel
- Fonts are referenced at `/assets/fonts/` — must be present in public/assets/fonts/

## Requested Changes (Diff)

### Add
- `src/frontend/public/vercel.json` — SPA routing config for Vercel (rewrites all paths to `/index.html`)
- `src/frontend/src/data/products.ts` — static product catalog (30 products, 5+ per category: Men, Women, Kids, Sports, Formal, Casual) using the `Product` type shape from `backend.d.ts`
- `src/frontend/src/data/store.ts` — static store info (name, tagline, whatsapp)

### Modify
- `src/frontend/vite.config.js` — Remove ICP-specific env plugins (vite-plugin-environment), remove `/api` proxy, keep only react plugin + path aliases. Remove `dedupe: ['@dfinity/agent']`. Keep `resolve.alias` for `@` and `declarations`.
- `src/frontend/src/main.tsx` — Remove `InternetIdentityProvider` wrapper. Keep only `QueryClientProvider` + `App`.
- `src/frontend/src/hooks/useQueries.ts` — Replace all actor-based queries with queries that return static data from `src/data/products.ts`. Remove actor dependency entirely. All hooks remain but return from static data synchronously (no loading states needed — but keep the same API shape for compatibility).
- `src/frontend/src/hooks/useActor.ts` — Replace with a stub/no-op that is no longer called (or delete if not imported anywhere else).
- `src/frontend/index.html` — Add `<title>StepStyle | Premium Shoe Store</title>` and favicon meta.
- `src/frontend/package.json` — Remove `@dfinity/*`, `@icp-sdk/*`, `vite-plugin-environment`, `dotenv`, `dotenv-cli` dependencies. Keep all UI/React deps. Keep `@react-three/*` and `three` as they may be used. Update build script to just `vite build` (remove `pnpm copy:env`).

### Remove
- `src/frontend/src/hooks/useInternetIdentity.ts` — No longer needed (no ICP auth)
- `src/frontend/src/utils/StorageClient.ts` — ICP blob storage utility, unused in Vercel build
- `src/frontend/env.json` — ICP env file, not needed for Vercel
- `src/frontend/src/declarations/` — ICP candid declarations directory

## Implementation Plan

1. Create `src/frontend/src/data/products.ts` with 30 static products (5-6 per category) using the Product type shape (bigint ids, number prices, boolean fields, bigint discount/reviewCount)
2. Create `src/frontend/src/data/store.ts` with static StoreInfo
3. Rewrite `src/frontend/src/hooks/useQueries.ts` to use static data (no actor)
4. Rewrite `src/frontend/src/main.tsx` to remove InternetIdentityProvider
5. Rewrite `src/frontend/vite.config.js` to remove ICP env plugins and proxy
6. Update `src/frontend/package.json` to remove ICP deps and simplify build script
7. Create `src/frontend/vercel.json` with SPA rewrite rules
8. Update `src/frontend/index.html` with proper title
9. Remove `useInternetIdentity.ts`, `useActor.ts` (or stub), `StorageClient.ts`
10. Run typecheck + build to verify zero errors
