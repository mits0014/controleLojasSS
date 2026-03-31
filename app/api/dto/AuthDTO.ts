export interface LoginDTO {
  email: string;
  password?: string;
}

export interface AuthResponseDTO {
  token: string;
  analyst: {
    id: number;
    name: string;
    email: string;
    role: 'ADMIN' | 'CONSULTA';
  };
}

export interface JWTPayload {
  id: number;
  name: string;
  email: string;
  role: 'ADMIN' | 'CONSULTA';
  [key: string]: any; // jose payload signature requires this
}
