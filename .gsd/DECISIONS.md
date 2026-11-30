# DECISIONS.md — Architecture Decision Records

> **Purpose**: Log significant technical decisions and their rationale.

## Decisions

### [DECISION-001] Framework Selection: Next.js 14/15 App Router (TypeScript)

**Date**: 2026-11-30  
**Status**: Accepted  

#### Context
ChemNex requires 14 enterprise screens spanning public discovery, authenticated portals for three distinct user roles, and compliance workflows. We need a unified, performant framework that natively supports server-side rendering, API routes / server actions, and seamless Tailwind CSS integration.

#### Decision
Adopt **Next.js (App Router)** with **TypeScript**.

#### Rationale
- Native Server Components and Server Actions reduce boilerplate for data fetching and mutations.
- Effortless integration with existing Tailwind HTML templates located in `UI design/`.
- Single codebase for frontend UI and backend API routes.

#### Consequences
Developers must navigate App Router conventions (server vs client components).

#### Alternatives Considered
- *React Vite SPA + Express/FastAPI*: Rejected to avoid maintaining two separate repositories/deployments.
- *Static mock application*: Rejected because B2B procurement and compliance requires genuine state transitions.

---

### [DECISION-002] Persistence Layer: PostgreSQL with Prisma ORM

**Date**: 2026-11-30  
**Status**: Accepted  

#### Context
Chemical marketplaces deal with complex relational domains: multi-tiered companies, compliance document histories, CAS chemical specifications, multi-supplier quotation bids, and order fulfillment states.

#### Decision
Use **PostgreSQL** with **Prisma ORM**.

#### Rationale
- Relational integrity and strict foreign keys are critical for compliance, verification audit trails, and financial purchase orders.
- Prisma provides end-to-end type safety with TypeScript, auto-generated migrations, and an intuitive query API.

#### Consequences
Requires PostgreSQL database connection.

#### Alternatives Considered
- *MongoDB / Document DB*: Lack of strict relational constraints makes multi-party compliance audits error-prone.
- *SQLite*: Great for local dev, but PostgreSQL provides native support for full-text search and enterprise readiness.

---

### [DECISION-003] Visual Language: ChemNex Industrial Design System

**Date**: 2026-11-30  
**Status**: Accepted  

#### Context
A serious enterprise chemical marketplace must not look like a consumer retail shop or toy prototype.

#### Decision
Standardize on the ChemNex Industrial Design System: Midnight Black (`#0B0B0C`), Pure White (`#FFFFFF`), Slate Grey (`#475569`), and Industrial Lime Accent (`#C6F432`), using Inter/Manrope typography and 1px crisp borders.

---

*Last updated: 2026-11-30*
