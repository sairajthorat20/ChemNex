'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  FileSpreadsheet,
  Scale,
  Truck,
  FolderLock,
  FlaskConical,
  ShieldCheck,
  PlusCircle,
} from 'lucide-react';

interface PortalNavItem {
  href: string;
  label: string;
  icon: React.ReactNode;
}

const PORTAL_NAV: Record<'BUYER' | 'SUPPLIER' | 'ADMIN', PortalNavItem[]> = {
  BUYER: [
    { href: '/buyer/dashboard', label: 'Overview', icon: <LayoutDashboard className="w-3.5 h-3.5" /> },
    { href: '/buyer/rfqs', label: 'New RFQ', icon: <PlusCircle className="w-3.5 h-3.5" /> },
    { href: '/quotations', label: 'Compare Quotes', icon: <Scale className="w-3.5 h-3.5" /> },
    { href: '/orders-tracking', label: 'Orders & Tracking', icon: <Truck className="w-3.5 h-3.5" /> },
    { href: '/company/documents', label: 'KYC Vault', icon: <FolderLock className="w-3.5 h-3.5" /> },
  ],
  SUPPLIER: [
    { href: '/supplier/dashboard', label: 'Overview', icon: <LayoutDashboard className="w-3.5 h-3.5" /> },
    { href: '/supplier/chemicals', label: 'Plant Inventory', icon: <FlaskConical className="w-3.5 h-3.5" /> },
    { href: '/supplier/chemicals/new', label: 'Add Listing', icon: <PlusCircle className="w-3.5 h-3.5" /> },
    { href: '/quotations', label: 'Active Tenders', icon: <FileSpreadsheet className="w-3.5 h-3.5" /> },
    { href: '/orders-tracking', label: 'Dispatches', icon: <Truck className="w-3.5 h-3.5" /> },
  ],
  ADMIN: [
    { href: '/admin/dashboard', label: 'Oversight', icon: <LayoutDashboard className="w-3.5 h-3.5" /> },
    { href: '/admin/verifications', label: 'KYC Queue', icon: <FolderLock className="w-3.5 h-3.5" /> },
    { href: '/compliance-review', label: 'Eligibility Rules', icon: <ShieldCheck className="w-3.5 h-3.5" /> },
    { href: '/orders-tracking', label: 'Audit Dispatches', icon: <Truck className="w-3.5 h-3.5" /> },
  ],
};

export const PortalNavBar: React.FC<{ role: 'BUYER' | 'SUPPLIER' | 'ADMIN' }> = ({ role }) => {
  const pathname = usePathname();
  const items = PORTAL_NAV[role];

  return (
    <nav
      aria-label={`${role} Portal Navigation`}
      className="bg-surface border border-outline rounded-lg p-1.5 flex items-center gap-1 overflow-x-auto"
    >
      {items.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-semibold whitespace-nowrap transition-colors ${
              isActive
                ? 'bg-primary text-accent font-bold shadow-xs'
                : 'text-secondary hover:bg-surface-container-low hover:text-primary'
            }`}
          >
            {item.icon}
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
};

export default PortalNavBar;
