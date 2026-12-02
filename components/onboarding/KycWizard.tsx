'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Factory, FlaskConical, FileCheck2, CreditCard, Pill, FileText } from 'lucide-react';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';

export const KycWizard: React.FC = () => {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [role, setRole] = useState<'BUYER' | 'SUPPLIER'>('BUYER');
  const [companyName, setCompanyName] = useState('Bharat Formulations Pvt. Ltd.');
  const [businessType, setBusinessType] = useState('Pharmaceutical Manufacturing');
  const [gstin, setGstin] = useState('27AABCD1928L1Z9');
  const [pan, setPan] = useState('AABCD1928L');
  const [address, setAddress] = useState('Plot M-14, MIDC Mahad Industrial Area');

  const GSTIN_REGEX = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
  const PAN_REGEX = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;

  const isGstinValid = GSTIN_REGEX.test(gstin);
  const isPanValid = PAN_REGEX.test(pan);
  const [state, setState] = useState('Maharashtra');
  const [pincode, setPincode] = useState('402309');
  const [uploadedDocs, setUploadedDocs] = useState<string[]>([
    'GSTIN_Certificate_2026.pdf',
    'Company_PAN_Card.pdf',
  ]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAddDoc = (docType: string) => {
    if (!uploadedDocs.includes(docType)) {
      setUploadedDocs([...uploadedDocs, docType]);
    }
  };

  const handleSubmitKyc = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 700);
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Step Indicator Header */}
      <section className="bg-surface border border-outline rounded-lg p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-secondary font-bold">
              Statutory Compliance Onboarding
            </span>
            <h1 className="text-xl sm:text-2xl font-black text-primary tracking-tight mt-0.5">
              Corporate KYC &amp; Verification Protocol
            </h1>
          </div>
          <span className="text-xs font-mono font-bold bg-warning-container text-on-warning-container px-3 py-1 rounded border border-warning/30 self-start">
            Step {currentStep} of 4: {currentStep === 1 ? 'Role & Sector' : currentStep === 2 ? 'Tax & Corporate Identifiers' : currentStep === 3 ? 'License Vault' : 'Review & Submit'}
          </span>
        </div>

        {/* 4-Step Progress Bar */}
        <div className="grid grid-cols-4 gap-2 pt-2">
          <div className="flex flex-col gap-1">
            <div className={`h-1.5 rounded-full ${currentStep >= 1 ? 'bg-accent' : 'bg-outline'}`}></div>
            <span className="text-[11px] font-bold text-primary">1. Role &amp; Sector</span>
          </div>
          <div className="flex flex-col gap-1">
            <div className={`h-1.5 rounded-full ${currentStep >= 2 ? 'bg-primary' : 'bg-outline'}`}></div>
            <span className={`text-[11px] font-semibold ${currentStep >= 2 ? 'text-primary' : 'text-secondary'}`}>
              2. GSTIN &amp; PAN
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <div className={`h-1.5 rounded-full ${currentStep >= 3 ? 'bg-primary' : 'bg-outline'}`}></div>
            <span className={`text-[11px] font-semibold ${currentStep >= 3 ? 'text-primary' : 'text-secondary'}`}>
              3. Licenses Vault
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <div className={`h-1.5 rounded-full ${currentStep >= 4 ? 'bg-success' : 'bg-outline'}`}></div>
            <span className={`text-[11px] font-semibold ${currentStep >= 4 ? 'text-primary' : 'text-secondary'}`}>
              4. Submission
            </span>
          </div>
        </div>
      </section>

      {/* Main Wizard Card */}
      <section className="bg-surface border border-outline rounded-lg p-6 sm:p-8">
        {!isSubmitted ? (
          <div>
            {/* Step 1: Role & Business Type */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-base font-bold text-primary uppercase font-mono tracking-wider">
                    Confirm Operating Model &amp; Industry Sector
                  </h2>
                  <p className="text-xs text-secondary mt-1">
                    Defines your purchasing authorization limits and supplier catalog listing permissions.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div
                    onClick={() => setRole('BUYER')}
                    className={`p-5 rounded-lg border-2 cursor-pointer transition-all ${
                      role === 'BUYER' ? 'border-primary bg-surface-container-low shadow-sm' : 'border-outline hover:border-slate-400'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="w-9 h-9 rounded-lg bg-primary text-accent flex items-center justify-center">
                        <Factory className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-mono font-bold text-primary">Active Selection</span>
                    </div>
                    <span className="font-bold text-sm text-primary block">Buyer (Manufacturing Co.)</span>
                    <p className="text-xs text-secondary mt-1">Procuring bulk industrial chemicals, solvents, and APIs.</p>
                  </div>

                  <div
                    onClick={() => setRole('SUPPLIER')}
                    className={`p-5 rounded-lg border-2 cursor-pointer transition-all ${
                      role === 'SUPPLIER' ? 'border-primary bg-surface-container-low shadow-sm' : 'border-outline hover:border-slate-400'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="w-9 h-9 rounded-lg bg-primary text-accent flex items-center justify-center">
                        <FlaskConical className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-mono font-bold text-primary">Active Selection</span>
                    </div>
                    <span className="font-bold text-sm text-primary block">Chemical Supplier / Manufacturer</span>
                    <p className="text-xs text-secondary mt-1">Supplying verified industrial chemicals and issuing batch CoAs.</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-outline">
                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-bold text-primary">Registered Company Legal Name</span>
                    <input
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="rounded border border-outline px-3.5 py-2.5 text-xs text-primary focus:border-primary outline-none"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-bold text-primary">Primary Industry Sector</span>
                    <select
                      value={businessType}
                      onChange={(e) => setBusinessType(e.target.value)}
                      className="rounded border border-outline px-3.5 py-2.5 text-xs text-primary focus:border-primary outline-none"
                    >
                      <option>Pharmaceutical Manufacturing</option>
                      <option>Cosmetics &amp; Personal Care</option>
                      <option>Paints, Resins &amp; Coatings</option>
                      <option>Food &amp; Nutrition (FSSAI)</option>
                      <option>Textile &amp; Dye Processing</option>
                      <option>Basic Industrial Chemicals</option>
                    </select>
                  </label>
                </div>

                <div className="flex justify-end pt-4">
                  <Button variant="primary" size="md" onClick={() => setCurrentStep(2)} className="font-bold">
                    Next: Indian Tax Identifiers →
                  </Button>
                </div>
              </div>
            )}

            {/* Step 2: GSTIN & PAN */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-base font-bold text-primary uppercase font-mono tracking-wider">
                    Statutory Identifiers &amp; Registered Premises
                  </h2>
                  <p className="text-xs text-secondary mt-1">
                    Required for chemical transport e-Way bill issuance and corporate tax compliance.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-primary">Goods &amp; Services Tax (GSTIN)</span>
                      <span className="text-[10px] text-slate-400 font-mono">{gstin.length}/15</span>
                    </div>
                    <input
                      type="text"
                      value={gstin}
                      onChange={(e) => setGstin(e.target.value.toUpperCase().replace(/[^0-9A-Z]/g, ''))}
                      placeholder="27AABCD1928L1Z9"
                      maxLength={15}
                      className={`rounded border px-3.5 py-2.5 text-xs font-mono font-bold outline-none transition-colors ${
                        isGstinValid
                          ? 'border-emerald-500 bg-emerald-50/20 text-emerald-900 focus:border-emerald-600'
                          : gstin.length > 0
                          ? 'border-rose-400 bg-rose-50/20 text-rose-900 focus:border-rose-500'
                          : 'border-outline bg-surface text-primary focus:border-primary'
                      }`}
                    />
                    {isGstinValid ? (
                      <span className="text-[10px] text-emerald-700 font-medium">
                        ✓ Valid Indian GSTIN (State Code: {gstin.slice(0, 2)} • Entity Type: {gstin[5]})
                      </span>
                    ) : (
                      <span className="text-[10px] text-rose-600 font-medium">
                        ⚠ Must be 15 characters (e.g. 27AABCD1928L1Z9)
                      </span>
                    )}
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-primary">Company PAN Card Number</span>
                      <span className="text-[10px] text-slate-400 font-mono">{pan.length}/10</span>
                    </div>
                    <input
                      type="text"
                      value={pan}
                      onChange={(e) => setPan(e.target.value.toUpperCase().replace(/[^0-9A-Z]/g, ''))}
                      placeholder="AABCD1928L"
                      maxLength={10}
                      className={`rounded border px-3.5 py-2.5 text-xs font-mono font-bold outline-none transition-colors ${
                        isPanValid
                          ? 'border-emerald-500 bg-emerald-50/20 text-emerald-900 focus:border-emerald-600'
                          : pan.length > 0
                          ? 'border-rose-400 bg-rose-50/20 text-rose-900 focus:border-rose-500'
                          : 'border-outline bg-surface text-primary focus:border-primary'
                      }`}
                    />
                    {isPanValid ? (
                      <span className="text-[10px] text-emerald-700 font-medium">
                        ✓ Valid Corporate PAN (NSDL Compliant)
                      </span>
                    ) : (
                      <span className="text-[10px] text-rose-600 font-medium">
                        ⚠ Must be 5 letters, 4 digits, 1 letter (e.g. AABCD1928L)
                      </span>
                    )}
                  </label>

                  <label className="flex flex-col gap-1.5 sm:col-span-2">
                    <span className="text-xs font-bold text-primary">Registered Manufacturing Plant Address</span>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="rounded border border-outline px-3.5 py-2.5 text-xs text-primary focus:border-primary outline-none"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-bold text-primary">State / UT</span>
                    <input
                      type="text"
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      className="rounded border border-outline px-3.5 py-2.5 text-xs text-primary focus:border-primary outline-none"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-bold text-primary">PIN Code</span>
                    <input
                      type="text"
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      className="rounded border border-outline px-3.5 py-2.5 text-xs text-primary font-mono focus:border-primary outline-none"
                    />
                  </label>
                </div>

                <div className="flex justify-between pt-4 border-t border-outline">
                  <Button variant="outline" size="md" onClick={() => setCurrentStep(1)}>
                    ← Back
                  </Button>
                  <Button
                    variant="primary"
                    size="md"
                    onClick={() => setCurrentStep(3)}
                    disabled={!isGstinValid || !isPanValid}
                    className="font-bold disabled:opacity-50"
                  >
                    Next: Upload Licenses Vault →
                  </Button>
                </div>
              </div>
            )}

            {/* Step 3: Licenses Upload */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-base font-bold text-primary uppercase font-mono tracking-wider">
                    Statutory License Vault &amp; Regulatory Permits
                  </h2>
                  <p className="text-xs text-secondary mt-1">
                    Upload certificates to enable seamless eligibility clearance on regulated chemical catalogs.
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="p-4 border border-outline rounded-lg flex items-center justify-between bg-surface-container-low">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-surface border border-outline flex items-center justify-center text-primary shrink-0">
                        <FileCheck2 className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="font-bold text-xs text-primary block">GSTIN Certificate (Form GST REG-06)</span>
                        <span className="text-[11px] text-emerald-700 font-medium">✓ Uploaded: GSTIN_Certificate_2026.pdf</span>
                      </div>
                    </div>
                    <Badge variant="verified">Uploaded</Badge>
                  </div>

                  <div className="p-4 border border-outline rounded-lg flex items-center justify-between bg-surface-container-low">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-surface border border-outline flex items-center justify-center text-primary shrink-0">
                        <CreditCard className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="font-bold text-xs text-primary block">Company PAN Card Copy</span>
                        <span className="text-[11px] text-emerald-700 font-medium">✓ Uploaded: Company_PAN_Card.pdf</span>
                      </div>
                    </div>
                    <Badge variant="verified">Uploaded</Badge>
                  </div>

                  <div className="p-4 border border-outline rounded-lg flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-surface-container border border-outline flex items-center justify-center text-primary shrink-0">
                        <Factory className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="font-bold text-xs text-primary block">State Pollution Control Board NOC (Consent to Operate)</span>
                        <span className="text-[11px] text-secondary">Required for bulk storage of Category III solvents</span>
                      </div>
                    </div>
                    {uploadedDocs.includes('Pollution_NOC.pdf') ? (
                      <Badge variant="verified">Uploaded</Badge>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleAddDoc('Pollution_NOC.pdf')}
                        className="text-xs font-bold text-primary bg-accent hover:bg-[#b5e227] px-3 py-1.5 rounded"
                      >
                        + Upload PDF
                      </button>
                    )}
                  </div>

                  <div className="p-4 border border-outline rounded-lg flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-surface-container border border-outline flex items-center justify-center text-primary shrink-0">
                        <Pill className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="font-bold text-xs text-primary block">State FDA Drug Manufacturing License (Form 25/28)</span>
                        <span className="text-[11px] text-secondary">Required for USP/IP excipient and API procurement</span>
                      </div>
                    </div>
                    {uploadedDocs.includes('FDA_Drug_License.pdf') ? (
                      <Badge variant="verified">Uploaded</Badge>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleAddDoc('FDA_Drug_License.pdf')}
                        className="text-xs font-bold text-primary bg-accent hover:bg-[#b5e227] px-3 py-1.5 rounded"
                      >
                        + Upload PDF
                      </button>
                    )}
                  </div>
                </div>

                <div className="flex justify-between pt-4 border-t border-outline">
                  <Button variant="outline" size="md" onClick={() => setCurrentStep(2)}>
                    ← Back
                  </Button>
                  <Button variant="primary" size="md" onClick={() => setCurrentStep(4)} className="font-bold">
                    Next: Final Review →
                  </Button>
                </div>
              </div>
            )}

            {/* Step 4: Review & Submit */}
            {currentStep === 4 && (
              <form onSubmit={handleSubmitKyc} className="space-y-6">
                <div>
                  <h2 className="text-base font-bold text-primary uppercase font-mono tracking-wider">
                    Review Corporate KYC Information
                  </h2>
                  <p className="text-xs text-secondary mt-1">
                    Submitting will initiate the compliance review audit by ChemNex Compliance Officers.
                  </p>
                </div>

                <div className="bg-surface-container-low border border-outline rounded-lg p-5 space-y-4 text-xs">
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    <div>
                      <span className="text-secondary block">Organization Name</span>
                      <strong className="text-primary text-sm">{companyName}</strong>
                    </div>
                    <div>
                      <span className="text-secondary block">Role Mode</span>
                      <strong className="text-primary">{role === 'BUYER' ? 'Buyer / Processor' : 'Supplier'}</strong>
                    </div>
                    <div>
                      <span className="text-secondary block">Industry Vertical</span>
                      <strong className="text-primary">{businessType}</strong>
                    </div>
                    <div>
                      <span className="text-secondary block">GSTIN</span>
                      <strong className="text-primary font-mono">{gstin}</strong>
                    </div>
                    <div>
                      <span className="text-secondary block">PAN Number</span>
                      <strong className="text-primary font-mono">{pan}</strong>
                    </div>
                    <div>
                      <span className="text-secondary block">Premises</span>
                      <strong className="text-primary">{state}, India - {pincode}</strong>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-outline">
                    <span className="text-secondary block mb-1">Attached Compliance Documents ({uploadedDocs.length}):</span>
                    <div className="flex flex-wrap gap-2">
                      {uploadedDocs.map((doc) => (
                        <span key={doc} className="inline-flex items-center gap-1 font-mono bg-surface px-2.5 py-1 rounded border border-outline text-[11px] text-primary">
                          <FileText className="w-3 h-3 text-secondary" />
                          <span>{doc}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-amber-50 border border-amber-200 text-amber-900 rounded text-xs space-y-1">
                  <p className="font-bold">Compliance Officer Verification Notice</p>
                  <p className="text-[11px] text-amber-800">
                    By submitting, you certify that all uploaded licenses are valid under the Indian Factories Act, Drugs &amp; Cosmetics Act, and GST regulations.
                  </p>
                </div>

                <div className="flex justify-between pt-4 border-t border-outline">
                  <Button variant="outline" size="md" onClick={() => setCurrentStep(3)}>
                    ← Back
                  </Button>
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    isLoading={isSubmitting}
                    className="font-bold uppercase tracking-wider text-xs"
                  >
                    Submit for Compliance Verification
                  </Button>
                </div>
              </form>
            )}
          </div>
        ) : (
          /* Submission Confirmation View */
          <div className="text-center py-10 space-y-5 max-w-lg mx-auto">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center text-3xl mx-auto">
              ✓
            </div>
            <h2 className="text-2xl font-black text-primary tracking-tight">
              KYC Documentation Submitted
            </h2>
            <p className="text-xs text-secondary leading-relaxed">
              Your organization dossier for <strong className="text-primary">{companyName}</strong> has been routed to the ChemNex Compliance Review Queue (SLA: 4 business hours).
            </p>
            <div className="bg-surface-container-low p-4 rounded border border-outline text-left text-xs space-y-1">
              <div className="flex justify-between">
                <span className="text-secondary">Dossier Tracking ID:</span>
                <span className="font-mono font-bold text-primary">KYC-2026-IND-9482</span>
              </div>
              <div className="flex justify-between">
                <span className="text-secondary">Assigned Queue:</span>
                <span className="font-bold text-primary">L3 Statutory Verification Queue</span>
              </div>
              <div className="flex justify-between">
                <span className="text-secondary">Interim Access:</span>
                <span className="text-emerald-700 font-bold">Catalog Browsing &amp; RFQ Preparation Active</span>
              </div>
            </div>

            <div className="pt-4 flex justify-center gap-3">
              <Button
                variant="primary"
                size="md"
                onClick={() => router.push('/buyer/dashboard')}
                className="font-bold"
              >
                Go to Buyer Dashboard →
              </Button>
              <Button
                variant="outline"
                size="md"
                onClick={() => router.push('/admin/verifications')}
                className="font-bold"
              >
                View as Compliance Officer
              </Button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};

export default KycWizard;
