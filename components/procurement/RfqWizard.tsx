'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { AlertTriangle } from 'lucide-react';
import Button from '@/components/ui/Button';
import { sampleChemicals } from '@/lib/mock-data';
import { showToast } from '@/components/ui/Toast';

export const RfqWizard: React.FC = () => {
  const router = useRouter();
  const [chemicalId, setChemicalId] = useState('chem-001');
  const [chemicalName, setChemicalName] = useState('Refined Glycerin 99.7% (USP / Pharma)');
  const [casNumber, setCasNumber] = useState('56-81-5');
  const [quantity, setQuantity] = useState('4000');
  const [unit, setUnit] = useState('KG');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const chemId = params.get('chemicalId');
    const qtyParam = params.get('qty');
    if (chemId) {
      const matched = sampleChemicals.find((c) => c.id === chemId);
      if (matched) {
        setChemicalId(matched.id);
        setChemicalName(`${matched.name} (${matched.grade})`);
        setCasNumber(matched.casNumber);
        setQuantity(qtyParam && Number(qtyParam) > 0 ? qtyParam : String(matched.moq));
        setUnit(matched.moqUnit.toUpperCase());
      }
    }
  }, []);
  const [targetDeliveryDate, setTargetDeliveryDate] = useState('2026-12-05');
  const [deliveryLocation, setDeliveryLocation] = useState('Plot E-18, MIDC Tarapur, Palghar, Maharashtra 401506');
  const [packagingPreference, setPackagingPreference] = useState('200L HDPE Drums (20 Drums)');
  const [paymentTerms, setPaymentTerms] = useState('30 Days Net');
  const [specialInstructions, setSpecialInstructions] = useState('Batch CoA required with DEG/EG test report under GC-FID method.');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [createdRfqId, setCreatedRfqId] = useState('RFQ-9921');
  const [apiError, setApiError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setApiError(null);

    const pincodeMatch = deliveryLocation.match(/\b\d{6}\b/);
    const deliveryPincode = pincodeMatch ? pincodeMatch[0] : '401506';

    try {
      const res = await fetch('/api/rfqs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chemicalId,
          quantity: parseFloat(quantity),
          unit: unit.toLowerCase(),
          deliveryPincode,
          requiredByDate: targetDeliveryDate,
          notes: `${packagingPreference} • ${paymentTerms} • ${specialInstructions}`,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        const errMsg = data.error || 'Failed to submit RFQ.';
        setApiError(errMsg);
        showToast(errMsg, 'error', 'RFQ Validation Error');
        return;
      }
      if (data.rfq?.id) {
        setCreatedRfqId(data.rfq.id);
      }
      showToast('RFQ broadcasted to verified chemical suppliers.', 'success', 'RFQ Dispatched');
      setIsSubmitted(true);
    } catch {
      const errMsg = 'Network error while submitting RFQ.';
      setApiError(errMsg);
      showToast(errMsg, 'error', 'Network Error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      <div className="bg-surface border border-outline rounded-lg p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-mono uppercase text-secondary font-bold tracking-wider">
            Commercial Procurement Tender
          </span>
          <h1 className="text-xl sm:text-2xl font-black text-primary tracking-tight mt-0.5">
            Submit Request for Quotation (RFQ)
          </h1>
          <p className="text-xs text-secondary mt-1">
            Broadcast your bulk chemical requirements to verified chemical manufacturers and receive transparent landed bids.
          </p>
        </div>

        <Link
          href="/quotations"
          className="text-xs bg-surface-container font-mono font-bold px-3 py-1.5 rounded border border-outline text-secondary hover:text-primary self-start"
        >
          View Active RFQs (RFQ-9921) →
        </Link>
      </div>

      {!isSubmitted ? (
        <form onSubmit={handleSubmit} className="bg-surface border border-outline rounded-lg p-6 sm:p-8 space-y-6">
          {apiError && (
            <div className="p-3.5 rounded-lg bg-rose-50 border border-rose-300 text-rose-800 text-xs font-medium flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0 text-rose-600" />
              <span>{apiError}</span>
            </div>
          )}
          {/* Chemical details */}
          <div>
            <h2 className="text-sm font-bold text-primary uppercase font-mono tracking-wider mb-4 pb-2 border-b border-outline">
              1. Target Chemical Specification
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <label className="flex flex-col gap-1.5 sm:col-span-2">
                <span className="font-bold text-primary">Chemical Product Name &amp; Required Grade</span>
                <input
                  type="text"
                  value={chemicalName}
                  onChange={(e) => setChemicalName(e.target.value)}
                  required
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
                  className="rounded border border-outline p-2.5 font-mono font-bold text-primary outline-none focus:border-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-bold text-primary">Preferred Packaging Format</span>
                <input
                  type="text"
                  value={packagingPreference}
                  onChange={(e) => setPackagingPreference(e.target.value)}
                  className="rounded border border-outline p-2.5 text-primary outline-none focus:border-primary"
                />
              </label>
            </div>
          </div>

          {/* Volume and Logistics */}
          <div>
            <h2 className="text-sm font-bold text-primary uppercase font-mono tracking-wider mb-4 pb-2 border-b border-outline">
              2. Volume &amp; Plant Logistics
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <label className="flex flex-col gap-1.5">
                <span className="font-bold text-primary">Procurement Volume</span>
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    required
                    className="flex-1 rounded border border-outline p-2.5 font-mono font-bold text-primary outline-none focus:border-primary"
                  />
                  <select
                    value={unit}
                    onChange={(e) => setUnit(e.target.value)}
                    className="w-20 rounded border border-outline p-2.5 text-primary outline-none"
                  >
                    <option>KG</option>
                    <option>MT</option>
                    <option>Liters</option>
                  </select>
                </div>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-bold text-primary">Required Delivery Date</span>
                <input
                  type="date"
                  value={targetDeliveryDate}
                  onChange={(e) => setTargetDeliveryDate(e.target.value)}
                  required
                  className="rounded border border-outline p-2.5 font-mono text-primary outline-none focus:border-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-bold text-primary">Payment Credit Terms</span>
                <select
                  value={paymentTerms}
                  onChange={(e) => setPaymentTerms(e.target.value)}
                  className="rounded border border-outline p-2.5 text-primary outline-none focus:border-primary"
                >
                  <option>30 Days Net (Standard Credit)</option>
                  <option>15 Days Net</option>
                  <option>Immediate / RTGS Advance</option>
                  <option>Letter of Credit (LC)</option>
                </select>
              </label>

              <label className="flex flex-col gap-1.5 sm:col-span-3">
                <span className="font-bold text-primary">Delivery Plant Facility &amp; Receiving Bay</span>
                <input
                  type="text"
                  value={deliveryLocation}
                  onChange={(e) => setDeliveryLocation(e.target.value)}
                  required
                  className="rounded border border-outline p-2.5 text-primary outline-none focus:border-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5 sm:col-span-3">
                <span className="font-bold text-primary">Quality Instructions &amp; Batch Requirements</span>
                <textarea
                  rows={2}
                  value={specialInstructions}
                  onChange={(e) => setSpecialInstructions(e.target.value)}
                  className="rounded border border-outline p-2.5 text-primary outline-none focus:border-primary"
                ></textarea>
              </label>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-outline">
            <Link
              href="/marketplace"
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
              Broadcast RFQ to Verified Suppliers →
            </Button>
          </div>
        </form>
      ) : (
        /* Submission Confirmation View */
        <div className="bg-surface border border-outline rounded-lg p-10 text-center space-y-4 max-w-lg mx-auto">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center text-3xl mx-auto">
            ✓
          </div>
          <h2 className="text-2xl font-black text-primary tracking-tight">
            RFQ Dispatched to Verified Suppliers
          </h2>
          <p className="text-xs text-secondary leading-relaxed">
            Your quotation request <strong className="text-primary font-mono">{createdRfqId}</strong> for {quantity} {unit} of {chemicalName} has been routed to 3 verified chemical manufacturers in the Gujarat &amp; Maharashtra industrial corridors.
          </p>
          <div className="pt-4 flex justify-center gap-3">
            <Button
              variant="primary"
              size="md"
              onClick={() => router.push('/quotations')}
              className="font-bold text-xs"
            >
              Open Quotation Comparison →
            </Button>
            <Button
              variant="outline"
              size="md"
              onClick={() => router.push('/buyer/dashboard')}
              className="font-bold text-xs"
            >
              Buyer Dashboard
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default RfqWizard;
