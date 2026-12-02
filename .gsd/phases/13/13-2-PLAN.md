---
phase: 13
plan: 2
wave: 2
dependencies: [13-1]
---

# Plan 13.2: Dashboard Visual Analytics & Interactive Charts

## Objective
Upgrade Buyer, Supplier, and Admin dashboards with crisp SVG-based procurement analytics, RFQ conversion funnels, and regulatory compliance health visualizations matching the ChemNex Industrial palette.

## Context
- components/dashboard/BuyerDashboardView.tsx
- components/dashboard/SupplierDashboardView.tsx
- components/dashboard/AdminDashboardView.tsx

## Tasks

<task type="auto">
  <name>Create Lightweight Industrial SVG Chart Components</name>
  <files>components/dashboard/AnalyticsCharts.tsx</files>
  <action>
    - Build zero-dependency, responsive SVG bar & funnel components using `#0B0B0C`, `#C6F432`, and `#475569` tokens with accessible tooltips and tabular-nums labels.
  </action>
  <verify>npx.cmd tsc --noEmit</verify>
  <done>Reusable industrial SVG analytics charts created.</done>
</task>

<task type="auto">
  <name>Embed Charts Across Buyer, Supplier & Admin Dashboards</name>
  <files>components/dashboard/BuyerDashboardView.tsx, components/dashboard/SupplierDashboardView.tsx, components/dashboard/AdminDashboardView.tsx</files>
  <action>
    - Add Monthly Spend by Chemical Sector chart to `BuyerDashboardView`.
    - Add Monthly Revenue & Quote Win-Rate visual to `SupplierDashboardView`.
    - Add Statutory Audit Breakdown chart (`PESO`, `PCB`, `NCB`, `GSTIN`) to `AdminDashboardView`.
  </action>
  <verify>npm.cmd run build</verify>
  <done>All three role dashboards display interactive procurement & compliance visualizations.</done>
</task>

## Success Criteria
- [ ] Dashboards render crisp, responsive SVG analytics without adding heavy charting bloat.
- [ ] Production build passes cleanly.
