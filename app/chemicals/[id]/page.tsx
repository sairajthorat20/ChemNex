'use client';

import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { sampleChemicals } from '@/lib/mock-data';
import PurchaseEligibilityBox from '@/components/compliance/PurchaseEligibilityBox';
import { showToast } from '@/components/ui/Toast';

interface PageProps {
  params: {
    id: string;
  };
}


export default function ChemicalDetailPage({ params }: PageProps) {
  const chemical = sampleChemicals.find((c) => c.id === params.id) || sampleChemicals[0];

  if (!chemical) {
    notFound();
  }

  return (
    <div className="bg-surface-container-low min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-secondary font-medium">
          <Link href="/" className="hover:text-primary">Home</Link>
          <span>/</span>
          <Link href="/marketplace" className="hover:text-primary">Marketplace</Link>
          <span>/</span>
          <Link href={`/marketplace?category=${chemical.category}`} className="hover:text-primary">{chemical.category}</Link>
          <span>/</span>
          <span className="text-primary font-bold">{chemical.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Content Area (8 Cols) */}
          <div className="lg:col-span-8 space-y-6">
            {/* Header Card */}
            <div className="bg-surface border border-outline rounded-lg p-6 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs bg-surface-container text-primary font-bold px-2.5 py-1 rounded">
                  CAS {chemical.casNumber}
                </span>
                <span className="font-mono text-xs bg-surface-container text-secondary px-2.5 py-1 rounded">
                  {chemical.category} Sector
                </span>
                <span className="text-xs font-bold bg-success-container text-on-success-container px-2.5 py-1 rounded uppercase">
                  {chemical.hazardClass === 'NON_HAZARDOUS' ? 'Non-Hazardous' : chemical.hazardClass}
                </span>
              </div>

              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight">
                  {chemical.name}
                </h1>
                <p className="text-xs font-mono text-secondary mt-1 italic">
                  IUPAC: {chemical.iupacName}
                </p>
                <p className="text-sm text-secondary mt-3 leading-relaxed">
                  {chemical.description}
                </p>
              </div>

              {/* Quick Spec Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-outline">
                <div>
                  <span className="text-xs text-secondary block">Grade</span>
                  <span className="text-sm font-bold text-primary">{chemical.grade}</span>
                </div>
                <div>
                  <span className="text-xs text-secondary block">Assay / Purity</span>
                  <span className="text-sm font-bold text-primary font-mono">{chemical.purity}% min</span>
                </div>
                <div>
                  <span className="text-xs text-secondary block">Available Stock</span>
                  <span className="text-sm font-bold text-primary font-mono">{chemical.stockQty.toLocaleString()} {chemical.moqUnit}</span>
                </div>
                <div>
                  <span className="text-xs text-secondary block">Min Order (MOQ)</span>
                  <span className="text-sm font-bold text-primary font-mono">{chemical.moq.toLocaleString()} {chemical.moqUnit}</span>
                </div>
              </div>
            </div>

            {/* Technical Specifications */}
            <div className="bg-surface border border-outline rounded-lg p-6 space-y-4">
              <h2 className="text-base font-bold text-primary uppercase font-mono tracking-wider">
                Technical Specifications &amp; Parameters
              </h2>
              <div className="overflow-x-auto border border-outline rounded">
                <table className="w-full text-left text-xs border-collapse">
                  <thead className="bg-surface-container border-b border-outline">
                    <tr>
                      <th className="px-4 py-2.5 font-bold text-secondary uppercase font-mono">Parameter</th>
                      <th className="px-4 py-2.5 font-bold text-secondary uppercase font-mono">Specification Value</th>
                      <th className="px-4 py-2.5 font-bold text-secondary uppercase font-mono">Standard Method</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline">
                    <tr>
                      <td className="px-4 py-3 font-medium text-primary">Assay (on dry basis)</td>
                      <td className="px-4 py-3 font-mono font-bold text-primary">{chemical.purity}% min</td>
                      <td className="px-4 py-3 text-secondary">USP / IP Titration</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-medium text-primary">Appearance &amp; State</td>
                      <td className="px-4 py-3 font-mono text-primary">{chemical.specifications.appearance}</td>
                      <td className="px-4 py-3 text-secondary">Visual / Photometric</td>
                    </tr>
                    {chemical.specifications.boilingPoint && (
                      <tr>
                        <td className="px-4 py-3 font-medium text-primary">Boiling Point</td>
                        <td className="px-4 py-3 font-mono text-primary">{chemical.specifications.boilingPoint}</td>
                        <td className="px-4 py-3 text-secondary">ASTM D1078</td>
                      </tr>
                    )}
                    {chemical.specifications.density && (
                      <tr>
                        <td className="px-4 py-3 font-medium text-primary">Specific Gravity / Density</td>
                        <td className="px-4 py-3 font-mono text-primary">{chemical.specifications.density}</td>
                        <td className="px-4 py-3 text-secondary">Pycnometer (25°C)</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Compliance Document Downloads (SDS & CoA) */}
            <div className="bg-surface border border-outline rounded-lg p-6 space-y-4">
              <h2 className="text-base font-bold text-primary uppercase font-mono tracking-wider">
                Statutory Quality &amp; Safety Documents
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-surface-container-low border border-outline rounded flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">📄</span>
                    <div>
                      <h3 className="font-bold text-xs text-primary">Safety Data Sheet (SDS)</h3>
                      <p className="text-[11px] text-secondary">GHS 16-Section Compliant • 1.4 MB</p>
                    </div>
                  </div>
                  <button
                    onClick={() => showToast(`Downloading official SDS for CAS ${chemical.casNumber}...`, 'info', 'SDS Download')}
                    className="text-xs bg-surface border border-outline px-3 py-1.5 rounded font-bold hover:bg-surface-container"
                  >
                    Download PDF
                  </button>
                </div>

                <div className="p-4 bg-surface-container-low border border-outline rounded flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🔬</span>
                    <div>
                      <h3 className="font-bold text-xs text-primary">Certificate of Analysis (CoA)</h3>
                      <p className="text-[11px] text-secondary">Batch Assay &amp; Impurity Profile</p>
                    </div>
                  </div>
                  <button
                    onClick={() => showToast(`Downloading verified manufacturer CoA for ${chemical.name}...`, 'info', 'CoA Download')}
                    className="text-xs bg-surface border border-outline px-3 py-1.5 rounded font-bold hover:bg-surface-container"
                  >
                    Download CoA
                  </button>
                </div>
              </div>
            </div>

            {/* Storage & Handling */}
            <div className="bg-surface border border-outline rounded-lg p-6 space-y-2">
              <h2 className="text-base font-bold text-primary uppercase font-mono tracking-wider">
                Storage &amp; Industrial Handling
              </h2>
              <p className="text-xs text-secondary leading-relaxed">
                {chemical.specifications.storageConditions} Maintain standard industrial safety protocols (PPE, ventilation, and spill containment) compliant with the Indian Factories Act.
              </p>
            </div>
          </div>

          {/* Right Column (4 Cols): Commercial Pricing & Eligibility */}
          <div className="lg:col-span-4 space-y-6">
            {/* Commercial Action Box */}
            <div className="bg-surface border border-outline rounded-lg p-6 space-y-4 shadow-sm">
              <div>
                <span className="text-xs font-mono uppercase text-secondary font-bold">
                  Indicative Commercial Price
                </span>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-3xl font-black text-primary font-mono">
                    ₹{chemical.indicativePrice}
                  </span>
                  <span className="text-xs text-secondary font-medium">
                    / {chemical.moqUnit} (Ex-Works)
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 mt-1">
                  GST applicable extra • Volume discounts on FCL / Tankers
                </p>
              </div>

              <div className="pt-3 border-t border-outline space-y-2.5">
                <Link
                  href={`/buyer/rfqs?chemicalId=${chemical.id}`}
                  className="w-full inline-flex items-center justify-center bg-accent text-primary text-xs uppercase font-extrabold py-3.5 rounded hover:bg-[#b5e227] transition-all shadow-md"
                >
                  Request Official Quotation
                </Link>
                <Link
                  href="/compliance"
                  className="w-full inline-flex items-center justify-center border border-outline text-primary text-xs font-bold py-2.5 rounded hover:bg-surface-container transition-colors"
                >
                  Verify Buyer Eligibility
                </Link>
              </div>
            </div>

            {/* Dynamic Purchase Eligibility Box */}
            <PurchaseEligibilityBox chemical={chemical} />

            {/* Verified Manufacturer Information */}
            <div className="bg-surface border border-outline rounded-lg p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-xs uppercase text-primary font-mono">
                  Verified Chemical Supplier
                </h3>
                <span className="text-[10px] bg-emerald-50 border border-emerald-200 text-emerald-800 px-2 py-0.5 rounded-full font-bold">
                  Audited Plant
                </span>
              </div>
              <div>
                <p className="font-bold text-sm text-primary">{chemical.supplier.name}</p>
                <p className="text-xs text-secondary mt-0.5">{chemical.supplier.location}</p>
              </div>
              <div className="pt-2 border-t border-outline/50 grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-secondary text-[11px] block">Supplier Rating</span>
                  <span className="font-bold text-primary">★ {chemical.supplier.rating} / 5.0</span>
                </div>
                <div>
                  <span className="text-secondary text-[11px] block">Lead Time</span>
                  <span className="font-bold text-primary font-mono">{chemical.leadTimeDays} Business Days</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
