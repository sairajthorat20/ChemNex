import { NextRequest, NextResponse } from 'next/server';
import prisma, { executeWithFallback } from '@/lib/prisma';
import { sampleRfqData } from '@/lib/procurement-data';
import { getServerSession } from '@/lib/session-server';

export const dynamic = 'force-dynamic';

const fallbackQuotes = sampleRfqData.quotes.map((q) => ({
  id: q.id,
  rfqId: sampleRfqData.id,
  supplier: {
    name: q.supplierName,
    city: q.plantLocation,
  },
  unitPrice: q.unitPrice,
  leadTimeDays: q.leadTimeDays,
  paymentTerms: q.paymentTerms,
  deliveryTerms: q.deliveryTerms,
  status: 'SUBMITTED',
  createdAt: new Date(),
}));

export async function GET() {
  try {
    const quotations = await executeWithFallback<any>(
      async () => {
        return await prisma.quotation.findMany({
          include: {
            rfq: {
              include: {
                chemical: true,
              },
            },
            supplier: true,
          },
          orderBy: { createdAt: 'desc' },
        });
      },
      fallbackQuotes
    );

    return NextResponse.json({
      success: true,
      count: quotations.length,
      quotations,
    });
  } catch (error) {
    console.error('Error fetching quotations:', error);
    return NextResponse.json({ success: false, error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(request);
    if (!session) {
      return NextResponse.json(
        { success: false, error: 'Authentication required to submit quotations.' },
        { status: 401 }
      );
    }
    if (session.role !== 'SUPPLIER' && session.role !== 'ADMIN') {
      return NextResponse.json(
        { success: false, error: 'Only verified Supplier accounts can submit quotations.' },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { rfqId, supplierId, unitPrice, validUntil, leadTimeDays, paymentTerms, deliveryTerms, notes } = body;

    if (!rfqId || !unitPrice) {
      return NextResponse.json(
        { success: false, error: 'Missing mandatory fields: rfqId, unitPrice' },
        { status: 400 }
      );
    }

    const newQuotation = await executeWithFallback<any>(
      async () => {
        let targetSupplierId = supplierId;
        if (!targetSupplierId) {
          const actorCompany = await prisma.company.findUnique({
            where: { userId: session.id },
          });
          targetSupplierId = actorCompany?.id;
        }
        if (!targetSupplierId) {
          const fallbackSupplier = await prisma.company.findFirst({
            where: { status: 'VERIFIED' },
          });
          targetSupplierId = fallbackSupplier?.id;
        }

        if (!targetSupplierId) throw new Error('No verified supplier company found.');

        return await prisma.quotation.create({
          data: {
            rfqId,
            supplierId: targetSupplierId,
            unitPrice: parseFloat(unitPrice),
            validUntil: validUntil ? new Date(validUntil) : new Date(Date.now() + 30 * 86400000),
            leadTimeDays: parseInt(leadTimeDays || '7', 10),
            paymentTerms: paymentTerms || 'Net 30 Days',
            deliveryTerms: deliveryTerms || 'FOR Destination',
            notes: notes ? notes.trim() : null,
          },
        });
      },
      {
        id: `quote_${Date.now()}`,
        rfqId,
        unitPrice: parseFloat(unitPrice),
        status: 'SUBMITTED',
        createdAt: new Date(),
      }
    );

    return NextResponse.json(
      {
        success: true,
        message: 'Supplier quotation bid recorded successfully.',
        quotation: newQuotation,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error submitting quotation:', error);
    return NextResponse.json({ success: false, error: (error as Error).message }, { status: 500 });
  }
}
