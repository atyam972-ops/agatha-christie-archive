import { NextResponse } from 'next/server';
import { ADMIN_COOKIE, checkPassword, createSessionToken, requestIsHttps, sessionCookieOptions } from '@/lib/auth';
import { jsonError } from '@/lib/api';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    const parsed = await request.json();
    if (!parsed || typeof parsed !== 'object') return jsonError('Invalid request body.');
    body = parsed as Record<string, unknown>;
  } catch {
    return jsonError('Invalid request body.');
  }
  const password = typeof body.password === 'string' ? body.password : '';
  if (!password) return jsonError('Enter the dashboard password.', 422);
  if (!checkPassword(password)) {
    await new Promise(resolve => setTimeout(resolve, 350));
    return jsonError('Wrong password. Please try again.', 401);
  }
  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_COOKIE, createSessionToken(), { ...sessionCookieOptions, secure: requestIsHttps(request) });
  return response;
}
