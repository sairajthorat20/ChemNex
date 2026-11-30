---
milestone: v1.0
updated: 2026-11-30T17:37:00+05:30
---

# Requirements — ChemNex B2B Chemical Marketplace

## Overview
Functional and non-functional requirements derived directly from [SPEC.md](file:///c:/VIT/TY/CC/CP/.gsd/SPEC.md) and [plan.md](file:///c:/VIT/TY/CC/CP/plan.md).

---

## Functional Requirements

| ID | Requirement | Source | Phase | Status |
|----|-------------|--------|-------|--------|
| **REQ-01** | Next.js App Router project scaffolding with TypeScript, Tailwind CSS, PostgreSQL schema, and Prisma ORM client. | SPEC Goal 1 | 1 | Complete |
| **REQ-02** | Reusable UI design system component library (Navigation, Buttons, Badges, Tables, Cards, Modals, Forms) implementing ChemNex Industrial theme (`#0B0B0C`, `#FFFFFF`, `#C6F432`, `#475569`). | SPEC Goal 1 | 1 | Complete |
| **REQ-03** | Public Storefront routes: Homepage, Marketplace with search/filter, and Product Details with CAS & SDS/CoA views. | SPEC Goal 1, 3 | 1 | Complete |
| **REQ-04** | Authentication system (Email/Password + Session management) supporting Buyer and Supplier personas. | SPEC Goal 2 | 2 | Complete |
| **REQ-05** | Company KYC Onboarding wizard collecting GSTIN, PAN, Registered Address, Business Type, and statutory documents. | SPEC Goal 2 | 2 | Complete |
| **REQ-06** | Company verification state management (Unverified, Pending Review, Verified, Rejected, Suspended) with document review queue for Admins. | SPEC Goal 2, 5 | 2 | Complete |
| **REQ-07** | Chemical Catalog management for Suppliers: Add/Edit Chemical wizard with CAS number, grade, purity, MOQ, inventory, and SDS/CoA uploads. | SPEC Goal 3 | 3 | Complete |
| **REQ-08** | Chemical faceted discovery engine (filtering by CAS number, category, grade, purity, supplier location, and availability). | SPEC Goal 3 | 3 | Complete |
| **REQ-09** | Dynamic Regulatory Compliance Engine verifying Buyer license validity against chemical hazard classifications (`Eligible`, `Pending`, `Restricted`). | SPEC Goal 3 | 3 | Complete |
| **REQ-10** | Request for Quotation (RFQ) workflow allowing verified Buyers to submit procurement requests with target volumes and delivery terms. | SPEC Goal 4 | 4 | Complete |
| **REQ-11** | Supplier Quotation response interface allowing suppliers to submit unit price, tiered MOQ pricing, validity date, and lead time. | SPEC Goal 4 | 4 | Complete |
| **REQ-12** | Side-by-side Quotation comparison view and Purchase Order (PO) generation. | SPEC Goal 4 | 4 | Complete |
| **REQ-13** | Order lifecycle management with multi-stage shipment tracking timeline and commercial invoice generation. | SPEC Goal 4 | 4 | Complete |
| **REQ-14** | Specialized Buyer Dashboard: Quotation tracking, active POs, order status, company verification, expiring document alerts. | SPEC Goal 5 | 5 | Complete |
| **REQ-15** | Specialized Supplier Dashboard: Product listings, active quotes, pending orders, inventory summary, sales metrics. | SPEC Goal 5 | 5 | Complete |
| **REQ-16** | Specialized Admin & Compliance Dashboard: Platform metrics, company verification reviews, restricted product rules, and audit logs. | SPEC Goal 5 | 5 | Complete |

---

## Non-Functional Requirements

| ID | Requirement | Category | Phase | Status |
|----|-------------|----------|-------|--------|
| **NFR-01** | Strict design token consistency adhering to `chemnex_design_system.md` across all pages. | UX/Design | All | Complete |
| **NFR-02** | Desktop-first responsive layout with tablet and mobile adaptations. | Responsiveness | All | Complete |
| **NFR-03** | Role-Based Access Control (RBAC) preventing unauthorized access to supplier/admin endpoints. | Security | 2 | Complete |
| **NFR-04** | Fast database querying with indexed CAS numbers, chemical names, and company IDs. | Performance | 3 | Complete |
| **NFR-05** | Secure document storage handling and validation for PDF files (SDS, CoA, GSTIN, PAN). | Compliance | 2, 3 | Complete |

---

## Constraints

| ID | Constraint | Source | Impact |
|----|------------|--------|--------|
| **CON-01** | Full-stack Next.js App Router + TypeScript + Tailwind CSS | Architecture Choice | Unified codebase for frontend & backend |
| **CON-02** | PostgreSQL database with Prisma ORM | Architecture Choice | Strict relational schemas & type safety |
| **CON-03** | Indian regulatory standard compatibility (GSTIN, PAN format validation) | Business Domain | Specialized validation rules |
