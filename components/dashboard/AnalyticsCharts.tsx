'use client';

import React from 'react';
import { BarChart3, ShieldCheck, TrendingUp } from 'lucide-react';

interface BarItem {
  label: string;
  value: number;
  displayValue: string;
  accent?: boolean;
}

export const SectorSpendChart: React.FC = () => {
  const sectors: BarItem[] = [
    { label: 'Solvents & Glycols', value: 82, displayValue: '₹84.2L', accent: true },
    { label: 'Pharma Excipients', value: 64, displayValue: '₹52.8L' },
    { label: 'Organic Acids', value: 42, displayValue: '₹28.5L' },
    { label: 'Surfactants', value: 29, displayValue: '₹18.5L' },
  ];

  return (
    <section className="bg-surface border border-outline rounded-lg p-6 space-y-4">
      <div className="flex items-center justify-between border-b border-outline pb-3">
        <div>
          <h2 className="text-sm font-bold text-primary uppercase font-mono tracking-wider inline-flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-primary" />
            <span>Procurement Spend by Chemical Sector (YTD)</span>
          </h2>
          <p className="text-xs text-secondary mt-0.5">
            Categorized order volume across GSTIN-verified suppliers.
          </p>
        </div>
        <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded">
          Total: ₹1.84 Cr
        </span>
      </div>

      <div className="space-y-3">
        {sectors.map((item) => (
          <div key={item.label} className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-primary">{item.label}</span>
              <span className="font-mono font-bold text-primary tabular-nums">{item.displayValue}</span>
            </div>
            <svg viewBox="0 0 400 12" className="w-full h-3 rounded-full overflow-hidden bg-surface-container">
              <rect
                x="0"
                y="0"
                width={Math.round((item.value / 100) * 400)}
                height="12"
                rx="6"
                fill={item.accent ? '#C6F432' : '#0B0B0C'}
              />
            </svg>
          </div>
        ))}
      </div>
    </section>
  );
};

export const SupplierRevenueChart: React.FC = () => {
  const months = [
    { month: 'Jul', amount: 41 },
    { month: 'Aug', amount: 48 },
    { month: 'Sep', amount: 45 },
    { month: 'Oct', amount: 56 },
    { month: 'Nov', amount: 64.2 },
  ];
  const maxVal = 70;

  return (
    <section className="bg-surface border border-outline rounded-lg p-6 space-y-4">
      <div className="flex items-center justify-between border-b border-outline pb-3">
        <div>
          <h2 className="text-sm font-bold text-primary uppercase font-mono tracking-wider inline-flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-emerald-700" />
            <span>Monthly Dispatched Revenue &amp; RFQ Win Rate</span>
          </h2>
          <p className="text-xs text-secondary mt-0.5">
            Bharuch Manufacturing Complex • 5-month fulfillment trajectory (in ₹ Lakhs)
          </p>
        </div>
        <span className="text-xs font-mono font-bold bg-primary text-accent px-2.5 py-1 rounded">
          Win Rate: 68%
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-8">
          <svg viewBox="0 0 420 140" className="w-full h-36">
            {months.map((m, idx) => {
              const barHeight = Math.round((m.amount / maxVal) * 95);
              const x = 24 + idx * 80;
              const y = 112 - barHeight;
              const isLatest = idx === months.length - 1;
              return (
                <g key={m.month}>
                  <rect
                    x={x}
                    y={y}
                    width="44"
                    height={barHeight}
                    rx="6"
                    fill={isLatest ? '#C6F432' : '#0B0B0C'}
                  />
                  <text
                    x={x + 22}
                    y={y - 6}
                    textAnchor="middle"
                    className="fill-[#0B0B0C] text-[10px] font-mono font-bold"
                  >
                    ₹{m.amount}L
                  </text>
                  <text
                    x={x + 22}
                    y="132"
                    textAnchor="middle"
                    className="fill-[#475569] text-[11px] font-mono"
                  >
                    {m.month}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="md:col-span-4 space-y-2.5 text-xs bg-surface-container-low border border-outline rounded-lg p-4">
          <div className="flex justify-between">
            <span className="text-secondary">RFQs Quoted (30d)</span>
            <span className="font-mono font-bold text-primary">22</span>
          </div>
          <div className="flex justify-between">
            <span className="text-secondary">POs Awarded</span>
            <span className="font-mono font-bold text-emerald-700">15</span>
          </div>
          <div className="flex justify-between">
            <span className="text-secondary">On-Time CoA Dispatch</span>
            <span className="font-mono font-bold text-primary">98.4%</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export const ComplianceBreakdownChart: React.FC = () => {
  const regulations = [
    { act: 'GSTIN & Corporate PAN', verified: 97, count: '1,438 / 1,482' },
    { act: 'State PCB Consent (CTO)', verified: 89, count: '1,319 / 1,482' },
    { act: 'PESO Solvent Storage', verified: 84, count: '412 / 490' },
    { act: 'NCB Precursor Form-B', verified: 76, count: '68 / 89' },
  ];

  return (
    <section className="bg-surface border border-outline rounded-lg p-6 space-y-4">
      <div className="flex items-center justify-between border-b border-outline pb-3">
        <div>
          <h2 className="text-sm font-bold text-primary uppercase font-mono tracking-wider inline-flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-700" />
            <span>Statutory Verification Health by Regulatory Act</span>
          </h2>
          <p className="text-xs text-secondary mt-0.5">
            Real-time clearance rates across active Indian chemical enterprises.
          </p>
        </div>
        <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded">
          93.8% Overall Pass
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {regulations.map((reg) => (
          <div key={reg.act} className="p-3.5 bg-surface-container-low border border-outline rounded-lg space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-primary">{reg.act}</span>
              <span className="font-mono font-bold text-emerald-700">{reg.verified}%</span>
            </div>
            <svg viewBox="0 0 300 10" className="w-full h-2.5 rounded-full overflow-hidden bg-surface-container-high">
              <rect
                x="0"
                y="0"
                width={Math.round((reg.verified / 100) * 300)}
                height="10"
                rx="5"
                fill={reg.verified >= 90 ? '#15803D' : reg.verified >= 80 ? '#0B0B0C' : '#B45309'}
              />
            </svg>
            <span className="text-[11px] font-mono text-secondary block">
              Verified filings: {reg.count}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};
