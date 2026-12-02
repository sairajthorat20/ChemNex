import { NextResponse } from 'next/server';
import { clearSessionCookie } from '@/lib/session-server';

export const dynamic = 'force-dynamic';

export async function POST() {
  const response = NextResponse.json({
    success: true,
    message: 'Signed out cleanly.',
  });
  return clearSessionCookie(response);
}
