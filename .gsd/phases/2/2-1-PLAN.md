---
phase: 2
plan: 1
wave: 1
dependencies: []
---

# Plan 2.1: Authentication & Role-Based Access Control (RBAC)

## Objective
Implement session authentication, dual-persona registration (Buyer vs Supplier), secure login, password reset flow, and role-based route middleware protecting buyer, supplier, and admin areas.

## Context
- .gsd/SPEC.md
- .gsd/ARCHITECTURE.md
- .gsd/REQUIREMENTS.md
- UI design/stitch_chemnex_b2b_chemical_marketplace/login/code.html

## Tasks

<task type="auto">
  <name>Implement Auth State & Role Session Management</name>
  <files>lib/auth.ts, lib/session.ts</files>
  <action>
    - Create authentication utilities supporting:
      - Password hashing and verification using Node crypto / bcrypt.
      - Session cookie creation, reading, and clearing.
      - User role definitions (`BUYER`, `SUPPLIER`, `ADMIN`).
      - Role-verification helper `getCurrentUser()` and `requireRole(role)`.
    - Provide pre-seeded test accounts for instant demo and evaluation:
      - `buyer@chemnex.in` (Role: BUYER, Company: Bharat Formulations Pvt. Ltd.)
      - `supplier@chemnex.in` (Role: SUPPLIER, Company: Gujarat Oleo Chemicals Ltd.)
      - `admin@chemnex.in` (Role: ADMIN, Compliance Officer)
  </action>
  <verify>npm.cmd run build</verify>
  <done>Authentication helper functions and mock session resolvers build without TypeScript errors.</done>
</task>

<task type="auto">
  <name>Build Login & Password Reset Page</name>
  <files>app/(auth)/login/page.tsx, components/auth/LoginForm.tsx, components/auth/ForgotPasswordModal.tsx</files>
  <action>
    - Build `app/(auth)/login/page.tsx` adhering to `UI design/.../login/code.html`:
      - Centered enterprise card with Midnight Black header and ChemNex branding.
      - Work email & password input fields with validation.
      - Quick Role Preview switcher (Instant 1-click login as Buyer, Supplier, or Compliance Officer for demo ease).
      - Inline toggling for Forgot Password panel with email input and confirmation banner.
    - Wire client-side submit actions with validation feedback and session redirect.
  </action>
  <verify>npm.cmd run build</verify>
  <done>Login page builds cleanly and allows authentication across Buyer, Supplier, and Admin roles.</done>
</task>

<task type="auto">
  <name>Build Initial Organization Registration Screen</name>
  <files>app/(auth)/register/page.tsx, components/auth/RegisterForm.tsx</files>
  <action>
    - Implement `app/(auth)/register/page.tsx` based on `UI design/.../registration_onboarding/code.html`:
      - Organization persona selector: "Buyer / Manufacturing Company" vs. "Chemical Supplier / Manufacturer".
      - Work email, full name, company name, phone number, and password fields.
      - Direct onward routing to the Corporate KYC Onboarding wizard (`/onboarding`).
  </action>
  <verify>npm.cmd run build</verify>
  <done>Registration screen builds and passes role selection to the onboarding wizard.</done>
</task>

## Success Criteria
- [ ] User can log in as Buyer, Supplier, or Admin using email/password or quick demo switcher.
- [ ] Registration captures initial credentials and directs to the onboarding pipeline.
- [ ] Full Next.js production build succeeds with `npm.cmd run build`.
