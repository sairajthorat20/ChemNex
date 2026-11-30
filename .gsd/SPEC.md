# SPEC.md — Project Specification

> **Status**: `FINALIZED`
>
> ⚠️ **Planning Lock**: Requirements and scope are locked. Implementation is ready to be decomposed and planned.

## Vision
ChemNex is an enterprise-grade Indian B2B chemical trading and procurement marketplace connecting verified chemical manufacturers and suppliers with industrial manufacturing buyers (cosmetics, pharmaceuticals, coatings, textiles, food processing). Built with an industrial technology aesthetic, ChemNex digitizes discovery, compliance validation, quotation negotiation, and order fulfillment with regulatory precision. Tagline: *"Connecting Chemistry. Powering Industry."*

## Goals
1. **Full-Stack Enterprise Architecture**: Build a high-performance, scalable web application using Next.js 14/15 (App Router, TypeScript, Tailwind CSS) backed by PostgreSQL and Prisma ORM.
2. **Corporate KYC & Regulatory Onboarding**: Deliver dual-persona authentication and KYC onboarding for Indian businesses (capturing GSTIN, PAN, business registrations, and statutory licenses) with verification state tracking.
3. **Chemical Catalog & Compliance Engine**: Provide structured chemical discovery with CAS numbers, technical grades, purities, SDS/CoA document downloads, and a dynamic tri-state purchase eligibility engine (`Eligible`, `Pending`, `Restricted`).
4. **Commercial Transaction Pipeline**: Implement end-to-end B2B commercial workflows including Request for Quotation (RFQ), supplier quote submissions, side-by-side quotation comparison, Purchase Order (PO) creation, shipment tracking, and invoicing.
5. **Specialized Enterprise Portals**: Deliver tailored dashboard environments for Buyers, Suppliers, and Admin/Compliance officers adhering to the ChemNex Industrial Design System across all 14 target screens.

## Non-Goals (Out of Scope)
- **Consumer E-Commerce Patterns**: No instant retail cart or consumer checkout; all purchases operate through B2B quotation, compliance verification, and formal Purchase Orders.
- **Direct Banking / Escrow Payment Gateway**: Real-time fund settlement is handled via external enterprise banking / credit terms; platform records and tracks POs, terms, and invoices without direct card/UPI payment processing in v1.0.
- **Native Mobile Apps**: Native iOS/Android apps are out of scope; focus is on a responsive, desktop-first enterprise web portal.
- **Automated Government API Verification**: Direct live GSTIN/PAN government API integration is deferred; document review and validation is performed via the Admin & Compliance review queue in v1.0.

## Users & Personas
- **Buyer (Industrial Manufacturer)**: Discovers chemicals, submits company compliance documents, verifies purchasing eligibility, requests quotations, compares supplier proposals, and manages purchase orders.
- **Chemical Supplier (Manufacturer / Distributor)**: Lists chemicals with CAS specs, manages inventory, uploads SDS and CoA documents, responds to RFQs with unit prices and lead times, and tracks shipments.
- **Admin / Compliance Officer**: Verifies company documents, approves/rejects supplier and buyer onboardings, manages compliance rules for restricted chemicals, audits purchase eligibility, and reviews logs.

## Constraints
- **Framework & Runtime**: Next.js 14/15 App Router with TypeScript.
- **Database & Data Layer**: PostgreSQL accessed via Prisma ORM with migrations.
- **Design System & Styling**: Strict compliance with the ChemNex Industrial Design System (`#0B0B0C` Midnight Black, `#FFFFFF` Pure White, `#C6F432` Industrial Lime accent, `#475569` Slate Grey) and Tailwind CSS.
- **Regulatory Gate**: No chemical transaction or RFQ completion may bypass regulatory eligibility checks.

## Success Criteria
- [ ] All 14 core screens implemented as interactive Next.js routes matching the design system specifications.
- [ ] Role-Based Access Control (RBAC) supporting Buyer, Supplier, and Compliance Admin roles.
- [ ] Document upload and stateful review workflow for GSTIN, PAN, SDS, CoA, and regulatory licenses.
- [ ] Chemical discovery engine supporting CAS number lookup, hazard class filters, and grade/purity attributes.
- [ ] Interactive quotation comparison tool comparing MOQ, lead times, pricing, and compliance status.
- [ ] Compliance verification workflow enforcing `Eligible`, `Pending`, and `Restricted` purchasing rules.

---

*Last updated: 2026-11-30*
