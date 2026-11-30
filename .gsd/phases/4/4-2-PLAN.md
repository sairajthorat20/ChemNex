---
phase: 4
plan: 2
wave: 2
dependencies:
  - 4-1
---

# Plan 4.2: Purchase Order Issuance, Shipment Tracking & Tax Invoice

## Objective
Implement the formal commercial fulfillment lifecycle: Purchase Order (`PO-2026-4812`) confirmation, 4-stage shipment milestone timeline (PO Confirmed -> Dispatched -> In-Transit with live GPS checkpost updates -> Factory Gate Delivery), and the statutory GST Tax Invoice view.

## Context
- .gsd/SPEC.md
- .gsd/ARCHITECTURE.md
- .gsd/REQUIREMENTS.md
- UI design/stitch_chemnex_b2b_chemical_marketplace/orders_tracking/code.html

## Tasks

<task type="auto">
  <name>Build Shipment Milestone Timeline & Live Transit Tracker</name>
  <files>app/orders-tracking/page.tsx, components/procurement/ShipmentTimeline.tsx</files>
  <action>
    - Build `app/orders-tracking/page.tsx` adhering to `UI design/.../orders_tracking/code.html`:
      - Order header: `PO-2026-4812`, Live status indicator: `In Transit • NH-48 Surat (Crossed Vapi Checkpost • ETA 4 hrs)`.
      - 4-stage industrial progress milestone tracker:
        1. Completed: PO Confirmed &amp; Batch CoA QC Verified (#ASC-2611-G9).
        2. Completed: Dispatched from Bharuch Plant (20 HDPE Drums, e-Way Bill #2819241088 generated).
        3. Active: In-Transit via NH-48 Express Freight (Crossed Vapi, Driver GPS active).
        4. Upcoming: Factory Gate Receiving Bay (Tarapur MIDC, Maharashtra).
      - Live carrier tracking metadata: Vehicle #, Carrier name (V-Trans Chemical Logistics), e-Way Bill validity.
  </action>
  <verify>npm.cmd run build</verify>
  <done>Shipment tracking interface displays real-time milestone progress and carrier logistics data.</done>
</task>

<task type="auto">
  <name>Build Commercial Tax Invoice & PO Document Summary</name>
  <files>components/procurement/InvoiceSummary.tsx</files>
  <action>
    - Build `components/procurement/InvoiceSummary.tsx`:
      - Tax Invoice `INV-ASC-2026-8841` with Supplier and Buyer GSTINs, addresses, and state codes.
      - Line item breakdown: Refined Glycerin USP 99.7% (HSN 29054500, 4,000 KG @ ₹115.00/kg = ₹4,60,000).
      - Freight & handling charge (Ex-Works Bharuch to Tarapur = ₹0 CIF included).
      - GST breakdown: 9% CGST (₹41,400) + 9% SGST (₹41,400) = ₹82,800.
      - Total Landed Amount: ₹5,42,800.
      - Action buttons: "Download Tax Invoice PDF" and "Download Purchase Order (PO) PDF".
  </action>
  <verify>npm.cmd run build</verify>
  <done>Invoice summary renders full statutory GST breakdown with PDF export actions.</done>
</task>

## Success Criteria
- [ ] Order fulfillment screen shows real-time shipment progression across milestones.
- [ ] Statutory Tax Invoice breakdown correctly computes HSN, CGST, SGST, and total landed cost.
- [ ] Next.js production build succeeds with `npm.cmd run build`.
