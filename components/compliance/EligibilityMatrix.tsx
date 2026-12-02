'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Ban, Clock, CheckCircle2 } from 'lucide-react';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import {
  STATUTORY_EVALUATION_SAMPLES,
  EligibilityResult,
} from '@/lib/compliance';

export const EligibilityMatrix: React.FC = () => {
  const [selectedKey, setSelectedKey] = useState<string>('chem-ipa');
  const activeEval: EligibilityResult =
    STATUTORY_EVALUATION_SAMPLES[selectedKey] ||
    STATUTORY_EVALUATION_SAMPLES['chem-ipa'];

  return (
    <div className="space-y-6">
      {/* Three Eligibility States Overview Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* State 1: Eligible */}
        <div
          onClick={() => setSelectedKey('chem-001')}
          className={`bg-surface border-2 rounded-lg p-5 flex flex-col justify-between cursor-pointer transition-all ${
            selectedKey === 'chem-001'
              ? 'border-emerald-600 shadow-md ring-2 ring-emerald-500/20'
              : 'border-outline hover:border-slate-400'
          }`}
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <Badge variant="verified">Eligible</Badge>
              <span className="text-emerald-700 text-lg font-bold">✓</span>
            </div>
            <h2 className="font-bold text-base text-primary">
              Refined Glycerin 99.7%
            </h2>
            <p className="text-xs font-mono text-secondary mt-0.5">
              CAS 56-81-5 • Non-Hazardous
            </p>
            <p className="text-xs text-secondary mt-2.5 leading-relaxed">
              Purchase can proceed directly, subject to active GSTIN verification. No special precursor permit required.
            </p>
          </div>
          <span className="text-[11px] font-bold text-emerald-800 mt-4 pt-3 border-t border-outline/50 block">
            Click to inspect audit trail →
          </span>
        </div>

        {/* State 2: Pending */}
        <div
          onClick={() => setSelectedKey('chem-ipa')}
          className={`bg-surface border-2 rounded-lg p-5 flex flex-col justify-between cursor-pointer transition-all ${
            selectedKey === 'chem-ipa'
              ? 'border-amber-600 shadow-md ring-2 ring-amber-500/20'
              : 'border-outline hover:border-slate-400'
          }`}
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <Badge variant="pending">Pending</Badge>
              <span className="text-amber-700 text-lg font-bold">⏳</span>
            </div>
            <h2 className="font-bold text-base text-primary">
              Isopropyl Alcohol (IPA)
            </h2>
            <p className="text-xs font-mono text-secondary mt-0.5">
              CAS 67-63-0 • Class 3 Flammable
            </p>
            <p className="text-xs text-secondary mt-2.5 leading-relaxed">
              Additional verification required: PESO Class-A storage license renewal is currently under review.
            </p>
          </div>
          <span className="text-[11px] font-bold text-amber-800 mt-4 pt-3 border-t border-outline/50 block">
            Click to inspect audit trail →
          </span>
        </div>

        {/* State 3: Restricted */}
        <div
          onClick={() => setSelectedKey('chem-acetic')}
          className={`bg-surface border-2 rounded-lg p-5 flex flex-col justify-between cursor-pointer transition-all ${
            selectedKey === 'chem-acetic'
              ? 'border-rose-600 shadow-md ring-2 ring-rose-500/20'
              : 'border-outline hover:border-slate-400'
          }`}
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <Badge variant="restricted">Restricted</Badge>
              <Ban className="w-4 h-4 text-rose-700" />
            </div>
            <h2 className="font-bold text-base text-primary">
              Acetic Anhydride
            </h2>
            <p className="text-xs font-mono text-secondary mt-0.5">
              CAS 108-24-7 • NCB Controlled Precursor
            </p>
            <p className="text-xs text-secondary mt-2.5 leading-relaxed">
              Purchase blocked: Valid Narcotics Control Bureau (NCB) Form-B quota allocation not on file.
            </p>
          </div>
          <span className="text-[11px] font-bold text-rose-800 mt-4 pt-3 border-t border-outline/50 block">
            Click to inspect audit trail →
          </span>
        </div>
      </section>

      {/* Detailed Selected Chemical Eligibility Audit Assessment */}
      <section className="bg-surface border border-outline rounded-lg p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-outline">
          <div>
            <span className="text-[11px] font-mono uppercase text-secondary font-bold tracking-wider">
              Statutory Eligibility Assessment &amp; Rule Engine
            </span>
            <h1 className="text-xl sm:text-2xl font-black text-primary tracking-tight mt-1">
              {activeEval.chemicalName}
            </h1>
            <p className="text-xs text-secondary font-mono mt-0.5">
              CAS: {activeEval.casNumber} • Governed by {activeEval.legalAct}
            </p>
          </div>

          <div>
            {activeEval.state === 'ELIGIBLE' && (
              <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-800 border border-emerald-300 px-3.5 py-1.5 rounded text-xs font-bold font-mono">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>ELIGIBLE: Full Purchasing Authorization</span>
              </span>
            )}
            {activeEval.state === 'PENDING' && (
              <span className="inline-flex items-center gap-1.5 bg-amber-50 text-amber-800 border border-amber-300 px-3.5 py-1.5 rounded text-xs font-bold font-mono">
                <Clock className="w-3.5 h-3.5" />
                <span>PENDING: Statutory Verification Needed</span>
              </span>
            )}
            {activeEval.state === 'RESTRICTED' && (
              <span className="inline-flex items-center gap-1.5 bg-rose-50 text-rose-800 border border-rose-300 px-3.5 py-1.5 rounded text-xs font-bold font-mono">
                <Ban className="w-3.5 h-3.5" />
                <span>RESTRICTED: Procurement Blocked</span>
              </span>
            )}
          </div>
        </div>

        {/* Hazard & Use Parameters */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="p-4 bg-surface-container-low rounded border border-outline">
            <span className="text-secondary font-bold uppercase tracking-wider block text-[10px]">
              GHS Hazard Classification
            </span>
            <p className="text-sm font-bold text-primary mt-1">{activeEval.hazardClass}</p>
            <span className="text-secondary text-[11px] block mt-1">
              Packaging Group: {activeEval.unNumber || 'Exempt / Standard'}
            </span>
          </div>

          <div className="p-4 bg-surface-container-low rounded border border-outline">
            <span className="text-secondary font-bold uppercase tracking-wider block text-[10px]">
              Intended Manufacturing Use
            </span>
            <p className="text-sm font-bold text-primary mt-1">
              Pharmaceutical Formulations &amp; Synthesis
            </p>
            <span className="text-secondary text-[11px] block mt-1">
              Buyer Plant: MIDC Mahad, Maharashtra
            </span>
          </div>

          <div className="p-4 bg-surface-container-low rounded border border-outline">
            <span className="text-secondary font-bold uppercase tracking-wider block text-[10px]">
              Evaluated Statutory Rule
            </span>
            <p className="text-sm font-bold text-primary mt-1 truncate">{activeEval.legalAct}</p>
            <span className="text-emerald-700 font-mono font-bold text-[11px] block mt-1">
              Rule Engine v2.4 (Active)
            </span>
          </div>
        </div>

        {/* Verification Checkpoints */}
        <div>
          <h3 className="text-xs font-bold text-primary uppercase font-mono tracking-wider mb-3">
            Compliance Audit Checkpoints
          </h3>
          <div className="space-y-2 text-xs">
            {activeEval.reasons.map((reason, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2.5 p-3 rounded bg-surface-container-low border border-outline/60"
              >
                <span
                  className={`font-bold ${
                    activeEval.state === 'ELIGIBLE'
                      ? 'text-emerald-700'
                      : activeEval.state === 'PENDING'
                      ? 'text-amber-700'
                      : 'text-rose-700'
                  }`}
                >
                  {activeEval.state === 'ELIGIBLE' ? '✓' : activeEval.state === 'PENDING' ? '●' : '✕'}
                </span>
                <span className="text-primary leading-relaxed">{reason}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Action Callout if Required */}
        {activeEval.actionRequired && (
          <div className="p-4 bg-amber-50 border border-amber-300 text-amber-900 rounded-lg text-xs space-y-1">
            <span className="font-bold uppercase tracking-wider text-[11px]">Required Action to Clear Restriction:</span>
            <p className="text-[11px] leading-relaxed">{activeEval.actionRequired}</p>
          </div>
        )}

        {/* Action Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-outline">
          <Link
            href="/company/documents"
            className="text-xs text-secondary hover:text-primary underline font-medium"
          >
            ← Open Company Document Vault
          </Link>

          <div className="flex items-center gap-3">
            {activeEval.canProceedToRfq ? (
              <Link
                href={`/buyer/rfqs?chemicalId=${activeEval.chemicalId}`}
                className="inline-flex items-center gap-2 bg-accent text-primary text-xs uppercase font-extrabold px-6 py-3 rounded hover:bg-[#b5e227] transition-all shadow-md"
              >
                <span>Proceed to Request Quotation (RFQ) →</span>
              </Link>
            ) : (
              <Link
                href="/company/documents"
                className="inline-flex items-center gap-2 bg-primary text-white text-xs uppercase font-bold px-5 py-3 rounded hover:bg-secondary transition-colors"
              >
                <span>Upload Missing Statutory Permit to Vault</span>
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default EligibilityMatrix;
