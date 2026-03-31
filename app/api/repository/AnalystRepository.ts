import { prisma } from '../infra/prisma';
import { IAnalystRepository, CreateAnalystInput, UpdateAnalystInput } from '../domain/IAnalystRepository';
import { AnalystResponseDTO } from '../dto/AnalystDTO';

export class AnalystRepository implements IAnalystRepository {
  async findAll(): Promise<AnalystResponseDTO[]> {
    return prisma.analyst.findMany({
      orderBy: { name: 'asc' },
      select: {
        id: true,
        name: true,
        email: true,
        active: true,
        createdAt: true,
        updatedAt: true,
      }
    });
  }

  async findById(id: number): Promise<AnalystResponseDTO | null> {
    return prisma.analyst.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        active: true,
        createdAt: true,
        updatedAt: true,
      }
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
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        active: true,
        createdAt: true,
        updatedAt: true,
      }
    });
  }

  async update(id: number, data: UpdateAnalystInput): Promise<AnalystResponseDTO> {
    return prisma.analyst.update({
      where: { id },
      data: {
        name: data.name,
        email: data.email,
        role: data.role,
        password: data.password,
        active: data.active,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        active: true,
        createdAt: true,
        updatedAt: true,
      }
    });
  }
}
