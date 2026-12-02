'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { MapPin } from 'lucide-react';
import Badge from '@/components/ui/Badge';
import { sampleRfqData, SupplierQuote } from '@/lib/procurement-data';
import { showToast } from '@/components/ui/Toast';

export const QuotationComparisonMatrix: React.FC = () => {
  const router = useRouter();
  const [quotes, setQuotes] = useState<SupplierQuote[]>(sampleRfqData.quotes);
  const [selectedQuoteId, setSelectedQuoteId] = useState<string>('quote-1');
  const [isIssuingPo, setIsIssuingPo] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('/api/quotations')
      .then((res) => res.json())
      .then((data) => {
        if (!active || !data.success || !Array.isArray(data.quotations) || data.quotations.length === 0) {
          return;
        }
        const normalized: SupplierQuote[] = data.quotations.map((q: any, idx: number) => {
          const fallback = sampleRfqData.quotes[idx] || sampleRfqData.quotes[0];
          const qty = sampleRfqData.quantity;
          const unitPrice = Number(q.unitPrice ?? fallback.unitPrice);
          const baseAmount = Math.round(unitPrice * qty);
          const gstAmount = Math.round(baseAmount * 0.18);
          return {
            id: q.id || fallback.id,
            supplierName: q.supplier?.name || fallback.supplierName,
            plantLocation: q.supplier?.city || fallback.plantLocation,
            unitPrice,
            deliveryTerms: q.deliveryTerms || fallback.deliveryTerms,
            leadTimeDays: Number(q.leadTimeDays ?? fallback.leadTimeDays),
            paymentTerms: q.paymentTerms || fallback.paymentTerms,
            baseAmount,
            gstAmount,
            totalLandedCost: baseAmount + gstAmount,
            isBestValue: idx === 0,
            notes: q.notes || fallback.notes,
          };
        });
        setQuotes(normalized);
        setSelectedQuoteId(normalized[0].id);
      })
      .catch(() => {
        // Retain fallback mock quotes cleanly
      });
    return () => {
      active = false;
    };
  }, []);

  const selectedQuote = quotes.find((q) => q.id === selectedQuoteId) || quotes[0];

  const handleIssuePo = async (quoteId: string) => {
    const targetQuote = quotes.find((q) => q.id === quoteId) || selectedQuote;
    setSelectedQuoteId(quoteId);
    setIsIssuingPo(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          rfqId: sampleRfqData.id,
          quotationId: targetQuote.id,
          quantity: sampleRfqData.quantity,
          unitPrice: targetQuote.unitPrice,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        showToast(data.error || 'Failed to issue Purchase Order.', 'error', 'Order Error');
        return;
      }
      showToast(
        `Purchase Order ${data.order?.orderNumber || ''} issued to ${targetQuote.supplierName}.`,
        'success',
        'PO Generated'
      );
      router.push('/orders-tracking');
    } catch {
      showToast('Network error while generating Purchase Order.', 'error', 'Network Error');
    } finally {
      setIsIssuingPo(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* RFQ Tender Overview Banner */}
      <section className="bg-surface border border-outline rounded-lg p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-outline">
          <div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs bg-surface-container text-primary font-bold px-2.5 py-1 rounded">
                Tender {sampleRfqData.id}
              </span>
              <h1 className="text-xl sm:text-2xl font-black text-primary tracking-tight">
                {sampleRfqData.chemicalName}
              </h1>
              <Badge variant="verified">3 Competitive Bids</Badge>
            </div>
            <p className="text-xs text-secondary mt-1">
              Requested Volume: <strong className="text-primary font-mono">{sampleRfqData.quantity.toLocaleString()} {sampleRfqData.unit}</strong> (20 HDPE Drums) • Delivery Destination: {sampleRfqData.deliveryPlant}
            </p>
          </div>
          <span className="text-xs font-mono font-bold text-secondary bg-surface-container px-3 py-1.5 rounded border border-outline self-start">
            Target SLA: {sampleRfqData.requiredDate}
          </span>
        </div>

        {/* Commercial Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 pt-4 text-xs">
          <div>
            <span className="text-secondary block">Lowest Unit Price</span>
            <span className="text-base font-black text-primary font-mono">₹115.00 / KG</span>
            <span className="text-[10px] text-emerald-700 block font-bold">Aarti Specialty Chemicals</span>
          </div>
          <div>
            <span className="text-secondary block">Fastest Lead Time</span>
            <span className="text-base font-black text-primary font-mono">3 Business Days</span>
            <span className="text-[10px] text-emerald-700 block font-bold">Direct plant dispatch</span>
          </div>
          <div>
            <span className="text-secondary block">Preferred Credit Terms</span>
            <span className="text-base font-black text-primary font-mono">30 Days Net</span>
            <span className="text-[10px] text-secondary block">Subject to KYC limit</span>
          </div>
          <div>
            <span className="text-secondary block">Statutory GST Rate</span>
            <span className="text-base font-black text-primary font-mono">18% (HSN 29054500)</span>
            <span className="text-[10px] text-secondary block">Full Input Tax Credit</span>
          </div>
        </div>
      </section>

      {/* Side-by-Side Quotation Comparison Table */}
      <section className="bg-surface border border-outline rounded-lg overflow-hidden shadow-sm">
        <div className="p-5 border-b border-outline flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold text-primary uppercase font-mono tracking-wider">
              Supplier Quotations &amp; Landed Cost Evaluation
            </h2>
            <p className="text-xs text-secondary mt-0.5">
              Compare freight terms, payment milestones, and all-inclusive landed costs before issuing a formal Purchase Order.
            </p>
          </div>
          <span className="text-xs text-secondary font-mono font-bold">
            Live Auction State: Locked
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-surface-container border-b border-outline">
              <tr>
                <th className="px-4 py-3 font-bold text-secondary uppercase font-mono">Supplier Plant</th>
                <th className="px-4 py-3 font-bold text-secondary uppercase font-mono">Unit Price</th>
                <th className="px-4 py-3 font-bold text-secondary uppercase font-mono">Incoterm / Delivery</th>
                <th className="px-4 py-3 font-bold text-secondary uppercase font-mono">Lead Time</th>
                <th className="px-4 py-3 font-bold text-secondary uppercase font-mono">Payment Terms</th>
                <th className="px-4 py-3 font-bold text-secondary uppercase font-mono">Total Landed (incl. 18% GST)</th>
                <th className="px-4 py-3 font-bold text-secondary uppercase font-mono text-right">Procurement Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline">
              {quotes.map((quote) => (
                <tr
                  key={quote.id}
                  className={`transition-colors ${
                    quote.isBestValue
                      ? 'bg-accent/10 hover:bg-accent/15'
                      : 'hover:bg-surface-container-low'
                  }`}
                >
                  <td className="px-4 py-4">
                    <span className="font-bold text-primary text-sm block">
                      {quote.supplierName}
                    </span>
                    <span className="text-[11px] text-secondary font-mono inline-flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-slate-400" />
                      <span>{quote.plantLocation}</span>
                    </span>
                    {quote.isBestValue && (
                      <span className="inline-block mt-1 bg-emerald-100 text-emerald-900 border border-emerald-300 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider font-mono">
                        Best Landed Value ★
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-4 font-mono font-bold text-primary text-sm">
                    ₹{quote.unitPrice.toFixed(2)} / KG
                  </td>
                  <td className="px-4 py-4 text-primary font-medium">
                    {quote.deliveryTerms}
                  </td>
                  <td className="px-4 py-4 font-mono font-bold text-primary">
                    {quote.leadTimeDays} Days
                  </td>
                  <td className="px-4 py-4 text-primary font-medium">
                    {quote.paymentTerms}
                  </td>
                  <td className="px-4 py-4 font-mono font-black text-primary text-sm">
                    ₹{quote.totalLandedCost.toLocaleString()}
                    <span className="text-[10px] text-secondary block font-normal font-sans">
                      Base: ₹{quote.baseAmount.toLocaleString()} + GST: ₹{quote.gstAmount.toLocaleString()}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-right">
                    <button
                      onClick={() => handleIssuePo(quote.id)}
                      disabled={isIssuingPo}
                      className={`text-xs uppercase font-extrabold px-4 py-2 rounded transition-all shadow-sm ${
                        quote.isBestValue
                          ? 'bg-accent text-primary hover:bg-[#b5e227]'
                          : 'bg-primary text-white hover:bg-secondary'
                      }`}
                    >
                      {isIssuingPo && selectedQuoteId === quote.id ? 'Generating PO...' : 'Issue PO →'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Selected Supplier Bid Notes Card */}
      <section className="bg-surface border border-outline rounded-lg p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-mono uppercase text-secondary font-bold">
            Recommended Commercial Option
          </span>
          <h3 className="font-bold text-sm text-primary mt-0.5">
            {selectedQuote.supplierName} ({selectedQuote.plantLocation})
          </h3>
          <p className="text-xs text-secondary mt-1 max-w-2xl leading-relaxed">
            {selectedQuote.notes}
          </p>
        </div>

        <Link
          href="/orders-tracking"
          className="inline-flex items-center gap-2 bg-primary text-white text-xs uppercase font-bold px-5 py-3 rounded hover:bg-secondary transition-colors shrink-0"
        >
          <span>Track Existing POs (PO-2026-4812) →</span>
        </Link>
      </section>
    </div>
  );
};

export default QuotationComparisonMatrix;
