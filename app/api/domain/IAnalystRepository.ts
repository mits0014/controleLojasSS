import { AnalystResponseDTO, CreateAnalystDTO, UpdateAnalystDTO } from '../dto/AnalystDTO';

export interface CreateAnalystInput {
  name: string;
  email: string;
  password?: string; // Temporarily Optional inside repo if defaults apply, but will be req
  role?: 'ADMIN' | 'CONSULTA';
}

export interface UpdateAnalystInput {
  role?: 'ADMIN' | 'CONSULTA';
  password?: string;
  active?: boolean;
}

export interface AnalystEntity {
  id: string;
  name: string;
  email: string;
  password?: string; // Optional for safety when returning to clients
  role: 'ADMIN' | 'CONSULTA';
}

export interface IAnalystRepository {
  findAll(): Promise<AnalystResponseDTO[]>;
  findById(id: string): Promise<AnalystResponseDTO | null>;
  findByEmail(email: string): Promise<(AnalystResponseDTO & { password?: string }) | null>;
  create(data: CreateAnalystInput): Promise<AnalystResponseDTO>;
  update(id: string, data: UpdateAnalystInput): Promise<AnalystResponseDTO>;
}
