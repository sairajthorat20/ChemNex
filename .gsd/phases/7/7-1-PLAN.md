---
phase: 7
plan: 1
wave: 1
dependencies: []
---

# Plan 7.1: Live Database Seed & Prisma Migration Engine

## Objective
Establish a complete database seeding and migration pipeline that populates PostgreSQL with real Indian chemical companies, verified suppliers, chemical catalog items with CAS specifications, and realistic purchase orders.

## Context
- prisma/schema.prisma
- lib/prisma.ts
- lib/mock-data.ts
- lib/procurement-data.ts

## Tasks

<task type="auto">
  <name>Author Production Prisma Database Seed Script</name>
  <files>prisma/seed.ts, package.json</files>
  <action>
    - Create `prisma/seed.ts` using `@prisma/client` to insert:
      - 3 User accounts with hashed passwords (Buyer, Supplier, Admin).
      - 5 Verified Companies (Aarti Specialty Chemicals, Bharat Formulations, Deccan Petrochem, Kaveri Agro, Vapi Fine Organics).
      - 15+ Chemical Catalog items with full CAS specifications, molecular formulas, grades, packaging options, and inventory.
      - Realistic RFQs, Quotations, and Orders with statutory GST line items.
    - Add `"prisma": { "seed": "ts-node --compiler-options {\"module\":\"CommonJS\"} prisma/seed.ts" }` to `package.json`.
  </action>
  <verify>npx.cmd prisma validate</verify>
  <done>Prisma seed script authored and ready for live database ingestion.</done>
</task>

<task type="auto">
  <name>Configure Connection Pooling & Database Health Check</name>
  <files>lib/prisma.ts, app/api/health/route.ts</files>
  <action>
    - Enhance `lib/prisma.ts` with connection pooling, graceful fallback to mock mode if database is offline, and logging.
    - Implement `/api/health` checking database latency, memory usage, and cloud connection status.
  </action>
  <verify>npm.cmd run build</verify>
  <done>Resilient Prisma client with health monitoring active.</done>
</task>

## Success Criteria
- [ ] Prisma schema validated with zero errors.
- [ ] Healthcheck route returns 200 with DB status.
- [ ] Seed script ready for execution against live PostgreSQL instances.
