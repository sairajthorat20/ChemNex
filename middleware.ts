import { NextRequest, NextResponse } from 'next/server';
import {
  SESSION_COOKIE_NAME,
  SessionRole,
  verifySessionToken,
} from '@/lib/session-token';

function getRoleHome(role: SessionRole): string {
  switch (role) {
    case 'ADMIN':
      return '/admin/dashboard';
    case 'SUPPLIER':
      return '/supplier/dashboard';
    default:
      return '/buyer/dashboard';
  }
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const method = request.method.toUpperCase();

  // Public catalog GET requests stay open
  if (pathname.startsWith('/api/chemicals') && method === 'GET') {
    return NextResponse.next();
  }

  const rawToken = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = await verifySessionToken(rawToken);

  // Protect mutating API endpoints and admin APIs
  if (pathname.startsWith('/api/')) {
    if (pathname.startsWith('/api/admin')) {
      if (!session) {
        return NextResponse.json(
          { success: false, error: 'Authentication required.' },
          { status: 401 }
        );
      }
      if (session.role !== 'ADMIN') {
        return NextResponse.json(
          { success: false, error: 'Admin access required.' },
          { status: 403 }
        );
      }
      return NextResponse.next();
    }

    if (method === 'GET' || method === 'HEAD' || method === 'OPTIONS') {
      return NextResponse.next();
    }

    if (!session) {
      return NextResponse.json(
        { success: false, error: 'Authentication required. Please sign in.' },
        { status: 401 }
      );
    }

    if (
      (pathname.startsWith('/api/chemicals') || pathname.startsWith('/api/quotations')) &&
      session.role !== 'SUPPLIER' &&
      session.role !== 'ADMIN'
    ) {
      return NextResponse.json(
        { success: false, error: 'Supplier or Admin role required for this action.' },
        { status: 403 }
      );
    }

    if (
      (pathname.startsWith('/api/rfqs') || pathname.startsWith('/api/orders')) &&
      session.role !== 'BUYER' &&
      session.role !== 'ADMIN'
    ) {
      return NextResponse.json(
        { success: false, error: 'Buyer or Admin role required for procurement actions.' },
        { status: 403 }
      );
    }

    return NextResponse.next();
  }

  // Protect page portals
  if (!session) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('next', pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (pathname.startsWith('/admin') && session.role !== 'ADMIN') {
    return NextResponse.redirect(new URL(getRoleHome(session.role), request.url));
  }

  if (
    pathname.startsWith('/supplier') &&
    session.role !== 'SUPPLIER' &&
    session.role !== 'ADMIN'
  ) {
    return NextResponse.redirect(new URL(getRoleHome(session.role), request.url));
  }

  if (
    pathname.startsWith('/buyer') &&
    session.role !== 'BUYER' &&
    session.role !== 'ADMIN'
  ) {
    return NextResponse.redirect(new URL(getRoleHome(session.role), request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/buyer/:path*',
    '/supplier/:path*',
    '/admin/:path*',
    '/company/:path*',
    '/quotations/:path*',
    '/orders-tracking/:path*',
    '/api/admin/:path*',
    '/api/chemicals/:path*',
    '/api/rfqs/:path*',
    '/api/quotations/:path*',
    '/api/orders/:path*',
    '/api/documents/:path*',
  ],
};
