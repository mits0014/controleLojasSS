import { prisma } from '../infra/prisma';
import { IIntegrationRepository, FranchiseIntegrationDTO } from '../domain/IIntegrationRepository';
import { CreateIntegrationDTO, IntegrationResponseDTO } from '../dto/IntegrationDTO';

export class IntegrationRepository implements IIntegrationRepository {
  async findAll(): Promise<IntegrationResponseDTO[]> {
    return prisma.integration.findMany({
      orderBy: { name: 'asc' },
    });
  }

  async create(data: CreateIntegrationDTO, authorId: string): Promise<IntegrationResponseDTO> {
    return prisma.integration.create({
      data: {
        name: data.name,
        description: data.description,
        authorId,
      },
    });
  }

  async findFranchiseIntegrations(franchiseId: string): Promise<FranchiseIntegrationDTO[]> {
    return prisma.franchiseIntegration.findMany({
      where: { franchiseId, active: true },
    });
  }

  async activateForFranchise(franchiseId: string, integrationId: string): Promise<FranchiseIntegrationDTO> {
    return prisma.franchiseIntegration.create({
      data: {
        franchiseId,
        integrationId,
      },
    });
  }
}
