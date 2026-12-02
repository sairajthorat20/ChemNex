'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { AlertTriangle } from 'lucide-react';
import Badge from '@/components/ui/Badge';
import PortalNavBar from '@/components/layout/PortalNavBar';
import { SectorSpendChart } from '@/components/dashboard/AnalyticsCharts';
import { sampleChemicals } from '@/lib/mock-data';
import { getStoredSession, UserSession } from '@/lib/session';

export const BuyerDashboardView: React.FC = () => {
  const [session, setSession] = useState<UserSession | null>(null);

  useEffect(() => {
    setSession(getStoredSession());
  }, []);

  const displayName = session?.name || 'Rajesh Kulkarni';
  const companyName = session?.companyName || 'Bharat Formulations Pvt. Ltd.';

  return (
    <div className="space-y-6">
      <PortalNavBar role="BUYER" />

      {/* Welcome & Expiring Alert */}
      <section className="bg-surface border border-outline rounded-xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-xl sm:text-2xl font-black text-primary tracking-tight">
              Welcome back, {displayName}
            </h1>
            <Badge variant="verified">Verified Buyer</Badge>
          </div>
          <p className="text-xs text-secondary mt-1">
            {companyName} (MIDC Tarapur Facility) • Active Sourcing Portal
          </p>
        </div>

        {/* Expiring Alert */}
        <div className="bg-amber-50 border border-amber-300 rounded-lg p-3 text-xs flex items-center gap-3 self-start">
          <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
          <div>
            <p className="font-bold text-amber-900">State PCB Consent expires in 18 days</p>
            <Link href="/company/documents" className="text-[11px] text-amber-800 underline font-medium">
              Renew and upload endorsement before 18 Dec 2026 →
            </Link>
          </div>
        </div>
      </section>

      {/* 4 KPI Metrics */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-surface border border-outline rounded-lg p-5">
          <span className="text-secondary text-xs uppercase font-mono font-bold">Total Orders (YTD)</span>
          <p className="text-3xl font-black text-primary mt-1 font-mono">42</p>
          <span className="text-[11px] text-emerald-700 font-bold">₹1.84 Cr total volume</span>
        </div>

        <div className="bg-surface border border-outline rounded-lg p-5">
          <span className="text-secondary text-xs uppercase font-mono font-bold">Pending Quotations</span>
          <p className="text-3xl font-black text-primary mt-1 font-mono">7</p>
          <Link href="/quotations" className="text-[11px] text-primary underline font-bold">
            3 awaiting your review →
          </Link>
        </div>

        <div className="bg-surface border border-outline rounded-lg p-5">
          <span className="text-secondary text-xs uppercase font-mono font-bold">Active Purchase Orders</span>
          <p className="text-3xl font-black text-primary mt-1 font-mono">5</p>
          <Link href="/orders-tracking" className="text-[11px] text-emerald-700 font-bold">
            2 in transit via NH-48 →
          </Link>
        </div>

        <div className="bg-surface border border-outline rounded-lg p-5">
          <span className="text-secondary text-xs uppercase font-mono font-bold">Compliance Standing</span>
          <p className="text-3xl font-black text-emerald-700 mt-1 font-mono">Tier 1</p>
          <span className="text-[11px] text-secondary">All statutory licenses active</span>
        </div>
      </section>

      {/* Analytics Visualization */}
      <SectorSpendChart />

      {/* Active Purchase Orders & Quotations Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left (7 Cols): Active Purchase Orders */}
        <section className="lg:col-span-7 bg-surface border border-outline rounded-lg p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-outline pb-3">
            <div>
              <h2 className="text-sm font-bold text-primary uppercase font-mono tracking-wider">
                Active Purchase Orders &amp; Dispatches
              </h2>
              <p className="text-xs text-secondary mt-0.5">Live shipments en-route to your plant receiving bay.</p>
            </div>
            <Link href="/orders-tracking" className="text-xs text-primary font-bold hover:underline">
              View All (5) →
            </Link>
          </div>

          <div className="space-y-3">
            <div className="p-4 bg-surface-container-low rounded-lg border border-outline flex items-center justify-between text-xs">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-primary">PO-2026-4812</span>
                  <span className="bg-emerald-50 text-emerald-800 border border-emerald-300 text-[10px] px-2 py-0.5 rounded font-mono font-bold">
                    In Transit • Vapi Checkpost
                  </span>
                </div>
                <p className="font-bold text-primary mt-1 text-sm">Refined Glycerin 99.7% (4,000 KG)</p>
                <p className="text-secondary text-[11px]">
                  Supplier: Aarti Specialty Chemicals • Truck GJ-16-AV-4920 (ETA 4 hrs)
                </p>
              </div>
              <Link
                href="/orders-tracking"
                className="bg-accent text-primary text-xs font-bold px-3 py-1.5 rounded hover:bg-[#b5e227] shrink-0 uppercase"
              >
                Track Live
              </Link>
            </div>

            <div className="p-4 bg-surface-container-low rounded-lg border border-outline flex items-center justify-between text-xs">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-primary">PO-2026-4790</span>
                  <span className="bg-surface-container text-secondary border border-outline text-[10px] px-2 py-0.5 rounded font-mono font-bold">
                    Dispatched • Dahej Plant
                  </span>
                </div>
                <p className="font-bold text-primary mt-1 text-sm">Citric Acid Anhydrous (2,500 KG)</p>
                <p className="text-secondary text-[11px]">
                  Supplier: Auro Organics • e-Way Bill generated (ETA 24 hrs)
                </p>
              </div>
              <Link
                href="/orders-tracking"
                className="border border-outline bg-surface text-primary text-xs font-bold px-3 py-1.5 rounded hover:bg-surface-container shrink-0"
              >
                Details
              </Link>
            </div>
          </div>
        </section>

        {/* Right (5 Cols): Pending Quotations to Compare */}
        <section className="lg:col-span-5 bg-surface border border-outline rounded-lg p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-outline pb-3">
            <div>
              <h2 className="text-sm font-bold text-primary uppercase font-mono tracking-wider">
                Pending Quotations
              </h2>
              <p className="text-xs text-secondary mt-0.5">Competitive bids awaiting your approval.</p>
            </div>
            <Link href="/buyer/rfqs" className="text-xs text-primary font-bold hover:underline">
              + New RFQ
            </Link>
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-3.5 bg-accent-subtle/30 rounded border border-accent/40 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono font-bold text-primary">RFQ-9921</span>
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded">
                  3 Bids Ready
                </span>
              </div>
              <p className="font-bold text-primary">Refined Glycerin 99.7% (4,000 KG)</p>
              <p className="text-[11px] text-secondary">Best Landed: ₹115.00/kg by Aarti Specialty</p>
              <Link
                href="/quotations"
                className="block text-center bg-accent text-primary text-xs font-bold py-1.5 rounded hover:bg-[#b5e227] uppercase tracking-wider"
              >
                Compare Quotes →
              </Link>
            </div>

            <div className="p-3.5 bg-surface-container-low rounded border border-outline space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono font-bold text-primary">RFQ-9918</span>
                <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded">
                  Awaiting Bids
                </span>
              </div>
              <p className="font-bold text-primary">Sodium Lauryl Sulfate (2,000 KG)</p>
              <p className="text-[11px] text-secondary">Dispatched to 4 verified surfactant suppliers</p>
            </div>
          </div>
        </section>
      </div>

      {/* Recommended Chemicals */}
      <section className="bg-surface border border-outline rounded-lg p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-outline pb-3">
          <div>
            <h2 className="text-sm font-bold text-primary uppercase font-mono tracking-wider">
              Recommended Chemicals for Pharma Formulation
            </h2>
            <p className="text-xs text-secondary mt-0.5">Verified Indian manufacturers matching your production vertical.</p>
          </div>
          <Link href="/marketplace" className="text-xs font-bold text-primary hover:underline">
            Marketplace Catalog →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {sampleChemicals.slice(0, 3).map((chem) => (
            <div key={chem.id} className="p-4 bg-surface-container-low border border-outline rounded-lg text-xs space-y-2">
              <span className="font-mono text-[10px] bg-surface px-2 py-0.5 rounded border border-outline text-secondary font-bold">
                CAS {chem.casNumber}
              </span>
              <h3 className="font-bold text-primary text-sm">{chem.name}</h3>
              <p className="text-secondary text-[11px]">Indicative: ₹{chem.indicativePrice}/{chem.moqUnit}</p>
              <div className="pt-2 flex gap-2">
                <Link
                  href={`/chemicals/${chem.id}`}
                  className="flex-1 text-center bg-primary text-white text-[11px] font-bold py-1.5 rounded hover:bg-secondary"
                >
                  View Details
                </Link>
                <Link
                  href={`/buyer/rfqs?chemicalId=${chem.id}`}
                  className="text-center bg-accent text-primary text-[11px] font-bold px-2.5 py-1.5 rounded hover:bg-[#b5e227]"
                >
                  RFQ
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default BuyerDashboardView;
