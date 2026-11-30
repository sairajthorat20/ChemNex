import React from 'react';
import Link from 'next/link';
import ProductManagementTable from '@/components/supplier/ProductManagementTable';

export default function SupplierChemicalsPage() {
  return (
    <div className="bg-surface-container-low min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-secondary font-medium">
            <Link href="/" className="hover:text-primary">ChemNex</Link>
            <span>/</span>
            <Link href="/supplier/dashboard" className="hover:text-primary">Supplier Portal</Link>
            <span>/</span>
            <span className="text-primary font-bold">Chemical Inventory &amp; Catalog</span>
          </div>

          <Link
            href="/supplier/dashboard"
            className="text-xs bg-surface border border-outline px-3 py-1.5 rounded font-bold hover:bg-surface-container text-secondary"
          >
            ← Supplier Dashboard
          </Link>
        </div>

        <ProductManagementTable />
      </div>
    </div>
  );
}
