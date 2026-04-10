import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Routes that require authentication
const PROTECTED_ROUTES = [
  '/category',
  '/account',
];

// Routes that are only for guests (redirect to home if logged in)
const GUEST_ONLY_ROUTES = [
  '/login',
  '/signup',
];

// Public routes (always accessible)
const PUBLIC_ROUTES = [
  '/',
  '/admin',
];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Check if the route is protected
  const isProtectedRoute = PROTECTED_ROUTES.some((route) =>
    pathname.startsWith(route)
  );

  // Check for auth token in cookies (set at login)
  const token =
    request.cookies.get('userToken')?.value ||
    request.cookies.get('authToken')?.value;

  // If accessing a protected route without a token → redirect to login
  if (isProtectedRoute && !token) {
    const loginUrl = new URL('/login', request.url);
    // Pass the original destination so we can redirect back after login
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  // Apply middleware to all routes except static files, images, and Next internals
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|images|public|api).*)',
  ],
};
