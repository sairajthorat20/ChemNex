import React from 'react';
import Link from 'next/link';

export const TrustSection: React.FC = () => {
  return (
    <section className="py-20 bg-primary text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase font-mono tracking-widest text-accent bg-accent/10 px-3 py-1 rounded border border-accent/20">
            Enterprise Compliance Assurance
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-4 text-white">
            Why Enterprise Procurements Run on ChemNex
          </h2>
          <p className="text-slate-400 mt-3 text-base">
            Eliminating counterfeit chemicals, compliance violations, and procurement bottlenecks through automated Indian statutory verification.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-slate-900 border border-white/10 p-8 rounded-xl space-y-4">
            <div className="w-12 h-12 rounded bg-accent/20 text-accent flex items-center justify-center text-2xl font-bold font-mono">
              01
            </div>
            <h3 className="text-xl font-bold text-white">Mandatory GSTIN &amp; PAN KYC</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Every buyer and supplier company is audited against their corporate filings, GSTIN active status, registered physical warehouses, and incorporation certificates.
            </p>
          </div>

          <div className="bg-slate-900 border border-white/10 p-8 rounded-xl space-y-4">
            <div className="w-12 h-12 rounded bg-accent/20 text-accent flex items-center justify-center text-2xl font-bold font-mono">
              02
            </div>
            <h3 className="text-xl font-bold text-white">Automated Eligibility Engine</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Purchases of regulated or hazardous chemicals (Poisons, Explosives precursors) trigger instant document verification against the buyer&apos;s active statutory permits.
            </p>
          </div>

          <div className="bg-slate-900 border border-white/10 p-8 rounded-xl space-y-4">
            <div className="w-12 h-12 rounded bg-accent/20 text-accent flex items-center justify-center text-2xl font-bold font-mono">
              03
            </div>
            <h3 className="text-xl font-bold text-white">Digital SDS &amp; Batch CoA</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Zero shipment moves without authenticated digital Safety Data Sheets (16 sections) and manufacturer batch Certificate of Analysis verifying exact purity and assay.
            </p>
          </div>
        </div>

        <div className="mt-16 text-center">
          <Link
            href="/register"
            className="inline-flex items-center gap-2 bg-accent text-primary px-8 py-3.5 rounded font-bold hover:bg-[#b5e227] transition-all shadow-lg"
          >
            Join 400+ Verified Chemical Enterprises
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
