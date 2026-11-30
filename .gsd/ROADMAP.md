---
milestone: v1.0
version: 1.0.0
updated: 2026-11-30T17:37:00+05:30
---

# Roadmap — ChemNex B2B Chemical Marketplace

> **Current Phase:** 5 - Complete
> **Status:** completed

## Must-Haves (from SPEC)

- [x] Next.js 14/15 App Router project structure with TypeScript, Tailwind CSS, PostgreSQL, and Prisma ORM.
- [x] Complete multi-page design system implementing Midnight Black (`#0B0B0C`), Industrial Lime (`#C6F432`), and Slate Grey (`#475569`).
- [x] Functional public storefront (Homepage, Marketplace with search/filters, Chemical Product Details with SDS/CoA).
- [x] Dual-role authentication (Buyer vs Supplier) and KYC onboarding pipeline collecting Indian compliance data (GSTIN, PAN, licenses).
- [x] Admin & Compliance review queue with approval/rejection workflows and audit logging.
- [x] Dynamic purchase eligibility compliance state machine (`Eligible`, `Pending`, `Restricted`).
- [x] Commercial transaction lifecycle: RFQ submission, supplier quotation response, side-by-side quote comparison, Purchase Order issuance, tracking, and invoicing.
- [x] Enterprise role-gated dashboards for Buyers, Suppliers, and Admins across all 14 required screens.

---

## Phases

### Phase 1: Foundation & Public Storefront
**Status:** ✅ Complete  
**Objective:** Establish Next.js App Router project architecture, design system component library, database connectivity (PostgreSQL + Prisma), and implement public-facing screens (Homepage, Marketplace, Product Details).  
**Requirements:** REQ-01, REQ-02, REQ-03  

**Plans:**
- [x] Plan 1.1: Next.js + Tailwind + Prisma project scaffold and design token setup
- [x] Plan 1.2: Public storefront implementation (Homepage, Marketplace with search/filter, Chemical Details)

---

### Phase 2: Multi-Role Auth, Onboarding & Corporate KYC
**Status:** ✅ Complete  
**Objective:** Implement session-based authentication, user role partitioning (Buyer, Supplier, Admin), multi-step corporate KYC onboarding wizard, and Admin document verification queue.  
**Depends on:** Phase 1  
**Requirements:** REQ-04, REQ-05, REQ-06  

**Plans:**
- [x] Plan 2.1: Authentication system (Login, Registration, Forgot Password) & RBAC session handling
- [x] Plan 2.2: Corporate KYC onboarding wizard (GSTIN/PAN/License upload) & Admin verification management

---

### Phase 3: Chemical Catalog & Regulatory Compliance Engine
**Status:** ✅ Complete  
**Objective:** Build supplier chemical listing management (Add Chemical wizard with CAS specifications), faceted catalog search, and dynamic regulatory purchase eligibility engine (`Eligible`, `Pending`, `Restricted`).  
**Depends on:** Phase 2  
**Requirements:** REQ-07, REQ-08, REQ-09  

**Plans:**
- [x] Plan 3.1: Chemical catalog data models, supplier listing wizard, and document uploads (SDS/CoA)
- [x] Plan 3.2: Regulatory compliance engine & purchase eligibility checker for restricted chemicals

---

### Phase 4: Commercial Procurement Engine (RFQ & Orders)
**Status:** ✅ Complete  
**Objective:** Deliver B2B procurement workflow: RFQ creation, supplier quotation bidding, multi-supplier quote comparison matrix, Purchase Order generation, shipment tracking timeline, and invoice views.  
**Depends on:** Phase 3  
**Requirements:** REQ-10, REQ-11, REQ-12, REQ-13  

**Plans:**
- [x] Plan 4.1: RFQ submission flow, supplier quotation bidding, and quote comparison matrix
- [x] Plan 4.2: Purchase Order issuance, shipment tracking timeline, and invoice generation

---

### Phase 5: Enterprise Dashboards, System Integration & Polish
**Status:** ✅ Complete  
**Objective:** Finalize role-tailored dashboards for Buyers, Suppliers, and Admins; connect real-time KPIs, document expiry alerts, and audit logs; execute full end-to-end verification across all 14 screens.  
**Depends on:** Phase 4  
**Requirements:** REQ-14, REQ-15, REQ-16  

**Plans:**
- [x] Plan 5.1: Complete Buyer, Supplier, and Admin dashboard views with live metrics and alerts
- [x] Plan 5.2: Cloud Architecture documentation, Docker configuration, and end-to-end verification across all 14 screens

---

## Progress Summary

| Phase | Status | Plans | Complete |
|-------|--------|-------|----------|
| 1. Foundation & Public Storefront | ✅ | 2/2 | 100% |
| 2. Auth, Onboarding & KYC | ✅ | 2/2 | 100% |
| 3. Catalog & Compliance Engine | ✅ | 2/2 | 100% |
| 4. Commercial Procurement | ✅ | 2/2 | 100% |
| 5. Dashboards & Polish | ✅ | 2/2 | 100% |

---

## Timeline

| Phase | Started | Completed | Duration |
|-------|---------|-----------|----------|
| 1 | — | — | — |
| 2 | — | — | — |
| 3 | — | — | — |
| 4 | — | — | — |
| 5 | — | — | — |
