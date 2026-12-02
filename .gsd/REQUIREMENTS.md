---
milestone: v3.0
updated: 2026-12-02T18:42:00+05:30
---

# Requirements — ChemNex B2B Chemical Marketplace

## Overview
Functional and non-functional requirements covering Milestone v1.0/v2.0 (Complete) and Milestone v3.0 (Production Hardening, Full-Stack API Wiring & Enterprise UX).

---

## Functional Requirements (Milestone v1.0 & v2.0 — Complete)

| ID | Requirement | Source | Phase | Status |
|----|-------------|--------|-------|--------|
| **REQ-01** | Next.js App Router project scaffolding with TypeScript, Tailwind CSS, PostgreSQL schema, and Prisma ORM client. | SPEC Goal 1 | 1 | Complete |
| **REQ-02** | Reusable UI design system component library implementing ChemNex Industrial theme (`#0B0B0C`, `#FFFFFF`, `#C6F432`, `#475569`). | SPEC Goal 1 | 1 | Complete |
| **REQ-03** | Public Storefront routes: Homepage, Marketplace with search/filter, and Product Details with CAS & SDS/CoA views. | SPEC Goal 1, 3 | 1 | Complete |
| **REQ-04** | Authentication system supporting Buyer, Supplier, and Admin personas (+ Google OAuth). | SPEC Goal 2 | 2 | Complete |
| **REQ-05** | Company KYC Onboarding wizard collecting GSTIN, PAN, Registered Address, Business Type, and statutory documents. | SPEC Goal 2 | 2 | Complete |
| **REQ-06** | Company verification state management and Admin document review queue. | SPEC Goal 2, 5 | 2 | Complete |
| **REQ-07** | Supplier chemical listing wizard with CAS validation, purity, MOQ, inventory, and SDS/CoA uploads. | SPEC Goal 3 | 3 | Complete |
| **REQ-08** | Chemical faceted discovery engine (CAS, category, grade, purity, sorting, technical table, side-by-side compare). | SPEC Goal 3 | 3 | Complete |
| **REQ-09** | Dynamic Regulatory Compliance Engine (`Eligible`, `Pending`, `Restricted`). | SPEC Goal 3 | 3 | Complete |
| **REQ-10** | Request for Quotation (RFQ) workflow. | SPEC Goal 4 | 4 | Complete |
| **REQ-11** | Supplier Quotation bidding interface. | SPEC Goal 4 | 4 | Complete |
| **REQ-12** | Side-by-side Quotation comparison and Purchase Order generation. | SPEC Goal 4 | 4 | Complete |
| **REQ-13** | Order lifecycle management, shipment tracking timeline, and commercial invoice view. | SPEC Goal 4 | 4 | Complete |
| **REQ-14** | Buyer Dashboard with KPIs, active orders, quotes, and document alerts. | SPEC Goal 5 | 5 | Complete |
| **REQ-15** | Supplier Dashboard with listings, quotes, orders, and monthly sales metrics. | SPEC Goal 5 | 5 | Complete |
| **REQ-16** | Admin & Compliance Dashboard with platform metrics, verification reviews, and audit logs. | SPEC Goal 5 | 5 | Complete |

---

## Functional Requirements (Milestone v3.0 — Planned)

| ID | Requirement | Source | Phase | Status |
|----|-------------|--------|-------|--------|
| **REQ-17** | Working standalone Docker container build (`Dockerfile` + `next.config.mjs`) and proper 404 route handling on `/chemicals/[id]`. | Code Audit | 10 | Complete |
| **REQ-18** | Interactive Bulk 18% GST Calculator, `@media print` Tax Invoice/PO export, and live `/api/health` footer indicator. | UX Roadmap | 10 | Complete |
| **REQ-19** | Live frontend-to-API integration across Marketplace, Add Chemical, RFQ, Quotations, Orders, and S3 Document Vault. | Code Audit | 11 | Complete |
| **REQ-20** | Signed `httpOnly` session cookie authentication (`/api/auth/*`) with Google OAuth Prisma `User` upsert. | Security Audit | 12 | Complete |
| **REQ-21** | Server-side RBAC middleware (`middleware.ts`) and statutory purchase eligibility enforcement inside `POST /api/rfqs`. | Security Audit | 12 | Complete |
| **REQ-22** | Admin KYC approval/rejection API persisting `AuditLog`, shipment milestone updates API, and presigned S3 download URLs. | API Gap Audit | 13 | Complete |
| **REQ-23** | Industrial SVG procurement and compliance analytics charts across Buyer, Supplier, and Admin dashboards. | UX Roadmap | 13 | Complete |
| **REQ-24** | Automated Vitest test suite validating CAS checksums, GSTIN/PAN regex, and XSS sanitization. | QA Audit | 14 | Complete |

---

## Non-Functional Requirements

| ID | Requirement | Category | Phase | Status |
|----|-------------|----------|-------|--------|
| **NFR-01** | Strict design token consistency adhering to ChemNex Industrial palette across all pages. | UX/Design | All | Complete |
| **NFR-02** | Responsive layout with mobile drawer navigation and desktop technical views. | Responsiveness | All | Complete |
| **NFR-03** | Role-Based Access Control (RBAC) UI partitioning across Buyer, Supplier, and Admin portals. | Security | 2 | Complete |
| **NFR-04** | Indexed Prisma PostgreSQL schema for CAS numbers, chemical names, and company IDs. | Performance | 3 | Complete |
| **NFR-05** | Secure S3 presigned upload validation (MIME-type allowlist & size limit). | Compliance | 8 | Complete |
| **NFR-06** | Cryptographically signed `httpOnly` session cookies and server-enforced RBAC middleware. | Security | 12 | Complete |
| **NFR-07** | Automated CI quality gates running `eslint`, `vitest`, `prisma validate`, `tsc`, and `next build`. | Reliability | 14 | Complete |
