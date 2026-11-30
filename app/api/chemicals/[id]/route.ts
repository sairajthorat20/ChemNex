import { NextRequest, NextResponse } from 'next/server';
import prisma, { executeWithFallback } from '@/lib/prisma';
import { sampleChemicals } from '@/lib/mock-data';
import { evaluateChemicalEligibility } from '@/lib/compliance';

export const dynamic = 'force-dynamic';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const { id } = params;

  try {
    const chemical = await executeWithFallback<any>(
      async () => {
        const item = await prisma.chemical.findUnique({
          where: { id },
          include: {
            supplier: {
              select: {
                id: true,
                name: true,
                businessType: true,
                city: true,
                state: true,
                status: true,
                gstin: true,
              },
            },
          },
        });
        if (!item) throw new Error('Not found in database');
        return item;
      },
      // Fallback
      sampleChemicals.find((c) => c.id === id) || sampleChemicals[0]
    );

    if (!chemical) {
      return NextResponse.json(
        { success: false, error: 'Chemical not found' },
        { status: 404 }
      );
    }

    const compliance = evaluateChemicalEligibility(id);

    return NextResponse.json({
      success: true,
      chemical,
      compliance,
    });
  } catch (error) {
    console.error('Error fetching chemical by id:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to retrieve chemical record' },
      { status: 500 }
    );
  }
}
