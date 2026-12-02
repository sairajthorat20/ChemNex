'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Badge from '@/components/ui/Badge';
import { ComplianceBreakdownChart } from '@/components/dashboard/AnalyticsCharts';

interface ComplianceActivity {
  id: string;
  companyName: string;
  gstin: string;
  documentRule: string;
  category: 'PESO' | 'PCB' | 'NCB' | 'GSTIN' | 'ISO';
  status: 'Verified' | 'Pending' | 'Rejected' | 'Expired';
  timestamp: string;
  auditor: string;
}

const mockActivities: ComplianceActivity[] = [
  {
    id: 'ACT-901',
    companyName: 'Deccan Petrochem Solvents Pvt. Ltd.',
    gstin: '27AABCD1928L1Z9',
    documentRule: 'PESO Explosive & Solvent Storage Licence (Form XI)',
    category: 'PESO',
    status: 'Pending',
    timestamp: '12 mins ago',
    auditor: 'Pending Review',
  },
  {
    id: 'ACT-902',
    companyName: 'Kaveri Agro-Chemicals Ltd.',
    gstin: '33AAACK7741M1Z2',
    documentRule: 'State PCB Hazardous Waste Consent (Air & Water Act)',
    category: 'PCB',
    status: 'Expired',
    timestamp: '1 hour ago',
    auditor: 'Automated Rule Engine',
  },
  {
    id: 'ACT-903',
    companyName: 'Vapi Fine Organics LLP',
    gstin: '24AABFV3920P1Z4',
    documentRule: 'ISO 9001:2015 & GSTIN Verification',
    category: 'ISO',
    status: 'Verified',
    timestamp: '3 hours ago',
    auditor: 'Meera Deshmukh (L3)',
  },
  {
    id: 'ACT-904',
    companyName: 'Shreeji Dye-Chem Traders',
    gstin: '24AABCS9102R1Z1',
    documentRule: 'NCB Precursor End-User Declaration (Controlled Schedule B)',
    category: 'NCB',
    status: 'Rejected',
    timestamp: '5 hours ago',
    auditor: 'Meera Deshmukh (L3)',
  },
  {
    id: 'ACT-905',
    companyName: 'Gujarat Alkali & Chemicals Ltd',
    gstin: '24AAACG1234F1Z5',
    documentRule: 'Petroleum & Explosives Safety Org (PESO Class A)',
    category: 'PESO',
    status: 'Verified',
    timestamp: '8 hours ago',
    auditor: 'Meera Deshmukh (L3)',
  },
];

interface RestrictedTransaction {
  id: string;
  buyer: string;
  chemical: string;
  cas: string;
  quantity: string;
  ruleTrigger: string;
  eudStatus: 'Submitted' | 'Verified' | 'Pending EUD' | 'Flagged';
  actionNeeded: string;
}

const restrictedTransactions: RestrictedTransaction[] = [
  {
    id: 'TX-REST-101',
    buyer: 'Synthetix Laboratories Pune',
    chemical: 'Potassium Cyanide 98%',
    cas: '151-50-8',
    quantity: '500 KG',
    ruleTrigger: 'Poisons Act 1919 (Schedule I Poison)',
    eudStatus: 'Flagged',
    actionNeeded: 'Police Commissioner Permit missing',
  },
  {
    id: 'TX-REST-102',
    buyer: 'AeroTech Defense Propellants',
    chemical: 'Nitric Acid 68% Fuming',
    cas: '7697-37-2',
    quantity: '12,000 L',
    ruleTrigger: 'Explosives Precursor Rule 2008',
    eudStatus: 'Submitted',
    actionNeeded: 'Verify PESO Endorsement Form 4',
  },
  {
    id: 'TX-REST-103',
    buyer: 'Deccan Electro-plating Works',
    chemical: 'Hydrogen Peroxide 50%',
    cas: '7722-84-1',
    quantity: '4,500 KG',
    ruleTrigger: 'Dual-Use Oxidizer Schedule',
    eudStatus: 'Verified',
    actionNeeded: 'Ready for Gate-pass Clearance',
  },
  {
    id: 'TX-REST-104',
    buyer: 'BioPure Pharma Solvents Ltd',
    chemical: 'Acetic Anhydride 99.5%',
    cas: '108-24-7',
    quantity: '8,000 L',
    ruleTrigger: 'NCB NDPS Precursor Regulation',
    eudStatus: 'Pending EUD',
    actionNeeded: 'Awaiting Buyer Statutory Declaration',
  },
];

