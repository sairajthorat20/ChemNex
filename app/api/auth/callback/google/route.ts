import { NextRequest, NextResponse } from 'next/server';
import prisma, { executeWithFallback } from '@/lib/prisma';
import { attachSessionCookie } from '@/lib/session-server';
import { SessionRole } from '@/lib/session-token';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get('code');
  const state = searchParams.get('state') || 'buyer';

  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;

  if (!code || !clientId || !clientSecret) {
    return NextResponse.redirect(
      new URL('/login?error=GoogleCredentialsNotConfigured', request.url)
    );
  }

  try {
    const redirectUri = `${new URL(request.url).origin}/api/auth/callback/google`;

    // 1. Exchange code for access token
    const tokenResponse = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: redirectUri,
        grant_type: 'authorization_code',
      }),
    });

    const tokenData = await tokenResponse.json();

    if (!tokenResponse.ok || !tokenData.access_token) {
      console.error('Google token exchange error:', tokenData);
      return NextResponse.redirect(new URL('/login?error=TokenExchangeFailed', request.url));
    }

    // 2. Fetch user profile from Google UserInfo endpoint
    const userResponse = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    });

    const googleUser = await userResponse.json();
    const role: SessionRole = state === 'supplier' ? 'SUPPLIER' : 'BUYER';
    const normalizedEmail = String(googleUser.email || '').trim().toLowerCase();
    const displayName = String(googleUser.name || normalizedEmail.split('@')[0] || 'ChemNex User');
    const defaultCompany =
      role === 'SUPPLIER' ? 'ChemNex Verified Supplier' : 'ChemNex Enterprise Buyer';

    // 3. Upsert Google user in PostgreSQL via resilient executeWithFallback
    const sessionUser = await executeWithFallback(
      async () => {
        const existing = await prisma.user.findUnique({
          where: { email: normalizedEmail },
          include: { company: true },
        });
        if (existing) {
          return {
            id: existing.id,
            name: existing.name,
            email: existing.email,
            role: existing.role as SessionRole,
            companyName: existing.company?.name || defaultCompany,
            isVerified: existing.company?.status === 'VERIFIED' || true,
          };
        }
        const created = await prisma.user.create({
          data: {
            email: normalizedEmail,
            name: displayName,
            passwordHash: 'google-oauth-account',
            role,
          },
        });
        return {
          id: created.id,
          name: created.name,
          email: created.email,
          role: created.role as SessionRole,
          companyName: defaultCompany,
          isVerified: true,
        };
      },
      {
        id: `usr_google_${Date.now()}`,
        name: displayName,
        email: normalizedEmail,
        role,
        companyName: defaultCompany,
        isVerified: true,
      }
    );

    const redirectTarget = role === 'SUPPLIER' ? '/supplier/dashboard' : '/buyer/dashboard';
    const response = NextResponse.redirect(new URL(redirectTarget, request.url));

    await attachSessionCookie(response, sessionUser, request);
    return response;
  } catch (err) {
    console.error('Google Auth callback error:', err);
    return NextResponse.redirect(new URL('/login?error=GoogleAuthFailed', request.url));
  }
}
