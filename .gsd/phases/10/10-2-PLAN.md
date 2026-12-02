---
phase: 10
plan: 2
wave: 1
dependencies: []
---

# Plan 10.2: Bulk GST Cost Estimator & Printable PDF Tax Invoice

## Objective
Add an interactive Bulk Volume & 18% GST Landed Cost Calculator on chemical detail pages and implement real print-ready PDF export (`window.print()` + `@media print`) on tax invoices and purchase orders.

## Context
- app/chemicals/[id]/page.tsx
- components/procurement/InvoiceSummary.tsx
- app/globals.css

## Tasks

<task type="auto">
  <name>Add Interactive Bulk Landed Cost & GST Calculator</name>
  <files>components/marketplace/BulkQuoteCalculator.tsx, app/chemicals/[id]/page.tsx</files>
  <action>
    - Build `BulkQuoteCalculator` allowing buyers to input quantity above MOQ, select packaging/freight tier, and inspect base subtotal, 18% GST (CGST 9% + SGST 9%), and per-unit landed estimate.
    - Wire the calculator's CTA button straight to `/buyer/rfqs?chemicalId=...&qty=...`.
  </action>
  <verify>npx.cmd tsc --noEmit</verify>
  <done>Interactive bulk GST estimator integrated on `/chemicals/[id]`.</done>
</task>

<task type="auto">
  <name>Implement Print-Ready Tax Invoice & Purchase Order Export</name>
  <files>components/procurement/InvoiceSummary.tsx, app/globals.css</files>
  <action>
    - Add `@media print` utility rules in `app/globals.css` hiding navbar/footer chrome during print export.
    - Replace toast-only button behavior in `InvoiceSummary.tsx` with `window.print()` formatting a clean GST Tax Invoice (HSN code, CGST/SGST 9%+9%, supplier GSTIN).
  </action>
  <verify>npm.cmd run build</verify>
  <done>Tax Invoice PDF download opens clean print-ready GST invoice sheet.</done>
</task>

## Success Criteria
- [ ] Buyers can calculate volume totals + 18% GST on `/chemicals/[id]`.
- [ ] Clicking Download Tax Invoice triggers clean printable GST invoice output.
