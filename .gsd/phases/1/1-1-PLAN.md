---
phase: 1
plan: 1
wave: 1
dependencies: []
---

# Plan 1.1: Project Scaffold, Design Tokens & Prisma Setup

## Objective
Establish the foundational Next.js 14/15 App Router full-stack repository with TypeScript, configure Tailwind CSS with the ChemNex Industrial Design System tokens (`#0B0B0C`, `#FFFFFF`, `#C6F432`, `#475569`), initialize the Prisma PostgreSQL schema, and create reusable UI primitives.

## Context
- .gsd/SPEC.md
- .gsd/ARCHITECTURE.md
- .gsd/REQUIREMENTS.md
- UI design/stitch_chemnex_b2b_chemical_marketplace/chemnex_design_system.md

## Tasks

<task type="auto">
  <name>Initialize Next.js App Router with TypeScript & Tailwind CSS</name>
  <files>package.json, tsconfig.json, tailwind.config.ts, app/layout.tsx, app/globals.css</files>
  <action>
    - Initialize Next.js application using `npm.cmd` with App Router, TypeScript, and Tailwind CSS.
    - Configure `tailwind.config.ts` with ChemNex Industrial Design System color tokens:
      - primary: `#0B0B0C` (Midnight Black)
      - on-primary: `#FFFFFF`
      - accent: `#C6F432` (Industrial Lime)
      - on-accent: `#0B0B0C`
      - secondary: `#475569` (Slate Grey)
      - surface: `#FFFFFF`
      - surface-container-low: `#F8FAFC`
      - surface-container: `#F1F5F9`
      - outline: `#CBD5E1`
      - status colors: success `#15803D`, warning `#B45309`, error `#B91C1C`
    - Configure font families (Inter / sans-serif) and global styles in `app/globals.css`.
    - Avoid default Next.js starter boilerplate or extraneous template styles.
  </action>
  <verify>npm.cmd run build</verify>
  <done>Next.js builds without TypeScript or Tailwind compilation errors.</done>
</task>

<task type="auto">
  <name>Configure Prisma ORM & PostgreSQL Schema</name>
  <files>prisma/schema.prisma, lib/prisma.ts</files>
  <action>
    - Install `prisma` and `@prisma/client` using `npm.cmd`.
    - Create `prisma/schema.prisma` targeting PostgreSQL with models:
      - `User`: id, email, passwordHash, role (BUYER, SUPPLIER, ADMIN), createdAt, updatedAt
      - `Company`: id, userId, name, businessType, gstin, pan, address, status (UNVERIFIED, PENDING, VERIFIED, REJECTED), verifiedAt
      - `Chemical`: id, supplierId, name, casNumber, category, grade, purity, moq, unitPrice, stockQty, hazardClass, restrictedStatus, sdsUrl, coaUrl
      - `Document`: id, companyId, type, fileUrl, expiryDate, status
    - Create singleton Prisma client instance in `lib/prisma.ts` with global caching for development hot reloading.
    - Generate Prisma Client using `npx.cmd prisma generate`.
  </action>
  <verify>npx.cmd prisma validate</verify>
  <done>Prisma schema compiles cleanly and Prisma Client generates without errors.</done>
</task>

<task type="auto">
  <name>Create Shared Design System UI Primitives & App Layout</name>
  <files>components/ui/Button.tsx, components/ui/Badge.tsx, components/ui/Card.tsx, components/layout/Navbar.tsx, components/layout/Footer.tsx, app/layout.tsx</files>
  <action>
    - Build reusable, accessible UI component primitives styled with ChemNex design tokens:
      - `Button.tsx`: primary (`#C6F432` with `#0B0B0C` text), secondary (slate outline), ghost, sizes (sm, md, lg), loading states.
      - `Badge.tsx`: status variants (Verified [green], Pending [amber], Restricted [red], Neutral [slate]).
      - `Card.tsx`: clean 1px border (`#CBD5E1`), subtle shadow, `#FFFFFF` surface.
    - Create standard enterprise `Navbar.tsx` featuring:
      - ChemNex industrial branding & logo
      - Navigation links: Marketplace, Suppliers, Industries, About
      - Action buttons: "Sign In", "Get Started" / "Become a Supplier"
    - Create enterprise `Footer.tsx` with compliance links, regulatory notices, and industrial categories.
    - Integrate `Navbar` and `Footer` in `app/layout.tsx`.
  </action>
  <verify>npm.cmd run build</verify>
  <done>Components compile cleanly and export required props; Next.js builds successfully.</done>
</task>

## Success Criteria
- [ ] Next.js app builds with custom Tailwind theme tokens matching `chemnex_design_system.md`.
- [ ] Prisma schema validates with User, Company, Chemical, and Document models.
- [ ] Shared Navbar and Footer render in root layout.
