import React from 'react';
import Link from 'next/link';
import { ChemicalProduct } from '@/lib/mock-data';

interface ChemicalCardProps {
  chemical: ChemicalProduct;
}

export const ChemicalCard: React.FC<ChemicalCardProps> = ({ chemical }) => {
  return (
    <div className="bg-surface border border-outline hover:border-primary rounded-lg p-5 flex flex-col justify-between transition-all hover:shadow-md">
      <div>
        {/* Header badges */}
        <div className="flex items-center justify-between text-xs mb-2.5">
          <span className="font-mono bg-surface-container text-secondary px-2 py-0.5 rounded font-semibold text-[11px]">
            CAS: {chemical.casNumber}
          </span>
          <span className="text-[11px] font-bold px-2 py-0.5 rounded-full uppercase bg-success-container text-on-success-container">
            {chemical.grade}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-bold text-base text-primary hover:text-accent transition-colors leading-snug">
          <Link href={`/chemicals/${chemical.id}`}>{chemical.name}</Link>
        </h3>
        <p className="text-xs text-secondary mt-1 font-mono italic">
          {chemical.iupacName}
        </p>

        {/* Supplier details */}
        <div className="mt-3 flex items-center justify-between text-xs text-secondary border-t border-outline/40 pt-2.5">
          <div className="flex items-center gap-1.5 truncate">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0"></span>
            <span className="truncate font-medium text-primary">{chemical.supplier.name}</span>
          </div>
          <span className="shrink-0 text-[11px] text-slate-400 font-mono">
            {chemical.supplier.location}
          </span>
        </div>

        {/* Specifications snippet */}
        <div className="mt-3 grid grid-cols-2 gap-2 bg-surface-container-low p-2.5 rounded text-xs">
          <div>
            <span className="text-secondary text-[11px] block">Purity / Assay</span>
            <span className="font-bold text-primary font-mono">{chemical.purity}% min</span>
          </div>
          <div>
            <span className="text-secondary text-[11px] block">Min Order (MOQ)</span>
            <span className="font-bold text-primary font-mono">{chemical.moq} {chemical.moqUnit}</span>
          </div>
          <div>
            <span className="text-secondary text-[11px] block">Indicative Price</span>
            <span className="font-bold text-primary font-mono">₹{chemical.indicativePrice}/{chemical.moqUnit}</span>
          </div>
          <div>
            <span className="text-secondary text-[11px] block">Lead Time</span>
            <span className="font-bold text-primary font-mono">{chemical.leadTimeDays} Days</span>
          </div>
        </div>

        {chemical.requiresLicense && (
          <div className="mt-2.5 px-2 py-1 bg-amber-50 border border-amber-200 text-amber-800 rounded text-[11px] flex items-center gap-1 font-medium">
            <span>⚠️</span>
            <span>Statutory permit required for procurement</span>
          </div>
        )}
      </div>

      {/* Action buttons */}
      <div className="mt-5 pt-3 border-t border-outline flex items-center gap-2">
        <Link
          href={`/chemicals/${chemical.id}`}
          className="flex-1 text-center bg-accent text-primary text-xs uppercase font-extrabold py-2.5 rounded hover:bg-[#b5e227] transition-colors shadow-sm"
        >
          Request Quote
        </Link>
        <Link
          href={`/chemicals/${chemical.id}`}
          className="px-3 py-2.5 border border-outline hover:border-primary text-secondary hover:text-primary text-xs font-semibold rounded transition-colors"
        >
          Details
        </Link>
      </div>
    </div>
  );
};

export default ChemicalCard;
