'use client';

import React from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ShieldCheck,
  Star,
  ArrowRight,
  Scale,
  Check,
} from 'lucide-react';
import { ChemicalProduct } from '@/lib/mock-data';

interface ChemicalCardProps {
  chemical: ChemicalProduct;
  isCompared?: boolean;
  onToggleCompare?: (id: string) => void;
}

const hazardBadgeStyles: Record<ChemicalProduct['hazardClass'], string> = {
  NON_HAZARDOUS: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  FLAMMABLE: 'bg-orange-50 text-orange-700 border-orange-200',
  CORROSIVE: 'bg-amber-50 text-amber-800 border-amber-200',
  TOXIC: 'bg-red-50 text-red-700 border-red-200',
  OXIDIZING: 'bg-yellow-50 text-yellow-800 border-yellow-200',
};

export const ChemicalCard: React.FC<ChemicalCardProps> = ({
  chemical,
  isCompared = false,
  onToggleCompare,
}) => {
  return (
    <div
      className={`bg-surface border rounded-xl p-5 flex flex-col justify-between transition-all hover:shadow-lg ${
        isCompared ? 'border-primary ring-2 ring-accent/80' : 'border-outline hover:border-primary'
      }`}
    >
      <div>
        {/* Header badges */}
        <div className="flex items-center justify-between gap-2 text-xs mb-3">
          <span className="font-mono bg-surface-container text-primary px-2 py-0.5 rounded font-semibold text-[11px] border border-outline/60">
            CAS {chemical.casNumber}
          </span>
          <span
            className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border uppercase ${
              hazardBadgeStyles[chemical.hazardClass]
            }`}
          >
            {chemical.hazardClass.replace('_', ' ')}
          </span>
        </div>

        {/* Title & Grade */}
        <div className="space-y-1">
          <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded">
            {chemical.grade}
          </span>
          <h3 className="font-bold text-base text-primary leading-snug">
            <Link
              href={`/chemicals/${chemical.id}`}
              className="hover:underline decoration-2 underline-offset-2"
            >
              {chemical.name}
            </Link>
          </h3>
          <p className="text-xs text-secondary font-mono italic truncate">
            {chemical.iupacName}
          </p>
        </div>

        {/* Supplier details */}
        <div className="mt-3 flex items-center justify-between gap-2 text-xs text-secondary border-t border-outline/50 pt-2.5">
          <div className="flex items-center gap-1.5 min-w-0">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span className="truncate font-semibold text-primary">{chemical.supplier.name}</span>
          </div>
          <span className="shrink-0 inline-flex items-center gap-0.5 text-[11px] font-mono font-bold text-primary">
            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
            {chemical.supplier.rating.toFixed(1)}
          </span>
        </div>
        <p className="text-[11px] text-secondary font-mono mt-0.5 truncate">
          {chemical.supplier.location}
        </p>

        {/* Specifications snippet */}
        <div className="mt-3 grid grid-cols-2 gap-2 bg-surface-container-low border border-outline/50 p-3 rounded-lg text-xs">
          <div>
            <span className="text-secondary text-[10px] uppercase tracking-wide block">Purity / Assay</span>
            <span className="font-bold text-primary font-mono tabular-nums">{chemical.purity}% min</span>
          </div>
          <div>
            <span className="text-secondary text-[10px] uppercase tracking-wide block">Min Order (MOQ)</span>
            <span className="font-bold text-primary font-mono tabular-nums">
              {chemical.moq.toLocaleString('en-IN')} {chemical.moqUnit}
            </span>
          </div>
          <div>
            <span className="text-secondary text-[10px] uppercase tracking-wide block">Indicative Price</span>
            <span className="font-bold text-primary font-mono tabular-nums">
              ₹{chemical.indicativePrice.toLocaleString('en-IN')}/{chemical.moqUnit}
            </span>
          </div>
          <div>
            <span className="text-secondary text-[10px] uppercase tracking-wide block">Lead Time</span>
            <span className="font-bold text-primary font-mono tabular-nums">{chemical.leadTimeDays} Days</span>
          </div>
        </div>

        {chemical.requiresLicense && (
          <div className="mt-2.5 px-2.5 py-1.5 bg-amber-50 border border-amber-200 text-amber-900 rounded-md text-[11px] flex items-center gap-1.5 font-medium">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
            <span>Statutory permit required ({chemical.requiredDocType || 'License'})</span>
          </div>
        )}
      </div>

      {/* Action buttons */}
      <div className="mt-4 pt-3 border-t border-outline flex items-center gap-2">
        <Link
          href={`/buyer/rfqs?chemicalId=${chemical.id}`}
          className="flex-1 inline-flex items-center justify-center gap-1.5 bg-accent text-primary text-xs uppercase font-extrabold py-2.5 px-3 rounded-md hover:bg-[#b5e227] transition-colors shadow-sm"
        >
          <span>Request Quote</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
        <Link
          href={`/chemicals/${chemical.id}`}
          className="px-3 py-2.5 border border-outline hover:border-primary text-secondary hover:text-primary text-xs font-semibold rounded-md transition-colors"
        >
          Specs
        </Link>
        {onToggleCompare && (
          <button
            type="button"
            onClick={() => onToggleCompare(chemical.id)}
            title={isCompared ? 'Remove from comparison' : 'Compare specifications'}
            className={`p-2.5 rounded-md border text-xs transition-colors ${
              isCompared
                ? 'bg-primary text-accent border-primary'
                : 'border-outline text-secondary hover:border-primary hover:text-primary'
            }`}
            aria-label={`Compare ${chemical.name}`}
          >
            {isCompared ? <Check className="w-3.5 h-3.5" /> : <Scale className="w-3.5 h-3.5" />}
          </button>
        )}
      </div>
    </div>
  );
};

export default ChemicalCard;
