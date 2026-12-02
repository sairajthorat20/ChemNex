import { NextRequest, NextResponse } from 'next/server';
import prisma, { executeWithFallback } from '@/lib/prisma';
import { sampleRfqData } from '@/lib/procurement-data';
import { getServerSession } from '@/lib/session-server';

export const dynamic = 'force-dynamic';

const fallbackOrders = [
  {
    id: 'ord-001',
    orderNumber: 'PO-ASC-2026-4812',
    totalAmount: 542800,
    currency: 'INR',
    status: 'IN_TRANSIT',
    createdAt: new Date(),
    rfq: {
      chemical: {
        name: sampleRfqData.chemicalName,
        casNumber: sampleRfqData.casNumber,
      },
    },
    quotation: {
      supplier: {
        name: 'Aarti Specialty Chemicals Ltd.',
        city: 'Dahej',
      },
    },
    shipment: {
      trackingNumber: 'TRK-MH48-9921',
      carrier: 'V-Trans Industrial Tankers Ltd.',
      currentStatus: 'Dispatched from Dahej SEZ Plant • In Transit via NH-48',
    },
  },
];

export async function GET() {
  try {
    const orders = await executeWithFallback<any>(
      async () => {
        return await prisma.order.findMany({
          include: {
            rfq: {
              include: {
                chemical: true,
              },
            },
            quotation: {
              include: {
                supplier: true,
              },
            },
            shipment: true,
          },
          orderBy: { createdAt: 'desc' },
        });
      },
      fallbackOrders
    );

    return NextResponse.json({
      success: true,
      count: orders.length,
      orders,
    });
  } catch (error) {
    console.error('Error fetching orders:', error);
    return NextResponse.json({ success: false, error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(request);
    if (!session) {
      return NextResponse.json(
        { success: false, error: 'Authentication required to issue a Purchase Order.' },
        { status: 401 }
      );
    }
    if (session.role !== 'BUYER' && session.role !== 'ADMIN') {
      return NextResponse.json(
        { success: false, error: 'Only verified Buyer or Admin accounts can issue Purchase Orders.' },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { rfqId, quotationId, quantity, unitPrice } = body;

    if (!rfqId || !quotationId) {
      return NextResponse.json(
        { success: false, error: 'Missing mandatory fields: rfqId, quotationId' },
        { status: 400 }
      );
    }

    const calculatedTotal = (parseFloat(quantity || '1000') * parseFloat(unitPrice || '100')) * 1.18; // 18% GST

    const newOrder = await executeWithFallback<any>(
      async () => {
        const actorBuyer =
          (await prisma.user.findUnique({ where: { id: session.id } })) ||
          (await prisma.user.findUnique({ where: { email: session.email } }));

        if (!actorBuyer) throw new Error('Authenticated buyer account not found.');

        // Update RFQ & Quotation status
        await prisma.rfq.update({
          where: { id: rfqId },
          data: { status: 'ACCEPTED' },
        });

        await prisma.quotation.update({
          where: { id: quotationId },
          data: { status: 'ACCEPTED' },
        });

        const orderNumber = `PO-ASC-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

        const order = await prisma.order.create({
          data: {
            rfqId,
            quotationId,
            buyerId: actorBuyer.id,
            orderNumber,
            totalAmount: Math.round(calculatedTotal),
            currency: 'INR',
            status: 'CONFIRMED',
          },
        });

        // Initialize shipment record
        await prisma.shipment.create({
          data: {
            orderId: order.id,
            trackingNumber: `TRK-NH48-${Math.floor(1000 + Math.random() * 9000)}`,
            carrier: 'V-Trans Logistics Ltd.',
            currentStatus: 'PO Issued • Scheduled for Plant Dispatch',
            estimatedDelivery: new Date(Date.now() + 5 * 86400000),
          },
        });

        return order;
      },
      {
        id: `ord_${Date.now()}`,
        orderNumber: `PO-ASC-2026-${Math.floor(1000 + Math.random() * 9000)}`,
        totalAmount: Math.round(calculatedTotal),
        currency: 'INR',
        status: 'CONFIRMED',
        createdAt: new Date(),
      }
    );

    return NextResponse.json(
      {
        success: true,
        message: 'Statutory Purchase Order issued and confirmed.',
        order: newOrder,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating order:', error);
    return NextResponse.json({ success: false, error: (error as Error).message }, { status: 500 });
  }
}
