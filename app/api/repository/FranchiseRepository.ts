import { prisma } from '../infra/prisma';
import { IFranchiseRepository, CreateFranchiseInput, UpdateFranchiseInput, FranchiseEntity } from '../domain/IFranchiseRepository';

export class FranchiseRepository implements IFranchiseRepository {
  async create(data: CreateFranchiseInput): Promise<FranchiseEntity> {
    const franchise = await prisma.franchise.create({
      data: {
        name: data.name,
        specialService: data.specialService ?? false,
        updatedById: data.updatedById,
      },
    });
    return franchise;
  }

  async findAll(): Promise<FranchiseEntity[]> {
    return prisma.franchise.findMany({
      orderBy: { name: 'asc' },
      include: {
        notes: true,
        documents: true,
        responsibilities: {
          include: { mainAnalyst: true, backupAnalyst: true }
        }
      }
    });
  }

  async findById(id: string): Promise<FranchiseEntity | null> {
    return prisma.franchise.findUnique({
      where: { id },
      include: {
        notes: true,
        documents: true,
        responsibilities: {
          include: { mainAnalyst: true, backupAnalyst: true }
        }
      }
    });
  }

  async update(id: string, data: UpdateFranchiseInput): Promise<FranchiseEntity> {
    return prisma.franchise.update({
      where: { id },
      data,
    });
  }

  async deactivate(id: string, updatedById: string): Promise<FranchiseEntity> {
    return prisma.franchise.update({
      where: { id },
      data: {
        active: false,
        updatedById,
      },
    });
  }
}
