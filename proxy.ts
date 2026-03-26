import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify } from 'jose';

// Define explicit matcher to only run middleware on logic API routes.
export const config = {
  matcher: ['/api/:path*'],
};

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1. Allow public routes bypassing authentication
  if (
    pathname === '/api/routes/auth/login' || 
    pathname === '/api/swagger' || 
    pathname === '/api/routes/analysts' ||
    pathname.startsWith('/api-docs')
  ) {
    return NextResponse.next();
  }

  // 2. We only want to enforce on /api routes
  if (!pathname.startsWith('/api')) {
    return NextResponse.next();
  }

  // 3. Extract Bearer Token
  const authHeader = request.headers.get('authorization') || request.headers.get('Authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return NextResponse.json(
      { error: 'Não autorizado. Token não fornecido.' },
      { status: 401 }
    );
  }

  const token = authHeader.split(' ')[1];

  try {
    // 4. Verify token on Edge runtime with jose
    const secretKey = process.env.JWT_SECRET || 'super-secret-default-key';
    const secret = new TextEncoder().encode(secretKey);

    console.log('Verifying JWT token with secret:', secretKey);

    const { payload } = await jwtVerify(token, secret);

    // Payload contains { id, name, email, role } based on our AuthService signature
    const role = payload.role as string;
    const userId = payload.id as string;

    // 5. Role-Based Access Control (RBAC)
    // CONSULTA role is limited to GET requests
    if (role === 'CONSULTA' && request.method !== 'GET') {
      return NextResponse.json(
        { error: 'Proibido. Acesso restrito apenas para leitura.' },
        { status: 403 }
      );
    }
    if (role === 'CONSULTA' && request.nextUrl.pathname.startsWith('/api/routes/analysts/')) {
      return NextResponse.json(
        { error: 'Proibido. Acesso restrito apenas para escrita.' },
        { status: 403 }
      );
    }

    // Admin has full access, no limitation based on method.

    // 6. Mutate request headers to pass context down to the route handlers (Controllers)
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set('x-user-id', userId);
    requestHeaders.set('x-user-role', role);

    return NextResponse.next({
      request: {
        headers: requestHeaders,
      },
    });

  } catch (error) {
    console.error('JWT Verification error:', error);
    return NextResponse.json(
      { error: 'Não autorizado. Token expirado ou inválido.' },
      { status: 401 }
    );
  }
}
