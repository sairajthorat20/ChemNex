import React from 'react';

export const ShipmentTimeline: React.FC = () => {
  return (
    <section className="bg-surface border border-outline rounded-lg p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
        <div>
          <h2 className="text-base font-bold text-primary uppercase font-mono tracking-wider">
            Shipment Milestone Timeline
          </h2>
          <p className="text-xs text-secondary mt-0.5">
            Real-time GPS dispatch and logistics telemetry along the Gujarat — Maharashtra Industrial Corridor.
          </p>
        </div>
        <span className="text-xs font-mono font-bold bg-emerald-50 text-emerald-800 border border-emerald-300 px-3 py-1 rounded self-start">
          Carrier GPS Live: Active
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Milestone 1 */}
        <div className="border-t-4 border-accent pt-3 space-y-1">
          <span className="text-[11px] font-bold text-emerald-700 block font-mono">
            ✓ Completed • 27 Nov 2026
          </span>
          <p className="font-bold text-sm text-primary">PO Confirmed &amp; Batch CoA</p>
          <p className="text-xs text-secondary">
            Batch #ASC-2611-G9 passed spectrophotometric assay QC test.
          </p>
        </div>

        {/* Milestone 2 */}
        <div className="border-t-4 border-accent pt-3 space-y-1">
          <span className="text-[11px] font-bold text-emerald-700 block font-mono">
            ✓ Completed • 28 Nov 2026
          </span>
          <p className="font-bold text-sm text-primary">Dispatched from Bharuch Plant</p>
          <p className="text-xs text-secondary">
            20 HDPE Drums loaded. e-Way Bill #2819 4401 9921 authenticated on NIC portal.
          </p>
        </div>

        {/* Milestone 3 - Active */}
        <div className="border-t-4 border-primary pt-3 space-y-1 bg-surface-container-low p-2 rounded-b">
          <span className="text-[11px] font-bold text-primary block font-mono flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-accent animate-ping"></span>
            Active • Live On-Route
          </span>
          <p className="font-bold text-sm text-primary">In Transit via NH-48</p>
          <p className="text-xs text-secondary">
            Crossed Vapi Toll Checkpost • Estimated arrival at factory gate in 4 hours.
          </p>
        </div>

        {/* Milestone 4 - Upcoming */}
        <div className="border-t-4 border-outline pt-3 space-y-1 opacity-70">
          <span className="text-[11px] font-semibold text-secondary block font-mono">
            Scheduled • 01 Dec 2026
          </span>
          <p className="font-bold text-sm text-primary">Factory Gate Delivery</p>
          <p className="text-xs text-secondary">
            Receiving Bay 3, Tarapur MIDC. Physical inspection and seal break verification.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ShipmentTimeline;
