'use client';

import React, { useState } from 'react';
import { AlertTriangle, FileText } from 'lucide-react';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { showToast } from '@/components/ui/Toast';

interface DocumentRecord {
  id: string;
  name: string;
  type: string;
  docNumber: string;
  issuingAuthority: string;
  validUntil: string;
  status: 'ACTIVE' | 'EXPIRING_SOON' | 'EXPIRED';
  fileSize: string;
  fileUrl?: string;
}

const initialRecords: DocumentRecord[] = [
  {
    id: 'doc-101',
    name: 'Goods & Services Tax Registration (REG-06)',
    type: 'GSTIN Certificate',
    docNumber: '27AABCD1928L1Z9',
    issuingAuthority: 'Government of India (GSTN)',
    validUntil: 'Permanent (Active)',
    status: 'ACTIVE',
    fileSize: '1.2 MB',
  },
  {
    id: 'doc-102',
    name: 'State Pollution Control Board Consent to Operate',
    type: 'Environmental / SPCB NOC',
    docNumber: 'MPCB/RO-RD/Consent/2024/0912',
    issuingAuthority: 'Maharashtra Pollution Control Board',
    validUntil: '31-Dec-2027',
    status: 'ACTIVE',
    fileSize: '3.4 MB',
  },
  {
    id: 'doc-103',
    name: 'FDA Drug Manufacturing License (Form 25)',
    type: 'Drug License',
    docNumber: 'MH-RAI-289410',
    issuingAuthority: 'Food & Drugs Administration, Maharashtra',
    validUntil: '15-Aug-2028',
    status: 'ACTIVE',
    fileSize: '2.1 MB',
  },
  {
    id: 'doc-104',
    name: 'District Magistrate Poison Possession Permit',
    type: 'Poison License (Class A)',
    docNumber: 'DM/RAI/POISON/2023/114',
    issuingAuthority: 'Office of District Magistrate, Raigad',
    validUntil: '15-Jan-2027',
    status: 'EXPIRING_SOON',
    fileSize: '1.8 MB',
  },
];

