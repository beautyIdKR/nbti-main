import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';

export const runtime = 'nodejs';

const COOKIE_NAME = 'nbti_admin';
const TOKEN_MESSAGE = 'nbti-admin';

function expectedToken(secret: string) {
  return crypto.createHmac('sha256', secret).update(TOKEN_MESSAGE).digest('base64url');
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const password = typeof body?.password === 'string' ? body.password : '';

    const secret = process.env.NBTI_ADMIN_PASSWORD;
    if (!secret) {
      return NextResponse.json({ ok: false, error: 'admin_password_not_configured' }, { status: 500 });
    }
    if (!password || password !== secret) {
      return NextResponse.json({ ok: false, error: 'invalid_password' }, { status: 401 });
    }

    const token = expectedToken(secret);
    const res = NextResponse.json({ ok: true });
    res.cookies.set({
      name: COOKIE_NAME,
      value: token,
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 12, // 12 hours
    });
    return res;
  } catch (e: any) {
    return NextResponse.json({ ok: false, error: 'server_error' }, { status: 500 });
  }
}

