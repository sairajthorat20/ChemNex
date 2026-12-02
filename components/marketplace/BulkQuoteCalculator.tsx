'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Calculator, ArrowRight, ShieldCheck } from 'lucide-react';
import { ChemicalProduct } from '@/lib/mock-data';

interface BulkQuoteCalculatorProps {
  chemical: ChemicalProduct;
}

export const BulkQuoteCalculator: React.FC<BulkQuoteCalculatorProps> = ({ chemical }) => {
  const [quantity, setQuantity] = useState<number>(chemical.moq);
  const [deliveryMode, setDeliveryMode] = useState<'EX_WORKS' | 'CIF'>('EX_WORKS');

  const estimate = useMemo(() => {
    const safeQty = Math.max(chemical.moq, quantity || chemical.moq);
    // Volume tier discount: 3% off at 5x MOQ, 6% off at 15x MOQ
    let discountRate = 0;
    if (safeQty >= chemical.moq * 15) discountRate = 0.06;
    else if (safeQty >= chemical.moq * 5) discountRate = 0.03;

    const discountedUnitPrice = chemical.indicativePrice * (1 - discountRate);
    const freightAddPerUnit = deliveryMode === 'CIF' ? Math.max(2, discountedUnitPrice * 0.04) : 0;
    const effectiveUnitPrice = discountedUnitPrice + freightAddPerUnit;
    const subtotal = safeQty * effectiveUnitPrice;
    const gstAmount = subtotal * 0.18;
    const grandTotal = subtotal + gstAmount;

    return {
      safeQty,
      discountPct: Math.round(discountRate * 100),
      effectiveUnitPrice,
      subtotal,
      gstAmount,
      grandTotal,
    };
  }, [quantity, deliveryMode, chemical.moq, chemical.indicativePrice]);

  return (
    <div className="bg-surface border border-outline rounded-xl p-6 space-y-4 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-xs font-mono uppercase text-secondary font-bold inline-flex items-center gap-1.5">
          <Calculator className="w-3.5 h-3.5 text-primary" />
          <span>Bulk Cost &amp; GST Estimator</span>
        </span>
        {estimate.discountPct > 0 && (
          <span className="text-[10px] font-mono font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded">
            -{estimate.discountPct}% Volume Tier
          </span>
        )}
      </div>

      <div>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-black text-primary font-mono tabular-nums">
            ₹{estimate.effectiveUnitPrice.toFixed(2)}
          </span>
          <span className="text-xs text-secondary font-medium">
            / {chemical.moqUnit} ({deliveryMode === 'CIF' ? 'CIF Estimated' : 'Ex-Works'})
          </span>
        </div>
        <p className="text-[11px] text-secondary mt-0.5">
          Base price ₹{chemical.indicativePrice}/{chemical.moqUnit} • MOQ {chemical.moq.toLocaleString('en-IN')} {chemical.moqUnit}
        </p>
      </div>

      {/* Quantity & Incoterms Inputs */}
      <div className="space-y-3 pt-2 border-t border-outline/60 text-xs">
        <label className="block space-y-1">
          <div className="flex items-center justify-between">
            <span className="font-bold text-primary">Order Volume ({chemical.moqUnit})</span>
            <span className="font-mono text-[11px] text-secondary">
              Max Stock: {chemical.stockQty.toLocaleString('en-IN')}
            </span>
          </div>
          <input
            type="number"
            min={chemical.moq}
            max={chemical.stockQty}
            step={Math.max(100, Math.round(chemical.moq / 4))}
            value={quantity}
            onChange={(e) => setQuantity(Math.max(0, Number(e.target.value)))}
            className="w-full px-3 py-2 rounded-md border border-outline bg-surface-container-low font-mono font-bold text-primary focus:outline-none focus:border-primary"
          />
        </label>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setDeliveryMode('EX_WORKS')}
            className={`py-2 px-2.5 rounded-md border text-[11px] font-bold transition-colors ${
              deliveryMode === 'EX_WORKS'
                ? 'bg-primary text-accent border-primary'
                : 'bg-surface-container-low text-secondary border-outline hover:text-primary'
            }`}
          >
            Ex-Works Plant
          </button>
          <button
            type="button"
            onClick={() => setDeliveryMode('CIF')}
            className={`py-2 px-2.5 rounded-md border text-[11px] font-bold transition-colors ${
              deliveryMode === 'CIF'
                ? 'bg-primary text-accent border-primary'
                : 'bg-surface-container-low text-secondary border-outline hover:text-primary'
            }`}
          >
            CIF Insured Freight
          </button>
        </div>
      </div>

      {/* GST Breakdown */}
      <div className="bg-surface-container-low border border-outline/70 rounded-lg p-3.5 space-y-1.5 text-xs">
        <div className="flex justify-between text-secondary">
          <span>Taxable Value ({estimate.safeQty.toLocaleString('en-IN')} {chemical.moqUnit})</span>
          <span className="font-mono text-primary font-semibold tabular-nums">
            ₹{estimate.subtotal.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
          </span>
        </div>
        <div className="flex justify-between text-secondary">
          <span>IGST / CGST+SGST (18%)</span>
          <span className="font-mono text-primary font-semibold tabular-nums">
            ₹{estimate.gstAmount.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
          </span>
        </div>
        <div className="pt-2 mt-1 border-t border-outline flex justify-between items-center font-bold text-primary">
          <span>Est. Landed Total</span>
          <span className="font-mono text-base font-black tabular-nums">
            ₹{estimate.grandTotal.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="pt-1 space-y-2.5">
        <Link
          href={`/buyer/rfqs?chemicalId=${chemical.id}&qty=${estimate.safeQty}`}
          className="w-full inline-flex items-center justify-center gap-2 bg-accent text-primary text-xs uppercase font-extrabold py-3.5 rounded-md hover:bg-[#b5e227] transition-all shadow-md"
        >
          <span>Request Official Quotation</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          href="/compliance-review"
          className="w-full inline-flex items-center justify-center gap-1.5 border border-outline text-primary text-xs font-bold py-2.5 rounded-md hover:bg-surface-container transition-colors"
        >
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>Verify Buyer Eligibility</span>
        </Link>
      </div>
    </div>
  );
};

export default BulkQuoteCalculator;
