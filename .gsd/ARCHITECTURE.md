# Architecture — ChemNex B2B Chemical Marketplace

> Architecture definition established during project initialization on 2026-11-30.

## Overview

ChemNex is architected as an enterprise-grade full-stack web application built on **Next.js (App Router)** with **TypeScript**, **Tailwind CSS**, and **PostgreSQL** via **Prisma ORM**.

```
┌─────────────────────────────────────────────────────────────────────────┐
│                           CLIENT BROWSER                                │
│   Public Storefront  │  Buyer Portal  │  Supplier Portal  │ Admin Portal│
└────────────────────────────────────┬────────────────────────────────────┘
                                     │ HTTPS
                                     ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                    NEXT.JS APP ROUTER (FULL-STACK)                      │
│                                                                         │
│  [UI Layer]                                                             │
│   • ChemNex Industrial Design System Components (Tailwind CSS)           │
│   • 14 Specialized Screen Route Views                                   │
│                                                                         │
│  [Application & API Layer]                                              │
│   • Server Actions & API Route Handlers (/api/*)                        │
│   • RBAC Session Middleware (Buyer / Supplier / Admin)                  │
│   • Dynamic Regulatory Compliance Engine                                │
│   • Commercial Pipeline Manager (RFQ → Quote → PO → Shipment)           │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │ SQL (Prisma Client)
                                     ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                         POSTGRESQL DATABASE                             │
│   Users & Roles  │  Companies & KYC  │  Chemical Catalog & Specs        │
│   Documents & Licences  │  RFQs & Quotations  │  Orders & Audit Logs    │
└─────────────────────────────────────────────────────────────────────────┘
```

## Directory Structure Plan

```text
/
├── app/
│   ├── (public)/                 # Homepage, Marketplace, Product Details
│   │   ├── page.tsx              # Homepage
│   │   ├── marketplace/          # Marketplace search & filters
│   │   └── chemicals/[id]/       # Product details & specifications
│   ├── (auth)/                   # Authentication & Onboarding
│   │   ├── login/
│   │   ├── register/
│   │   └── onboarding/           # Corporate KYC onboarding
│   ├── buyer/                    # Buyer enterprise portal
│   │   ├── dashboard/
│   │   ├── rfqs/
│   │   ├── orders/
│   │   └── documents/
│   ├── supplier/                 # Chemical supplier portal
│   │   ├── dashboard/
│   │   ├── chemicals/
│   │   │   └── new/              # Add Chemical wizard
│   │   ├── quotations/
│   │   └── orders/
│   ├── admin/                    # Compliance & Platform Admin portal
│   │   ├── dashboard/
│   │   ├── verifications/        # Document & KYC review queue
│   │   └── compliance/           # Chemical hazard & regulatory rules
│   ├── api/                      # REST endpoints & server actions
│   └── layout.tsx                # Root layout with theme tokens
├── components/
│   ├── ui/                       # Buttons, Badges, Modals, Tables, Forms
│   ├── layout/                   # Navbar, Footer, Sidebar, PageHeader
│   ├── marketplace/              # ChemicalCard, SearchFilterSidebar
│   └── compliance/               # EligibilityBadge, VerificationCard
├── prisma/
│   └── schema.prisma             # PostgreSQL schema definition
├── lib/
│   ├── prisma.ts                 # Prisma client instance
│   ├── auth.ts                   # Auth session & password helpers
│   └── compliance.ts             # Regulatory eligibility state machine
└── public/                       # Static assets & brand media
```

## Core Domain Models (PostgreSQL / Prisma)

1. **User & Auth**: `id`, `email`, `passwordHash`, `role` (`BUYER`, `SUPPLIER`, `ADMIN`), `createdAt`.
2. **Company & KYC**: `id`, `name`, `businessType`, `gstin`, `pan`, `address`, `status` (`UNVERIFIED`, `PENDING`, `VERIFIED`, `REJECTED`), `verifiedAt`.
3. **Document**: `id`, `companyId`, `type` (`GSTIN_CERT`, `PAN_CARD`, `POLLUTION_NOC`, `DRUG_LICENSE`, `EXPLOSIVE_PERMIT`, `SDS`, `COA`), `fileUrl`, `expiryDate`, `status`.
4. **Chemical**: `id`, `supplierId`, `name`, `casNumber`, `grade`, `purity`, `category`, `moq`, `unitPrice`, `stockQty`, `hazardClass`, `restrictedStatus`.
5. **RFQ (Request for Quotation)**: `id`, `buyerId`, `chemicalId`, `quantity`, `deliveryLocation`, `requiredByDate`, `status`.
6. **Quotation**: `id`, `rfqId`, `supplierId`, `unitPrice`, `validUntil`, `leadTimeDays`, `terms`, `status`.
7. **Order & PO**: `id`, `poNumber`, `rfqId`, `quotationId`, `buyerId`, `supplierId`, `totalAmount`, `status` (`ISSUED`, `IN_PRODUCTION`, `IN_TRANSIT`, `DELIVERED`, `COMPLETED`).
8. **Shipment**: `id`, `orderId`, `carrier`, `trackingNumber`, `currentMilestone`, `dispatchedAt`, `deliveredAt`.

## Conventions

- **Visuals**: Primary background `#FFFFFF`, deep dark surfaces `#0B0B0C`, action highlights `#C6F432`, slate metadata `#475569`.
- **Naming**: PascalCase for components (`ChemicalCard.tsx`), camelCase for utility functions and hooks (`useCompliance.ts`), kebab-case for asset files.
- **Safety**: Strict server-side validation using Zod for all form submissions and API payloads.
