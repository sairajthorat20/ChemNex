---
milestone: v3.0
version: 3.0.0
updated: 2026-12-02T18:42:00+05:30
---

# Roadmap — ChemNex B2B Chemical Marketplace

> **Current Phase:** 13 - Admin Audit APIs, Logistics Telemetry & Dashboard Charts  
> **Status:** ready for execution

## Must-Haves (Milestone v1.0 & v2.0 — Complete ✅)

- [x] Next.js 14 App Router project structure with TypeScript, Tailwind CSS, PostgreSQL, and Prisma ORM.
- [x] Complete multi-page design system implementing Midnight Black (`#0B0B0C`), Industrial Lime (`#C6F432`), and Slate Grey (`#475569`) with custom SVG logo (`app/icon.svg`) & `lucide-react` iconography.
- [x] Functional public storefront (Homepage, Marketplace with search/filters/table/compare, Chemical Product Details with SDS/CoA).
- [x] Dual-role authentication (Buyer vs Supplier + Google OAuth) and KYC onboarding pipeline collecting Indian compliance data (GSTIN, PAN, licenses).
- [x] Admin & Compliance review queue with approval/rejection workflows and audit logging UI.
- [x] Dynamic purchase eligibility compliance state machine (`Eligible`, `Pending`, `Restricted`).
- [x] Commercial transaction lifecycle UI: RFQ submission, supplier quotation response, side-by-side quote comparison, Purchase Order issuance, tracking, and invoicing.
- [x] Enterprise role-gated dashboards with `PortalNavBar` and `Ctrl+K` quick CAS search.
- [x] CodeRabbit automated code review, security sanitization, error boundaries, and toast notifications.
- [x] Live PostgreSQL database seeding script (`prisma/seed.ts`) and full-stack Next.js API route handlers.
- [x] AWS Cloud infrastructure integration (`lib/db-cloud.ts` & `lib/s3.ts`).
- [x] GitHub Actions CI/CD workflow and production deployment on Vercel (`bom1` Mumbai region).

## Must-Haves (Milestone v3.0 — Production Hardening & Full-Stack Wiring 🔄)

- [x] Fix `Dockerfile` missing `public/` build error (`next.config.mjs` `output: 'standalone'`) and fix invalid chemical ID 404 handling.
- [x] Interactive Bulk Price & 18% GST Calculator + `@media print` Tax Invoice PDF export + live `/api/health` badge.
- [x] Wire all UI screens (Marketplace, Add Chemical, RFQ, Quotations, Orders, Document Vault) to live `/api/*` endpoints.
- [x] Signed `httpOnly` server session cookies, Google OAuth DB upsert, `middleware.ts` RBAC guard, and server-side eligibility checks in `POST /api/rfqs`.
- [ ] Admin verification & shipment milestone write APIs + presigned S3 downloads + dashboard SVG analytics charts.
- [ ] Automated Vitest compliance unit tests and hardened CI pipeline (`npm run lint` + `npm test`).

---

## Completed Phases (Milestone v1.0 & v2.0)

### Phase 1: Foundation & Public Storefront — ✅ Complete (2/2)
### Phase 2: Multi-Role Auth, Onboarding & Corporate KYC — ✅ Complete (2/2)
### Phase 3: Chemical Catalog & Regulatory Compliance Engine — ✅ Complete (2/2)
### Phase 4: Commercial Procurement Engine (RFQ & Orders) — ✅ Complete (2/2)
### Phase 5: Enterprise Dashboards, System Integration & Polish — ✅ Complete (2/2)
### Phase 6: Code Quality, Security Hardening & CodeRabbit Bug Fixes — ✅ Complete (1/1)
### Phase 7: Live Database Layer & Full-Stack API Integration — ✅ Complete (2/2)
### Phase 8: Amazon Web Services (AWS) Cloud Integration — ✅ Complete (1/1)
### Phase 9: GitHub CI/CD Pipeline & Vercel Production Deployment — ✅ Complete (2/2)

