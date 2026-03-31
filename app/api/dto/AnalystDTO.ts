export interface CreateAnalystDTO {
  name: string;
  email: string;
  password?: string; // To be populated from request
  role?: 'ADMIN' | 'CONSULTA';
}

export interface UpdateAnalystDTO {
  name?: string;
  email?: string;
  role?: 'ADMIN' | 'CONSULTA';
  password?: string;
  active?: boolean;
}

export interface AnalystResponseDTO {
  id: number;
  name: string;
  email?: string;
  role?: 'ADMIN' | 'CONSULTA';
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}
