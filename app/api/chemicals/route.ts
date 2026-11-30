import { NextRequest, NextResponse } from 'next/server';
import prisma, { executeWithFallback } from '@/lib/prisma';
import { sampleChemicals } from '@/lib/mock-data';
import { validateCasNumber, sanitizeSearchQuery } from '@/lib/compliance';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = sanitizeSearchQuery(searchParams.get('q'));
    const category = searchParams.get('category') || '';
    const grade = searchParams.get('grade') || '';
    const limit = Math.min(parseInt(searchParams.get('limit') || '50', 10), 100);

    const chemicals = await executeWithFallback<any>(
      async () => {
        const whereClause: any = {};

        if (query) {
          whereClause.OR = [
            { name: { contains: query, mode: 'insensitive' } },
            { casNumber: { contains: query, mode: 'insensitive' } },
            { iupacName: { contains: query, mode: 'insensitive' } },
          ];
        }

        if (category) {
          whereClause.category = { contains: category, mode: 'insensitive' };
        }

        if (grade) {
          whereClause.grade = { contains: grade, mode: 'insensitive' };
        }

        const items = await prisma.chemical.findMany({
          where: whereClause,
          include: {
            supplier: {
              select: {
                id: true,
                name: true,
                city: true,
                state: true,
                status: true,
              },
            },
          },
          take: limit,
          orderBy: { createdAt: 'desc' },
        });

        return items;
      },
      // Fallback in-memory dataset
      sampleChemicals.filter((c) => {
        const matchesQuery =
          !query ||
          c.name.toLowerCase().includes(query.toLowerCase()) ||
          c.casNumber.toLowerCase().includes(query.toLowerCase());
        const matchesCat =
          !category || c.category.toLowerCase().includes(category.toLowerCase());
        return matchesQuery && matchesCat;
      })
    );

    return NextResponse.json({
      success: true,
      count: chemicals.length,
      chemicals,
    });
  } catch (error) {
    console.error('Error fetching chemicals:', error);
    return NextResponse.json(
      { success: false, error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      name,
      casNumber,
      category,
      grade,
      purity,
      moq,
      moqUnit = 'kg',
      unitPrice,
      supplierId,
      packagingType,
      hazardClass = 'NON_HAZARDOUS',
    } = body;

    // 1. Validation
    if (!name || !casNumber || !category || !unitPrice) {
      return NextResponse.json(
        { success: false, error: 'Missing mandatory fields: name, casNumber, category, unitPrice' },
        { status: 400 }
      );
    }

    const casValidation = validateCasNumber(casNumber);
    if (!casValidation.isValid) {
      return NextResponse.json(
        { success: false, error: casValidation.error },
        { status: 422 }
      );
    }

    // 2. Persist to PostgreSQL via Prisma
    const newChemical = await executeWithFallback<any>(
      async () => {
        // Resolve a valid supplier company or use first verified supplier
        let targetSupplierId = supplierId;
        if (!targetSupplierId) {
          const defaultSupplier = await prisma.company.findFirst({
            where: { status: 'VERIFIED' },
          });
          targetSupplierId = defaultSupplier?.id;
        }

        if (!targetSupplierId) {
          throw new Error('No verified supplier company found to attach listing.');
        }

        return await prisma.chemical.create({
          data: {
            supplierId: targetSupplierId,
            name: name.trim(),
            casNumber: casNumber.trim(),
            category: category.trim(),
            grade: grade || 'Technical Grade',
            purity: parseFloat(purity) || 99.0,
            moq: parseFloat(moq) || 500,
            moqUnit,
            unitPrice: parseFloat(unitPrice),
            packagingType: packagingType || 'Standard Drums',
            hazardClass: hazardClass as any,
          },
        });
      },
      // Fallback simulated object
      {
        id: `chem_${Date.now()}`,
        name,
        casNumber,
        category,
        grade: grade || 'Technical Grade',
        purity: parseFloat(purity) || 99.0,
        moq: parseFloat(moq) || 500,
        moqUnit,
        unitPrice: parseFloat(unitPrice),
        packagingType: packagingType || 'Standard Drums',
        createdAt: new Date(),
      }
    );

    return NextResponse.json(
      {
        success: true,
        message: 'Chemical listing published successfully.',
        chemical: newChemical,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating chemical listing:', error);
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}
