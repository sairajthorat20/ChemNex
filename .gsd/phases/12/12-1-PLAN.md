---
phase: 12
plan: 1
wave: 1
dependencies: []
---

# Plan 12.1: Signed HTTP-Only Session Cookies & Google OAuth DB Persistence

## Objective
Upgrade authentication from client-side `localStorage` to signed `httpOnly` session cookies backed by Prisma `User` records and persist Google OAuth logins into PostgreSQL.

## Context
- lib/session.ts
- app/api/auth/callback/google/route.ts
- components/auth/LoginForm.tsx
- components/auth/RegisterForm.tsx

## Tasks

<task type="auto">
  <name>Create Signed Session Helper & Auth API Endpoints</name>
  <files>lib/session-server.ts, app/api/auth/login/route.ts, app/api/auth/register/route.ts, app/api/auth/logout/route.ts, app/api/auth/me/route.ts</files>
  <action>
    - Implement HMAC-SHA256 signed `httpOnly`, `SameSite=Lax` cookie utilities using `NEXTAUTH_SECRET`.
    - Add `/api/auth/login`, `/api/auth/register`, `/api/auth/logout`, and `/api/auth/me` endpoints verifying/hashing credentials with `crypto.scryptSync` and Prisma `User` (with demo fallback when DB is unconfigured).
  </action>
  <verify>npx.cmd tsc --noEmit</verify>
  <done>Server-side session cookie endpoints implemented.</done>
</task>

<task type="auto">
  <name>Harden Google OAuth Callback with DB Upsert & HTTP-Only Cookie</name>
  <files>app/api/auth/callback/google/route.ts, components/auth/LoginForm.tsx, components/auth/RegisterForm.tsx</files>
  <action>
    - Upsert the Google user into Prisma `User` on callback when database is active.
    - Issue signed `httpOnly: true` session cookie instead of `httpOnly: false` `chemnex_google_user`.
    - Connect `LoginForm` and `RegisterForm` to call `/api/auth/login` and `/api/auth/register`.
  </action>
  <verify>npm.cmd run build</verify>
  <done>Login, Register, and Google OAuth use signed server sessions.</done>
</task>

## Success Criteria
- [ ] Session cookies are `httpOnly` and cryptographically signed.
- [ ] Google OAuth upserts user records and sets signed server cookies.