export const AdminDashboardView: React.FC = () => {
  const [filterCategory, setFilterCategory] = useState<string>('ALL');

  const filteredActivities = filterCategory === 'ALL'
    ? mockActivities
    : mockActivities.filter(a => a.category === filterCategory);

  return (
    <div className="space-y-6">
      {/* Officer Header & Status Banner */}
      <section className="bg-surface border border-outline rounded-lg p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-xl sm:text-2xl font-black text-primary tracking-tight">
              Admin & Regulatory Compliance Oversight
            </h1>
            <Badge variant="verified">Live Monitor</Badge>
          </div>
          <p className="text-xs text-secondary mt-1">
            Logged in as <strong className="text-primary font-bold">Meera Deshmukh (L3 Senior Auditor)</strong> • Central Regulatory Compliance Cell
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/admin/verifications"
            className="inline-flex items-center gap-2 bg-primary text-white hover:bg-slate-800 px-4 py-2 rounded text-xs font-bold transition shadow-sm"
          >
            <span>Review Pending Queue (12)</span>
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
          </Link>
          <Link
            href="/compliance-review"
            className="inline-flex items-center gap-2 bg-surface border border-outline text-primary hover:bg-slate-100 px-4 py-2 rounded text-xs font-bold transition"
          >
            <span>Audit Rule Engine</span>
          </Link>
        </div>
      </section>

      {/* 6 Key Compliance & Platform KPIs */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-surface border border-outline rounded-lg p-5">
          <div className="flex items-center justify-between">
            <span className="text-secondary text-xs uppercase font-mono font-bold">Total Registered Companies</span>
            <span className="text-xs bg-slate-100 px-2 py-0.5 rounded text-secondary font-mono">B2B Portal</span>
          </div>
          <p className="text-3xl font-black text-primary mt-2 font-mono">1,482</p>
          <span className="text-[11px] text-secondary">1,062 Verified Buyers • 420 Suppliers</span>
        </div>

        <div className="bg-surface border border-outline rounded-lg p-5">
          <div className="flex items-center justify-between">
            <span className="text-secondary text-xs uppercase font-mono font-bold">Verified Suppliers</span>
            <span className="text-xs bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-mono font-bold">Active</span>
          </div>
          <p className="text-3xl font-black text-emerald-700 mt-2 font-mono">394</p>
          <span className="text-[11px] text-emerald-700 font-medium">93.8% KYC & audit pass rate</span>
        </div>

        <div className="bg-surface border border-outline rounded-lg p-5">
          <div className="flex items-center justify-between">
            <span className="text-secondary text-xs uppercase font-mono font-bold">Pending Company Approvals</span>
            <span className="text-xs bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-mono font-bold">Urgent</span>
          </div>
          <p className="text-3xl font-black text-amber-600 mt-2 font-mono">12</p>
          <Link href="/admin/verifications" className="text-[11px] text-amber-700 underline font-bold">
            SLA &lt; 24h • Open verification queue →
          </Link>
        </div>

        <div className="bg-surface border border-outline rounded-lg p-5">
          <div className="flex items-center justify-between">
            <span className="text-secondary text-xs uppercase font-mono font-bold">Pending Document Reviews</span>
            <span className="text-xs bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-mono font-bold">Queue</span>
          </div>
          <p className="text-3xl font-black text-amber-600 mt-2 font-mono">29</p>
          <span className="text-[11px] text-secondary">PESO, FSSAI, State PCB hazardous filings</span>
        </div>

        <div className="bg-surface border border-outline rounded-lg p-5">
          <div className="flex items-center justify-between">
            <span className="text-secondary text-xs uppercase font-mono font-bold">Restricted Transactions</span>
            <span className="text-xs bg-rose-100 text-rose-800 px-2 py-0.5 rounded font-mono font-bold">Hold</span>
          </div>
          <p className="text-3xl font-black text-rose-700 mt-2 font-mono">4</p>
          <span className="text-[11px] text-rose-700 font-medium">Held for precursor & End-User clearance</span>
        </div>

        <div className="bg-surface border border-outline rounded-lg p-5">
          <div className="flex items-center justify-between">
            <span className="text-secondary text-xs uppercase font-mono font-bold">Expiring Licences (30d)</span>
            <span className="text-xs bg-slate-100 text-secondary px-2 py-0.5 rounded font-mono">Alerts</span>
          </div>
          <p className="text-3xl font-black text-primary mt-2 font-mono">17</p>
          <span className="text-[11px] text-secondary">Automated renewal notifications dispatched</span>
        </div>
      </section>

      {/* Statutory Compliance Analytics */}
      <ComplianceBreakdownChart />

      {/* Restricted Precursor Transactions Quarantine Table */}
      <section className="bg-surface border border-outline rounded-lg overflow-hidden">
        <div className="p-5 border-b border-outline flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-bold text-sm text-primary uppercase tracking-wider font-mono">
                Controlled Precursor Transactions (Quarantine & Review)
              </h2>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-100 text-rose-800 border border-rose-300">
                Statutory Hold (4)
              </span>
            </div>
            <p className="text-xs text-secondary mt-0.5">
              High-consequence chemicals (Poisons Act 1919, Explosives Act, NCB Schedule B) flagged by automated rule engine.
            </p>
          </div>
          <Link
            href="/compliance-review"
            className="text-xs text-primary font-bold hover:underline self-start sm:self-auto"
          >
            Open Compliance Rule Matrix →
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-slate-100 border-b border-outline text-secondary font-mono">
              <tr>
                <th className="px-4 py-3">Tx Ref</th>
                <th className="px-4 py-3">Buyer Enterprise</th>
                <th className="px-4 py-3">Chemical / CAS</th>
                <th className="px-4 py-3">Quantity</th>
                <th className="px-4 py-3">Statutory Rule Trigger</th>
                <th className="px-4 py-3">EUD Status</th>
                <th className="px-4 py-3">Required Action</th>
                <th className="px-4 py-3 text-right">Clearance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline">
              {restrictedTransactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-mono font-bold text-primary">{tx.id}</td>
                  <td className="px-4 py-3 font-medium text-slate-800">{tx.buyer}</td>
                  <td className="px-4 py-3">
                    <div className="font-bold text-primary">{tx.chemical}</div>
                    <div className="font-mono text-[11px] text-secondary">CAS: {tx.cas}</div>
                  </td>
                  <td className="px-4 py-3 font-mono font-medium">{tx.quantity}</td>
                  <td className="px-4 py-3 text-slate-700">{tx.ruleTrigger}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                        tx.eudStatus === 'Verified'
                          ? 'bg-emerald-100 text-emerald-800'
                          : tx.eudStatus === 'Submitted'
                          ? 'bg-blue-100 text-blue-800'
                          : tx.eudStatus === 'Pending EUD'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      {tx.eudStatus}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-secondary font-medium">{tx.actionNeeded}</td>
                  <td className="px-4 py-3 text-right">
                    <Link
                      href="/compliance-review"
                      className="px-2.5 py-1 bg-primary text-white hover:bg-slate-800 text-[11px] font-bold rounded inline-block transition"
                    >
                      Audit
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Recent Compliance & Verification Activity */}
      <section className="bg-surface border border-outline rounded-lg overflow-hidden">
        <div className="p-5 border-b border-outline flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-bold text-sm text-primary uppercase tracking-wider font-mono">
              Live Compliance & Corporate Verification Activity
            </h2>
            <p className="text-xs text-secondary mt-0.5">
              Audits processed by Central Compliance Desk and Automated Regex Verification Engine
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-secondary font-mono">Filter Category:</span>
            {['ALL', 'PESO', 'PCB', 'NCB', 'ISO'].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`px-2.5 py-1 text-xs rounded font-mono font-bold transition ${
                  filterCategory === cat
                    ? 'bg-primary text-white'
                    : 'bg-slate-100 text-secondary hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-slate-100 border-b border-outline text-secondary font-mono">
              <tr>
                <th className="px-4 py-3">Organization Name</th>
                <th className="px-4 py-3">GSTIN</th>
                <th className="px-4 py-3">Document / Regulatory Rule</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Last Action</th>
                <th className="px-4 py-3">Auditor</th>
                <th className="px-4 py-3 text-right">Review</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline">
              {filteredActivities.map((act) => (
                <tr key={act.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-bold text-primary">{act.companyName}</td>
                  <td className="px-4 py-3 font-mono text-[11px] text-slate-700">{act.gstin}</td>
                  <td className="px-4 py-3 text-slate-800">
                    <span className="font-medium">{act.documentRule}</span>
                    <span className="ml-2 px-1.5 py-0.5 bg-slate-100 text-slate-600 rounded text-[10px] font-mono">
                      {act.category}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <Badge
                      variant={
                        act.status === 'Verified'
                          ? 'verified'
                          : act.status === 'Pending'
                          ? 'pending'
                          : 'restricted'
                      }
                    >
                      {act.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-secondary font-mono text-[11px]">{act.timestamp}</td>
                  <td className="px-4 py-3 text-slate-700 font-medium">{act.auditor}</td>
                  <td className="px-4 py-3 text-right">
                    <Link
                      href="/admin/verifications"
                      className="text-primary hover:underline font-bold text-xs"
                    >
                      Inspect →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Cloud-native Audit Trail & Security Stream */}
      <section className="bg-surface border border-outline rounded-lg p-5">
        <div className="flex items-center justify-between pb-3 border-b border-outline">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
            <h3 className="font-bold text-xs uppercase tracking-wider text-primary font-mono">
              Immutable CloudWatch & PostgreSQL Audit Trail Stream
            </h3>
          </div>
          <span className="text-[11px] font-mono text-secondary">AWS CloudWatch Logs • eu-north-1 / ap-south-1</span>
        </div>
        <div className="mt-4 space-y-2.5 font-mono text-xs">
          <div className="p-2.5 bg-slate-50 border border-slate-200 rounded flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <div className="flex items-center gap-2">
              <span className="text-emerald-700 font-bold">[AUDIT_OK]</span>
              <span className="text-slate-800">PESO Licence (Form XI) approved for Aarti Specialty Chemicals</span>
            </div>
            <span className="text-secondary text-[11px]">2026-11-30 18:24:10 UTC • User: meera.deshmukh</span>
          </div>

          <div className="p-2.5 bg-slate-50 border border-slate-200 rounded flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <div className="flex items-center gap-2">
              <span className="text-rose-700 font-bold">[GATE_HOLD]</span>
              <span className="text-slate-800">Quarantine hold placed on Potassium Cyanide PO-9812 (Missing EUD)</span>
            </div>
            <span className="text-secondary text-[11px]">2026-11-30 17:58:02 UTC • RuleEngine: v2.4</span>
          </div>

          <div className="p-2.5 bg-slate-50 border border-slate-200 rounded flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <div className="flex items-center gap-2">
              <span className="text-amber-700 font-bold">[ALERT_DISPATCH]</span>
              <span className="text-slate-800">Expiring PCB Hazardous Consent notification dispatched to Kaveri Agro</span>
            </div>
            <span className="text-secondary text-[11px]">2026-11-30 16:30:19 UTC • CronWorker: batch-3</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AdminDashboardView;

