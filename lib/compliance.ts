export type EligibilityState = 'ELIGIBLE' | 'PENDING' | 'RESTRICTED';

export interface EligibilityResult {
  chemicalId: string;
  chemicalName: string;
  casNumber: string;
  hazardClass: string;
  unNumber?: string;
  state: EligibilityState;
  headline: string;
  legalAct: string;
  reasons: string[];
  actionRequired?: string;
  canProceedToRfq: boolean;
}

export const STATUTORY_EVALUATION_SAMPLES: Record<string, EligibilityResult> = {
  'chem-001': {
    chemicalId: 'chem-001',
    chemicalName: 'Refined Glycerin 99.7% (Vegetable Origin)',
    casNumber: '56-81-5',
    hazardClass: 'Non-Hazardous / GHS Exempt',
    state: 'ELIGIBLE',
    headline: 'Purchase can proceed directly.',
    legalAct: 'Standard GST & Indian Factories Act',
    reasons: [
      'Buyer company GSTIN (27AABCD1928L1Z9) is active and verified.',
      'Refined Glycerin is exempt from explosive and precursor restriction matrices.',
      'Digital Safety Data Sheet (SDS) and batch CoA on file.',
    ],
    canProceedToRfq: true,
  },
  'chem-ipa': {
    chemicalId: 'chem-ipa',
    chemicalName: 'Isopropyl Alcohol (IPA Electronic Grade)',
    casNumber: '67-63-0',
    hazardClass: 'GHS Class 3 • Flammable Liquid (UN 1219, PG II)',
    unNumber: 'UN 1219',
    state: 'PENDING',
    headline: 'Additional verification required.',
    legalAct: 'Petroleum & Explosives Safety Organization (PESO) Rules, 2002',
    reasons: [
      'Buyer holds verified GSTIN and SPCB Consent to Operate.',
      'Bulk procurement exceeding 5,000L requires valid PESO Class-A solvent storage endorsement.',
      'Uploaded PESO license is currently under 3-year statutory renewal.',
    ],
    actionRequired: 'Upload updated PESO storage license endorsement or reduce RFQ volume below statutory threshold.',
    canProceedToRfq: false,
  },
  'chem-acetic': {
    chemicalId: 'chem-acetic',
    chemicalName: 'Acetic Anhydride (Technical Grade)',
    casNumber: '108-24-7',
    hazardClass: 'Narcotics Control Bureau (NCB) Schedule A Precursor (UN 1715)',
    unNumber: 'UN 1715',
    state: 'RESTRICTED',
    headline: 'Purchase blocked under statutory rules.',
    legalAct: 'Narcotic Drugs & Psychotropic Substances (NDPS) Act, 1985 & Regulation of Controlled Substances Order, 2013',
    reasons: [
      'Strictly classified as a Schedule-A dual-use controlled precursor chemical.',
      'Requires active NCB Form-B quarterly procurement registration certificate.',
      'Buyer account does not currently hold an authenticated Narcotics Bureau clearance in Document Vault.',
    ],
    actionRequired: 'Submit NCB Form-B quarterly allocation certificate in Company Document Vault before initiating RFQ.',
    canProceedToRfq: false,
  },
  'chem-006': {
    chemicalId: 'chem-006',
    chemicalName: 'Nitric Acid 68% Industrial',
    casNumber: '7697-37-2',
    hazardClass: 'GHS Class 8 • Corrosive & Explosive Precursor (UN 2031)',
    unNumber: 'UN 2031',
    state: 'RESTRICTED',
    headline: 'Precursor license required.',
    legalAct: 'The Explosives Act, 1884 & Ammonium Nitrate/Acid Precursor Rules',
    reasons: [
      'Concentrated Nitric Acid (>65%) is an explosive precursor subject to end-user declaration.',
      'Mandatory District Magistrate possession certificate required.',
    ],
    actionRequired: 'Upload verified DM Chemical Endorsement to unlock commercial procurement.',
    canProceedToRfq: false,
  },
};

export function evaluateChemicalEligibility(chemicalId: string): EligibilityResult {
  return (
    STATUTORY_EVALUATION_SAMPLES[chemicalId] || {
      chemicalId,
      chemicalName: 'Standard Chemical Compound',
      casNumber: '00-00-0',
      hazardClass: 'Non-Hazardous',
      state: 'ELIGIBLE',
      headline: 'Standard chemical procurement eligible.',
      legalAct: 'Indian GST & Factories Act',
      reasons: ['GSTIN registration verified on ChemNex.'],
      canProceedToRfq: true,
    }
  );
}
