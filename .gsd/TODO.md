# TODO.md — Pending Items

> Quick capture of ideas, tasks, and issues.
>
> Use `/add-todo` to add items, `/check-todos` to view.

## Priority Levels

| Level | Use For |
|-------|---------|
| `high` 🔴 | Blocking issues, urgent fixes |
| `medium` 🟡 | Normal priority (default) |
| `low` 🟢 | Nice-to-have, future ideas |

---

## Completed (Milestone v1.0 & v2.0)

- [x] Configure database connection string for PostgreSQL in `.env.example` / `lib/prisma.ts` — 2026-11-30
- [x] Create Next.js 14 App Router scaffold with TypeScript and Tailwind — 2026-11-30
- [x] Extract reusable components across Storefront, Procurement, KYC & Dashboards — 2026-11-30
- [x] Add seed data for sample industrial chemicals (`prisma/seed.ts`) — 2026-11-30
- [x] Implement Indian GSTIN, PAN, and CAS Modulo-10 validation rules (`lib/compliance.ts`) — 2026-11-30
- [x] Add custom hexagonal SVG logo, favicon, and replace UI emojis with `lucide-react` — 2026-12-02

## Active Backlog (Milestone v3.0)

- [x] Fix `Dockerfile` missing `public/` copy & enable `output: 'standalone'` in `next.config.mjs` `high` — Phase 10.1
- [x] Fix dead `notFound()` fallback in `app/chemicals/[id]/page.tsx` `high` — Phase 10.1
- [x] Add live `/api/health` badge in footer & interactive Bulk 18% GST Calculator `medium` — Phase 10.1 / 10.2
- [x] Implement printable `@media print` Tax Invoice & PO export in `InvoiceSummary.tsx` `medium` — Phase 10.2
- [x] Wire Marketplace, Add Chemical, RFQ, Quotations, Orders & S3 Vault UI to live `/api/*` routes `high` — Phase 11
- [x] Implement signed `httpOnly` sessions, Google OAuth DB upsert & `middleware.ts` RBAC guard `high` — Phase 12
- [x] Enforce purchase eligibility server-side in `POST /api/rfqs` `high` — Phase 12.2
- [ ] Add `/api/admin/verifications`, `/api/orders/[id]/shipment` & presigned S3 download URLs `medium` — Phase 13.1
- [ ] Add SVG analytics charts across Buyer, Supplier & Admin dashboards `low` — Phase 13.2
- [ ] Add Vitest unit tests (`tests/compliance.test.ts`) & lint/test CI gates `medium` — Phase 14.1

---

*Last updated: 2026-12-02*
