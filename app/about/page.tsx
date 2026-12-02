import React from 'react';
import Link from 'next/link';
import { Cloud, ShieldCheck, MapPin } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="bg-surface-container-low min-h-screen py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-secondary font-medium">
          <Link href="/" className="hover:text-primary">ChemNex</Link>
          <span>/</span>
          <span className="text-primary font-bold">About ChemNex</span>
        </div>

        {/* Hero Section */}
        <div className="bg-primary text-white rounded-2xl p-8 sm:p-12 shadow-xl relative overflow-hidden">
          <div className="absolute right-0 top-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="relative z-10 max-w-2xl space-y-4">
            <span className="px-3 py-1 rounded bg-accent/20 border border-accent/40 text-accent text-xs font-mono font-bold uppercase tracking-wider">
              About the Platform
            </span>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
              Connecting Chemistry. <br />
              <span className="text-accent">Powering Industry.</span>
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              ChemNex is an enterprise-grade digital chemical trading and regulatory compliance platform engineered for Indian manufacturers, pharmaceutical formulators, and specialty chemical producers.
            </p>
            <div className="pt-2 flex flex-wrap gap-3 text-xs font-mono">
              <span className="inline-flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded text-slate-200">
                <Cloud className="w-3.5 h-3.5 text-accent" />
                <span>Cloud-Native Architecture</span>
              </span>
              <span className="inline-flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded text-slate-200">
                <ShieldCheck className="w-3.5 h-3.5 text-accent" />
                <span>Statutory Regulatory Gatekeeping</span>
              </span>
              <span className="inline-flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded text-slate-200">
                <MapPin className="w-3.5 h-3.5 text-accent" />
                <span>Designed for Indian Chemical Hubs</span>
              </span>
            </div>
          </div>
        </div>

        {/* Academic Course Project Reference */}
        <div className="bg-surface border border-outline rounded-xl p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-xs uppercase font-mono font-bold text-secondary tracking-wider">
              VIT Academic Course Project Reference
            </span>
          </div>
          <h2 className="text-xl font-bold text-primary">
            Cloud Computing Course Project (TY CC CP)
          </h2>
          <p className="text-xs text-secondary leading-relaxed">
            ChemNex was developed as a comprehensive cloud computing capstone demonstrating real-world cloud architectures. It demonstrates the seamless intersection of <strong>SaaS</strong> (multi-role procurement dashboards), <strong>PaaS</strong> (AWS App Runner / ECS containerization), <strong>DBaaS</strong> (Amazon RDS PostgreSQL 16), and <strong>STaaS</strong> (Amazon S3 encrypted Safety Data Sheet vaults).
          </p>
          <div className="pt-2">
            <Link
              href="/AWS_CLOUD_ARCHITECTURE.md"
              className="inline-flex items-center gap-2 text-xs font-bold text-primary bg-slate-100 hover:bg-slate-200 px-4 py-2 rounded transition"
            >
              <span>Read Full AWS Cloud Computing Specification</span>
              <span>→</span>
            </Link>
          </div>
        </div>

        {/* 3 Core Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-surface border border-outline rounded-xl p-6 space-y-3">
            <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center font-bold text-primary text-xl">
              1
            </div>
            <h3 className="font-bold text-primary text-base">Verified B2B Marketplace</h3>
            <p className="text-xs text-secondary leading-relaxed">
              Direct connection between audited chemical synthesizers (Dahej, Ankleshwar, Vapi) and verified bulk purchasers. Verified GSTIN, PAN, and corporate incorporation.
            </p>
          </div>

          <div className="bg-surface border border-outline rounded-xl p-6 space-y-3">
            <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center font-bold text-primary text-xl">
              2
            </div>
            <h3 className="font-bold text-primary text-base">Regulatory Compliance Engine</h3>
            <p className="text-xs text-secondary leading-relaxed">
              Automated gatekeeping for controlled substances, hazardous solvents, and poisons under the Petroleum & Explosives Safety Org (PESO), State Pollution Control Boards (PCB), and NCB regulations.
            </p>
          </div>

          <div className="bg-surface border border-outline rounded-xl p-6 space-y-3">
            <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center font-bold text-primary text-xl">
              3
            </div>
            <h3 className="font-bold text-primary text-base">Transparent Procurement</h3>
            <p className="text-xs text-secondary leading-relaxed">
              Tender RFQs, multi-supplier quote comparisons, landed cost breakdowns (with 18% statutory GST calculation), milestone shipment tracking, and automated tax invoices.
            </p>
          </div>
        </div>

        {/* Quick Links CTA */}
        <div className="bg-surface border border-outline rounded-xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-bold text-primary text-base">Ready to test the platform?</h3>
            <p className="text-xs text-secondary mt-1">
              Explore the chemical marketplace, or log in using any of the enterprise test accounts.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/marketplace"
              className="bg-accent text-primary px-5 py-2.5 rounded font-extrabold text-xs uppercase tracking-wider hover:bg-[#b5e227] transition"
            >
              Explore Catalog
            </Link>
            <Link
              href="/login"
              className="bg-primary text-white px-5 py-2.5 rounded font-bold text-xs uppercase tracking-wider hover:bg-slate-800 transition"
            >
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
