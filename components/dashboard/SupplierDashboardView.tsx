'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Badge from '@/components/ui/Badge';
import PortalNavBar from '@/components/layout/PortalNavBar';
import { SupplierRevenueChart } from '@/components/dashboard/AnalyticsCharts';
import { sampleChemicals } from '@/lib/mock-data';
import { showToast } from '@/components/ui/Toast';
import { getStoredSession, UserSession } from '@/lib/session';

export const SupplierDashboardView: React.FC = () => {
  const [session, setSession] = useState<UserSession | null>(null);

  useEffect(() => {
    setSession(getStoredSession());
  }, []);

  const companyName = session?.companyName || 'Aarti Specialty Chemicals Ltd.';

  return (
    <div className="space-y-6">
      <PortalNavBar role="SUPPLIER" />

      {/* Header Banner */}
      <section className="bg-surface border border-outline rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-xl sm:text-2xl font-black text-primary tracking-tight">
              {companyName}
            </h1>
            <Badge variant="verified">ISO 9001 Audited Supplier</Badge>
          </div>
          <p className="text-xs text-secondary mt-1">
            GIDC Bharuch Manufacturing Complex, Gujarat • Active Marketplace Catalog
          </p>
        </div>

        <Link
          href="/supplier/chemicals/new"
          className="inline-flex items-center gap-2 bg-accent text-primary text-xs uppercase font-extrabold px-4 py-2.5 rounded hover:bg-[#b5e227] transition-all shadow-sm self-start"
        >
          <span>+ Add Chemical Listing</span>
        </Link>
      </section>

      {/* 4 Supplier KPIs */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-surface border border-outline rounded-lg p-5">
          <span className="text-secondary text-xs uppercase font-mono font-bold">Total Products Listed</span>
          <p className="text-3xl font-black text-primary mt-1 font-mono">28</p>
          <span className="text-[11px] text-emerald-700 font-bold">26 active • 2 CoA renewal</span>
        </div>

        <div className="bg-surface border border-outline rounded-lg p-5">
          <span className="text-secondary text-xs uppercase font-mono font-bold">Active Quotations</span>
          <p className="text-3xl font-black text-primary mt-1 font-mono">14</p>
          <span className="text-[11px] text-amber-700 font-bold">4 awaiting your pricing</span>
        </div>

        <div className="bg-surface border border-outline rounded-lg p-5">
          <span className="text-secondary text-xs uppercase font-mono font-bold">Pending Orders</span>
          <p className="text-3xl font-black text-primary mt-1 font-mono">9</p>
          <span className="text-[11px] text-secondary">31,500 KG scheduled dispatch</span>
        </div>

        <div className="bg-surface border border-outline rounded-lg p-5">
          <span className="text-secondary text-xs uppercase font-mono font-bold">Monthly Sales (Nov)</span>
          <p className="text-3xl font-black text-emerald-700 mt-1 font-mono">₹64.2L</p>
          <span className="text-[11px] text-emerald-700 font-bold">+14.2% vs Oct 2026</span>
        </div>
      </section>

      {/* Main Split: Inventory Table + Incoming RFQs */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left (8 Cols): Product Management Table */}
        <section className="xl:col-span-8 bg-surface border border-outline rounded-lg overflow-hidden">
          <div className="p-5 border-b border-outline flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-primary uppercase font-mono tracking-wider">
                Product Catalog &amp; Plant Stock
              </h2>
              <p className="text-xs text-secondary mt-0.5">Live listings managed at your Bharuch facility.</p>
            </div>
            <Link href="/supplier/chemicals" className="text-xs text-primary font-bold hover:underline">
              Full Catalog ({sampleChemicals.length}) →
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="bg-surface-container border-b border-outline">
                <tr>
                  <th className="px-4 py-3 font-bold text-secondary uppercase font-mono">Product Name</th>
                  <th className="px-4 py-3 font-bold text-secondary uppercase font-mono">CAS Number</th>
                  <th className="px-4 py-3 font-bold text-secondary uppercase font-mono">Available Stock</th>
                  <th className="px-4 py-3 font-bold text-secondary uppercase font-mono">Indicative Price</th>
                  <th className="px-4 py-3 font-bold text-secondary uppercase font-mono text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline">
                {sampleChemicals.slice(0, 4).map((chem) => (
                  <tr key={chem.id} className="hover:bg-surface-container-low transition-colors">
                    <td className="px-4 py-3.5">
                      <span className="font-bold text-primary block">{chem.name}</span>
                      <span className="text-[11px] text-secondary font-mono">{chem.grade}</span>
                    </td>
                    <td className="px-4 py-3.5 font-mono font-bold text-primary">{chem.casNumber}</td>
                    <td className="px-4 py-3.5 font-mono font-bold text-primary">
                      {chem.stockQty.toLocaleString()} {chem.moqUnit}
                    </td>
                    <td className="px-4 py-3.5 font-mono font-bold text-primary">
                      ₹{chem.indicativePrice}/{chem.moqUnit}
                    </td>
                    <td className="px-4 py-3.5 text-right space-x-2">
                      <Link
                        href={`/chemicals/${chem.id}`}
                        className="text-xs font-bold text-primary underline"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Right (4 Cols): Incoming Buyer Enquiries */}
        <section className="xl:col-span-4 bg-surface border border-outline rounded-lg p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-outline pb-3">
            <h2 className="text-sm font-bold text-primary uppercase font-mono tracking-wider">
              Recent Buyer RFQs
            </h2>
            <span className="text-xs bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-bold">
              4 New
            </span>
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-3 bg-surface-container-low rounded border border-outline space-y-1.5">
              <div className="flex justify-between items-center">
                <span className="font-mono font-bold text-primary">RFQ-9921</span>
                <span className="text-emerald-700 font-bold font-mono">₹115.00 Bid Sent</span>
              </div>
              <p className="font-bold text-primary">Refined Glycerin 99.7%</p>
              <p className="text-[11px] text-secondary">Bharat Formulations • 4,000 KG (Tarapur)</p>
              <span className="text-[10px] text-slate-400 block">Status: Buyer comparing bids</span>
            </div>

            <div className="p-3 bg-surface-container-low rounded border border-outline space-y-1.5">
              <div className="flex justify-between items-center">
                <span className="font-mono font-bold text-primary">RFQ-9928</span>
                <span className="bg-amber-100 text-amber-900 px-2 py-0.5 rounded font-bold text-[10px]">
                  Needs Bid
                </span>
              </div>
              <p className="font-bold text-primary">Sodium Lauryl Sulfate Needles</p>
              <p className="text-[11px] text-secondary">Hindustan Personal Care • 6,000 KG (Silvassa)</p>
              <button
                onClick={() => showToast('Opening quotation proposal form for RFQ-9928...', 'info', 'Supplier RFQ')}
                className="mt-1 w-full bg-accent text-primary text-xs font-bold py-1.5 rounded uppercase"
              >
                Submit Quote Proposal →
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* Revenue & RFQ Win-Rate Analytics */}
      <SupplierRevenueChart />
    </div>
  );
};

export default SupplierDashboardView;
