import { NextResponse } from 'next/server';
import { isAdmin } from './auth';

export function jsonError(message: string, status = 400, extra: Record<string, unknown> = {}): NextResponse {
  return NextResponse.json({ error: message, ...extra }, { status });
}

export async function requireAdmin(): Promise<NextResponse | null> {
  if (await isAdmin()) return null;
  return jsonError('Unauthorized', 401);
}

export function serverError(err: unknown): NextResponse {
  console.error('[api] server error:', err);
  return jsonError('Unexpected server error. Please try again.', 500);
}

export function cleanText(value: unknown, max = 5000): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

export function toPositiveInt(value: unknown, fallback: number, min = 1, max = 100000): number {
  const n = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, Math.round(n)));
}
