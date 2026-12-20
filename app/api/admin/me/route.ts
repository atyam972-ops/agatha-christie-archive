import { NextResponse } from 'next/server';
import { isAdmin, isDefaultPassword } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json(
    { authenticated: await isAdmin(), usingDefaultPassword: isDefaultPassword() },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}
