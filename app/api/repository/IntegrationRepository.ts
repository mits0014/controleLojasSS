import { prisma } from '../infra/prisma';
import { IIntegrationRepository } from '../domain/IIntegrationRepository';
import { CreateIntegrationDTO, IntegrationResponseDTO, FranchiseIntegrationDTO } from '../dto/IntegrationDTO';

export class IntegrationRepository implements IIntegrationRepository {
  async findAll(): Promise<IntegrationResponseDTO[]> {
    return prisma.integration.findMany({
      orderBy: { name: 'asc' },
      include: {
        documentLinks: {
          select: {
            document: {
              select: {
                filePath: true
              }
            }
          }
        }
      }
    });
  }

  async create(data: CreateIntegrationDTO, authorId: string): Promise<IntegrationResponseDTO> {
    return prisma.integration.create({
      data: {
        name: data.name,
        description: data.description,
        authorId,
        documentLinks: {
          create: data.documentIds?.map(documentId => ({
            documentId,
          })),
        },
      },
    });
  }

  async findFranchiseIntegrations(franchiseId: string): Promise<FranchiseIntegrationDTO[]> {
    const records = await prisma.franchiseIntegration.findMany({
      where: { franchiseId, active: true },
      include: {
        integration: { select: { name: true } },
        franchise: { select: { name: true } },
      },
    });

    return records.map(record => ({
      id: record.id,
      franchiseId: record.franchiseId,
      franchiseName: record.franchise.name,
      integrationId: record.integrationId,
      integrationName: record.integration.name,
      active: record.active,
      activatedAt: record.activatedAt,
      deactivatedAt: record.deactivatedAt,
      updatedAt: record.updatedAt,
    }));
  }

  async activateForFranchise(franchiseId: string, integrationId: string): Promise<FranchiseIntegrationDTO> {
    const record = await prisma.franchiseIntegration.create({
      data: {
        franchiseId,
        integrationId,
      },
      include: {
        integration: { select: { name: true } },
        franchise: { select: { name: true } },
      },
    });

    return {
      id: record.id,
      franchiseId: record.franchiseId,
      franchiseName: record.franchise.name,
      integrationId: record.integrationId,
      integrationName: record.integration.name,
      active: record.active,
      activatedAt: record.activatedAt,
      deactivatedAt: record.deactivatedAt,
      updatedAt: record.updatedAt,
    };
  }
}
