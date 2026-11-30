---
phase: 7
plan: 2
wave: 2
dependencies:
  - 7-1
---

# Plan 7.2: Full-Stack Next.js API Routes & Server Actions

## Objective
Implement real Next.js Route Handlers (`/api/*`) for Chemicals, RFQs, Quotations, and Company Documents to query and persist data through Prisma ORM into PostgreSQL, replacing in-memory mock arrays.

## Context
- app/api/*
- lib/prisma.ts
- prisma/schema.prisma

## Tasks

<task type="auto">
  <name>Build Chemical Catalog & Search API Routes</name>
  <files>app/api/chemicals/route.ts, app/api/chemicals/[id]/route.ts</files>
  <action>
    - Create `GET /api/chemicals` with search (`q`), category, grade, and pagination support querying PostgreSQL via Prisma.
    - Create `POST /api/chemicals` for suppliers to publish new listings with CAS numbers and SDS metadata.
    - Create `GET /api/chemicals/[id]` to fetch detailed chemical specifications.
  </action>
  <verify>npm.cmd run build</verify>
  <done>Chemical catalog backed by live database API endpoints.</done>
</task>

<task type="auto">
  <name>Build Commercial Procurement API Routes (RFQs & Quotes)</name>
  <files>app/api/rfqs/route.ts, app/api/quotations/route.ts, app/api/orders/route.ts</files>
  <action>
    - Create `POST /api/rfqs` and `GET /api/rfqs` for buyers to create procurement tenders.
    - Create `POST /api/quotations` and `GET /api/quotations` for supplier bids.
    - Create `POST /api/orders` to convert accepted quotations into purchase orders with GST tax calculation.
  </action>
  <verify>npm.cmd run build</verify>
  <done>Commercial lifecycle backed by database transactions.</done>
</task>

## Success Criteria
- [ ] Next.js routes compile and execute without type errors.
- [ ] Endpoints support transactional data persistence.
