import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const response = NextResponse.next();
  const path = request.nextUrl.pathname;

  // Protect dashboard routes - require admin session cookie
  if (path.startsWith('/dashboard')) {
    const isAdmin = request.cookies.get('bizimana_admin')?.value === 'authenticated';
    if (!isAdmin) {
      return NextResponse.redirect(new URL('/?login=required', request.url));
    }
  }

  // Track visitor information via response headers
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 
             request.headers.get('x-real-ip') || 
             '127.0.0.1';
  const userAgent = request.headers.get('user-agent') || '';

  // Parse user agent for device and browser
  const device = userAgent.match(/Mobile|Android|iPhone|iPad|iPod/i) ? 'Mobile' : 'Desktop';
  let browser = 'Unknown';
  if (userAgent.includes('Chrome')) browser = 'Chrome';
  else if (userAgent.includes('Firefox')) browser = 'Firefox';
  else if (userAgent.includes('Safari')) browser = 'Safari';
  else if (userAgent.includes('Edge')) browser = 'Edge';

  // Store tracking info in header for API to process
  response.headers.set('x-visitor-ip', ip);
  response.headers.set('x-visitor-device', device);
  response.headers.set('x-visitor-browser', browser);
  response.headers.set('x-visitor-path', path);

  return response;
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
