import { withAuth } from 'next-auth/middleware';
import { NextResponse } from 'next/server';

// Only protect /admin, enforce ADMIN role
export default withAuth(
  function middleware(req) {
    const token = req.nextauth?.token;
    if (!token) return NextResponse.redirect(new URL('/login', req.url));
    if (token.role !== 'ADMIN') return NextResponse.redirect(new URL('/', req.url));
    return NextResponse.next();
  },
  {
    callbacks: {
      authorized({ token }) {
        // only runs for /admin
        return !!token && token.role === 'ADMIN';
      },
    },
    pages: {
      signIn: '/login',
      error: '/login',
    },
  }
);

export const config = {
  matcher: ['/admin/:path*'],
};
