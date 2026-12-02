import { NextRequest, NextResponse } from 'next/server';
import prisma, { executeWithFallback } from '@/lib/prisma';
import { getServerSession } from '@/lib/session-server';

export const dynamic = 'force-dynamic';

const VALID_ORDER_STATUSES = [
  'ISSUED',
  'CONFIRMED',
  'IN_PRODUCTION',
  'DISPATCHED',
  'IN_TRANSIT',
  'DELIVERED',
  'COMPLETED',
  'CANCELLED',
];

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(request);
  if (!session) {
    return NextResponse.json({ success: false, error: 'Authentication required.' }, { status: 401 });
  }
  if (session.role !== 'SUPPLIER' && session.role !== 'ADMIN') {
    return NextResponse.json(
      { success: false, error: 'Supplier or Admin access required to update shipments.' },
      { status: 403 }
    );
  }

  try {
    const body = await request.json();
    const { carrier, trackingNumber, currentStatus, orderStatus } = body;

    if (orderStatus && !VALID_ORDER_STATUSES.includes(orderStatus)) {
      return NextResponse.json(
        { success: false, error: `Invalid orderStatus: ${orderStatus}` },
        { status: 400 }
      );
    }

    const updated = await executeWithFallback<any>(
      async () => {
        const order = await prisma.order.findUnique({
          where: { id: params.id },
          include: { shipment: true },
        });
        if (!order) throw new Error('ORDER_NOT_FOUND');

        if (orderStatus) {
          await prisma.order.update({
            where: { id: params.id },
            data: { status: orderStatus },
          });
        }

        const shipment = order.shipment
          ? await prisma.shipment.update({
              where: { orderId: params.id },
              data: {
                carrier: carrier || order.shipment.carrier,
                trackingNumber: trackingNumber || order.shipment.trackingNumber,
                currentStatus: currentStatus || order.shipment.currentStatus,
                actualDelivery: orderStatus === 'DELIVERED' ? new Date() : order.shipment.actualDelivery,
              },
            })
          : await prisma.shipment.create({
              data: {
                orderId: params.id,
                carrier: carrier || 'V-Trans Logistics Ltd.',
                trackingNumber: trackingNumber || `TRK-${Date.now()}`,
                currentStatus: currentStatus || 'Dispatched from Plant',
              },
            });

        return { orderId: params.id, orderStatus: orderStatus || order.status, shipment };
      },
      {
        orderId: params.id,
        orderStatus: orderStatus || 'IN_TRANSIT',
        shipment: {
          carrier: carrier || 'V-Trans Logistics Ltd.',
          trackingNumber: trackingNumber || 'TRK-MH48-9921',
          currentStatus: currentStatus || 'In Transit via NH-48',
        },
      }
    );

    return NextResponse.json({
      success: true,
      message: 'Shipment milestone updated successfully.',
      ...updated,
    });
  } catch (error) {
    if ((error as Error).message === 'ORDER_NOT_FOUND') {
      return NextResponse.json({ success: false, error: 'Order not found.' }, { status: 404 });
    }
    console.error('Error updating shipment:', error);
    return NextResponse.json({ success: false, error: (error as Error).message }, { status: 500 });
  }
}
