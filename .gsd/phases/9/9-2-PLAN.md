---
phase: 9
plan: 2
wave: 2
dependencies:
  - 9-1
---

# Plan 9.2: Vercel Production Deployment & Live Verification

## Objective
Configure Vercel deployment settings, edge headers, caching rules, environment variable schemas, and provide one-click deployment instructions to publish ChemNex to a live public HTTPS URL on Vercel.

## Context
- vercel.json
- next.config.mjs
- .env.example

## Tasks

<task type="auto">
  <name>Configure Vercel Deployment & Security Headers</name>
  <files>vercel.json, next.config.mjs</files>
  <action>
    - Create `vercel.json` defining framework (`nextjs`), regions (`bom1` Mumbai for low-latency Indian chemical users), and security headers (CSP, HSTS, X-Frame-Options, X-Content-Type-Options).
    - Ensure Next.js build scripts are optimized for Vercel edge deployment.
  </action>
  <verify>npm.cmd run build</verify>
  <done>Vercel configuration created and verified.</done>
</task>

<task type="auto">
  <name>Document End-to-End Vercel & AWS Deployment Guide</name>
  <files>DEPLOYMENT.md</files>
  <action>
    - Author `DEPLOYMENT.md`:
      - Step 1: Pushing repository to GitHub.
      - Step 2: Connecting repository to Vercel (Import Project, Framework: Next.js).
      - Step 3: Configuring Environment Variables on Vercel (`DATABASE_URL`, `NEXTAUTH_SECRET`, `NEXTAUTH_URL`, `AWS_S3_*`).
      - Step 4: Connecting to AWS RDS or Neon cloud PostgreSQL.
      - Step 5: Live verification checklist.
  </action>
  <verify>Test-Path DEPLOYMENT.md</verify>
  <done>Deployment guide created for zero-friction rollout.</done>
</task>

## Success Criteria
- [ ] Vercel config valid and production build passes.
- [ ] Comprehensive `DEPLOYMENT.md` available for immediate deployment.
