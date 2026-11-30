export interface ChemicalProduct {
  id: string;
  name: string;
  casNumber: string;
  iupacName: string;
  category: 'Pharma' | 'Cosmetics' | 'Paints' | 'Food' | 'Textiles' | 'Industrial';
  grade: string;
  purity: number;
  moq: number;
  moqUnit: string;
  indicativePrice: number;
  currency: string;
  supplier: {
    name: string;
    location: string;
    isVerified: boolean;
    rating: number;
  };
  hazardClass: 'NON_HAZARDOUS' | 'FLAMMABLE' | 'CORROSIVE' | 'TOXIC' | 'OXIDIZING';
  requiresLicense: boolean;
  requiredDocType?: string;
  stockQty: number;
  leadTimeDays: number;
  description: string;
  specifications: {
    appearance: string;
    boilingPoint?: string;
    meltingPoint?: string;
    density?: string;
    storageConditions: string;
  };
}

export const sampleChemicals: ChemicalProduct[] = [
  {
    id: 'chem-001',
    name: 'Refined Glycerin (Glycerol)',
    casNumber: '56-81-5',
    iupacName: 'Propane-1,2,3-triol',
    category: 'Cosmetics',
    grade: 'USP / Pharma Grade',
    purity: 99.7,
    moq: 1000,
    moqUnit: 'kg',
    indicativePrice: 115,
    currency: 'INR',
    supplier: {
      name: 'Gujarat Oleo Chemicals Ltd.',
      location: 'Dahej, Gujarat',
      isVerified: true,
      rating: 4.9,
    },
    hazardClass: 'NON_HAZARDOUS',
    requiresLicense: false,
    stockQty: 48000,
    leadTimeDays: 3,
    description: 'High purity refined vegetable-origin glycerin meeting United States Pharmacopeia (USP) and Indian Pharmacopoeia (IP) standards.',
    specifications: {
      appearance: 'Clear, colorless, viscous liquid',
      boilingPoint: '290 °C',
      density: '1.261 g/cm³',
      storageConditions: 'Store in cool, dry ventilated area away from moisture.',
    },
  },
  {
    id: 'chem-002',
    name: 'Citric Acid Anhydrous',
    casNumber: '77-92-9',
    iupacName: '2-hydroxypropane-1,2,3-tricarboxylic acid',
    category: 'Food',
    grade: 'Food Grade (FSSAI / BP)',
    purity: 99.5,
    moq: 500,
    moqUnit: 'kg',
    indicativePrice: 92,
    currency: 'INR',
    supplier: {
      name: 'Auro Organics India Pvt. Ltd.',
      location: 'Ankleshwar, Gujarat',
      isVerified: true,
      rating: 4.8,
    },
    hazardClass: 'NON_HAZARDOUS',
    requiresLicense: false,
    stockQty: 25000,
    leadTimeDays: 4,
    description: 'White crystalline organic acid widely used as an acidulant, preservative, and flavoring agent in food, beverage, and pharma applications.',
    specifications: {
      appearance: 'White crystalline powder or granules',
      meltingPoint: '153 °C',
      density: '1.665 g/cm³',
      storageConditions: 'Keep container tightly closed in a dry and well-ventilated place.',
    },
  },
  {
    id: 'chem-003',
    name: 'Titanium Dioxide (Rutile)',
    casNumber: '13463-67-7',
    iupacName: 'Titanium(IV) oxide',
    category: 'Paints',
    grade: 'Pigment Grade (R-902+)',
    purity: 98.0,
    moq: 2000,
    moqUnit: 'kg',
    indicativePrice: 240,
    currency: 'INR',
    supplier: {
      name: 'Trans-India Pigments Corp.',
      location: 'Kochi, Kerala',
      isVerified: true,
      rating: 4.7,
    },
    hazardClass: 'NON_HAZARDOUS',
    requiresLicense: false,
    stockQty: 60000,
    leadTimeDays: 5,
    description: 'Chloride-process rutile pigment offering superior opacity, high chalk resistance, and exceptional exterior weatherability in coatings.',
    specifications: {
      appearance: 'Fine white powder',
      boilingPoint: '2972 °C',
      density: '4.23 g/cm³',
      storageConditions: 'Store in moisture-proof 25kg multi-wall paper bags.',
    },
  },
  {
    id: 'chem-004',
    name: 'Sodium Lauryl Sulfate (SLS Needles)',
    casNumber: '151-21-3',
    iupacName: 'Sodium dodecyl sulfate',
    category: 'Cosmetics',
    grade: 'Cosmetic Grade (95% Active)',
    purity: 95.0,
    moq: 500,
    moqUnit: 'kg',
    indicativePrice: 165,
    currency: 'INR',
    supplier: {
      name: 'Coastal Surfactants Ltd.',
      location: 'Navi Mumbai, Maharashtra',
      isVerified: true,
      rating: 4.8,
    },
    hazardClass: 'FLAMMABLE',
    requiresLicense: false,
    stockQty: 18000,
    leadTimeDays: 2,
    description: 'High active anionic surfactant with exceptional foaming and detergency properties, widely formulated in shampoos and detergents.',
    specifications: {
      appearance: 'White to pale yellow needles/granules',
      meltingPoint: '206 °C',
      density: '1.01 g/cm³',
      storageConditions: 'Keep away from heat, sparks, open flames. Store below 30°C.',
    },
  },
  {
    id: 'chem-005',
    name: 'Propylene Glycol (PG USP)',
    casNumber: '57-55-6',
    iupacName: 'Propane-1,2-diol',
    category: 'Pharma',
    grade: 'Pharma / IP / USP Grade',
    purity: 99.8,
    moq: 1000,
    moqUnit: 'kg',
    indicativePrice: 145,
    currency: 'INR',
    supplier: {
      name: 'Reliance Petchem Distributorship',
      location: 'Vadodara, Gujarat',
      isVerified: true,
      rating: 5.0,
    },
    hazardClass: 'NON_HAZARDOUS',
    requiresLicense: false,
    stockQty: 32000,
    leadTimeDays: 3,
    description: 'Pharmaceutical grade humectant and solvent, commonly utilized as a carrier for flavors, fragrances, and active pharmaceutical ingredients.',
    specifications: {
      appearance: 'Clear, colorless, odorless liquid',
      boilingPoint: '188.2 °C',
      density: '1.036 g/cm³',
      storageConditions: 'Hygroscopic. Keep in tightly sealed containers in a dry place.',
    },
  },
  {
    id: 'chem-006',
    name: 'Nitric Acid 68% Industrial',
    casNumber: '7697-37-2',
    iupacName: 'Nitric acid',
    category: 'Industrial',
    grade: 'Technical / Commercial',
    purity: 68.0,
    moq: 5000,
    moqUnit: 'kg',
    indicativePrice: 42,
    currency: 'INR',
    supplier: {
      name: 'Deepak Fertilisers & Petrochemicals',
      location: 'Taloja, Maharashtra',
      isVerified: true,
      rating: 4.9,
    },
    hazardClass: 'CORROSIVE',
    requiresLicense: true,
    requiredDocType: 'EXPLOSIVE_PERMIT',
    stockQty: 80000,
    leadTimeDays: 7,
    description: 'Concentrated mineral acid used in fertilizer synthesis, metal etching, and chemical intermediate manufacturing. Highly regulated.',
    specifications: {
      appearance: 'Clear to yellowish fuming liquid',
      boilingPoint: '121 °C',
      density: '1.41 g/cm³',
      storageConditions: 'Requires PESO explosive precursor compliance & acid-resistant tanks.',
    },
  },
];
