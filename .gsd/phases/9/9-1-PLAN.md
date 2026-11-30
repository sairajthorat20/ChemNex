---
phase: 9
plan: 1
wave: 1
dependencies: []
---

# Plan 9.1: GitHub Repository & CodeRabbit CI/CD Workflow

## Objective
Establish the GitHub automation pipeline including automated type-checking, build tests, and CodeRabbit configuration (`.coderabbit.yaml`) for AI-powered code review and vulnerability scanning.

## Context
- .github/workflows/ci.yml
- .coderabbit.yaml
- package.json

## Tasks

<task type="auto">
  <name>Create CodeRabbit AI Review Configuration</name>
  <files>.coderabbit.yaml</files>
  <action>
    - Create `.coderabbit.yaml` with enterprise rules:
      - High sensitivity on security, statutory regex validation (GSTIN, PAN, CAS), and chemical regulatory formulas.
      - Automated review instructions for Next.js App Router patterns, TypeScript type safety, and SQL/XSS prevention.
      - Tone: Concise, developer-first, constructive.
  </action>
  <verify>Test-Path .coderabbit.yaml</verify>
  <done>CodeRabbit configuration file created.</done>
</task>

<task type="auto">
  <name>Configure GitHub Actions CI/CD Pipeline</name>
  <files>.github/workflows/ci.yml</files>
  <action>
    - Create `.github/workflows/ci.yml`:
      - Triggers on push and pull requests to `main` / `master`.
      - Steps: Checkout, Node.js setup (v20), dependency installation (`npm ci`), Prisma validate & generate, TypeScript typecheck (`npx tsc --noEmit`), and Next.js production build (`npm run build`).
      - Integration with CodeRabbit review action.
  </action>
  <verify>Test-Path .github/workflows/ci.yml</verify>
  <done>Automated GitHub Actions CI/CD pipeline configured.</done>
</task>

## Success Criteria
- [ ] `.coderabbit.yaml` configured with tailored rules.
- [ ] `.github/workflows/ci.yml` validates code quality and runs on GitHub push.
