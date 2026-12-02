---
phase: 11
plan: 2
wave: 2
dependencies: [11-1]
---

# Plan 11.2: Wire Procurement Lifecycle & S3 Document Vault to Live APIs

## Objective
Connect RFQ creation, quotation bidding/comparison, purchase order generation, and statutory S3 uploads to `/api/rfqs`, `/api/quotations`, `/api/orders`, and `/api/documents/upload`.

## Context
- components/procurement/RfqWizard.tsx
- components/procurement/QuotationComparisonMatrix.tsx
- components/procurement/InvoiceSummary.tsx
- components/company/DocumentVault.tsx
- app/api/rfqs/route.ts
- app/api/quotations/route.ts
- app/api/orders/route.ts
- app/api/documents/upload/route.ts

## Tasks

<task type="auto">
  <name>Wire RFQ, Quotation & Order Flows to REST APIs</name>
  <files>components/procurement/RfqWizard.tsx, components/procurement/QuotationComparisonMatrix.tsx, components/procurement/InvoiceSummary.tsx</files>
  <action>
    - Update `RfqWizard` to submit via `POST /api/rfqs` and load active RFQs cleanly.
    - Update `QuotationComparisonMatrix` to load quotes from `GET /api/quotations` and trigger PO issuance via `POST /api/orders`.
    - Update `InvoiceSummary` to load active orders from `GET /api/orders`.
  </action>
  <verify>npx.cmd tsc --noEmit</verify>
  <done>End-to-end RFQ -> Quote -> Order UI uses live API routes.</done>
</task>

<task type="auto">
  <name>Wire KYC Document Vault to S3 Presigned Upload API</name>
  <files>components/company/DocumentVault.tsx</files>
  <action>
    - Add real file input selection (PDF/PNG/JPEG <= 10MB) inside `DocumentVault`.
    - Request presigned upload authorization from `POST /api/documents/upload` and upload via `PUT` when S3 is configured, with clear fallback feedback in demo mode.
  </action>
  <verify>npm.cmd run build</verify>
  <done>Document vault interacts with `/api/documents/upload` presigned URL workflow.</done>
</task>

## Success Criteria
- [ ] RFQs, Quotations, and Orders load and mutate through `/api/*`.
- [ ] Document Vault uploads validate MIME/size and call `/api/documents/upload`.
