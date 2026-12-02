# ChemNex — B2B Chemical Marketplace & Regulatory Compliance Platform

> **Enterprise B2B Industrial Chemical Procurement, Statutory KYC Gatekeeping & Cloud-Native Supply Chain Platform**  
> **Course Project:** VIT Third Year (TY) — Cloud Computing (`CC/CP`)  
> **Repository:** [github.com/sairajthorat20/ChemNex](https://github.com/sairajthorat20/ChemNex)

---

## Overview

**ChemNex** is a full-stack B2B digital marketplace engineered for India's industrial chemical supply chain. Traditional chemical procurement is fragmented across opaque pricing, manual paper trails, and slow statutory verification under regulations such as **PESO**, **State Pollution Control Boards (PCB)**, **NCB**, and the **Poisons Act 1919**.

ChemNex unifies **real-time chemical catalog discovery**, **automated regulatory compliance gatekeeping**, and **end-to-end commercial procurement (RFQ → Quotation → Purchase Order → Shipment Tracking → Invoice)** inside a high-contrast, cloud-native Next.js application.

---

## Key Capabilities

### 1. Public Storefront & Faceted Chemical Marketplace
- Search and filter industrial chemicals by **Product Name**, **CAS Registry Number**, **IUPAC Name**, **Category** (Acid, Alcohol, Polymer, Solvent, Surfactant, Pigment), **Grade** (Technical, USP, Food, Reagent, Cosmetic), **Hazard Class**, and **Minimum Order Quantity (MOQ)**.
- Detailed product pages (`/chemicals/[id]`) featuring purity specs, packaging type, lead time, origin location, and **Safety Data Sheet (SDS)** / **Certificate of Analysis (CoA)** previews.

### 2. Automated Regulatory Compliance Engine (`lib/compliance.ts`)
- **CAS Checksum Validation:** Implements official Modulo-10 CAS Registry Number checksum verification (`validateCasNumber`).
- **Indian Statutory Sanitization:** Regex validation and sanitization for 15-character **GSTIN** (`validateGSTIN`) and 10-character **PAN** (`validatePAN`), plus XSS/injection sanitization for search queries (`sanitizeSearchQuery`).
- **Dynamic Purchase Eligibility State Machine:** Computes buyer eligibility (`ELIGIBLE`, `PENDING`, `RESTRICTED`) against chemical hazard classes and required statutory permits (e.g., Explosive Permit, Pollution NOC, Drug License) before allowing RFQ creation.

### 3. Multi-Role Authentication, Google OAuth & Corporate KYC
- **Role-Based Access Control (RBAC):** Distinct portals and permissions for **Buyers**, **Suppliers**, and **Compliance Admins**.
- **Google Sign-In / Sign-Up (`lib/google-auth.ts`):** Native Google OAuth 2.0 callback handler (`/api/auth/callback/google`) alongside an interactive demo fallback modal (`GoogleAuthModal`) for local development without live GCP credentials.
- **Corporate KYC Onboarding (`/onboarding` & `/company/documents`):** Multi-step onboarding capturing company GSTIN, PAN, business/industry classification, and statutory document uploads.
- **Admin Verification Queue (`/admin/verifications` & `/compliance-review`):** Review workflow for approving/rejecting company registrations and tracking compliance audit logs.

### 4. End-to-End Commercial Procurement Workflow
- **Request for Quotation (RFQ):** Buyers submit bulk RFQs with target pricing, delivery pincode, and required delivery dates (`/buyer/rfqs`).
- **Supplier Quotation Matrix (`/quotations`):** Suppliers submit competitive bids with unit price, lead time, payment terms (`Net 30`, `Advance`, `LC`), and delivery terms (`Ex-Works`, `CIF`, `FOB`) for side-by-side comparison.
- **Purchase Orders, Tracking & Invoicing (`/orders-tracking`):** Automated PO generation, multi-stage order lifecycle (`ISSUED` → `CONFIRMED` → `IN_PRODUCTION` → `DISPATCHED` → `IN_TRANSIT` → `DELIVERED` → `COMPLETED`), shipment tracking, and GST invoice summaries.

### 5. Role-Specific Enterprise Dashboards
- **Buyer Dashboard (`/buyer/dashboard`):** Active RFQs, compliance eligibility status, recent purchase orders, and procurement spend overview.
- **Supplier Dashboard (`/supplier/dashboard` & `/supplier/chemicals`):** Product inventory table, incoming RFQs, quotation pipeline, and new chemical listing wizard (`/supplier/chemicals/new`).
- **Admin Dashboard (`/admin/dashboard`):** Platform verification queues, document expiry alerts, and system-wide audit visibility.

---

## Tech Stack & Design System

| Layer | Technology |
| :--- | :--- |
| **Framework** | Next.js 14 (`App Router`), React 18, TypeScript 5 |
| **Styling & UI** | Tailwind CSS, `lucide-react`, `clsx`, `tailwind-merge` |
| **Database & ORM** | PostgreSQL 16 + Prisma ORM (`@prisma/client`) |
| **Cloud Storage** | Amazon S3 (`@aws-sdk/client-s3`, `@aws-sdk/s3-request-presigner`) |
| **Deployment & Edge** | Vercel (`bom1` Mumbai region), Docker & Docker Compose |
| **CI/CD & Quality** | GitHub Actions (`.github/workflows/ci.yml`), CodeRabbit (`.coderabbit.yaml`) |

### Visual Design Tokens (`tailwind.config.ts`)
- **Primary (`#0B0B0C`):** Midnight Black — authoritative industrial navigation & high-contrast typography
- **Accent (`#C6F432`):** Industrial Lime — primary CTAs, active compliance indicators, and highlights
- **Secondary (`#475569`):** Slate Grey — technical metadata, CAS specs, and secondary labels
- **Surface (`#FFFFFF` / `#F8FAFC`):** Clean architectural cards and data tables

---

## Data Model & API Routes

### Prisma Schema (`prisma/schema.prisma`)
Core relational models powering the platform:
- `User` (`BUYER`, `SUPPLIER`, `ADMIN`)
- `Company` (GSTIN, PAN, `CompanyStatus`: `UNVERIFIED`, `PENDING`, `VERIFIED`, `REJECTED`, `SUSPENDED`)
- `Document` (`GSTIN_CERTIFICATE`, `PAN_CARD`, `POLLUTION_NOC`, `DRUG_LICENSE`, `EXPLOSIVE_PERMIT`, `SAFETY_DATA_SHEET`, `CERTIFICATE_OF_ANALYSIS`, `INCORPORATION_CERTIFICATE`)
- `Chemical` (CAS number, IUPAC name, category, grade, purity, MOQ, unit price in INR, `HazardClass`, UN number, SDS/CoA URLs)
- `Rfq` & `Quotation`
- `Order` & `Shipment`
- `AuditLog`

### Next.js API Route Handlers (`app/api/`)
- `GET /api/health` — Database and system health verification
- `GET / POST /api/chemicals` — Catalog listing & supplier chemical creation (with graceful fallback when `DATABASE_URL` is unconfigured)
- `GET /api/chemicals/[id]` — Individual chemical product specifications
- `GET / POST /api/rfqs` — Buyer RFQ retrieval and creation
- `GET / POST /api/quotations` — Supplier quotation listing and submission
- `GET / POST /api/orders` — Purchase Order retrieval and issuance
- `POST /api/documents/upload` — AWS S3 presigned upload URL generator (MIME-type & 10 MB size validation)
- `GET /api/auth/callback/google` — Google OAuth 2.0 authorization code callback

---

## Project Structure

```text
chemnex/
├── app/
│   ├── (auth)/                 # Login, Register (with Suspense), Onboarding
│   ├── admin/                  # Admin dashboard & KYC verification queue
│   ├── api/                    # REST Route Handlers (chemicals, rfqs, quotations, orders, S3 upload, Google OAuth, health)
│   ├── buyer/                  # Buyer dashboard & RFQ management
│   ├── chemicals/[id]/         # Chemical detail view (SDS, CoA, eligibility)
│   ├── company/documents/      # Corporate KYC Document Vault
│   ├── compliance-review/      # Statutory compliance review interface
│   ├── marketplace/            # Faceted chemical marketplace
│   ├── orders-tracking/        # PO tracking & GST invoice views
│   ├── quotations/             # Multi-supplier quote comparison matrix
│   ├── supplier/               # Supplier dashboard, inventory & new chemical wizard
│   ├── error.tsx               # Route-level error boundary
│   └── global-error.tsx        # Root error boundary
├── components/                 # Modular UI, Auth, Marketplace, Procurement & Dashboard components
├── lib/                        # Prisma client, compliance validators, AWS S3, cloud DB config, Google OAuth, mock fallback data
├── prisma/
│   ├── schema.prisma           # PostgreSQL relational schema
│   └── seed.ts                 # Database seed script
├── .github/workflows/ci.yml    # GitHub Actions CI (Prisma validate/generate, tsc, next build)
├── .coderabbit.yaml            # Automated AI code review configuration
├── docker-compose.yml          # Containerized Next.js + PostgreSQL 16 local stack
├── vercel.json                 # Vercel Mumbai (bom1) region & security headers
├── AWS_CLOUD_ARCHITECTURE.md   # AWS VPC, ECS/App Runner, RDS Multi-AZ & S3 specification
└── DEPLOYMENT.md               # Production deployment & environment setup guide
```

---

## Getting Started

### Prerequisites
- Node.js **20.x** and `npm`
- PostgreSQL 16 (local or Docker) — *optional for UI preview, as `lib/prisma.ts` provides resilient fallback data when `DATABASE_URL` is omitted*

### 1. Local Development Setup

```bash
# Install dependencies (automatically runs `prisma generate` via postinstall)
npm install

# Copy environment template and configure values
cp .env.example .env.local

# Push Prisma schema and seed sample chemical & procurement records
npx prisma db push
npx prisma db seed

# Start development server at http://localhost:3000
npm run dev
```

### 2. Running with Docker Compose

Spin up both the Next.js production container and PostgreSQL 16 (`postgres:16-alpine`):

```bash
docker compose up --build
```

### 3. Quality & Build Verification

```bash
npx prisma validate
npx tsc --noEmit
npm run build
```

---

## Cloud Deployment & Additional Documentation

- **[AWS Cloud Architecture](AWS_CLOUD_ARCHITECTURE.md):** Detailed NIST cloud mapping, Amazon VPC (`ap-south-1`), RDS Multi-AZ PostgreSQL, and S3 KMS-encrypted document vault design.
- **[Deployment Guide](DEPLOYMENT.md):** Step-by-step instructions for Vercel (`bom1` Mumbai edge), environment variables, Google OAuth redirect URIs, and CodeRabbit integration.
