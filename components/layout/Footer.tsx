import React from 'react';
import Link from 'next/link';
import ChemNexLogo from '@/components/ui/ChemNexLogo';
import SystemHealthBadge from '@/components/layout/SystemHealthBadge';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-primary text-white border-t border-white/10 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          {/* Brand info */}
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="inline-block">
              <ChemNexLogo variant="dark" size="md" subtitle="B2B Chemical Exchange" />
            </Link>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Connecting Chemistry. Powering Industry. India&apos;s premier enterprise chemical trading platform connecting verified manufacturers and industrial procurement teams.
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              ISO 9001:2015 &amp; Responsible Care Compliant
            </div>
          </div>

          {/* Sourcing & Categories */}
          <div>
            <h4 className="text-xs uppercase font-bold tracking-wider text-slate-300 mb-4 font-mono">
              Chemical Sectors
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link href="/marketplace?category=Pharma" className="hover:text-accent">Pharmaceutical Grade</Link></li>
              <li><Link href="/marketplace?category=Cosmetics" className="hover:text-accent">Cosmetics &amp; Personal Care</Link></li>
              <li><Link href="/marketplace?category=Paints" className="hover:text-accent">Paints &amp; Coatings</Link></li>
              <li><Link href="/marketplace?category=Food" className="hover:text-accent">Food &amp; Nutrition</Link></li>
              <li><Link href="/marketplace?category=Textiles" className="hover:text-accent">Textile Processing</Link></li>
            </ul>
          </div>

          {/* Compliance & Regulatory */}
          <div>
            <h4 className="text-xs uppercase font-bold tracking-wider text-slate-300 mb-4 font-mono">
              Compliance &amp; Legal
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link href="/compliance-review" className="hover:text-accent">Statutory KYC Rules</Link></li>
              <li><Link href="/compliance-review" className="hover:text-accent">Poisons Act Verification</Link></li>
              <li><Link href="/compliance-review" className="hover:text-accent">Safety Data Sheets (SDS)</Link></li>
              <li><Link href="/admin/verifications" prefetch={false} className="hover:text-accent">GSTIN &amp; PAN Audit</Link></li>
              <li><Link href="/about" className="hover:text-accent">About ChemNex &amp; Terms</Link></li>
            </ul>
          </div>

          {/* Portals */}
          <div>
            <h4 className="text-xs uppercase font-bold tracking-wider text-slate-300 mb-4 font-mono">
              Enterprise Portals
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link href="/buyer/dashboard" prefetch={false} className="hover:text-accent">Buyer Dashboard</Link></li>
              <li><Link href="/supplier/dashboard" prefetch={false} className="hover:text-accent">Supplier Portal</Link></li>
              <li><Link href="/admin/dashboard" prefetch={false} className="hover:text-accent">Compliance Officer</Link></li>
              <li><Link href="/register?role=supplier" className="hover:text-accent">Supplier Onboarding</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright & live health badge */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} ChemNex Technologies Pvt. Ltd. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-3">
            <SystemHealthBadge />
            <p className="font-mono text-[11px]">Cloud-Native Architecture • VIT CC Course Project</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
