import { scryptSync, randomBytes, timingSafeEqual } from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import {
  SESSION_COOKIE_NAME,
  SignedSessionPayload,
  signSessionToken,
  verifySessionToken,
} from '@/lib/session-token';

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString('hex');
  const derived = scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  if (!storedHash || !storedHash.includes(':')) {
    return password === storedHash;
  }
  const [salt, keyHex] = storedHash.split(':');
  if (!salt || !keyHex) return false;
  try {
    const derived = scryptSync(password, salt, 64);
    const storedBuf = Buffer.from(keyHex, 'hex');
    if (derived.length !== storedBuf.length) return false;
    return timingSafeEqual(derived, storedBuf);
  } catch {
    return false;
  }
}

export async function getServerSession(
  request: NextRequest
): Promise<SignedSessionPayload | null> {
  const rawToken = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(rawToken);
}

function shouldUseSecureCookie(request?: NextRequest): boolean {
  if (request) {
    const forwardedProto = request.headers.get('x-forwarded-proto');
    if (forwardedProto) {
      return forwardedProto.split(',')[0].trim() === 'https';
    }
    return request.nextUrl.protocol === 'https:';
  }
  const configuredUrl = process.env.NEXTAUTH_URL || process.env.NEXT_PUBLIC_APP_URL || '';
  if (configuredUrl.startsWith('https://')) return true;
  if (configuredUrl.startsWith('http://')) return false;
  return Boolean(process.env.VERCEL);
}

export async function attachSessionCookie(
  response: NextResponse,
  user: Omit<SignedSessionPayload, 'exp'>,
  request?: NextRequest
): Promise<NextResponse> {
  const token = await signSessionToken(user);
  response.cookies.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: shouldUseSecureCookie(request),
    maxAge: 60 * 60 * 24 * 7,
    path: '/',
  });
  return response;
}

export function clearSessionCookie(
  response: NextResponse,
  request?: NextRequest
): NextResponse {
  response.cookies.set(SESSION_COOKIE_NAME, '', {
    httpOnly: true,
    sameSite: 'lax',
    secure: shouldUseSecureCookie(request),
    maxAge: 0,
    path: '/',
  });
  return response;
}
