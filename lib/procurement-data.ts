export interface SupplierQuote {
  id: string;
  supplierName: string;
  plantLocation: string;
  unitPrice: number;
  deliveryTerms: string; // CIF, Ex-Works, FOB
  leadTimeDays: number;
  paymentTerms: string; // 30 Days Net, Advance, LC
  baseAmount: number;
  gstAmount: number; // 18%
  totalLandedCost: number;
  isBestValue?: boolean;
  notes?: string;
}

export interface RfqDetails {
  id: string;
  chemicalName: string;
  casNumber: string;
  quantity: number;
  unit: string;
  deliveryPlant: string;
  requiredDate: string;
  quotes: SupplierQuote[];
}

export const sampleRfqData: RfqDetails = {
  id: 'RFQ-9921',
  chemicalName: 'Refined Glycerin 99.7% (Vegetable Origin)',
  casNumber: '56-81-5',
  quantity: 4000,
  unit: 'KG',
  deliveryPlant: 'Plot E-18, MIDC Tarapur, Palghar, Maharashtra 401506',
  requiredDate: '05-Dec-2026',
  quotes: [
    {
      id: 'quote-1',
      supplierName: 'Aarti Specialty Chemicals Ltd.',
      plantLocation: 'Bharuch, Gujarat',
      unitPrice: 115.0,
      deliveryTerms: 'CIF Tarapur Receiving Bay',
      leadTimeDays: 3,
      paymentTerms: '30 Days Net (Standard Credit)',
      baseAmount: 460000,
      gstAmount: 82800,
      totalLandedCost: 542800,
      isBestValue: true,
      notes: 'Direct plant dispatch via dedicated stainless steel tanker / 20 HDPE drums. Batch CoA pre-cleared.',
    },
    {
      id: 'quote-2',
      supplierName: 'Godrej Oleochemicals Ltd.',
      plantLocation: 'Valia, Gujarat',
      unitPrice: 118.5,
      deliveryTerms: 'Ex-Works Valia Plant',
      leadTimeDays: 5,
      paymentTerms: '15 Days Net',
      baseAmount: 474000,
      gstAmount: 85320,
      totalLandedCost: 559320,
      isBestValue: false,
      notes: 'Buyer to arrange dedicated chemical carrier or opt for Godrej fleet at ₹8,000 freight surcharge.',
    },
    {
      id: 'quote-3',
      supplierName: 'Gujarat Oleo Chemicals Ltd.',
      plantLocation: 'Dahej, Gujarat',
      unitPrice: 116.0,
      deliveryTerms: 'CIF Tarapur',
      leadTimeDays: 4,
      paymentTerms: '100% Advance against PI',
      baseAmount: 464000,
      gstAmount: 83520,
      totalLandedCost: 547520,
      isBestValue: false,
      notes: 'Immediate dispatch upon RTGS/NEFT confirmation. Standard 200L drums packaging.',
    },
  ],
};
