---
phase: 4
plan: 1
wave: 1
dependencies: []
---

# Plan 4.1: RFQ Submission & Supplier Quotation Comparison Matrix

## Objective
Implement the enterprise B2B Request for Quotation (RFQ) flow allowing verified buyers to submit volume procurement requests, and build the side-by-side quotation comparison table comparing supplier unit prices, delivery terms (CIF/FOB), transit lead times, payment terms (Net 30), and total landed cost.

## Context
- .gsd/SPEC.md
- .gsd/ARCHITECTURE.md
- .gsd/REQUIREMENTS.md
- UI design/stitch_chemnex_b2b_chemical_marketplace/quotations/code.html

## Tasks

<task type="auto">
  <name>Build Buyer Request for Quotation (RFQ) Submission Flow</name>
  <files>app/buyer/rfqs/page.tsx, components/procurement/RfqWizard.tsx</files>
  <action>
    - Build `app/buyer/rfqs/page.tsx`:
      - Allows selecting or pre-filling a chemical (e.g. Refined Glycerin USP or Isopropyl Alcohol).
      - Target procurement quantity (e.g. 4,000 KG / 20 HDPE Drums), packaging standard, target delivery date.
      - Destination delivery plant address and PIN code (e.g. Tarapur MIDC, Maharashtra 401506).
      - Preferred commercial terms (CIF, Ex-Works, FOB) and credit requirements (Net 30 days).
      - Submission action generates a tracking RFQ reference (`RFQ-9921`) and broadcasts to verified manufacturers.
  </action>
  <verify>npm.cmd run build</verify>
  <done>RFQ submission wizard allows creating and reviewing procurement tenders.</done>
</task>

<task type="auto">
  <name>Build Side-by-Side Quotation Comparison Matrix</name>
  <files>app/quotations/page.tsx, components/procurement/QuotationComparisonMatrix.tsx, lib/procurement-data.ts</files>
  <action>
    - Create realistic commercial bidding data in `lib/procurement-data.ts` for `RFQ-9921` (Refined Glycerin 99.7%, 4,000 KG):
      - Quote 1: Aarti Specialty Chemicals Ltd. (₹115.00/kg, CIF Tarapur, 3 Days lead time, 30 Days Net, Total ₹5,42,800 incl. 18% GST) -> "Best Landed Cost" highlight
      - Quote 2: Godrej Oleochemicals Ltd. (₹118.50/kg, Ex-Works Valia, 5 Days lead time, 15 Days Net, Total ₹5,59,320)
      - Quote 3: Gujarat Oleo Chemicals Ltd. (₹116.00/kg, CIF Tarapur, 4 Days lead time, Advance Payment, Total ₹5,47,520)
    - Implement `app/quotations/page.tsx` adhering to `UI design/.../quotations/code.html`:
      - RFQ summary banner with requested tonnage and delivery parameters.
      - Side-by-side comparison matrix with supplier rating, landed cost calculation, and highlight badge.
      - "Issue Purchase Order (PO)" CTA routing directly to `/orders-tracking`.
  </action>
  <verify>npm.cmd run build</verify>
  <done>Quotation comparison page renders competitive supplier bids with instant PO issuance trigger.</done>
</task>

## Success Criteria
- [ ] Buyer can initiate structured RFQ requests with custom delivery locations.
- [ ] Quotations comparison matrix displays side-by-side bidding comparison with landed cost and GST breakdown.
- [ ] Next.js production build succeeds with `npm.cmd run build`.
