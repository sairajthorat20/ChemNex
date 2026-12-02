---
phase: 11
plan: 1
wave: 1
dependencies: [10-1]
---

# Plan 11.1: Wire Marketplace & Chemical Listing Wizard to Live APIs

## Objective
Connect the Marketplace catalog and Supplier New Chemical Wizard to live `GET/POST /api/chemicals` endpoints with loading skeletons and seamless fallback compatibility.

## Context
- app/marketplace/page.tsx
- components/supplier/AddChemicalWizard.tsx
- app/api/chemicals/route.ts

## Tasks

<task type="auto">
  <name>Fetch Live Chemicals in Marketplace Catalog</name>
  <files>app/marketplace/page.tsx</files>
  <action>
    - Fetch chemicals from `GET /api/chemicals?q=...&category=...&grade=...` with debounced query updates.
    - Render crisp loading skeletons during fetch and normalize API response fields into `ChemicalCard` / table view props.
  </action>
  <verify>npx.cmd tsc --noEmit</verify>
  <done>Marketplace consumes live `/api/chemicals` data with skeleton states.</done>
</task>

<task type="auto">
  <name>Persist Supplier Chemical Listings via POST /api/chemicals</name>
  <files>components/supplier/AddChemicalWizard.tsx</files>
  <action>
    - Submit form payload to `POST /api/chemicals` instead of simulated `setTimeout`.
    - Display inline server validation errors (including Modulo-10 CAS checksum rejections) and toast confirmation on success.
  </action>
  <verify>npm.cmd run build</verify>
  <done>New supplier chemical listings submit to and validate via `/api/chemicals`.</done>
</task>

## Success Criteria
- [ ] `app/marketplace/page.tsx` queries `/api/chemicals` with loading skeletons.
- [ ] `AddChemicalWizard` persists listings via `POST /api/chemicals`.
