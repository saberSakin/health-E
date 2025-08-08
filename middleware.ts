import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('token')?.value;
  
  // Protected routes
  const protectedPaths = ['/dashboard', '/tracker', '/history', '/settings'];
  
  const path = request.nextUrl.pathname;
  
  // Check if path is protected and user is not authenticated
  if (protectedPaths.some(pp => path.startsWith(pp)) && !token) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  return NextResponse.next();
}

// Update config to avoid static export issues
export const config = {
  matcher: [
    '/dashboard/:path*',
    '/tracker/:path*', 
    '/history/:path*',
    '/settings/:path*'
  ],
};