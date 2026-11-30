import React from 'react';
import Link from 'next/link';
import SupplierDashboardView from '@/components/dashboard/SupplierDashboardView';

export default function SupplierDashboardPage() {
  return (
    <div className="bg-surface-container-low min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-secondary font-medium">
            <Link href="/" className="hover:text-primary">ChemNex</Link>
            <span>/</span>
            <span className="text-primary font-bold">Supplier Operations Portal</span>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/supplier/chemicals/new"
              className="text-xs bg-accent text-primary px-3.5 py-1.5 rounded font-extrabold uppercase hover:bg-[#b5e227]"
            >
              + Add Chemical
            </Link>
            <Link
              href="/supplier/chemicals"
              className="text-xs bg-surface border border-outline px-3 py-1.5 rounded font-bold hover:bg-surface-container text-secondary"
            >
              Inventory Table
            </Link>
          </div>
        </div>

        <SupplierDashboardView />
      </div>
    </div>
  );
}
