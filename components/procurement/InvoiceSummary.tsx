'use client';

import React, { useEffect, useState } from 'react';
import { ClipboardList, Printer } from 'lucide-react';
import Button from '@/components/ui/Button';
import { showToast } from '@/components/ui/Toast';

interface OrderSummaryRecord {
  orderNumber: string;
  totalAmount: number;
  supplierName: string;
  chemicalName: string;
  casNumber: string;
}

export const InvoiceSummary: React.FC = () => {
  const [activeOrder, setActiveOrder] = useState<OrderSummaryRecord>({
    orderNumber: 'PO-ASC-2026-4812',
    totalAmount: 542800,
    supplierName: 'Aarti Specialty Chemicals Ltd.',
    chemicalName: 'Refined Glycerin USP 99.7% (Vegetable Origin)',
    casNumber: '56-81-5',
  });

  useEffect(() => {
    let active = true;
    fetch('/api/orders')
      .then((res) => res.json())
      .then((data) => {
        if (!active || !data.success || !Array.isArray(data.orders) || data.orders.length === 0) {
          return;
        }
        const first = data.orders[0];
        setActiveOrder({
          orderNumber: first.orderNumber || 'PO-ASC-2026-4812',
          totalAmount: Number(first.totalAmount || 542800),
          supplierName: first.quotation?.supplier?.name || 'Aarti Specialty Chemicals Ltd.',
          chemicalName: first.rfq?.chemical?.name || 'Refined Glycerin USP 99.7% (Vegetable Origin)',
          casNumber: first.rfq?.chemical?.casNumber || '56-81-5',
        });
      })
      .catch(() => {
        // Keep fallback order details cleanly
      });
    return () => {
      active = false;
    };
  }, []);

  const handlePrintDocument = (docLabel: string) => {
    showToast(`Preparing ${docLabel} print/PDF view...`, 'success', docLabel);
    if (typeof window !== 'undefined') {
      setTimeout(() => window.print(), 150);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left (7 Cols): Tax Invoice Breakdown */}
      <section className="lg:col-span-7 bg-surface border border-outline rounded-lg p-6 space-y-5 print-invoice">
        <div className="flex items-center justify-between border-b border-outline pb-3">
          <div>
            <span className="text-[10px] font-mono uppercase text-secondary font-bold">
              Commercial Settlement Record
            </span>
            <h2 className="text-base font-bold text-primary">
              GST Tax Invoice Summary
            </h2>
          </div>
          <span className="font-mono text-xs bg-surface-container px-2.5 py-1 rounded text-primary font-bold">
            INV-ASC-2026-8841
          </span>
        </div>

        {/* Corporate GST Tax Entities */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pb-3 border-b border-outline">
          <div className="space-y-1">
            <span className="text-secondary font-bold uppercase tracking-wider text-[10px] block">
              Supplier (Consignor)
            </span>
            <span className="font-bold text-primary block text-sm">
              {activeOrder.supplierName}
            </span>
            <span className="font-mono text-secondary block">
              GSTIN: 24AAACA4129B1Z8 (State 24 - Gujarat)
            </span>
            <span className="text-secondary block">
              Plot 42, GIDC Industrial Estate, Bharuch 392015
            </span>
          </div>

          <div className="space-y-1">
            <span className="text-secondary font-bold uppercase tracking-wider text-[10px] block">
              Buyer (Consignee)
            </span>
            <span className="font-bold text-primary block text-sm">
              Bharat Formulations Pvt. Ltd.
            </span>
            <span className="font-mono text-secondary block">
              GSTIN: 27AAACB8492K1Z3 (State 27 - Maharashtra)
            </span>
            <span className="text-secondary block">
              Plot E-18, MIDC Tarapur, Palghar 401506
            </span>
          </div>
        </div>

        {/* Line Items Table */}
        <div className="space-y-2.5 text-xs">
          <div className="flex justify-between py-1 border-b border-outline/40">
            <div>
              <span className="font-bold text-primary block">
                {activeOrder.chemicalName}
              </span>
              <span className="text-[11px] text-secondary font-mono">
                CAS {activeOrder.casNumber} • HSN 29054500 • {activeOrder.orderNumber}
              </span>
            </div>
            <span className="font-mono font-bold text-primary text-sm">
              ₹4,60,000.00
            </span>
          </div>

          <div className="flex justify-between py-1 border-b border-outline/40">
            <div>
              <span className="font-medium text-primary block">
                Chemical Freight &amp; Tanker Insurance
              </span>
              <span className="text-[11px] text-secondary">
                CIF Delivery to Tarapur MIDC (Included in agreed bid)
              </span>
            </div>
            <span className="font-mono text-emerald-700 font-bold">
              ₹0.00 (CIF Included)
            </span>
          </div>

          <div className="flex justify-between py-1 border-b border-outline/40 text-secondary">
            <div>
              <span className="block font-medium">Inter-State Integrated GST (IGST @ 18%)</span>
              <span className="text-[10px] text-slate-400">
                Supply: Gujarat (24) → Maharashtra (27)
              </span>
            </div>
            <span className="font-mono font-bold text-primary">
              ₹82,800.00
            </span>
          </div>

          {/* Grand Total */}
          <div className="flex justify-between items-center pt-3 border-t-2 border-primary text-sm font-black text-primary">
            <div>
              <span className="block">Total Landed Invoice Amount</span>
              <span className="text-[11px] text-secondary font-normal">
                Payment Terms: 30 Days Net • Due on 27-Dec-2026
              </span>
            </div>
            <span className="font-mono text-xl text-primary font-black">
              ₹{activeOrder.totalAmount.toLocaleString('en-IN')}.00
            </span>
          </div>
        </div>

        {/* Download Actions */}
        <div className="pt-3 border-t border-outline flex flex-wrap gap-2 no-print">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handlePrintDocument('Tax Invoice INV-ASC-2026-8841')}
            className="text-xs font-bold inline-flex items-center gap-1.5"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print / Save Tax Invoice PDF</span>
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handlePrintDocument('Purchase Order PO-2026-4812')}
            className="text-xs font-bold inline-flex items-center gap-1.5"
          >
            <ClipboardList className="w-3.5 h-3.5" />
            <span>Download Purchase Order (PO)</span>
          </Button>
        </div>
      </section>

      {/* Right (5 Cols): Carrier & Vehicle Telemetry */}
      <aside className="lg:col-span-5 bg-surface border border-outline rounded-lg p-6 space-y-4 no-print">
        <div className="flex items-center justify-between border-b border-outline pb-3">
          <h2 className="text-base font-bold text-primary uppercase font-mono tracking-wider">
            Carrier &amp; Fleet Logistics
          </h2>
          <span className="text-[11px] bg-emerald-50 text-emerald-800 border border-emerald-300 px-2 py-0.5 rounded font-mono font-bold">
            e-Way Verified
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="p-3 bg-surface-container-low rounded border border-outline">
            <span className="text-secondary text-[10px] font-bold uppercase block">
              Logistics Fleet
            </span>
            <span className="font-bold text-primary mt-0.5 block">
              V-Trans Chemical Logistics
            </span>
            <span className="text-[10px] text-slate-400">Hazmat Certified</span>
          </div>

          <div className="p-3 bg-surface-container-low rounded border border-outline">
            <span className="text-secondary text-[10px] font-bold uppercase block">
              Transport Vehicle No.
            </span>
            <span className="font-mono font-bold text-primary mt-0.5 block">
              GJ-16-AV-4920
            </span>
            <span className="text-[10px] text-slate-400">GPS Tracker Active</span>
          </div>

          <div className="p-3 bg-surface-container-low rounded border border-outline">
            <span className="text-secondary text-[10px] font-bold uppercase block">
              e-Way Bill Reference
            </span>
            <span className="font-mono font-bold text-primary mt-0.5 block">
              2819 4401 9921
            </span>
            <span className="text-[10px] text-emerald-700">Valid till 02-Dec</span>
          </div>

          <div className="p-3 bg-surface-container-low rounded border border-outline">
            <span className="text-secondary text-[10px] font-bold uppercase block">
              Consignment Packaging
            </span>
            <span className="font-bold text-primary mt-0.5 block">
              20 × 200L HDPE Drums
            </span>
            <span className="text-[10px] text-slate-400">Tare WT: 4,420 KG</span>
          </div>
        </div>

        {/* Driver Contact & Emergency Response Info */}
        <div className="p-3 bg-slate-900 text-white rounded text-xs space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] text-accent font-mono font-bold">Driver on Duty:</span>
            <span className="font-mono">Mohammad Aslam</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[11px] text-slate-400 font-mono">Emergency TREMCARD:</span>
            <span className="font-mono text-emerald-400">TC-2026-GLYC-09</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[11px] text-slate-400 font-mono">24/7 Logistics Desk:</span>
            <span className="font-mono text-white">+91 22 6820 4400</span>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default InvoiceSummary;
