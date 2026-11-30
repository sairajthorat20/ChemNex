---
phase: 3
plan: 2
wave: 2
dependencies:
  - 3-1
---

# Plan 3.2: Chemical Purchase Eligibility Engine & Compliance Review

## Objective
Implement the dynamic Regulatory Compliance Engine that evaluates buyer permits against chemical hazard classes, providing tri-state eligibility assessment (`Eligible`, `Pending`, `Restricted`) across Indian statutory frameworks (Poisons Act, Explosives Precursor rules, NCB, and FDA).

## Context
- .gsd/SPEC.md
- .gsd/ARCHITECTURE.md
- .gsd/REQUIREMENTS.md
- UI design/stitch_chemnex_b2b_chemical_marketplace/compliance_review/code.html

## Tasks

<task type="auto">
  <name>Build Regulatory Eligibility Rule Engine</name>
  <files>lib/compliance.ts</files>
  <action>
    - Create `lib/compliance.ts` implementing the Indian Chemical Statutory Evaluation Matrix:
      - Rule 1 (Standard Non-Hazardous): Requires active GSTIN & corporate registration -> Status: `ELIGIBLE`.
      - Rule 2 (GHS Flammable / Corrosive Solvents e.g. IPA, Toluene): Requires SPCB Consent to Operate or PESO license -> Status: `PENDING` if license is under renewal or missing.
      - Rule 3 (Narcotics / Poison Precursors e.g. Acetic Anhydride, Potassium Cyanide): Requires NCB Form-B or District Magistrate Poison License -> Status: `RESTRICTED` if not verified.
      - Helper function `evaluatePurchaseEligibility(chemicalId, buyerCompany)` returning:
        - `status`: 'ELIGIBLE' | 'PENDING' | 'RESTRICTED'
        - `headline`: Clear summary message
        - `reasons`: Array of specific statutory requirements met or missing
        - `actionNeeded`: Guidance for buyer to clear restrictions
  </action>
  <verify>npm.cmd run build</verify>
  <done>Compliance evaluator exports type-safe evaluation logic handling non-hazardous and regulated chemicals.</done>
</task>

<task type="auto">
  <name>Build Compliance & Purchase Eligibility Review Interface</name>
  <files>app/compliance-review/page.tsx, components/compliance/EligibilityMatrix.tsx</files>
  <action>
    - Build `app/compliance-review/page.tsx` adhering to `UI design/.../compliance_review/code.html`:
      - Three-state overview cards side-by-side:
        - `Eligible`: Refined Glycerin 99.7% (CAS 56-81-5, Non-Hazardous, GSTIN verified)
        - `Pending`: Isopropyl Alcohol (CAS 67-63-0, Class 3 Flammable, PESO renewal pending)
        - `Restricted`: Acetic Anhydride (CAS 108-24-7, NCB Controlled Precursor, Blocked)
      - Interactive chemical selector enabling live testing across different chemicals from the catalog.
      - Detailed compliance audit box showing hazard classification (UN number, packing group), intended manufacturing use, verified buyer licenses, and real-time eligibility verdict.
      - Direct action CTA: "Proceed to Quotation Request" (if eligible) or "Submit License for Review" (if pending/restricted).
  </action>
  <verify>npm.cmd run build</verify>
  <done>Compliance review interface builds and allows interactive evaluation across all three eligibility states.</done>
</task>

## Success Criteria
- [ ] Compliance engine dynamic state machine evaluates chemicals into Eligible, Pending, and Restricted tiers.
- [ ] Dedicated `/compliance-review` screen provides transparent statutory audit breakdown.
- [ ] Next.js production build succeeds with `npm.cmd run build`.
