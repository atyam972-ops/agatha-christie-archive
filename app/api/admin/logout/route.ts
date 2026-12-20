import { NextResponse } from 'next/server';
import { ADMIN_COOKIE, requestIsHttps, sessionCookieOptions } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_COOKIE, '', {
    ...sessionCookieOptions,
    secure: requestIsHttps(request),
    maxAge: 0
  });
  return response;
}
