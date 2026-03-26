import { IAnalystRepository } from '../domain/IAnalystRepository';
import { AuthResponseDTO, LoginDTO } from '../dto/AuthDTO';
import bcrypt from 'bcryptjs';
import { SignJWT } from 'jose';

export class AuthService {
  private jwtSecret: Uint8Array;

  constructor(private analystRepository: IAnalystRepository) {
    // Next.js Edge runtime compatibility with jose requires Uint8Array secret
    const secretKey = process.env.JWT_SECRET || 'super-secret-default-key';
    this.jwtSecret = new TextEncoder().encode(secretKey);
  }

  async login(credentials: LoginDTO): Promise<AuthResponseDTO> {
    const { email, password } = credentials;

    if (!email || !password) {
      throw new Error('Email e senha são obrigatórios.');
    }
    
    const analyst = await this.analystRepository.findByEmail(email);

    if (!analyst) {
      throw new Error('Credenciais inválidas.');
    }

    if (!analyst.active) {
      throw new Error('Usuário inativo.');
    }

    if (!analyst.password) {
      throw new Error('Usuário sem senha configurada.');
    }

    const isMatch = await bcrypt.compare(password, analyst.password);

    if (!isMatch) {
      throw new Error('Credenciais inválidas.');
    }

    const jwtPayload = {
      id: analyst.id,
      name: analyst.name,
      email: analyst.email || email,
      role: analyst.role || 'CONSULTA',
    };

    const token = await new SignJWT(jwtPayload)
      .setProtectedHeader({ alg: 'HS256' })
      .setIssuedAt()
      .setExpirationTime('24h') // 1 day
      .sign(this.jwtSecret);

    return {
      token,
      analyst: jwtPayload,
    };
  }
}
