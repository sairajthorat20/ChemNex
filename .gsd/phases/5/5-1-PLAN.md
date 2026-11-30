---
phase: 5
plan: 1
wave: 1
dependencies: []
---

# Plan 5.1: Role-Dedicated Enterprise Dashboards (Buyer, Supplier & Admin)

## Objective
Implement specialized enterprise portals for all three user personas:
1. Buyer Dashboard (`/buyer/dashboard`): total orders, pending quotations, active POs, company verification standing, expiring document alerts, and recent transactions.
2. Supplier Dashboard (`/supplier/dashboard`): listed products, active quotations, pending order tonnage, monthly sales metrics, inventory management table, and recent buyer RFQs.
3. Admin & Compliance Dashboard (`/admin/dashboard`): total registered companies, verified suppliers, pending approvals, restricted product transactions, expiring licenses, and audit logs.

## Context
- .gsd/SPEC.md
- .gsd/ARCHITECTURE.md
- .gsd/REQUIREMENTS.md
- UI design/stitch_chemnex_b2b_chemical_marketplace/buyer_dashboard/code.html
- UI design/stitch_chemnex_b2b_chemical_marketplace/supplier_dashboard/code.html
- UI design/stitch_chemnex_b2b_chemical_marketplace/admin_compliance_dashboard/code.html

## Tasks

<task type="auto">
  <name>Build Enterprise Buyer Dashboard</name>
  <files>app/buyer/dashboard/page.tsx, components/dashboard/BuyerDashboardView.tsx</files>
  <action>
    - Build `app/buyer/dashboard/page.tsx` adhering to `UI design/.../buyer_dashboard/code.html`:
      - Welcome banner: "Rajesh Kulkarni • Tarapur Formulation Plant".
      - Expiring document alert: "State PCB Consent expires in 18 days" with renewal trigger.
      - 4 KPI cards: Total Orders (42, ₹1.84 Cr), Pending Quotations (7), Active Purchase Orders (5), and Verified Compliance Standing (100%).
      - Active Purchase Orders tracking list with PO-2026-4812 in-transit indicator.
      - Pending Quotations list with direct comparison links (`/quotations`).
      - Recommended industrial chemicals carousel/grid.
  </action>
  <verify>npm.cmd run build</verify>
  <done>Buyer dashboard builds cleanly and provides operational tracking across RFQs, POs, and compliance alerts.</done>
</task>

<task type="auto">
  <name>Build Enterprise Supplier Dashboard</name>
  <files>app/supplier/dashboard/page.tsx, components/dashboard/SupplierDashboardView.tsx</files>
  <action>
    - Build `app/supplier/dashboard/page.tsx` adhering to `UI design/.../supplier_dashboard/code.html`:
      - Header: Aarti Specialty Chemicals (Bharuch Plant) • ISO 9001 Audited.
      - 4 KPI cards: Total Listed Products (28), Active Quotations (14), Pending Orders (9, 31,500 KG scheduled dispatch), and Monthly Sales (₹64.2L, +14.2%).
      - Product catalog inventory management table with CAS, purity, stock quantity, and pricing.
      - Recent Buyer RFQ Enquiries queue with "Submit Quote" response modal/triggers.
  </action>
  <verify>npm.cmd run build</verify>
  <done>Supplier dashboard builds cleanly and allows managing listings, inventory, and incoming RFQs.</done>
</task>

<task type="auto">
  <name>Build Admin & Compliance Oversight Dashboard</name>
  <files>app/admin/dashboard/page.tsx, components/dashboard/AdminDashboardView.tsx</files>
  <action>
    - Build `app/admin/dashboard/page.tsx` adhering to `UI design/.../admin_compliance_dashboard/code.html`:
      - Header: Compliance Officer Meera Deshmukh (L3 Senior Auditor).
      - 6 Admin compliance KPIs: Total Registered Companies (1,482), Verified Suppliers (394), Pending Approvals (12), Document Reviews (29), Restricted Product Transactions (4), and Expiring Licenses (17).
      - Urgent Verification Queue widget with direct link to `/admin/verifications`.
      - Restricted Precursor Transaction monitoring table (Poisons & Explosive Precursors).
      - Audit trail log stream tracking every recent regulatory clearance action.
  </action>
  <verify>npm.cmd run build</verify>
  <done>Admin compliance dashboard builds cleanly with oversight metrics and audit logs.</done>
</task>

## Success Criteria
- [ ] Buyer, Supplier, and Admin dashboards fully implemented matching the design system.
- [ ] Role dashboards provide realistic commercial metrics and functional links to sub-workflows.
- [ ] Next.js production build succeeds with `npm.cmd run build`.
