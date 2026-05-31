# Sifalo Pay Checkout

A payment checkout form with secure file delivery, powered by Sifalo Pay mobile money (edahab, waafi, sahal, etc.) for Somalia, Djibouti, and Ethiopia.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080)
- `pnpm --filter @workspace/sifalo-checkout run dev` — run the frontend (port 18213)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite, TanStack Query, shadcn/ui, wouter
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)
- Payment: Sifalo Pay API (`https://api.sifalopay.com/gateway/`)

## Where things live

- `lib/api-spec/openapi.yaml` — OpenAPI spec (source of truth for all API contracts)
- `lib/db/src/schema/orders.ts` — Orders table schema
- `artifacts/api-server/src/routes/payment.ts` — Payment initiation, status, gateways routes
- `artifacts/api-server/src/routes/delivery.ts` — Secure file download with HMAC-signed tokens
- `artifacts/sifalo-checkout/src/` — React frontend
- `product-files/` — Place your digital product files here (PDF, ZIP, etc.)

## Architecture decisions

- API key is stored server-side only — frontend never sees Sifalo credentials
- Secure download uses short-lived (30 min) HMAC-SHA256 signed tokens, server-side verified
- Payment status is persisted in PostgreSQL so tokens can only be issued for paid orders
- If no product file is found in `product-files/`, a text receipt is auto-generated
- The Basic auth header is constructed as `base64(username:api_key)` per HTTP Basic auth spec

## Product

- Customer fills in: name, mobile account number, selects gateway (edahab, waafi, sahal, etc.), amount/currency
- Backend calls Sifalo Pay API and persists order status in the database
- On success: a short-lived signed download token is issued and the download button is revealed
- On failure: an error page is shown with a retry option
- File delivery is completely blocked server-side for unpaid orders

## Sifalo Pay Integration

- API URL: `https://api.sifalopay.com/gateway/`
- Auth: `Basic base64(SIFALO_USERNAME:SIFALO_API_KEY)`
- Method: POST JSON `{ account, gateway, amount, currency, order_id }`
- Supported gateways: edahab, waafi, sahal, premier, telesom, amtel, cbe

## Placing your product file

Drop your file at `product-files/product.pdf` and it will be served on successful payment. For per-order files, use `product-files/{orderId}.pdf`.

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- Always run `pnpm run typecheck:libs` after changing any `lib/` schema or types before typechecking artifacts
- After each OpenAPI spec change, re-run codegen before using the updated types

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
