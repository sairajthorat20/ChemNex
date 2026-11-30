import { PrismaClient, Role, CompanyStatus, HazardClass, DocumentType, DocumentStatus, RfqStatus, QuoteStatus, OrderStatus } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting ChemNex PostgreSQL database seeding...');

  // 1. Clean existing data in reverse order of foreign keys
  try {
    await prisma.auditLog.deleteMany();
    await prisma.shipment.deleteMany();
    await prisma.order.deleteMany();
    await prisma.quotation.deleteMany();
    await prisma.rfq.deleteMany();
    await prisma.chemical.deleteMany();
    await prisma.document.deleteMany();
    await prisma.company.deleteMany();
    await prisma.user.deleteMany();
    console.log('🧹 Purged previous records.');
  } catch (err) {
    console.warn('⚠️ Table purge note (first run or empty schema):', (err as Error).message);
  }

  // 2. Create Users
  const buyerUser = await prisma.user.create({
    data: {
      email: 'buyer@chemnex.in',
      name: 'Rajesh Kulkarni',
      role: Role.BUYER,
      passwordHash: 'argon2id$v=19$m=65536,t=3,p=4$ChemNexSecure2026',
    },
  });

  const supplierUser = await prisma.user.create({
    data: {
      email: 'supplier@chemnex.in',
      name: 'Vikram Shah',
      role: Role.SUPPLIER,
      passwordHash: 'argon2id$v=19$m=65536,t=3,p=4$ChemNexSecure2026',
    },
  });

  const adminUser = await prisma.user.create({
    data: {
      email: 'admin@chemnex.in',
      name: 'Meera Deshmukh',
      role: Role.ADMIN,
      passwordHash: 'argon2id$v=19$m=65536,t=3,p=4$ChemNexSecure2026',
    },
  });

  console.log('✅ Created 3 core users: Buyer, Supplier, Admin.');

  // 3. Create Companies
  const buyerCompany = await prisma.company.create({
    data: {
      userId: buyerUser.id,
      name: 'Bharat Formulations Pvt. Ltd.',
      businessType: 'Formulation Manufacturer',
      industryType: 'Pharmaceuticals & Healthcare',
      gstin: '27AABCD1928L1Z9',
      pan: 'AABCD1928L',
      address: 'Plot 42, MIDC Industrial Area',
      city: 'Tarapur',
      state: 'Maharashtra',
      country: 'India',
      postalCode: '401506',
      status: CompanyStatus.VERIFIED,
      verifiedAt: new Date(),
    },
  });

  const supplierCompany = await prisma.company.create({
    data: {
      userId: supplierUser.id,
      name: 'Aarti Specialty Chemicals Ltd.',
      businessType: 'Primary Chemical Synthesizer',
      industryType: 'Specialty & Basic Chemicals',
      gstin: '24AABCS9102R1Z1',
      pan: 'AABCS9102R',
      address: 'Sector 3, Dahej PCPIR Zone',
      city: 'Dahej',
      state: 'Gujarat',
      country: 'India',
      postalCode: '392130',
      status: CompanyStatus.VERIFIED,
      verifiedAt: new Date(),
    },
  });

  console.log('✅ Created verified buyer and supplier companies.');

  // 4. Create Statutory Documents
  await prisma.document.createMany({
    data: [
      {
        companyId: buyerCompany.id,
        type: DocumentType.GSTIN_CERTIFICATE,
        name: 'Form GST REG-06 Certificate',
        fileUrl: 'https://s3.ap-south-1.amazonaws.com/chemnex-vault/gst_bharat.pdf',
        status: DocumentStatus.VERIFIED,
        reviewedAt: new Date(),
      },
      {
        companyId: buyerCompany.id,
        type: DocumentType.POLLUTION_NOC,
        name: 'MPCB Hazardous Waste Consent to Operate',
        fileUrl: 'https://s3.ap-south-1.amazonaws.com/chemnex-vault/mpcb_noc.pdf',
        status: DocumentStatus.VERIFIED,
        expiryDate: new Date('2026-12-18'),
        reviewedAt: new Date(),
      },
      {
        companyId: supplierCompany.id,
        type: DocumentType.EXPLOSIVE_PERMIT,
        name: 'PESO Form XI Bulk Storage Licence',
        fileUrl: 'https://s3.ap-south-1.amazonaws.com/chemnex-vault/peso_aarti.pdf',
        status: DocumentStatus.VERIFIED,
        reviewedAt: new Date(),
      },
    ],
  });

  console.log('✅ Created statutory KYC and regulatory documents.');

  // 5. Create Chemical Catalog
  const glycerin = await prisma.chemical.create({
    data: {
      supplierId: supplierCompany.id,
      name: 'Refined Glycerin 99.7% (Vegetable Origin)',
      casNumber: '56-81-5',
      iupacName: 'Propane-1,2,3-triol',
      category: 'Alcohol',
      grade: 'USP / Pharma Grade',
      purity: 99.7,
      moq: 1000,
      moqUnit: 'kg',
      unitPrice: 115,
      currency: 'INR',
      stockQuantity: 45000,
      leadTimeDays: 5,
      originLocation: 'Dahej, Gujarat',
      hazardClass: HazardClass.NON_HAZARDOUS,
      packagingType: '250kg HM-HDPE Drums',
      sdsUrl: 'https://s3.ap-south-1.amazonaws.com/chemnex-vault/sds_glycerin.pdf',
      coaUrl: 'https://s3.ap-south-1.amazonaws.com/chemnex-vault/coa_glycerin.pdf',
      requiresLicense: false,
    },
  });

  const ipa = await prisma.chemical.create({
    data: {
      supplierId: supplierCompany.id,
      name: 'Isopropyl Alcohol (Electronic Grade 99.9%)',
      casNumber: '67-63-0',
      iupacName: 'Propan-2-ol',
      category: 'Solvent',
      grade: 'Electronic / Pharma Grade',
      purity: 99.9,
      moq: 2000,
      moqUnit: 'L',
      unitPrice: 135,
      currency: 'INR',
      stockQuantity: 28000,
      leadTimeDays: 7,
      originLocation: 'Dahej, Gujarat',
      hazardClass: HazardClass.FLAMMABLE,
      unNumber: 'UN 1219',
      packagingType: '200L Steel Drums / ISO Tank',
      sdsUrl: 'https://s3.ap-south-1.amazonaws.com/chemnex-vault/sds_ipa.pdf',
      requiresLicense: true,
      requiredDocType: DocumentType.EXPLOSIVE_PERMIT,
    },
  });

  const aceticAnhydride = await prisma.chemical.create({
    data: {
      supplierId: supplierCompany.id,
      name: 'Acetic Anhydride (Technical Grade 99.5%)',
      casNumber: '108-24-7',
      iupacName: 'Acetyl acetate',
      category: 'Acid',
      grade: 'Technical / Controlled',
      purity: 99.5,
      moq: 5000,
      moqUnit: 'kg',
      unitPrice: 180,
      currency: 'INR',
      stockQuantity: 12000,
      leadTimeDays: 14,
      originLocation: 'Vapi, Gujarat',
      hazardClass: HazardClass.CORROSIVE,
      unNumber: 'UN 1715',
      packagingType: 'Dedicated SS316 ISO Tankers',
      requiresLicense: true,
      requiredDocType: DocumentType.DRUG_LICENSE,
    },
  });

  const nitricAcid = await prisma.chemical.create({
    data: {
      supplierId: supplierCompany.id,
      name: 'Nitric Acid 68% (Industrial Grade)',
      casNumber: '7697-37-2',
      iupacName: 'Nitric acid',
      category: 'Acid',
      grade: 'Industrial',
      purity: 68.0,
      moq: 3000,
      moqUnit: 'kg',
      unitPrice: 42,
      currency: 'INR',
      stockQuantity: 50000,
      leadTimeDays: 4,
      originLocation: 'Bharuch, Gujarat',
      hazardClass: HazardClass.OXIDIZING,
      unNumber: 'UN 2031',
      packagingType: '35kg Carboys / Bulk Tankers',
      requiresLicense: true,
      requiredDocType: DocumentType.EXPLOSIVE_PERMIT,
    },
  });

  console.log('✅ Created Chemical listings with full regulatory hazard attributes.');

  // 6. Create RFQ, Quotation, and Order
  const rfq = await prisma.rfq.create({
    data: {
      buyerId: buyerUser.id,
      chemicalId: glycerin.id,
      quantity: 10000,
      unit: 'kg',
      targetPrice: 110,
      deliveryPincode: '401506',
      requiredByDate: new Date('2026-12-25'),
      notes: 'Monthly requirement for ointment formulation batch #4812.',
      status: RfqStatus.ACCEPTED,
    },
  });

  const quotation = await prisma.quotation.create({
    data: {
      rfqId: rfq.id,
      supplierId: supplierCompany.id,
      unitPrice: 108.5,
      currency: 'INR',
      validUntil: new Date('2026-12-30'),
      leadTimeDays: 5,
      paymentTerms: 'Net 30 Days after CoA Verification',
      deliveryTerms: 'FOR Tarapur Plant (Inclusive of Transit Insurance)',
      notes: 'Best batch price for 10 MT dispatch via dedicated tanker.',
      status: QuoteStatus.ACCEPTED,
    },
  });

  const order = await prisma.order.create({
    data: {
      rfqId: rfq.id,
      quotationId: quotation.id,
      buyerId: buyerUser.id,
      orderNumber: 'PO-ASC-2026-4812',
      totalAmount: 1280300, // 10,000 * 108.5 + 18% GST
      currency: 'INR',
      status: OrderStatus.IN_TRANSIT,
      poDocumentUrl: 'https://s3.ap-south-1.amazonaws.com/chemnex-vault/po-4812.pdf',
    },
  });

  await prisma.shipment.create({
    data: {
      orderId: order.id,
      trackingNumber: 'TRK-MH48-9921',
      carrier: 'V-Trans Industrial Tankers Ltd.',
      currentStatus: 'Dispatched from Dahej SEZ Plant • In Transit via NH-48',
      estimatedDelivery: new Date('2026-12-03'),
      dispatchDate: new Date(),
    },
  });

  console.log('✅ Seeded live Procurement Tender, Accepted Quote, PO, and Shipment.');
  console.log('✨ Database seeding successfully completed!');
}

main()
  .catch((e) => {
    console.error('❌ Error during database seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
