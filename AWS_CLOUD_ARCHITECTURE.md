# ChemNex — Cloud Computing Architecture & Engineering Specification

> **Course Evaluation Reference:** VIT Third Year (TY) • Cloud Computing Course Project (`c:\VIT\TY\CC\CP`)  
> **Project:** ChemNex — Enterprise B2B Chemical Marketplace & Regulatory Compliance Engine  
> **Target Cloud Platform:** Amazon Web Services (AWS) — Primary Region: `ap-south-1` (Mumbai)

---

## 1. Executive Summary & Problem Statement

Traditional chemical procurement in India is fragmented, plagued by opaque pricing, paper-based compliance trails, and high latency in document verification. Chemical supply chains operate under stringent statutory mandates (Petroleum & Explosives Safety Organization [PESO], State Pollution Control Boards [PCB], Central Narcotics Control Bureau [NCB], and the Poisons Act 1919).

**ChemNex** is a cloud-native B2B digital marketplace engineered to provide:
1. **Low-Latency Product Discovery:** Real-time search across thousands of industrial chemicals by CAS Number, IUPAC nomenclature, and purity grade.
2. **Automated Regulatory Compliance Gatekeeping:** Real-time validation of statutory credentials (GSTIN, PAN, PESO License, PCB Consents, End-User Declarations) before hazardous chemical transactions can proceed.
3. **High-Availability Elastic Infrastructure:** Ensuring 99.99% SLA during critical month-end and quarterly tender closures when bulk chemical RFQs spike by 500%.

---

## 2. Cloud Service Models (NIST Mapping)

ChemNex leverages a multi-tiered cloud computing model:

| Cloud Model | AWS Component | ChemNex Implementation Details |
| :--- | :--- | :--- |
| **SaaS** *(Software as a Service)* | ChemNex Web Application | Complete web portal with role-based interfaces: **Buyer Sourcing Portal**, **Supplier Inventory & Quotation Console**, and **Admin Regulatory Compliance Control**. |
| **PaaS** *(Platform as a Service)* | AWS App Runner / ECS Fargate | Fully managed containerized runtime executing Next.js 14 App Router, auto-scaling instances from 1 to 20 based on CPU/memory utilization without server management. |
| **DBaaS** *(Database as a Service)* | Amazon RDS Multi-AZ PostgreSQL 16 | Managed relational database providing automated replication, point-in-time recovery (PITR), automated backups, and SSL/TLS encryption for commercial transactions. |
| **STaaS** *(Storage as a Service)* | Amazon S3 + AWS KMS | Highly durable (99.999999999%) object storage for multi-megabyte Safety Data Sheets (SDS), Certificates of Analysis (CoA), and GST/PESO regulatory licenses. |
| **IaaS / Networking** | Amazon VPC, ALB, NAT Gateway | Isolated virtual network spanning 2 Availability Zones (`ap-south-1a`, `ap-south-1b`) with public/private subnets and strict Security Group firewall rules. |

---

## 3. Cloud Deployment Model

- **Deployment Model:** **Public Cloud** with **Virtual Private Cloud (VPC) Isolation**.
- **Data Residency & Sovereignty:** Hosted in AWS Mumbai Region (`ap-south-1`) to comply with Indian data protection laws, Digital Personal Data Protection Act (DPDP), and statutory chemical tracking guidelines.
- **Hybrid Extensibility:** REST/GraphQL APIs connect to enterprise on-premise ERP systems (SAP S/4HANA, Oracle NetSuite) operated by chemical manufacturing plants.

---

## 4. End-to-End AWS Architecture Diagram