---

## Milestone v3.0 Phases (Next)

### Phase 10: Container Fix, Product 404 Routing & Interactive Product UX
**Status:** ✅ Complete  
**Objective:** Fix `Dockerfile` missing `public/` failure, fix dead `notFound()` in `/chemicals/[id]`, add live `/api/health` footer indicator, Bulk 18% GST Calculator, and printable Tax Invoice / PO export.  
**Requirements:** REQ-17, REQ-18  

**Plans:**
- [x] Plan 10.1: Fix `Dockerfile` standalone build, `/chemicals/[id]` 404 routing, and `/api/health` badge
- [x] Plan 10.2: Bulk Landed Cost & 18% GST Calculator and printable Tax Invoice export

---

### Phase 11: Full-Stack Frontend-to-API Data Wiring
**Status:** ✅ Complete  
**Objective:** Connect all frontend views and wizards from static mock data to live `/api/chemicals`, `/api/rfqs`, `/api/quotations`, `/api/orders`, and `/api/documents/upload` endpoints.  
**Depends on:** Phase 10  
**Requirements:** REQ-19  

**Plans:**
- [x] Plan 11.1: Wire Marketplace & Add Chemical Wizard to `/api/chemicals`
- [x] Plan 11.2: Wire RFQ, Quotation Comparison, Orders, and S3 Document Vault to `/api/*`

---

### Phase 12: Server-Side Auth, RBAC Middleware & Compliance Enforcement
**Status:** ✅ Complete  
**Objective:** Replace client-only `localStorage` auth with signed `httpOnly` session cookies, persist Google OAuth users in Prisma, enforce RBAC in `middleware.ts`, and validate buyer permits server-side in `POST /api/rfqs`.  
**Depends on:** Phase 11  
**Requirements:** REQ-20, REQ-21, NFR-06  

**Plans:**
- [x] Plan 12.1: Signed `httpOnly` session cookies & Google OAuth DB persistence
- [x] Plan 12.2: RBAC Edge Middleware (`middleware.ts`) & server-side compliance enforcement

---

### Phase 13: Admin Audit APIs, Logistics Telemetry & Dashboard Charts
**Status:** 📋 Planned  
**Objective:** Implement Admin KYC approval/rejection APIs with `AuditLog` persistence, Supplier shipment milestone updates, private S3 download presigned URLs, and responsive SVG dashboard analytics.  
**Depends on:** Phase 12  
**Requirements:** REQ-22, REQ-23  

**Plans:**
- [ ] Plan 13.1: Admin verification `AuditLog` API, shipment milestone API & S3 presigned downloads
- [ ] Plan 13.2: Industrial SVG procurement & compliance analytics charts on all 3 dashboards

---

### Phase 14: Automated Testing & CI Pipeline Hardening
**Status:** 📋 Planned  
**Objective:** Add Vitest unit tests covering statutory regex/checksum validators & XSS sanitization, and update `.github/workflows/ci.yml` to enforce linting and tests on every push.  
**Depends on:** Phase 11, Phase 12  
**Requirements:** REQ-24, NFR-07  

**Plans:**
- [ ] Plan 14.1: Vitest compliance test suite & hardened CI pipeline

---

## Progress Summary

| Phase | Status | Plans | Complete |
|-------|--------|-------|----------|
| 1–9 (Milestones v1.0 & v2.0) | ✅ | 16/16 | 100% |
| 10. Container Fix & Interactive UX | ✅ | 2/2 | 100% |
| 11. Frontend-to-API Data Wiring | ✅ | 2/2 | 100% |
| 12. Server Auth, RBAC & Compliance | ✅ | 2/2 | 100% |
| 13. Admin Audit, Logistics & Charts | 📋 | 0/2 | 0% |
| 14. Automated Testing & CI Hardening | 📋 | 0/1 | 0% |
