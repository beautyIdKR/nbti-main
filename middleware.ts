import { NextRequest, NextResponse } from 'next/server';

export const config = {
  matcher: ['/admin/:path*', '/api/nbti/stats'],
};

const COOKIE_NAME = 'nbti_admin';
const TOKEN_MESSAGE = 'nbti-admin';

function base64Url(bytes: ArrayBuffer) {
  const uint8 = new Uint8Array(bytes);
  let binary = '';
  for (let i = 0; i < uint8.length; i++) binary += String.fromCharCode(uint8[i]);
  const b64 = btoa(binary);
  return b64.replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');
}

async function expectedToken(secret: string) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(TOKEN_MESSAGE));
  return base64Url(sig);
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // allow login endpoints/pages
  if (pathname.startsWith('/admin/login') || pathname.startsWith('/api/admin/login')) {
    return NextResponse.next();
  }

  const secret = process.env.NBTI_ADMIN_PASSWORD;
  if (!secret) {
    if (pathname.startsWith('/api/')) {
      return NextResponse.json({ error: 'admin_password_not_configured' }, { status: 500 });
    }
    const url = req.nextUrl.clone();
    url.pathname = '/admin/login';
    url.searchParams.set('next', pathname);
    url.searchParams.set('error', 'not_configured');
    return NextResponse.redirect(url);
  }
  const cookie = req.cookies.get(COOKIE_NAME)?.value;

  const token = await expectedToken(secret);
  if (cookie === token) return NextResponse.next();

  // API 요청은 JSON으로 거절
  if (pathname.startsWith('/api/')) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  }

  const url = req.nextUrl.clone();
  url.pathname = '/admin/login';
  url.searchParams.set('next', pathname);
  return NextResponse.redirect(url);
}

