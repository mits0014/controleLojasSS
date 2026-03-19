import { NextRequest, NextResponse } from 'next/server';
import { authService } from '../../../di';

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Authenticate user and receive JWT
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login successful
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 token:
 *                   type: string
 *                 analyst:
 *                   type: object
 *       401:
 *         description: Invalid credentials
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Auth Service handles validation and JWT generation
    const response = await authService.login(body);
    
    return NextResponse.json(response, { status: 200 });
  } catch (error: any) {
    console.error('Login Error:', error);
    
    // For security reasons, avoid leaking exact reasons of login failure (e.g. invalid password vs user not found) 
    // unless strictly necessary (here we just pipe the service error safely)
    const status = error.message === 'Credenciais inválidas.' || error.message === 'Email e senha são obrigatórios.' ? 401 : 400;
    
    return NextResponse.json(
      { error: error.message || 'Erro interno de autenticação.' },
      { status }
    );
  }
}
