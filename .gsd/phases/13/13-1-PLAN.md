---
phase: 13
plan: 1
wave: 1
dependencies: [12-2]
---

# Plan 13.1: Admin Audit Endpoints & Shipment Telemetry Mutations

## Objective
Add missing backend API routes for Admin KYC verification decisions (persisting `AuditLog` entries) and Supplier shipment tracking updates, plus private S3 download presigned URLs.

## Context
- prisma/schema.prisma
- components/admin/VerificationQueue.tsx
- components/procurement/ShipmentTimeline.tsx
- lib/s3.ts

## Tasks

<task type="auto">
  <name>Implement Admin Verification & AuditLog Route Handler</name>
  <files>app/api/admin/verifications/route.ts, components/admin/VerificationQueue.tsx</files>
  <action>
    - Add `GET` (pending/all companies + documents) and `PATCH` (approve/reject company or document + create `AuditLog` record in Prisma transaction).
    - Wire `VerificationQueue.tsx` buttons to call `PATCH /api/admin/verifications`.
  </action>
  <verify>npx.cmd tsc --noEmit</verify>
  <done>Admin approvals/rejections persist state and audit trail.</done>
</task>

<task type="auto">
  <name>Implement Shipment Milestone API & S3 Private Download URLs</name>
  <files>app/api/orders/[id]/shipment/route.ts, lib/s3.ts, app/api/documents/download/route.ts</files>
  <action>
    - Add `PATCH /api/orders/[id]/shipment` allowing verified suppliers/admins to update carrier, tracking number, and `OrderStatus`.
    - Add `getPresignedDownloadUrl` in `lib/s3.ts` and `GET /api/documents/download?key=...` for secure time-limited SDS/CoA/KYC access.
  </action>
  <verify>npm.cmd run build</verify>
  <done>Shipment tracking updates and private S3 downloads operational.</done>
</task>

## Success Criteria
- [ ] Admin decisions create immutable `AuditLog` rows.
- [ ] Suppliers can update dispatch status and buyers receive presigned document download links.
