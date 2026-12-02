'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Zap, FileText, Microscope, AlertTriangle } from 'lucide-react';
import Button from '@/components/ui/Button';
import { showToast } from '@/components/ui/Toast';

export const AddChemicalWizard: React.FC = () => {
  const router = useRouter();
  const [name, setName] = useState('Sodium Lauryl Sulfate (SLS Needles)');
  const [iupacName, setIupacName] = useState('Sodium dodecyl sulfate');
  const [casNumber, setCasNumber] = useState('151-21-3');
  const [category, setCategory] = useState('Cosmetics');
  const [grade, setGrade] = useState('Cosmetic Grade (95% Active)');
  const [purity, setPurity] = useState('95.0');
  const [moq, setMoq] = useState('1000');
  const [moqUnit, setMoqUnit] = useState('kg');
  const [stockQuantity, setStockQuantity] = useState('25000');
  const [unitPrice, setUnitPrice] = useState('165');
  const [hazardClass, setHazardClass] = useState('FLAMMABLE');
  const [packagingType, setPackagingType] = useState('25kg Multi-wall Kraft Bags');
  const [leadTimeDays, setLeadTimeDays] = useState('3');
  const [sdsAttached, setSdsAttached] = useState(true);
  const [coaAttached, setCoaAttached] = useState(true);
  const [requiresLicense, setRequiresLicense] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const handleAutofillIpa = () => {
    setName('Isopropyl Alcohol (IPA Electronic Grade)');
    setIupacName('Propan-2-ol');
    setCasNumber('67-63-0');
    setCategory('Industrial');
    setGrade('Electronic / High Purity (99.9%)');
    setPurity('99.9');
    setMoq('2000');
    setMoqUnit('kg');
    setStockQuantity('45000');
    setUnitPrice('122');
    setHazardClass('FLAMMABLE');
    setPackagingType('200L Epoxy-Coated Steel Drums');
    setLeadTimeDays('4');
    setRequiresLicense(true);
    setApiError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setApiError(null);

    try {
      const res = await fetch('/api/chemicals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          iupacName,
          casNumber,
          category,
          grade,
          purity: parseFloat(purity),
          moq: parseFloat(moq),
          moqUnit,
          stockQuantity: parseFloat(stockQuantity),
          unitPrice: parseFloat(unitPrice),
          hazardClass,
          packagingType,
          leadTimeDays: parseInt(leadTimeDays, 10),
          requiresLicense,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        const errMsg = data.error || 'Failed to publish chemical listing.';
        setApiError(errMsg);
        showToast(errMsg, 'error', 'CAS / Validation Error');
        return;
      }
      showToast(`${name} (CAS ${casNumber}) published to marketplace.`, 'success', 'Catalog Updated');
      setIsSubmitted(true);
    } catch {
      const errMsg = 'Network error while publishing chemical listing.';
      setApiError(errMsg);
      showToast(errMsg, 'error', 'Network Error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Header bar */}
      <div className="bg-surface border border-outline rounded-lg p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-mono uppercase text-secondary font-bold tracking-wider">
            Supplier Catalog Management
          </span>
          <h1 className="text-xl sm:text-2xl font-black text-primary tracking-tight mt-0.5">
            Add New Chemical Listing
          </h1>
          <p className="text-xs text-secondary mt-1">
            All listings require CAS verification, batch specification tables, and digital SDS &amp; CoA uploads before publication.
          </p>
        </div>

        <button
          type="button"
          onClick={handleAutofillIpa}
          className="inline-flex items-center gap-1.5 text-xs font-mono font-bold bg-surface-container hover:bg-surface-container-high px-3 py-1.5 rounded border border-outline text-secondary self-start"
        >
          <Zap className="w-3.5 h-3.5 text-amber-600" />
          <span>Auto-fill IPA Sample</span>
        </button>
      </div>

      {!isSubmitted ? (
        <form onSubmit={handleSubmit} className="bg-surface border border-outline rounded-lg p-6 sm:p-8 space-y-6">
          {apiError && (
            <div className="p-3.5 rounded-lg bg-rose-50 border border-rose-300 text-rose-800 text-xs font-medium flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0 text-rose-600" />
              <span>{apiError}</span>
            </div>
          )}
          {/* Section 1: Chemical Identity */}
          <div>
            <h2 className="text-sm font-bold text-primary uppercase font-mono tracking-wider mb-4 pb-2 border-b border-outline">
              1. Chemical Identity &amp; Classification
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <label className="flex flex-col gap-1.5">
                <span className="font-bold text-primary">Chemical Trade Name</span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="e.g. Glycerin Refined USP"
                  className="rounded border border-outline p-2.5 text-primary outline-none focus:border-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-bold text-primary">IUPAC / Systematic Name</span>
                <input
                  type="text"
                  value={iupacName}
                  onChange={(e) => setIupacName(e.target.value)}
                  placeholder="e.g. Propane-1,2,3-triol"
                  className="rounded border border-outline p-2.5 text-primary outline-none focus:border-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-bold text-primary">CAS Registry Number</span>
                <input
                  type="text"
                  value={casNumber}
                  onChange={(e) => setCasNumber(e.target.value)}
                  required
                  placeholder="e.g. 56-81-5"
                  className="rounded border border-outline p-2.5 font-mono font-bold text-primary outline-none focus:border-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-bold text-primary">Industry Sector</span>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="rounded border border-outline p-2.5 text-primary outline-none focus:border-primary"
                >
                  <option>Pharma</option>
                  <option>Cosmetics</option>
                  <option>Paints</option>
                  <option>Food</option>
                  <option>Textiles</option>
                  <option>Industrial</option>
                </select>
              </label>
            </div>
          </div>

          {/* Section 2: Technical Specifications & Commercials */}
          <div>
            <h2 className="text-sm font-bold text-primary uppercase font-mono tracking-wider mb-4 pb-2 border-b border-outline">
              2. Technical Grade, Inventory &amp; Pricing
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <label className="flex flex-col gap-1.5">
                <span className="font-bold text-primary">Quality Grade</span>
                <input
                  type="text"
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                  required
                  placeholder="e.g. USP / Pharma Grade"
                  className="rounded border border-outline p-2.5 text-primary outline-none focus:border-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-bold text-primary">Purity / Assay (%)</span>
                <input
                  type="text"
                  value={purity}
                  onChange={(e) => setPurity(e.target.value)}
                  required
                  placeholder="99.5"
                  className="rounded border border-outline p-2.5 font-mono font-bold text-primary outline-none focus:border-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-bold text-primary">Indicative Price (₹ / unit Ex-Works)</span>
                <input
                  type="number"
                  value={unitPrice}
                  onChange={(e) => setUnitPrice(e.target.value)}
                  required
                  placeholder="145"
                  className="rounded border border-outline p-2.5 font-mono font-bold text-primary outline-none focus:border-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-bold text-primary">Minimum Order Quantity (MOQ)</span>
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={moq}
                    onChange={(e) => setMoq(e.target.value)}
                    required
                    className="flex-1 rounded border border-outline p-2.5 font-mono font-bold text-primary outline-none focus:border-primary"
                  />
                  <select
                    value={moqUnit}
                    onChange={(e) => setMoqUnit(e.target.value)}
                    className="w-20 rounded border border-outline p-2.5 text-primary outline-none"
                  >
                    <option>kg</option>
                    <option>MT</option>
                    <option>Liters</option>
                  </select>
                </div>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-bold text-primary">Available Stock Quantity</span>
                <input
                  type="number"
                  value={stockQuantity}
                  onChange={(e) => setStockQuantity(e.target.value)}
                  required
                  className="rounded border border-outline p-2.5 font-mono font-bold text-primary outline-none focus:border-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-bold text-primary">Standard Lead Time (Days)</span>
                <input
                  type="number"
                  value={leadTimeDays}
                  onChange={(e) => setLeadTimeDays(e.target.value)}
                  required
                  className="rounded border border-outline p-2.5 font-mono text-primary outline-none focus:border-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5 sm:col-span-3">
                <span className="font-bold text-primary">Packaging Standard</span>
                <input
                  type="text"
                  value={packagingType}
                  onChange={(e) => setPackagingType(e.target.value)}
                  placeholder="e.g. 25kg multi-wall bags, 200L HDPE drums"
                  className="rounded border border-outline p-2.5 text-primary outline-none focus:border-primary"
                />
              </label>
            </div>
          </div>

          {/* Section 3: Regulatory Hazard & Document Attachment */}
          <div>
            <h2 className="text-sm font-bold text-primary uppercase font-mono tracking-wider mb-4 pb-2 border-b border-outline">
              3. Hazard Classification &amp; Compliance Attachments
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <label className="flex flex-col gap-1.5">
                <span className="font-bold text-primary">GHS Hazard Classification</span>
                <select
                  value={hazardClass}
                  onChange={(e) => setHazardClass(e.target.value)}
                  className="rounded border border-outline p-2.5 text-primary outline-none focus:border-primary"
                >
                  <option value="NON_HAZARDOUS">Non-Hazardous (Standard Industrial)</option>
                  <option value="FLAMMABLE">GHS Class 3 — Flammable Liquid</option>
                  <option value="CORROSIVE">GHS Class 8 — Corrosive Acid / Alkali</option>
                  <option value="TOXIC">GHS Class 6.1 — Toxic / Poisonous</option>
                  <option value="OXIDIZING">GHS Class 5.1 — Oxidizing Agent</option>
                </select>
              </label>

              <div className="flex flex-col justify-center">
                <label className="flex items-center gap-2 cursor-pointer pt-4">
                  <input
                    type="checkbox"
                    checked={requiresLicense}
                    onChange={(e) => setRequiresLicense(e.target.checked)}
                    className="rounded text-primary focus:ring-primary w-4 h-4"
                  />
                  <span className="font-bold text-primary">Requires Buyer Statutory License</span>
                </label>
                <span className="text-[11px] text-secondary ml-6">
                  Check if buyer must hold specific explosive, poisons, or drug licenses.
                </span>
              </div>
            </div>

            {/* Document attachments */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="p-4 border border-outline rounded-lg flex items-center justify-between bg-surface-container-low text-xs">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded bg-surface border border-outline flex items-center justify-center text-primary shrink-0">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-primary block">Safety Data Sheet (SDS)</span>
                    <span className="text-[11px] text-emerald-700 font-medium">
                      {sdsAttached ? '✓ SDS_GHS_16_Sections.pdf attached' : 'Pending upload'}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSdsAttached(!sdsAttached)}
                  className="text-[11px] font-bold text-primary underline"
                >
                  {sdsAttached ? 'Change' : '+ Attach'}
                </button>
              </div>

              <div className="p-4 border border-outline rounded-lg flex items-center justify-between bg-surface-container-low text-xs">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded bg-surface border border-outline flex items-center justify-center text-primary shrink-0">
                    <Microscope className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-primary block">Certificate of Analysis (CoA)</span>
                    <span className="text-[11px] text-emerald-700 font-medium">
                      {coaAttached ? '✓ Batch_CoA_Assay_Report.pdf attached' : 'Pending upload'}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setCoaAttached(!coaAttached)}
                  className="text-[11px] font-bold text-primary underline"
                >
                  {coaAttached ? 'Change' : '+ Attach'}
                </button>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-outline">
            <Link
              href="/supplier/chemicals"
              className="px-4 py-2.5 border border-outline rounded text-xs font-semibold text-secondary hover:text-primary"
            >
              Cancel
            </Link>
            <Button
              type="submit"
              variant="primary"
              size="lg"
              isLoading={isSubmitting}
              className="text-xs uppercase font-extrabold tracking-wider"
            >
              Publish Chemical to Marketplace ✓
            </Button>
          </div>
        </form>
      ) : (
        /* Publication Confirmation View */
        <div className="bg-surface border border-outline rounded-lg p-10 text-center space-y-4 max-w-lg mx-auto">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center text-3xl mx-auto">
            ✓
          </div>
          <h2 className="text-2xl font-black text-primary tracking-tight">
            Chemical Listing Published
          </h2>
          <p className="text-xs text-secondary leading-relaxed">
            <strong className="text-primary">{name}</strong> (CAS: {casNumber}) has been added to your catalog and is now live on the ChemNex marketplace.
          </p>
          <div className="pt-4 flex justify-center gap-3">
            <Button
              variant="primary"
              size="md"
              onClick={() => router.push('/marketplace')}
              className="font-bold text-xs"
            >
              View on Marketplace →
            </Button>
            <Button
              variant="outline"
              size="md"
              onClick={() => router.push('/supplier/chemicals')}
              className="font-bold text-xs"
            >
              My Chemical Inventory
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AddChemicalWizard;
