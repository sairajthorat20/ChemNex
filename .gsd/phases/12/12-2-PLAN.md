---
phase: 12
plan: 2
wave: 2
dependencies: [12-1]
---

# Plan 12.2: RBAC Edge Middleware & Server-Side Compliance Enforcement

## Objective
Enforce Role-Based Access Control in `middleware.ts`, eliminate hardcoded default users in API write handlers, and enforce statutory chemical purchase eligibility inside `POST /api/rfqs`.

## Context
- middleware.ts
- app/api/rfqs/route.ts
- app/api/quotations/route.ts
- app/api/orders/route.ts
- lib/compliance.ts

## Tasks

<task type="auto">
  <name>Add Next.js RBAC Middleware for Portals & Protected APIs</name>
  <files>middleware.ts</files>
  <action>
    - Guard `/buyer/*` (`BUYER` or `ADMIN`), `/supplier/*` (`SUPPLIER` or `ADMIN`), and `/admin/*` (`ADMIN` only).
    - Redirect unauthenticated visitors to `/login?next=...` and block unauthorized role cross-access.
  </action>
  <verify>npx.cmd tsc --noEmit</verify>
  <done>RBAC route protection enforced in `middleware.ts`.</done>
</task>

<task type="auto">
  <name>Bind API Actors to Session & Enforce Compliance in POST /api/rfqs</name>
  <files>app/api/rfqs/route.ts, app/api/quotations/route.ts, app/api/orders/route.ts, app/api/chemicals/route.ts</files>
  <action>
    - Resolve `buyerId` / `supplierId` from the verified session cookie instead of `prisma.user.findFirst`.
    - Inside `POST /api/rfqs`, look up target chemical hazard/license requirements and return `403` if buyer lacks verified KYC or required statutory document.
  </action>
  <verify>npm.cmd run build</verify>
  <done>API mutations attribute real actors and block non-compliant restricted RFQs.</done>
</task>

## Success Criteria
- [ ] Unauthorized users cannot access `/admin/*`, `/supplier/*`, or `/buyer/*`.
- [ ] `POST /api/rfqs` blocks restricted chemical orders lacking valid permits.