```mermaid
flowchart TD
    subgraph Users["End Users & Enterprises"]
        Buyer["Verified Buyer (MIDC Plants)"]
        Supplier["Chemical Manufacturer (Dahej / Vapi)"]
        Admin["Compliance Auditor (L3)"]
    end

    subgraph Edge["AWS Edge Network"]
        R53["Amazon Route 53 (DNS & Failover)"]
        CF["Amazon CloudFront (Global CDN)"]
        WAF["AWS WAF (DDoS & OWASP Protection)"]
    end

    subgraph VPC["Amazon VPC (ap-south-1)"]
        subgraph PublicSubnets["Public Subnets (Multi-AZ)"]
            ALB["Application Load Balancer (ALB)"]
            NAT["NAT Gateway (Internet Egress)"]
        end

        subgraph PrivateSubnets["Private App Subnets"]
            direction TB
            subgraph AppRunner["AWS App Runner / ECS Fargate (Auto-scaling)"]
                Next1["ChemNex Container Task A"]
                Next2["ChemNex Container Task B"]
            end
        end

        subgraph DataSubnets["Isolated Database Subnets"]
            direction LR
            RDSPrimary[("Amazon RDS PostgreSQL\nPrimary (ap-south-1a)")]
            RDSReplica[("Amazon RDS PostgreSQL\nStandby (ap-south-1b)")]
        end
    end

    subgraph ManagedStorage["Managed Cloud Storage & Observability"]
        S3[("Amazon S3 (Encrypted Vault)\nSDS, CoA & KYC Docs")]
        CW["Amazon CloudWatch\nLogs & Metrics"]
        SM["AWS Secrets Manager\nDB & JWT Credentials"]
    end

    Buyer --> R53
    Supplier --> R53
    Admin --> R53

    R53 --> CF
    CF --> WAF
    WAF --> ALB
    CF -.->|Static Assets & SDS PDFs| S3

    ALB --> Next1
    ALB --> Next2

    Next1 --> RDSPrimary
    Next2 --> RDSPrimary
    RDSPrimary -.->|Sync Replication| RDSReplica

    Next1 --> S3
    Next2 --> S3
    Next1 --> CW
    Next2 --> CW
    Next1 --> SM
```

---

## 5. Five Essential Characteristics of Cloud Computing (NIST)

### 1. On-Demand Self-Service
Suppliers and buyers self-provision procurement accounts, publish product listings, initiate instant RFQs, and upload statutory certifications without human intervention from cloud admins.

### 2. Broad Network Access
The ChemNex platform is universally accessible across high-bandwidth enterprise desktop computers in plant control rooms as well as low-bandwidth mobile browsers used by warehouse managers in industrial corridors (Ankleshwar, Tarapur, MIDC).

### 3. Resource Pooling
A multi-tenant database architecture where compute instances in AWS App Runner serve thousands of concurrent enterprises while strictly enforcing tenant isolation at the row level via PostgreSQL schemas and `companyId` indexing.

### 4. Rapid Elasticity
During peak procurement tender periods (e.g., month-end close), AWS App Runner automatically spawns additional container instances to absorb traffic surges, and scales down to baseline capacity during off-peak night hours to minimize operational costs.

### 5. Measured Service
Cloud resource consumption (CPU seconds, memory allocated, S3 storage volume, and CloudFront egress bandwidth) is continuously metered via Amazon CloudWatch and AWS Cost Explorer, providing cost transparency.

---

## 6. Security, Multi-Tenancy & Compliance Engineering

1. **Defense in Depth:**
   - **Network Level:** Security Groups restrict ingress traffic; RDS database instances accept connections *exclusively* from App Runner security groups on port 5432.
   - **Application Level:** NextAuth JWT authentication, CSRF tokens, strict TypeScript validation, and GSTIN/PAN regex pattern gatekeeping.
   - **Data Level:** All data at rest is encrypted using AWS KMS managed customer master keys (AES-256). All data in transit uses TLS 1.3.

2. **Immutable Audit Trails:**
   - Every verification, approval, rejection, and quote acceptance generates a cryptographic timestamped log stored in the `AuditLog` table and mirrored to AWS CloudWatch Logs for regulatory inspections.

---

## 7. Containerization & Local Simulation

### Dockerfile (Multi-stage Production Build)
The application is packaged as an optimized, multi-stage Alpine Linux container (`node:20-alpine`) minimizing image size from ~1.2 GB down to ~140 MB:
- **Stage 1 (deps):** Installs production dependencies and Prisma client.
- **Stage 2 (builder):** Compiles Next.js 14 App Router and prerenders static routes.
- **Stage 3 (runner):** Executes using an unprivileged `nextjs` user for container security.

### Docker Compose
Run the entire ChemNex platform locally with one command:
```bash
docker-compose up -d
```
This boots:
1. `chemnex-web`: Next.js web application on `http://localhost:3000`.
2. `chemnex-postgres`: PostgreSQL 16 server with persistent volume `postgres_data`.

---

## 8. AWS Managed Services Provisioning Guide

