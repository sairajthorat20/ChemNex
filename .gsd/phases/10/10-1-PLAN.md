---
phase: 10
plan: 1
wave: 1
dependencies: []
---

# Plan 10.1: Fix Container Build, Product 404 Routing & Live Cloud Health Badge

## Objective
Fix the failing `Dockerfile` static assets copy, enforce real Next.js 404 behavior for invalid chemical IDs, and surface live `/api/health` database connectivity status in the footer.

## Context
- Dockerfile
- docker-compose.yml
- app/chemicals/[id]/page.tsx
- components/layout/Footer.tsx
- app/api/health/route.ts

## Tasks

<task type="auto">
  <name>Fix Dockerfile & Add Standalone Output Config</name>
  <files>next.config.mjs, Dockerfile</files>
  <action>
    - Create `next.config.mjs` with `output: 'standalone'` for slim production container builds.
    - Update `Dockerfile` so it does not fail on missing `public/` directory and copies `.next/standalone` and `.next/static` cleanly.
  </action>
  <verify>Test-Path next.config.mjs; npm.cmd run build</verify>
  <done>Next.js standalone config and Dockerfile build cleanly without missing-directory errors.</done>
</task>

<task type="auto">
  <name>Fix Chemical Detail 404 & Add Live Health Status Indicator</name>
  <files>app/chemicals/[id]/page.tsx, components/layout/Footer.tsx</files>
  <action>
    - Remove `|| sampleChemicals[0]` fallback in `app/chemicals/[id]/page.tsx` so unknown chemical IDs invoke `notFound()`.
    - Add a small client status indicator component in `Footer.tsx` that pings `GET /api/health` and displays Live RDS vs Fallback Mode.
  </action>
  <verify>npx.cmd tsc --noEmit</verify>
  <done>Unknown chemical IDs return 404 and footer reflects real `/api/health` status.</done>
</task>

## Success Criteria
- [ ] `Dockerfile` handles missing `public/` safely with standalone Next.js output.
- [ ] `/chemicals/invalid-id` renders Next.js 404 page instead of falling back to Glycerin.
- [ ] Footer displays real-time system health status from `/api/health`.
