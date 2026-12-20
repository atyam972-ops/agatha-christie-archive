import { createHmac, timingSafeEqual, createHash } from 'node:crypto';
import { cookies } from 'next/headers';

export const ADMIN_COOKIE = 'ca_admin_session';
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7;

function adminPassword(): string {
  return process.env.ADMIN_PASSWORD || 'christie-admin';
}

function adminSecret(): string {
  return process.env.ADMIN_SECRET || 'dev-only-christie-archive-secret';
}

function sign(payload: string): string {
  return createHmac('sha256', adminSecret()).update(payload).digest('hex');
}

function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  if (ab.length !== bb.length) return false;
  return timingSafeEqual(ab, bb);
}

export function isDefaultPassword(): boolean {
  return !process.env.ADMIN_PASSWORD;
}

export function checkPassword(candidate: string): boolean {
  const a = createHash('sha256').update(candidate).digest('hex');
  const b = createHash('sha256').update(adminPassword()).digest('hex');
  return safeEqual(a, b);
}

export function createSessionToken(): string {
  const exp = Date.now() + SESSION_TTL_SECONDS * 1000;
  const payload = String(exp);
  return `${payload}.${sign(payload)}`;
}

export function verifySessionToken(token: string | undefined | null): boolean {
  if (!token) return false;
  const idx = token.lastIndexOf('.');
  if (idx <= 0) return false;
  const payload = token.slice(0, idx);
  const sig = token.slice(idx + 1);
  const exp = Number(payload);
  if (!Number.isFinite(exp) || exp < Date.now()) return false;
  return safeEqual(sign(payload), sig);
}

export const sessionCookieOptions = {
  httpOnly: true,
  sameSite: 'lax' as const,
  path: '/',
  maxAge: SESSION_TTL_SECONDS
};

export function requestIsHttps(request: Request): boolean {
  const proto = request.headers.get('x-forwarded-proto');
  if (proto) return proto.split(',')[0].trim() === 'https';
  try {
    return new URL(request.url).protocol === 'https:';
  } catch {
    return false;
  }
}

export async function isAdmin(): Promise<boolean> {
  const store = await cookies();
  return verifySessionToken(store.get(ADMIN_COOKIE)?.value);
}