### 8.1 Amazon RDS PostgreSQL (Production Database)
1. **Engine:** PostgreSQL 16.3-R1.
2. **Instance Class:** `db.t4g.medium` (Multi-AZ Deployment for Automatic Failover).
3. **VPC & Subnet Group:** Minimum 2 subnets across `ap-south-1a` and `ap-south-1b`.
4. **Security Group Inbound Rule:**
   - Type: `PostgreSQL` (Port 5432)
   - Source: `sg-chemnex-apprunner` (Only container application instances can connect).
5. **Connection String Format:**
   ```
   postgresql://chemnex_admin:<PASSWORD>@chemnex-rds.c123456789.ap-south-1.rds.amazonaws.com:5432/chemnex_prod?sslmode=require&connection_limit=10
   ```

### 8.2 Amazon S3 Bucket & CORS Configuration (Document Vault)
1. **Bucket Name:** `chemnex-regulatory-vault-mumbai` (`ap-south-1`).
2. **Default Encryption:** Server-Side Encryption with Amazon S3 managed keys (SSE-S3 / AES-256).
3. **Block Public Access:** `ON` (All access restricted to signed URLs).
4. **CORS Configuration (Enabling Direct Browser Presigned Uploads):**
   ```json
   [
     {
       "AllowedHeaders": ["*"],
       "AllowedMethods": ["PUT", "POST", "GET"],
       "AllowedOrigins": ["http://localhost:3000", "https://*.vercel.app"],
       "ExposeHeaders": ["ETag"],
       "MaxAgeSeconds": 3000
     }
   ]
   ```
5. **IAM Least-Privilege Policy for ChemNex Application:**
   ```json
   {
     "Version": "2012-10-17",
     "Statement": [
       {
         "Effect": "Allow",
         "Action": ["s3:PutObject", "s3:GetObject"],
         "Resource": "arn:aws:s3:::chemnex-regulatory-vault-mumbai/*"
       }
     ]
   }
   ```

---

## 9. Faculty Viva & Evaluation Q&A Cheat Sheet

### Q1: Why did you choose AWS App Runner / ECS instead of standard EC2 virtual machines?
**Answer:** EC2 requires manual OS patching, security hardening, manual autoscaling group configuration, and load balancer setup. AWS App Runner is a PaaS container service that handles deployment pipelines, TLS certificate provisioning, health checks, and instant autoscaling automatically. This aligns with modern Cloud-Native and 12-Factor App design principles.

### Q2: How does ChemNex achieve High Availability (HA) and Fault Tolerance?
**Answer:** 
1. **Compute:** Deployed across Multi-AZ subnets (`ap-south-1a` and `ap-south-1b`). If one AZ suffers an outage, the Application Load Balancer routes traffic to healthy containers in the alternate AZ.
2. **Database:** Amazon RDS Multi-AZ synchronously replicates transactions to a standby replica in a different AZ, failing over in under 60 seconds without data loss.
3. **Storage:** Amazon S3 provides 99.999999999% (11 9's) durability across minimum 3 facilities.

### Q3: What is the purpose of Amazon CloudFront in ChemNex?
**Answer:** CloudFront acts as a global Content Delivery Network (CDN) edge cache. Chemical Safety Data Sheets (SDS) and technical Certificates of Analysis (CoA) are static PDF files. Caching them at CloudFront edge locations reduces latency for buyers from ~150ms down to <15ms while eliminating unnecessary egress costs and S3 request charges.

### Q4: How is Multi-Tenancy implemented securely without data leakage between competing chemical suppliers?
**Answer:** Multi-tenancy is enforced using a shared database with tenant-level foreign key isolation. Every `Chemical`, `Rfq`, `Quotation`, and `Document` record is explicitly bounded by `companyId`. Database queries enforce strict tenant boundary filtering, and admin operations are gated by Role-Based Access Control (RBAC: `BUYER`, `SUPPLIER`, `ADMIN`).

### Q5: How does the application handle sudden spikes when government tenders close?
**Answer:** Through **Rapid Elasticity**. CloudWatch monitors CPU and concurrent request metrics. When average concurrency exceeds 80 requests/second or CPU exceeds 70%, App Runner automatically spins up new container replicas within 30 seconds. When traffic returns to baseline, it scales down automatically to save cost.
