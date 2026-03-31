import { prisma } from '../infra/prisma';
import { IFranchiseRepository, CreateFranchiseInput, UpdateFranchiseInput, FranchiseEntity } from '../domain/IFranchiseRepository';
import { FranchiseResponseDTO } from '../dto/FranchiseDTO';

export class FranchiseRepository implements IFranchiseRepository {
  async create(data: CreateFranchiseInput): Promise<FranchiseResponseDTO> {
    const franchise = await prisma.franchise.create({
      data: {
        name: data.name,
        specialService: data.specialService ?? false,
        updatedById: data.updatedById,
      },
    });
    return franchise;
  }

  async findAll(): Promise<FranchiseResponseDTO[]> {
    return prisma.franchise.findMany({
      orderBy: { name: 'asc' },
    });
  }

  async findById(id: number): Promise<FranchiseResponseDTO | null> {
    return prisma.franchise.findUnique({
      where: { id },
      include: {
        notes: true,
        responsibilities: {
          include: { mainAnalyst: true, backupAnalyst: true }
        }
      }
    });
  }

  async findByName(name: string): Promise<FranchiseResponseDTO[]> {
    // 1. Limpar e preparar os termos de busca
    const terms = name
      .trim()
      .split('%') // Divide por porcentagem
      .filter(t => t.length > 2)
      .map(t => `${t}:*`);

    if (terms.length === 0) {
      return [];
    }

    const searchQuery = terms.join(' | ');

    const results = await prisma.$queryRaw<any[]>`
    SELECT 
      "id",
      "name",
      "specialService",
      "active",
      "createdAt",
      "updatedAt",
      ts_rank(
        to_tsvector('portuguese', unaccent("name")), 
        to_tsquery('portuguese', unaccent(${searchQuery}))
      ) as relevance
    FROM "Franchise"
    WHERE 
      to_tsvector('portuguese', unaccent("name")) @@ to_tsquery('portuguese', unaccent(${searchQuery}))
    ORDER BY relevance DESC
    LIMIT 50; -- É sempre boa prática limitar os resultados numa busca
  `;

    if (results.length === 0) {
      return [];
    }

    
    return results.map(r => ({
      id: r.id,
      name: r.name,
      specialService: r.specialService,
      active: r.active,
      createdAt: r.createdAt,
      updatedAt: r.updatedAt,
    }));
  }

  async update(id: number, data: UpdateFranchiseInput): Promise < FranchiseResponseDTO > {
      return prisma.franchise.update({
        where: { id },
        data,
      });
    }

  async deactivate(id: number, updatedById: number): Promise < FranchiseResponseDTO > {
      return prisma.franchise.update({
        where: { id },
        data: {
          active: false,
          updatedById,
        },
      });
    }

  async delete(id: number): Promise<void> {
    await prisma.franchise.delete({ where: { id } });
  }
}
