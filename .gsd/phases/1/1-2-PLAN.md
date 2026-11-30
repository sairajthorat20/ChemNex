---
phase: 1
plan: 2
wave: 2
dependencies:
  - 1-1
---

# Plan 1.2: Public Storefront Screens & Chemical Discovery

## Objective
Implement the public storefront routes (Homepage, Marketplace with search & multi-facet filtering, and Chemical Product Details with SDS/CoA document access) adhering strictly to the industrial UI designs in `UI design/stitch_chemnex_b2b_chemical_marketplace/`.

## Context
- .gsd/SPEC.md
- .gsd/ARCHITECTURE.md
- .gsd/phases/1/1-1-PLAN.md
- UI design/stitch_chemnex_b2b_chemical_marketplace/homepage/code.html
- UI design/stitch_chemnex_b2b_chemical_marketplace/marketplace/code.html
- UI design/stitch_chemnex_b2b_chemical_marketplace/product_details/code.html

## Tasks

<task type="auto">
  <name>Implement ChemNex Homepage</name>
  <files>app/page.tsx, components/home/HeroSection.tsx, components/home/IndustryGrid.tsx, components/home/TrustSection.tsx</files>
  <action>
    - Build the ChemNex Homepage in `app/page.tsx` based on `UI design/.../homepage/code.html`:
      - Hero section: "Your Trusted Gateway to Industrial Chemicals." Supporting copy emphasizing verified suppliers, compliant procurement, and reliable industrial sourcing.
      - Dual CTAs: Primary "Explore Marketplace" (`#C6F432`) and Secondary "Become a Supplier".
      - Industry categories section (Cosmetics, Pharma, Paints & Coatings, Textiles, Food Processing, Industrial).
      - "Why Choose ChemNex" trust & verification metrics (100% verified suppliers, audited compliance, statutory tracking).
      - "How It Works" 4-step procurement flow (Discover & Verify -> Request Quote -> Place Order -> Track Delivery).
    - Ensure all links route correctly to `/marketplace`, `/register`, and `/chemicals`.
  </action>
  <verify>npm.cmd run build</verify>
  <done>Homepage builds and renders all hero, category, and trust components without hydration errors.</done>
</task>

<task type="auto">
  <name>Implement Marketplace Catalog with Search & Faceted Filtering</name>
  <files>app/marketplace/page.tsx, components/marketplace/FilterSidebar.tsx, components/marketplace/ChemicalCard.tsx, lib/mock-data.ts</files>
  <action>
    - Create realistic chemical seed/mock data in `lib/mock-data.ts` including realistic chemicals from `plan.md`:
      - Glycerin (CAS 56-81-5, USP Grade, 99.7% purity)
      - Citric Acid (CAS 77-92-9, Food Grade, 99.5% purity)
      - Titanium Dioxide (CAS 13463-67-7, Industrial/Pigment Grade, 98.0% purity)
      - Sodium Lauryl Sulfate (CAS 151-21-3, Cosmetic Grade, 95.0% purity)
      - Propylene Glycol (CAS 57-55-6, Pharma Grade, 99.8% purity)
    - Implement `app/marketplace/page.tsx`:
      - Search bar supporting chemical name, CAS number, and supplier name.
      - `FilterSidebar.tsx`: category filter checkboxes, grade selector (Pharma, Food, Cosmetic, Industrial), purity slider, and supplier location filter.
      - `ChemicalCard.tsx`: CAS number pill, chemical grade, supplier badge, MOQ, indicative pricing, and "Request Quote" action button.
    - Wire client-side / server filter logic so updating search query or filters dynamically updates the chemical grid.
  </action>
  <verify>npm.cmd run build</verify>
  <done>Marketplace page builds, displays product cards, and allows filtering by CAS number and category.</done>
</task>

<task type="auto">
  <name>Implement Chemical Product Details Page with SDS & CoA Specs</name>
  <files>app/chemicals/[id]/page.tsx, components/marketplace/ChemicalSpecs.tsx, components/compliance/PurchaseEligibilityBox.tsx</files>
  <action>
    - Build dynamic route `app/chemicals/[id]/page.tsx` based on `UI design/.../product_details/code.html`:
      - Header: Chemical name, CAS number badge, purity, grade, and supplier verification marker.
      - Quick order parameters: MOQ, available inventory quantity, lead time, and "Request Quotation" CTA.
      - Technical specifications table: Physical appearance, boiling point, density, shelf life, and storage conditions.
      - Document download cards: Safety Data Sheet (SDS) and Certificate of Analysis (CoA) with PDF indicator pills.
      - `PurchaseEligibilityBox.tsx`: Interactive preview of regulatory requirements showing required statutory licenses (e.g., Poison License, Drug License, or General Industrial) with eligibility state banner (`Eligible`, `Pending`, `Restricted`).
  </action>
  <verify>npm.cmd run build</verify>
  <done>Dynamic route `/chemicals/[id]` builds cleanly and renders chemical specifications, document links, and eligibility preview.</done>
</task>

## Success Criteria
- [ ] Homepage renders complete industrial aesthetic with interactive navigation.
- [ ] Marketplace catalog provides real-time search across chemical names and CAS numbers.
- [ ] Product details screen displays full technical specs, SDS/CoA downloads, and purchase eligibility status.
- [ ] Application builds without errors via `npm.cmd run build`.
