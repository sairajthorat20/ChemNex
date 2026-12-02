import { NextRequest, NextResponse } from 'next/server';
import prisma, { executeWithFallback } from '@/lib/prisma';
import { sampleRfqData } from '@/lib/procurement-data';
import { getServerSession } from '@/lib/session-server';
import { evaluateChemicalEligibility } from '@/lib/compliance';

export const dynamic = 'force-dynamic';

const fallbackRfqs = [
  {
    id: sampleRfqData.id,
    chemicalId: 'chem-001',
    chemical: {
      name: sampleRfqData.chemicalName,
      casNumber: sampleRfqData.casNumber,
    },
    quantity: sampleRfqData.quantity,
    unit: sampleRfqData.unit,
    deliveryPincode: '401506',
    status: 'OPEN',
    createdAt: new Date(),
    quotations: sampleRfqData.quotes,
  },
];

export async function GET() {
  try {
    const rfqs = await executeWithFallback<any>(
      async () => {
        return await prisma.rfq.findMany({
          include: {
            chemical: true,
            buyer: {
              select: {
                id: true,
                name: true,
                email: true,
                company: true,
              },
            },
            quotations: true,
          },
          orderBy: { createdAt: 'desc' },
        });
      },
      fallbackRfqs
    );

    return NextResponse.json({
      success: true,
      count: rfqs.length,
      rfqs,
    });
  } catch (error) {
    console.error('Error fetching RFQs:', error);
    return NextResponse.json({ success: false, error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(request);
    if (!session) {
      return NextResponse.json(
        { success: false, error: 'Authentication required to submit an RFQ.' },
        { status: 401 }
      );
    }
    if (session.role !== 'BUYER' && session.role !== 'ADMIN') {
      return NextResponse.json(
        { success: false, error: 'Only verified Buyer accounts can submit RFQs.' },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { chemicalId, quantity, unit = 'kg', targetPrice, deliveryPincode, requiredByDate, notes } = body;

    if (!chemicalId || !quantity || !deliveryPincode) {
      return NextResponse.json(
        { success: false, error: 'Missing mandatory fields: chemicalId, quantity, deliveryPincode' },
        { status: 400 }
      );
    }

    // Server-side statutory eligibility enforcement
    const eligibility = evaluateChemicalEligibility(String(chemicalId));
    if (!eligibility.canProceedToRfq) {
      return NextResponse.json(
        {
          success: false,
          error: eligibility.actionRequired || eligibility.headline,
          eligibility,
        },
        { status: 403 }
      );
    }

    const newRfq = await executeWithFallback<any>(
      async () => {
        const actorUser =
          (await prisma.user.findUnique({ where: { id: session.id } })) ||
          (await prisma.user.findUnique({ where: { email: session.email } }));

        if (!actorUser) throw new Error('Authenticated buyer record not found in database.');

        const targetChemical = await prisma.chemical.findUnique({
          where: { id: chemicalId },
        });
        if (targetChemical?.requiresLicense && !session.isVerified) {
          throw new Error('COMPLIANCE_BLOCKED');
        }

        return await prisma.rfq.create({
          data: {
            buyerId: actorUser.id,
            chemicalId,
            quantity: parseFloat(quantity),
            unit,
            targetPrice: targetPrice ? parseFloat(targetPrice) : null,
            deliveryPincode: deliveryPincode.trim(),
            requiredByDate: requiredByDate ? new Date(requiredByDate) : new Date(Date.now() + 14 * 86400000),
            notes: notes ? notes.trim() : null,
          },
        });
      },
      {
        id: `rfq_${Date.now()}`,
        buyerId: session.id,
        chemicalId,
        quantity: parseFloat(quantity),
        unit,
        targetPrice: targetPrice ? parseFloat(targetPrice) : null,
        deliveryPincode,
        status: 'OPEN',
        createdAt: new Date(),
      }
    );

    return NextResponse.json(
      {
        success: true,
        message: 'Tender RFQ published successfully to verified suppliers.',
        rfq: newRfq,
      },
      { status: 201 }
    );
  } catch (error) {
    if ((error as Error).message === 'COMPLIANCE_BLOCKED') {
      return NextResponse.json(
        {
          success: false,
          error: 'Statutory compliance clearance required before procuring licensed chemicals.',
        },
        { status: 403 }
      );
    }
    console.error('Error creating RFQ:', error);
    return NextResponse.json({ success: false, error: (error as Error).message }, { status: 500 });
  }
}
