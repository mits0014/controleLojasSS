import { prisma } from '../infra/prisma';
import { IResponsibilityRepository } from '../domain/IResponsibilityRepository';
import { CreateResponsibilityDTO, ResponsibilityResponseDTO } from '../dto/ResponsibilityDTO';

export class ResponsibilityRepository implements IResponsibilityRepository {
  async findByFranchiseId(franchiseId: string): Promise<ResponsibilityResponseDTO[]> {
    return prisma.franchiseResponsibility.findMany({
      where: { franchiseId, active: true },
      orderBy: { startDate: 'desc' },
    });
  }

  async create(franchiseId: string, data: CreateResponsibilityDTO): Promise<ResponsibilityResponseDTO> {
    return prisma.franchiseResponsibility.create({
      data: {
        franchiseId,
        mainAnalystId: data.mainAnalystId,
        backupAnalystId: data.backupAnalystId,
      },
    });
  }

  async deactivate(id: string): Promise<ResponsibilityResponseDTO> {
    return prisma.franchiseResponsibility.update({
      where: { id },
      data: {
        active: false,
        endDate: new Date(),
      },
    });
  }
}
