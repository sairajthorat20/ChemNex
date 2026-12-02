---
phase: 14
plan: 1
wave: 1
dependencies: [11-2, 12-2]
---

# Plan 14.1: Automated Test Suite & CI Pipeline Hardening

## Objective
Establish automated unit tests for Indian statutory validators and compliance state machine rules, add ESLint checks to CI, and keep GSD project state synced.

## Context
- lib/compliance.ts
- package.json
- .github/workflows/ci.yml

## Tasks

<task type="auto">
  <name>Add Vitest Unit Tests for Compliance & Sanitization</name>
  <files>package.json, vitest.config.ts, tests/compliance.test.ts</files>
  <action>
    - Configure `vitest` and add `"test": "vitest run"` script to `package.json`.
    - Write comprehensive tests in `tests/compliance.test.ts` covering `validateCasNumber` (valid & bad checksum digits), `validateGSTIN`, `validatePAN`, `sanitizeSearchQuery` (XSS payloads), and eligibility gating rules.
  </action>
  <verify>npm.cmd test</verify>
  <done>Compliance unit tests pass with 100% assertion coverage on validators.</done>
</task>

<task type="auto">
  <name>Harden GitHub Actions CI Workflow</name>
  <files>.github/workflows/ci.yml</files>
  <action>
    - Add `npm run lint` and `npm test` steps before `npm run build` in `.github/workflows/ci.yml`.
  </action>
  <verify>npx.cmd tsc --noEmit && npm.cmd run lint && npm.cmd run build</verify>
  <done>CI workflow enforces lint, unit tests, Prisma validation, TypeScript, and Next.js build.</done>
</task>

## Success Criteria
- [ ] `npm test` passes all statutory compliance tests.
- [ ] `.github/workflows/ci.yml` executes lint + test + build on every push.
