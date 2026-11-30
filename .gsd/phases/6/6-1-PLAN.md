---
phase: 6
plan: 1
wave: 1
dependencies: []
---

# Plan 6.1: CodeRabbit Static Code Audit & Security/Bug Hardening

## Objective
Perform a systematic CodeRabbit-style review across all ChemNex modules to catch edge-case bugs, type safety weaknesses, sanitization vulnerabilities, and unhandled error boundaries.

## Context
- .gsd/SPEC.md
- .gsd/REQUIREMENTS.md
- lib/auth.ts
- lib/compliance.ts
- components/auth/LoginForm.tsx
- components/auth/RegisterForm.tsx
- components/procurement/*

## Tasks

<task type="auto">
  <name>Audit and Sanitize Input Handlers & Regulatory Regex</name>
  <files>lib/compliance.ts, components/auth/RegisterForm.tsx, app/marketplace/page.tsx</files>
  <action>
    - Hardened CAS Registry number validator (`^[0-9]{2,7}-[0-9]{2}-[0-9]$` checksum checking).
    - Strengthen GSTIN and PAN input sanitization (trim whitespace, uppercase transformation, SQL/script injection filtering).
    - Handle search parameter edge cases on the marketplace (null/undefined query parameters, empty categories, special characters).
  </action>
  <verify>npx.cmd tsc --noEmit</verify>
  <done>Inputs and statutory validators thoroughly sanitized against injection and parsing crashes.</done>
</task>

<task type="auto">
  <name>Implement Global Error Boundary & Toast Feedback System</name>
  <files>components/ui/Toast.tsx, app/error.tsx, app/global-error.tsx</files>
  <action>
    - Create a reusable, lightweight Notification/Toast system for user feedback on API actions.
    - Implement `app/error.tsx` and `app/global-error.tsx` for graceful Next.js server and client rendering crash recovery.
  </action>
  <verify>npm.cmd run build</verify>
  <done>Next.js error boundaries and toast notifications active across the app.</done>
</task>

## Success Criteria
- [ ] CodeRabbit review recommendations implemented.
- [ ] Error boundaries catch unhandled exceptions gracefully.
- [ ] Build succeeds with 0 type errors.
