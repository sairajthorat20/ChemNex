---
phase: 8
plan: 1
wave: 1
dependencies: []
---

# Plan 8.1: AWS Cloud Infrastructure (Amazon RDS & S3 Storage)

## Objective
Establish cloud infrastructure connectors for Amazon RDS (PostgreSQL 16) and Amazon S3 (Safety Data Sheet & KYC PDF storage) with IAM least privilege and presigned upload URLs.

## Context
- AWS_CLOUD_ARCHITECTURE.md
- lib/prisma.ts
- .env.example

## Tasks

<task type="auto">
  <name>Configure AWS RDS & Cloud Database Connectivity</name>
  <files>.env.example, lib/db-cloud.ts</files>
  <action>
    - Configure production database connection strings with SSL mode (`sslmode=require`) for AWS RDS PostgreSQL / Neon / Supabase cloud instances.
    - Set up connection pooling limits (`connection_limit=10`) suited for serverless and containerized deployment.
    - Document AWS RDS subnet group and Security Group setup in `AWS_CLOUD_ARCHITECTURE.md`.
  </action>
  <verify>Test-Path .env.example</verify>
  <done>Cloud database connection configuration complete.</done>
</task>

<task type="auto">
  <name>Implement AWS S3 Document Storage Handler</name>
  <files>lib/s3.ts, app/api/documents/upload/route.ts</files>
  <action>
    - Create `lib/s3.ts` using `@aws-sdk/client-s3` and `@aws-sdk/s3-request-presigner` (or mock fallback when credentials omitted).
    - Provide secure presigned URL generation for uploading SDS, CoA, and GST certificates directly to Amazon S3.
    - Implement content-type validation (`application/pdf`) and file size boundaries (max 10MB).
  </action>
  <verify>npm.cmd run build</verify>
  <done>S3 presigned upload handler built and verified.</done>
</task>

## Success Criteria
- [ ] AWS RDS PostgreSQL configuration documented and tested.
- [ ] AWS S3 client handles secure document uploads with presigned URLs.
