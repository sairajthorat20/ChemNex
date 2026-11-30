import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get('code');
  const state = searchParams.get('state') || 'buyer';

  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;

  if (!code || !clientId || !clientSecret) {
    // If credentials aren't set in environment, redirect to login with notification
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

    // 3. Set cookie or redirect with session info
    const role = state === 'supplier' ? 'supplier' : 'buyer';
    const redirectTarget = role === 'supplier' ? '/supplier/dashboard' : '/buyer/dashboard';

    const response = NextResponse.redirect(new URL(redirectTarget, request.url));

    // Set secure auth cookie
    response.cookies.set('chemnex_google_user', JSON.stringify({
      email: googleUser.email,
      name: googleUser.name,
      picture: googleUser.picture,
      role: role.toUpperCase(),
    }), {
      httpOnly: false,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: '/',
    });

    return response;
  } catch (err) {
    console.error('Google Auth callback error:', err);
    return NextResponse.redirect(new URL('/login?error=GoogleAuthFailed', request.url));
  }
}
