---
phase: 2
plan: 2
wave: 2
dependencies:
  - 2-1
---

# Plan 2.2: Corporate KYC Onboarding & Admin Verification Queue

## Objective
Build the multi-step Indian corporate KYC onboarding wizard (capturing GSTIN, PAN, business registrations, and statutory licenses) and the Admin document verification interface with Approve, Reject, and Request Changes actions.

## Context
- .gsd/SPEC.md
- .gsd/ARCHITECTURE.md
- .gsd/REQUIREMENTS.md
- UI design/stitch_chemnex_b2b_chemical_marketplace/registration_onboarding/code.html
- UI design/stitch_chemnex_b2b_chemical_marketplace/company_verification/code.html
- UI design/stitch_chemnex_b2b_chemical_marketplace/company_profile_documents/code.html

## Tasks

<task type="auto">
  <name>Build Multi-Step Corporate KYC Onboarding Wizard</name>
  <files>app/(auth)/onboarding/page.tsx, components/onboarding/KycWizard.tsx, components/onboarding/StepIndicator.tsx</files>
  <action>
    - Build `app/(auth)/onboarding/page.tsx` with a 4-step progress tracker:
      - Step 1: Organization Role & Business Type (Pharma, Cosmetics, Paints, Food, Textiles, Bulk Petrochemicals).
      - Step 2: Indian Statutory Identifiers (GSTIN with format validation regex `^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$`, Company PAN, Registered Warehouse Address, State & Pincode).
      - Step 3: Statutory Document Uploads (GSTIN Certificate, Factory/Pollution NOC, Drug License, Poison/Explosive Permit).
      - Step 4: Submission & Verification Status Summary (Sets state to `PENDING_REVIEW` with estimated audit SLA).
    - Provide realistic Indian demo pre-fills (e.g. Bharat Formulations Pvt. Ltd., GSTIN `27AABCD1928L1Z9`).
  </action>
  <verify>npm.cmd run build</verify>
  <done>Onboarding wizard steps through all 4 stages and sets organization status to Pending Review.</done>
</task>

<task type="auto">
  <name>Build Admin Company Verification & Document Review Queue</name>
  <files>app/admin/verifications/page.tsx, components/admin/VerificationQueue.tsx, components/admin/DocumentReviewModal.tsx</files>
  <action>
    - Build `app/admin/verifications/page.tsx` based on `UI design/.../company_verification/code.html`:
      - Verification dashboard showing pending company submissions, GSTIN status, PAN match, and uploaded licenses table.
      - Action controls for each statutory document: "Approve Document" (sets to Verified), "Reject" (sets to Rejected), and "Request Changes".
      - Final verification decision panel: Change company status from `PENDING` to `VERIFIED` with digital compliance timestamp.
      - Status badges: Verified (`#15803D`), Pending (`#B45309`), Rejected (`#B91C1C`), Expired.
  </action>
  <verify>npm.cmd run build</verify>
  <done>Admin verification interface builds cleanly and allows compliance officers to approve or reject submissions.</done>
</task>

<task type="auto">
  <name>Build Company Profile & Statutory Documents Screen</name>
  <files>app/company/documents/page.tsx, components/company/DocumentVault.tsx</files>
  <action>
    - Build `app/company/documents/page.tsx` based on `UI design/.../company_profile_documents/code.html`:
      - Company KYC status banner (Verified, Pending, or Expiring).
      - Document vault displaying uploaded GSTIN, PAN, Pollution NOC, Drug Licences, and CoA records.
      - Document expiry alert badges and "Upload Revised Document" action triggers.
  </action>
  <verify>npm.cmd run build</verify>
  <done>Company documents vault renders active and expiring licenses with status indicators.</done>
</task>

## Success Criteria
- [ ] 4-step onboarding wizard functions end-to-end with validation.
- [ ] Admin verification queue allows inspecting and approving/rejecting corporate documents.
- [ ] Company documents vault displays compliance certificates with expiration tracking.
- [ ] Next.js production build succeeds with `npm.cmd run build`.
