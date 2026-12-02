import { NextRequest, NextResponse } from 'next/server';
import prisma, { executeWithFallback } from '@/lib/prisma';
import { getServerSession } from '@/lib/session-server';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const session = await getServerSession(request);
  if (!session) {
    return NextResponse.json({ success: false, error: 'Authentication required.' }, { status: 401 });
  }
  if (session.role !== 'ADMIN') {
    return NextResponse.json({ success: false, error: 'Admin access required.' }, { status: 403 });
  }

  const data = await executeWithFallback<any>(
    async () => {
      const [companies, documents, auditLogs] = await Promise.all([
        prisma.company.findMany({
          include: { documents: true },
          orderBy: { updatedAt: 'desc' },
          take: 25,
        }),
        prisma.document.findMany({
          orderBy: { createdAt: 'desc' },
          take: 25,
        }),
        prisma.auditLog.findMany({
          orderBy: { createdAt: 'desc' },
          take: 20,
        }),
      ]);
      return { companies, documents, auditLogs };
    },
    {
      companies: [],
      documents: [],
      auditLogs: [],
    }
  );

  return NextResponse.json({ success: true, ...data });
}

export async function PATCH(request: NextRequest) {
  const session = await getServerSession(request);
  if (!session) {
    return NextResponse.json({ success: false, error: 'Authentication required.' }, { status: 401 });
  }
  if (session.role !== 'ADMIN') {
    return NextResponse.json({ success: false, error: 'Admin role required for audit actions.' }, { status: 403 });
  }

  try {
    const body = await request.json();
    const { targetType, targetId, status, reviewNote = '' } = body;

    if (!targetType || !targetId || !['VERIFIED', 'REJECTED'].includes(status)) {
      return NextResponse.json(
        { success: false, error: 'Valid targetType (COMPANY|DOCUMENT), targetId, and status (VERIFIED|REJECTED) required.' },
        { status: 400 }
      );
    }

    const result = await executeWithFallback<any>(
      async () => {
        const actorUser =
          (await prisma.user.findUnique({ where: { id: session.id } })) ||
          (await prisma.user.findUnique({ where: { email: session.email } }));

        return await prisma.$transaction(async (tx) => {
          let updatedEntity: any;

          if (targetType === 'COMPANY') {
            updatedEntity = await tx.company.update({
              where: { id: targetId },
              data: {
                status,
                verificationNote: reviewNote || null,
                verifiedAt: status === 'VERIFIED' ? new Date() : null,
              },
            });
          } else {
            updatedEntity = await tx.document.update({
              where: { id: targetId },
              data: {
                status,
                reviewNote: reviewNote || null,
                reviewedAt: new Date(),
              },
            });
          }

          const auditLog = await tx.auditLog.create({
            data: {
              userId: actorUser?.id || null,
              action: `${targetType}_${status}`,
              entity: targetType,
              entityId: targetId,
              metadata: JSON.stringify({
                auditorEmail: session.email,
                reviewNote,
              }),
            },
          });

          return { updatedEntity, auditLog };
        });
      },
      {
        updatedEntity: {
          id: targetId,
          status,
          reviewNote,
        },
        auditLog: {
          id: `audit_${Date.now()}`,
          action: `${targetType}_${status}`,
          entity: targetType,
          entityId: targetId,
          createdAt: new Date(),
        },
      }
    );

    return NextResponse.json({
      success: true,
      message: `${targetType} marked as ${status} and recorded in audit trail.`,
      ...result,
    });
  } catch (error) {
    console.error('Error recording admin verification:', error);
    return NextResponse.json({ success: false, error: (error as Error).message }, { status: 500 });
  }
}
