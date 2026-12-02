import React from 'react';
import Link from 'next/link';
import AdminDashboardView from '@/components/dashboard/AdminDashboardView';
import PortalNavBar from '@/components/layout/PortalNavBar';

export default function AdminDashboardPage() {
  return (
    <div className="bg-surface-container-low min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-secondary font-medium">
            <Link href="/" className="hover:text-primary">ChemNex</Link>
            <span>/</span>
            <span className="text-primary font-bold">Admin & Compliance Oversight</span>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/admin/verifications"
              className="text-xs bg-primary text-white px-3.5 py-1.5 rounded font-bold hover:bg-slate-800 transition shadow-sm"
            >
              Document Review Queue
            </Link>
            <Link
              href="/compliance-review"
              className="text-xs bg-surface border border-outline px-3 py-1.5 rounded font-bold hover:bg-surface-container text-secondary transition"
            >
              Compliance Rules
            </Link>
          </div>
        </div>

        <PortalNavBar role="ADMIN" />

        <AdminDashboardView />
      </div>
    </div>
  );
}
