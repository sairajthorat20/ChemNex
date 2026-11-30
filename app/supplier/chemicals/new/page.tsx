import React from 'react';
import Link from 'next/link';
import AddChemicalWizard from '@/components/supplier/AddChemicalWizard';

export default function AddChemicalPage() {
  return (
    <div className="bg-surface-container-low min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-secondary font-medium">
            <Link href="/" className="hover:text-primary">ChemNex</Link>
            <span>/</span>
            <Link href="/supplier/chemicals" className="hover:text-primary">Supplier Portal</Link>
            <span>/</span>
            <span className="text-primary font-bold">Add Chemical Listing</span>
          </div>

          <Link
            href="/supplier/chemicals"
            className="text-xs bg-surface border border-outline px-3 py-1.5 rounded font-bold hover:bg-surface-container text-secondary"
          >
            ← Back to Inventory
          </Link>
        </div>

        <AddChemicalWizard />
      </div>
    </div>
  );
}
