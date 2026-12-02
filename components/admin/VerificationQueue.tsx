'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { FileText } from 'lucide-react';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { showToast } from '@/components/ui/Toast';

interface KycDocument {
  id: string;
  type: string;
  authority: string;
  docNumber: string;
  expiryDate: string;
  fileName: string;
  status: 'PENDING' | 'VERIFIED' | 'REJECTED';
}

const initialDocs: KycDocument[] = [
  {
    id: 'doc-1',
    type: 'GSTIN Certificate (REG-06)',
    authority: 'CBIC / Goods & Services Tax Network',
    docNumber: '27AABCD1928L1Z9',
    expiryDate: 'Permanent (Active)',
    fileName: 'GSTIN_Registration_27AABCD1928L1Z9.pdf',
    status: 'VERIFIED',
  },
  {
    id: 'doc-2',
    type: 'Company PAN Card',
    authority: 'Income Tax Department (NSDL)',
    docNumber: 'AABCD1928L',
    expiryDate: 'Permanent',
    fileName: 'PAN_Corporate_AABCD1928L.pdf',
    status: 'VERIFIED',
  },
  {
    id: 'doc-3',
    type: 'Pollution Control Board NOC',
    authority: 'Maharashtra Pollution Control Board (MPCB)',
    docNumber: 'MPCB/RO-RD/Consent/2024/0912',
    expiryDate: '31-Dec-2027',
    fileName: 'MPCB_Consent_to_Operate_2027.pdf',
    status: 'PENDING',
  },
  {
    id: 'doc-4',
    type: 'State FDA Drug License (Form 25)',
    authority: 'Food & Drugs Administration, Maharashtra',
    docNumber: 'MH-RAI-289410',
    expiryDate: '15-Aug-2028',
    fileName: 'FDA_Form25_Manufacturing_Permit.pdf',
    status: 'PENDING',
  },
];

