---
phase: 3
plan: 1
wave: 1
dependencies: []
---

# Plan 3.1: Supplier Add Chemical Wizard & Product Catalog Management

## Objective
Build the supplier chemical listing creation workflow (Add Chemical wizard with CAS number, technical grade, purity, MOQ, inventory quantity, indicative pricing, and SDS/CoA document attachment) and the product management inventory table.

## Context
- .gsd/SPEC.md
- .gsd/ARCHITECTURE.md
- .gsd/REQUIREMENTS.md
- UI design/stitch_chemnex_b2b_chemical_marketplace/add_chemical_form/code.html

## Tasks

<task type="auto">
  <name>Build Supplier Add Chemical Listing Wizard</name>
  <files>app/supplier/chemicals/new/page.tsx, components/supplier/AddChemicalWizard.tsx</files>
  <action>
    - Build `app/supplier/chemicals/new/page.tsx` adhering to `UI design/.../add_chemical_form/code.html`:
      - Primary attributes: Chemical Trade Name, IUPAC Name, CAS Number (with format validation), and Industry Category selector.
      - Technical specs: Chemical Grade (Pharma/USP, Cosmetic, Food/FSSAI, Industrial), Purity percentage (e.g. 99.5%), Available Stock Quantity, and MOQ.
      - Commercial terms: Indicative Price (₹/unit), Packaging type (25kg bags, 200L drums, ISO tank), Lead Time in business days.
      - Hazard classification: GHS Hazard Class (Non-Hazardous, Flammable Liquid, Corrosive, Toxic, Oxidizer) and statutory permit requirement toggle.
      - Document upload dropzones for Safety Data Sheet (SDS) and Certificate of Analysis (CoA).
    - Provide instant demo auto-fill button (e.g. "Auto-fill Sodium Lauryl Sulfate" or "Auto-fill IPA") for test validation.
    - Submit action pushes to local catalog state with confirmation notification.
  </action>
  <verify>npm.cmd run build</verify>
  <done>Add Chemical wizard renders all technical and compliance fields and validates input cleanly.</done>
</task>

<task type="auto">
  <name>Build Supplier Product Catalog & Inventory Management Screen</name>
  <files>app/supplier/chemicals/page.tsx, components/supplier/ProductManagementTable.tsx</files>
  <action>
    - Build `app/supplier/chemicals/page.tsx`:
      - Inventory summary stats (Total Products Listed, Active SKUs, In-Stock Tonnage, Pending Document Audits).
      - Product management table displaying Chemical Name, CAS #, Grade, Stock Available, Indicative Unit Price, Document Status (SDS & CoA linked), and Quick Actions (Edit, Update Stock, View Details).
      - Direct action button to open `/supplier/chemicals/new`.
  </action>
  <verify>npm.cmd run build</verify>
  <done>Supplier chemicals catalog page displays listed chemicals and inventory with action triggers.</done>
</task>

## Success Criteria
- [ ] Supplier can create and publish new chemical listings with CAS specifications and documents.
- [ ] Supplier catalog table displays inventory stock and compliance attachment statuses.
- [ ] Production build succeeds with `npm.cmd run build`.
