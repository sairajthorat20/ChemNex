# ChemNex — Production Cloud Deployment & GitHub Setup Guide

> **Project:** ChemNex B2B Chemical Marketplace  
> **Course:** VIT Cloud Computing Course Project (TY CC CP)  
> **Repository:** [https://github.com/sairajthorat20/ChemNex](https://github.com/sairajthorat20/ChemNex)  
> **Primary Cloud Edge:** AWS `ap-south-1` (Mumbai) / Vercel `bom1`

---

## 1. Pushing Code to GitHub

Your remote repository is configured at:
```
https://github.com/sairajthorat20/ChemNex.git
```

To push the latest production build and all 9 completed phases to GitHub:
```powershell
# 1. Ensure on master or main branch
git branch -M main

# 2. Push all commits to GitHub
git push -u origin main
```

Once pushed, GitHub Actions will automatically run the CI pipeline defined in [`.github/workflows/ci.yml`](file:///c:/VIT/TY/CC/CP/.github/workflows/ci.yml) to validate the build, types, and Prisma schema.

---

## 2. Deploying to Vercel (One-Click Setup)

ChemNex is pre-configured with [`vercel.json`](file:///c:/VIT/TY/CC/CP/vercel.json) routed to the **Mumbai (`bom1`)** edge datacenter for sub-20ms latency across Indian chemical manufacturing corridors.

### Step-by-Step Vercel Deployment:
1. Go to **[https://vercel.com/new](https://vercel.com/new)** and sign in with your GitHub account.
2. Select **Import Git Repository** and choose **`sairajthorat20/ChemNex`**.
3. Under **Framework Preset**, select **Next.js** (detected automatically).
4. Expand **Environment Variables** and add the following keys:

| Variable Name | Example / Production Value | Purpose |
| :--- | :--- | :--- |
| `DATABASE_URL` | `postgresql://user:pass@aws-rds-endpoint:5432/chemnex?sslmode=require` | PostgreSQL Database (AWS RDS / Neon / Supabase) |
| `NEXTAUTH_SECRET` | `chemnex-cloud-computing-jwt-secret-key-2026-vit` | Session security |
| `NEXTAUTH_URL` | `https://your-deployment-name.vercel.app` | Production root URL |
| `NEXT_PUBLIC_GOOGLE_CLIENT_ID` | `123456789-abc.apps.googleusercontent.com` | Google Cloud OAuth |
| `GOOGLE_CLIENT_SECRET` | `GOCSPX-your-secret` | Google OAuth Token Exchange |
| `AWS_REGION` | `ap-south-1` | Mumbai Region |
| `AWS_S3_BUCKET_NAME` | `chemnex-regulatory-vault-mumbai` | Document Storage |
| `AWS_ACCESS_KEY_ID` | `AKIAIOSFODNN7EXAMPLE` | S3 Access Key |
| `AWS_SECRET_ACCESS_KEY` | `wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY` | S3 Secret Key |

5. Click **Deploy**. Vercel will build the project and issue your live public HTTPS domain:  
   `https://chemnex-xxxx.vercel.app`

---

## 3. Connecting CodeRabbit for AI Code Reviews

CodeRabbit configuration is committed in [`.coderabbit.yaml`](file:///c:/VIT/TY/CC/CP/.coderabbit.yaml).

### To Activate CodeRabbit on your GitHub Repo:
1. Visit **[https://coderabbit.ai/](https://coderabbit.ai/)** and click **Start Free Trial** / **Sign in with GitHub**.
2. Select your repository: **`sairajthorat20/ChemNex`**.
3. Grant read/write review permissions.
4. Any future pull request or commit will receive instant, automated AI reviews checking:
   - CAS number checksum accuracy.
   - Indian GSTIN and PAN format adherence.
   - S3 presigned upload security policies.
   - Next.js 14 App Router performance.

---

## 4. Live Cloud Database Setup (Zero-Cost / Instant Option)

If you don't have an active AWS billing account for Amazon RDS right now, you can create a free cloud PostgreSQL database on **Neon** or **Supabase** in 60 seconds:

1. **Option A (Neon.tech - Serverless Postgres):**
   - Go to [https://neon.tech](https://neon.tech) $\rightarrow$ Create Project `chemnex-db` $\rightarrow$ Region: `ap-southeast-1` or `eu-central-1`.
   - Copy connection string: `postgresql://user:pass@ep-xyz.neon.tech/chemnex_db?sslmode=require`.
2. **Push the Prisma schema to the cloud DB:**
   ```powershell
   # In PowerShell (replace with your cloud URL)
   $env:DATABASE_URL="postgresql://user:pass@ep-xyz.neon.tech/chemnex_db?sslmode=require"
   npx.cmd prisma db push
   npx.cmd prisma db seed
   ```
3. Your cloud database will instantly contain all 15+ chemicals, verified suppliers, and mock companies!

---

## 5. Verification Checklist for Faculty Viva

- [x] All 14 screens from `plan.md` accessible without 404s.
- [x] Full-Stack APIs: `/api/health`, `/api/chemicals`, `/api/rfqs`, `/api/quotations`, `/api/orders`, `/api/documents/upload`.
- [x] Sign-In with Google & Sign-Up with Google functional with fallback modal.
- [x] Cloud Architecture Documentation ([`AWS_CLOUD_ARCHITECTURE.md`](file:///c:/VIT/TY/CC/CP/AWS_CLOUD_ARCHITECTURE.md)) ready for viva examination.
- [x] Docker containerization (`Dockerfile`, `docker-compose.yml`) verified.
- [x] GitHub Actions CI/CD (`.github/workflows/ci.yml`) active.
