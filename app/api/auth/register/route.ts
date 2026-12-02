import { NextRequest, NextResponse } from 'next/server';
import prisma, { executeWithFallback } from '@/lib/prisma';
import { attachSessionCookie, hashPassword } from '@/lib/session-server';
import { SessionRole, SignedSessionPayload } from '@/lib/session-token';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      name,
      email,
      password,
      role = 'BUYER',
      companyName,
    } = body;

    if (!name || !email || !password || !companyName) {
      return NextResponse.json(
        { success: false, error: 'Name, email, company name, and password are required.' },
        { status: 400 }
      );
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const normalizedRole = (String(role).toUpperCase() === 'SUPPLIER' ? 'SUPPLIER' : 'BUYER') as SessionRole;

    const fallbackUser = {
      id: `usr_${Date.now()}`,
      name: String(name).trim(),
      email: normalizedEmail,
      role: normalizedRole,
      companyName: String(companyName).trim(),
      isVerified: false,
    };

    type RegisterResult =
      | { kind: 'ok'; user: Omit<SignedSessionPayload, 'exp'> }
      | { kind: 'email_exists' };

    const registerResult = await executeWithFallback<RegisterResult>(
      async () => {
        const existing = await prisma.user.findUnique({
          where: { email: normalizedEmail },
        });
        if (existing) {
          return { kind: 'email_exists' };
        }

        const passwordHash = hashPassword(String(password));
        const created = await prisma.user.create({
          data: {
            email: normalizedEmail,
            name: String(name).trim(),
            passwordHash,
            role: normalizedRole,
            company: {
              create: {
                name: String(companyName).trim(),
                businessType: normalizedRole === 'SUPPLIER' ? 'Manufacturer' : 'Industrial Buyer',
                industryType: 'Chemicals',
                status: 'PENDING',
              },
            },
          },
          include: { company: true },
        });

        return {
          kind: 'ok',
          user: {
            id: created.id,
            name: created.name,
            email: created.email,
            role: created.role as SessionRole,
            companyName: created.company?.name || fallbackUser.companyName,
            isVerified: false,
          },
        };
      },
      { kind: 'ok', user: fallbackUser }
    );

    if (registerResult.kind === 'email_exists') {
      return NextResponse.json(
        { success: false, error: 'An account with this work email already exists.' },
        { status: 409 }
      );
    }

    const userRecord = registerResult.user;

    const response = NextResponse.json(
      {
        success: true,
        user: userRecord,
      },
      { status: 201 }
    );

    await attachSessionCookie(response, userRecord, request);
    return response;
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { success: false, error: 'Registration failed.' },
      { status: 500 }
    );
  }
}
