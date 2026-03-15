import { prisma } from '../infra/prisma';
import { IAnalystRepository, CreateAnalystInput, UpdateAnalystInput } from '../domain/IAnalystRepository';
import { AnalystResponseDTO, CreateAnalystDTO, UpdateAnalystDTO } from '../dto/AnalystDTO';

export class AnalystRepository implements IAnalystRepository {
  async findAll(): Promise<AnalystResponseDTO[]> {
    return prisma.analyst.findMany({
      orderBy: { name: 'asc' },
    });
  }

  async findById(id: string): Promise<AnalystResponseDTO | null> {
    return prisma.analyst.findUnique({
      where: { id },
    });
  }

  async findByEmail(email: string): Promise<(AnalystResponseDTO & { password?: string }) | null> {
    return prisma.analyst.findUnique({
      where: { email },
    });
  }

  async create(data: CreateAnalystInput): Promise<AnalystResponseDTO> {
    return prisma.analyst.create({
      data: {
        name: data.name,
        email: data.email,
        password: data.password || '', // Password will be hashed by Service
        role: data.role || 'CONSULTA',
      },
    });
  }

  async update(id: string, data: UpdateAnalystInput): Promise<AnalystResponseDTO> {
    return prisma.analyst.update({
      where: { id },
      data: {
        role: data.role,
        password: data.password,
        active: data.active,
      },
    });
  }
}
