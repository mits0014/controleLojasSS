import { AnalystResponseDTO, CreateAnalystDTO, UpdateAnalystDTO } from '../dto/AnalystDTO';

export interface CreateAnalystInput {
  name: string;
  email: string;
  password?: string; // Temporarily Optional inside repo if defaults apply, but will be req
  role?: 'ADMIN' | 'CONSULTA';
}

export interface UpdateAnalystInput {
  name?: string;
  email?: string;
  role?: 'ADMIN' | 'CONSULTA';
  password?: string;
  active?: boolean;
}

export interface AnalystEntity {
  id: number;
  name: string;
  email: string;
  password?: string; // Optional for safety when returning to clients
  role: 'ADMIN' | 'CONSULTA';
}

export interface IAnalystRepository {
  findAll(): Promise<AnalystResponseDTO[]>;
  findById(id: number): Promise<AnalystResponseDTO | null>;
  findByEmail(email: string): Promise<(AnalystResponseDTO & { password?: string }) | null>;
  create(data: CreateAnalystInput): Promise<AnalystResponseDTO>;
  update(id: number, data: UpdateAnalystInput): Promise<AnalystResponseDTO>;
}