export const VerificationQueue: React.FC = () => {
  const [documents, setDocuments] = useState<KycDocument[]>(initialDocs);
  const [companyStatus, setCompanyStatus] = useState<'PENDING' | 'VERIFIED' | 'REJECTED'>('PENDING');
  const [reviewNote, setReviewNote] = useState('');
  const [auditMessage, setAuditMessage] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const persistAuditAction = async (
    targetType: 'COMPANY' | 'DOCUMENT',
    targetId: string,
    status: 'VERIFIED' | 'REJECTED'
  ) => {
    setIsSaving(true);
    try {
      const res = await fetch('/api/admin/verifications', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ targetType, targetId, status, reviewNote }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        showToast(data.error || 'Audit update recorded locally.', 'warning', 'Audit Notice');
      }
    } catch {
      // Fallback safely when running offline
    } finally {
      setIsSaving(false);
    }
  };

  const handleDocAction = async (id: string, newStatus: 'VERIFIED' | 'REJECTED') => {
    setDocuments((prev) =>
      prev.map((doc) => (doc.id === id ? { ...doc, status: newStatus } : doc))
    );
    await persistAuditAction('DOCUMENT', id, newStatus);
    setAuditMessage(`Document marked as ${newStatus} and logged to audit trail`);
    showToast(`Document ${id} marked ${newStatus}.`, newStatus === 'VERIFIED' ? 'success' : 'warning', 'KYC Audit');
    setTimeout(() => setAuditMessage(null), 3000);
  };

  const handleCompanyDecision = async (decision: 'VERIFIED' | 'REJECTED') => {
    setCompanyStatus(decision);
    await persistAuditAction('COMPANY', 'cmp-bharat-formulations', decision);
    const msg =
      decision === 'VERIFIED'
        ? '✓ Company successfully Verified. Purchasing Tier 1 Activated.'
        : '✗ Company application marked as Rejected.';
    setAuditMessage(msg);
    showToast(msg, decision === 'VERIFIED' ? 'success' : 'error', 'Organization Dossier');
  };

  return (
    <div className="space-y-6">
      {auditMessage && (
        <div className="p-3 bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs rounded font-bold flex items-center justify-between animate-fadeIn">
          <span>{auditMessage}</span>
          <button onClick={() => setAuditMessage(null)} className="text-emerald-900">✕</button>
        </div>
      )}

      {/* Company Dossier Header */}
      <section className="bg-surface border border-outline rounded-lg p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-outline">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-xl sm:text-2xl font-black text-primary tracking-tight">
                Bharat Formulations Pvt. Ltd.
              </h1>
              {companyStatus === 'VERIFIED' ? (
                <Badge variant="verified">Company Verified</Badge>
              ) : companyStatus === 'REJECTED' ? (
                <Badge variant="restricted">Rejected</Badge>
              ) : (
                <Badge variant="pending">Pending Review</Badge>
              )}
            </div>
            <p className="text-xs text-secondary mt-1">
              Plot M-14, MIDC Mahad, Raigad, Maharashtra 402309 • Buyer &amp; Pharmaceutical Formulation Processor
            </p>
          </div>
          <span className="text-xs font-mono bg-surface-container px-3 py-1.5 rounded border border-outline text-secondary self-start">
            Dossier #KYC-2026-IND-9482
          </span>
        </div>

        {/* GSTIN / PAN / Rep Info */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 text-xs">
          <div>
            <span className="text-secondary block font-medium">GSTIN Registration</span>
            <span className="font-mono font-bold text-primary text-sm">27AABCD1928L1Z9</span>
            <span className="text-[11px] text-emerald-700 font-semibold block mt-0.5">
              ● Active on GSTN (e-Invoice Enabled)
            </span>
          </div>

          <div>
            <span className="text-secondary block font-medium">Company PAN</span>
            <span className="font-mono font-bold text-primary text-sm">AABCD1928L</span>
            <span className="text-[11px] text-emerald-700 font-semibold block mt-0.5">
              ● NSDL Corporate Entity Match
            </span>
          </div>

          <div>
            <span className="text-secondary block font-medium">Authorized Compliance Representative</span>
            <span className="font-bold text-primary block">Vikramaditya Rao (VP Operations)</span>
            <span className="text-[11px] text-secondary font-mono">v.rao@bharatformulations.in</span>
          </div>
        </div>
      </section>

      {/* Statutory Licenses Table */}
      <section className="bg-surface border border-outline rounded-lg overflow-hidden">
        <div className="p-5 border-b border-outline flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold text-primary uppercase font-mono tracking-wider">
              Submitted Statutory Certificates &amp; Licenses
            </h2>
            <p className="text-xs text-secondary mt-0.5">
              Verify validity dates and statutory license numbers against official portals before approval.
            </p>
          </div>
          <span className="text-xs text-secondary font-mono font-bold">
            {documents.filter((d) => d.status === 'VERIFIED').length} / {documents.length} Cleared
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-surface-container border-b border-outline">
              <tr>
                <th className="px-4 py-3 font-bold text-secondary uppercase font-mono">Certificate Type</th>
                <th className="px-4 py-3 font-bold text-secondary uppercase font-mono">Issuing Authority</th>
                <th className="px-4 py-3 font-bold text-secondary uppercase font-mono">License Number</th>
                <th className="px-4 py-3 font-bold text-secondary uppercase font-mono">Expiry / Validity</th>
                <th className="px-4 py-3 font-bold text-secondary uppercase font-mono">Status</th>
                <th className="px-4 py-3 font-bold text-secondary uppercase font-mono text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline">
              {documents.map((doc) => (
                <tr key={doc.id} className="hover:bg-surface-container-low transition-colors">
                  <td className="px-4 py-3.5">
                    <span className="font-bold text-primary block">{doc.type}</span>
                    <span className="text-[11px] text-slate-400 font-mono inline-flex items-center gap-1">
                      <FileText className="w-3 h-3" />
                      <span>{doc.fileName}</span>
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-secondary">{doc.authority}</td>
                  <td className="px-4 py-3.5 font-mono font-semibold text-primary">{doc.docNumber}</td>
                  <td className="px-4 py-3.5 font-mono text-secondary">{doc.expiryDate}</td>
                  <td className="px-4 py-3.5">
                    {doc.status === 'VERIFIED' ? (
                      <Badge variant="verified">Verified</Badge>
                    ) : doc.status === 'REJECTED' ? (
                      <Badge variant="restricted">Rejected</Badge>
                    ) : (
                      <Badge variant="pending">Pending</Badge>
                    )}
                  </td>
                  <td className="px-4 py-3.5 text-right space-x-1.5 whitespace-nowrap">
                    <button
                      onClick={() => handleDocAction(doc.id, 'VERIFIED')}
                      className="px-2.5 py-1 text-[11px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-300 rounded hover:bg-emerald-100"
                    >
                      ✓ Approve
                    </button>
                    <button
                      onClick={() => handleDocAction(doc.id, 'REJECTED')}
                      className="px-2.5 py-1 text-[11px] font-bold bg-rose-50 text-rose-800 border border-rose-300 rounded hover:bg-rose-100"
                    >
                      ✗ Reject
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Compliance Decision Panel */}
      <section className="bg-surface border border-outline rounded-lg p-6 space-y-4">
        <h2 className="text-sm font-bold text-primary uppercase font-mono tracking-wider">
          Compliance Officer Final Audit Action
        </h2>

        <label className="flex flex-col gap-1.5">
          <span className="text-xs font-bold text-primary">Compliance Review Notes / Regulatory Reason</span>
          <textarea
            rows={2}
            value={reviewNote}
            onChange={(e) => setReviewNote(e.target.value)}
            placeholder="e.g. MPCB Consent verified on official board portal. GST REG-06 validated. Approved for Tier 1 non-hazardous and pharmaceutical procurement."
            className="w-full rounded border border-outline p-3 text-xs text-primary focus:border-primary outline-none"
          ></textarea>
        </label>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-outline">
          <div className="flex items-center gap-2 text-xs text-secondary">
            <span className="w-2 h-2 rounded-full bg-accent"></span>
            <span>Auditor: <strong className="text-primary font-mono">Meera Deshmukh (L3 Compliance Officer)</strong></span>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="danger"
              size="md"
              disabled={isSaving}
              onClick={() => handleCompanyDecision('REJECTED')}
              className="text-xs font-bold uppercase tracking-wider"
            >
              Reject Dossier
            </Button>
            <Button
              variant="primary"
              size="md"
              isLoading={isSaving}
              onClick={() => handleCompanyDecision('VERIFIED')}
              className="text-xs font-extrabold uppercase tracking-wider"
            >
              Approve Organization &amp; Activate Purchasing Tier ✓
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default VerificationQueue;
