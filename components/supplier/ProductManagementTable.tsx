'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Badge from '@/components/ui/Badge';
import { sampleChemicals, ChemicalProduct } from '@/lib/mock-data';
import { showToast } from '@/components/ui/Toast';

export const ProductManagementTable: React.FC = () => {
  const [chemicals, setChemicals] = useState<ChemicalProduct[]>(sampleChemicals);
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = chemicals.filter(
    (c) =>
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.casNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Inventory KPI Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-surface border border-outline rounded-lg p-5">
          <span className="text-secondary text-xs uppercase font-mono font-bold">Total Products Listed</span>
          <p className="text-2xl font-black text-primary mt-1 font-mono">{chemicals.length}</p>
          <span className="text-[11px] text-emerald-700 font-medium">All active in marketplace</span>
        </div>
        <div className="bg-surface border border-outline rounded-lg p-5">
          <span className="text-secondary text-xs uppercase font-mono font-bold">Total Available Stock</span>
          <p className="text-2xl font-black text-primary mt-1 font-mono">263,000 kg</p>
          <span className="text-[11px] text-secondary font-medium">Across 4 industrial warehouses</span>
        </div>
        <div className="bg-surface border border-outline rounded-lg p-5">
          <span className="text-secondary text-xs uppercase font-mono font-bold">Active Buyer Inquiries</span>
          <p className="text-2xl font-black text-primary mt-1 font-mono">14 RFQs</p>
          <span className="text-[11px] text-accent-subtle font-semibold text-primary">6 awaiting quotation</span>
        </div>
        <div className="bg-surface border border-outline rounded-lg p-5">
          <span className="text-secondary text-xs uppercase font-mono font-bold">Statutory Compliance</span>
          <p className="text-2xl font-black text-emerald-700 mt-1 font-mono">100%</p>
          <span className="text-[11px] text-emerald-700 font-medium">All SDS &amp; CoAs audited</span>
        </div>
      </div>

      {/* Main Inventory Table Card */}
      <section className="bg-surface border border-outline rounded-lg overflow-hidden">
        <div className="p-5 border-b border-outline flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-sm font-bold text-primary uppercase font-mono tracking-wider">
              Product Catalog &amp; Plant Inventory
            </h2>
            <p className="text-xs text-secondary mt-0.5">
              Live marketplace listings managed by Gujarat Oleo Chemicals Ltd. (Dahej Plant).
            </p>
          </div>

          <div className="flex items-center gap-3">
            <input
              type="text"
              placeholder="Filter listed chemicals..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="text-xs border border-outline rounded px-3 py-1.5 outline-none focus:border-primary w-48 sm:w-60"
            />
            <Link
              href="/supplier/chemicals/new"
              className="inline-flex items-center gap-1.5 bg-accent text-primary text-xs uppercase font-extrabold px-3.5 py-2 rounded hover:bg-[#b5e227] transition-all shrink-0"
            >
              <span>+ Add Chemical</span>
            </Link>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-surface-container border-b border-outline">
              <tr>
                <th className="px-4 py-3 font-bold text-secondary uppercase font-mono">Chemical Trade Name</th>
                <th className="px-4 py-3 font-bold text-secondary uppercase font-mono">CAS Number</th>
                <th className="px-4 py-3 font-bold text-secondary uppercase font-mono">Grade &amp; Purity</th>
                <th className="px-4 py-3 font-bold text-secondary uppercase font-mono">Stock Quantity</th>
                <th className="px-4 py-3 font-bold text-secondary uppercase font-mono">Indicative Price</th>
                <th className="px-4 py-3 font-bold text-secondary uppercase font-mono">Compliance Docs</th>
                <th className="px-4 py-3 font-bold text-secondary uppercase font-mono text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline">
              {filtered.map((chem) => (
                <tr key={chem.id} className="hover:bg-surface-container-low transition-colors">
                  <td className="px-4 py-3.5 font-bold text-primary">
                    <Link href={`/chemicals/${chem.id}`} className="hover:text-accent">
                      {chem.name}
                    </Link>
                    <span className="text-[11px] text-secondary font-mono block italic">
                      {chem.category} Sector
                    </span>
                  </td>
                  <td className="px-4 py-3.5 font-mono font-bold text-primary">
                    {chem.casNumber}
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="font-semibold text-primary block">{chem.grade}</span>
                    <span className="text-[11px] font-mono text-emerald-700 font-bold">{chem.purity}% min</span>
                  </td>
                  <td className="px-4 py-3.5 font-mono font-bold text-primary">
                    {chem.stockQty.toLocaleString()} {chem.moqUnit}
                  </td>
                  <td className="px-4 py-3.5 font-mono font-bold text-primary">
                    ₹{chem.indicativePrice}/{chem.moqUnit}
                  </td>
                  <td className="px-4 py-3.5 space-x-1">
                    <span className="bg-emerald-50 text-emerald-800 border border-emerald-300 text-[10px] px-1.5 py-0.5 rounded font-mono font-bold">
                      SDS ✓
                    </span>
                    <span className="bg-emerald-50 text-emerald-800 border border-emerald-300 text-[10px] px-1.5 py-0.5 rounded font-mono font-bold">
                      CoA ✓
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-right space-x-2">
                    <Link
                      href={`/chemicals/${chem.id}`}
                      className="text-xs font-bold text-primary hover:text-accent underline"
                    >
                      View
                    </Link>
                    <button
                      onClick={() => showToast(`Opening inventory editor for ${chem.name}...`, 'info', 'Inventory')}
                      className="text-xs text-secondary hover:text-primary"
                    >
                      Update
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default ProductManagementTable;