export const DocumentVault: React.FC = () => {
  const [docs, setDocs] = useState<DocumentRecord[]>(initialRecords);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [newDocType, setNewDocType] = useState('Safety Audit Certificate');
  const [newDocNumber, setNewDocNumber] = useState('PESO/EXP/2026/8410');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      showToast('File exceeds 10 MB S3 upload limit.', 'error', 'File Too Large');
      return;
    }
    setSelectedFile(file);
  };

  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsUploading(true);

    const filename = selectedFile?.name || `${newDocType.toLowerCase().replace(/[^a-z0-9]+/g, '_')}.pdf`;
    const contentType = selectedFile?.type || 'application/pdf';

    try {
      const res = await fetch('/api/documents/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          filename,
          contentType,
          folder: 'kyc_documents',
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        showToast(data.error || 'Failed to authorize S3 upload.', 'error', 'Upload Error');
        return;
      }

      if (selectedFile && data.uploadUrl && !data.isSimulated) {
        const putRes = await fetch(data.uploadUrl, {
          method: 'PUT',
          headers: { 'Content-Type': contentType },
          body: selectedFile,
        });
        if (!putRes.ok) {
          showToast('S3 bucket upload failed.', 'error', 'S3 Upload Error');
          return;
        }
      }

      const sizeMb = selectedFile ? `${(selectedFile.size / (1024 * 1024)).toFixed(1)} MB` : '1.4 MB';
      const newDoc: DocumentRecord = {
        id: `doc-${Date.now()}`,
        name: newDocType,
        type: 'Statutory Permit',
        docNumber: newDocNumber,
        issuingAuthority: 'Petroleum & Explosives Safety Org (PESO)',
        validUntil: '30-Nov-2029',
        status: 'ACTIVE',
        fileSize: sizeMb,
        fileUrl: data.publicUrl,
      };
      setDocs([newDoc, ...docs]);
      setSelectedFile(null);
      setShowUploadModal(false);
      showToast(
        data.isSimulated
          ? `${filename} authorized & logged to vault (simulated S3 mode).`
          : `${filename} encrypted & uploaded to AWS S3 Vault.`,
        'success',
        'Document Stored'
      );
    } catch {
      showToast('Network error while uploading statutory document.', 'error', 'Network Error');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Company Profile Card */}
      <section className="bg-surface border border-outline rounded-lg p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-outline">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-xl sm:text-2xl font-black text-primary tracking-tight">
                Bharat Formulations Pvt. Ltd.
              </h1>
              <Badge variant="verified">Verified Organization</Badge>
            </div>
            <p className="text-xs text-secondary mt-1">
              Pharmaceutical &amp; Nutraceutical Formulation Plant • MIDC Mahad, Maharashtra
            </p>
          </div>
          <button
            onClick={() => setShowUploadModal(true)}
            className="inline-flex items-center gap-1.5 bg-accent text-primary text-xs uppercase font-extrabold px-4 py-2.5 rounded hover:bg-[#b5e227] transition-all shadow-sm self-start"
          >
            <span>+ Upload New License</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 text-xs">
          <div>
            <span className="text-secondary block">GSTIN</span>
            <span className="font-mono font-bold text-primary text-sm">27AABCD1928L1Z9</span>
          </div>
          <div>
            <span className="text-secondary block">Company PAN</span>
            <span className="font-mono font-bold text-primary text-sm">AABCD1928L</span>
          </div>
          <div>
            <span className="text-secondary block">Primary Liaison</span>
            <span className="font-bold text-primary">Vikramaditya Rao (VP Ops)</span>
          </div>
          <div>
            <span className="text-secondary block">Registered Facility</span>
            <span className="text-primary truncate">Plot M-14, MIDC Mahad 402309</span>
          </div>
        </div>
      </section>

      {/* Expiring Document Alert */}
      {docs.some((d) => d.status === 'EXPIRING_SOON') && (
        <div className="bg-amber-50 border border-amber-300 rounded-lg p-4 flex items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
            <div>
              <p className="font-bold text-amber-900">
                Action Required: Poison License (Class A) Expiring Soon
              </p>
              <p className="text-[11px] text-amber-800">
                Valid until 15-Jan-2027. Upload your renewed District Magistrate endorsement to avoid procurement restrictions on controlled chemicals.
              </p>
            </div>
          </div>
          <button
            onClick={() => setShowUploadModal(true)}
            className="text-xs font-bold text-amber-950 bg-amber-200 hover:bg-amber-300 px-3 py-1.5 rounded shrink-0"
          >
            Renew Now
          </button>
        </div>
      )}

      {/* Vault Table */}
      <section className="bg-surface border border-outline rounded-lg overflow-hidden">
        <div className="p-5 border-b border-outline flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold text-primary uppercase font-mono tracking-wider">
              Statutory License &amp; Regulatory Vault
            </h2>
            <p className="text-xs text-secondary mt-0.5">
              Secure digital repository of state and central licenses governing industrial chemical purchases.
            </p>
          </div>
          <span className="text-xs font-mono font-bold text-secondary">
            {docs.length} Active Records
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-surface-container border-b border-outline">
              <tr>
                <th className="px-4 py-3 font-bold text-secondary uppercase font-mono">Document Title</th>
                <th className="px-4 py-3 font-bold text-secondary uppercase font-mono">Registration / License #</th>
                <th className="px-4 py-3 font-bold text-secondary uppercase font-mono">Issuing Authority</th>
                <th className="px-4 py-3 font-bold text-secondary uppercase font-mono">Validity Date</th>
                <th className="px-4 py-3 font-bold text-secondary uppercase font-mono">Status</th>
                <th className="px-4 py-3 font-bold text-secondary uppercase font-mono text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline">
              {docs.map((doc) => (
                <tr key={doc.id} className="hover:bg-surface-container-low transition-colors">
                  <td className="px-4 py-3.5">
                    <span className="font-bold text-primary block">{doc.name}</span>
                    <span className="text-[11px] text-secondary font-mono">{doc.type} • {doc.fileSize}</span>
                  </td>
                  <td className="px-4 py-3.5 font-mono font-semibold text-primary">{doc.docNumber}</td>
                  <td className="px-4 py-3.5 text-secondary">{doc.issuingAuthority}</td>
                  <td className="px-4 py-3.5 font-mono text-primary">{doc.validUntil}</td>
                  <td className="px-4 py-3.5">
                    {doc.status === 'ACTIVE' ? (
                      <Badge variant="verified">Active</Badge>
                    ) : (
                      <Badge variant="pending">Expiring Soon</Badge>
                    )}
                  </td>
                  <td className="px-4 py-3.5 text-right space-x-2">
                    <button
                      onClick={() => {
                        if (doc.fileUrl && !doc.fileUrl.includes('simulated')) {
                          window.open(doc.fileUrl, '_blank', 'noopener,noreferrer');
                        } else {
                          showToast(`Opening statutory vault copy: ${doc.name}`, 'info', 'Document Vault');
                        }
                      }}
                      className="text-xs font-bold text-primary hover:underline"
                    >
                      View PDF
                    </button>
                    <button
                      onClick={() => setShowUploadModal(true)}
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

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-surface rounded-xl border border-outline p-6 max-w-md w-full space-y-5 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-outline">
              <h3 className="font-bold text-base text-primary">Upload Statutory License</h3>
              <button onClick={() => setShowUploadModal(false)} className="text-secondary hover:text-primary">✕</button>
            </div>

            <form onSubmit={handleUploadSubmit} className="space-y-4 text-xs">
              <label className="flex flex-col gap-1.5">
                <span className="font-bold text-primary">Document Title</span>
                <input
                  type="text"
                  value={newDocType}
                  onChange={(e) => setNewDocType(e.target.value)}
                  required
                  className="rounded border border-outline p-2.5 text-primary outline-none focus:border-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-bold text-primary">License / Endorsement Number</span>
                <input
                  type="text"
                  value={newDocNumber}
                  onChange={(e) => setNewDocNumber(e.target.value)}
                  required
                  className="rounded border border-outline p-2.5 font-mono text-primary outline-none focus:border-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-bold text-primary">Attach Scanned PDF / Image (Max 10MB)</span>
                <div className="border-2 border-dashed border-outline rounded-lg p-5 text-center cursor-pointer hover:border-primary relative">
                  <input
                    type="file"
                    accept=".pdf,.png,.jpg,.jpeg,.doc,.docx"
                    onChange={handleFileChange}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                  <FileText className="w-6 h-6 text-primary mx-auto mb-1.5" />
                  <span className="text-xs text-primary font-bold block">
                    {selectedFile ? selectedFile.name : 'Click to select PDF or image'}
                  </span>
                  <span className="text-[11px] text-secondary block mt-0.5">
                    {selectedFile
                      ? `${(selectedFile.size / (1024 * 1024)).toFixed(2)} MB ready for S3 upload`
                      : 'Signed statutory copy with official seal'}
                  </span>
                </div>
              </label>

              <div className="flex justify-end gap-2 pt-3 border-t border-outline">
                <Button variant="outline" size="sm" type="button" onClick={() => setShowUploadModal(false)}>
                  Cancel
                </Button>
                <Button variant="primary" size="sm" type="submit" isLoading={isUploading} className="font-bold">
                  Save to Vault
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DocumentVault;
