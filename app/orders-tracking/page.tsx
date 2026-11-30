import React from 'react';
import Link from 'next/link';
import ShipmentTimeline from '@/components/procurement/ShipmentTimeline';
import InvoiceSummary from '@/components/procurement/InvoiceSummary';

export default function OrdersTrackingPage() {
  return (
    <div className="bg-surface-container-low min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Navigation Breadcrumb */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-secondary font-medium">
            <Link href="/" className="hover:text-primary">ChemNex</Link>
            <span>/</span>
            <Link href="/buyer/dashboard" className="hover:text-primary">Buyer Portal</Link>
            <span>/</span>
            <Link href="/quotations" className="hover:text-primary">Quotations</Link>
            <span>/</span>
            <span className="text-primary font-bold">PO-2026-4812 Fulfillment</span>
          </div>

          <div className="flex items-center gap-2 self-start">
            <span className="font-mono text-xs bg-surface border border-outline px-2.5 py-1 rounded text-primary font-bold">
              PO-2026-4812
            </span>
            <span className="text-xs bg-emerald-50 text-emerald-800 border border-emerald-300 px-3 py-1 rounded font-bold font-mono">
              In Transit • NH-48 Surat (ETA 4 hrs)
            </span>
          </div>
        </div>

        {/* 4-Stage Shipment Progress Timeline */}
        <ShipmentTimeline />

        {/* Commercial Tax Invoice & Logistics Details */}
        <InvoiceSummary />
      </div>
    </div>
  );
}
