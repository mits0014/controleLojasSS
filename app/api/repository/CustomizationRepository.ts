import { prisma } from '../infra/prisma';
import { ICustomizationRepository } from '../domain/ICustomizationRepository';
import { CreateCustomizationDTO, CustomizationResponseDTO, FranchiseCustomizationDTO } from '../dto/CustomizationDTO';

export class CustomizationRepository implements ICustomizationRepository {
  async findAll(): Promise<CustomizationResponseDTO[]> {
    return prisma.customization.findMany({
      orderBy: { name: 'asc' },
    });
  }

  async create(data: CreateCustomizationDTO, authorId: string): Promise<CustomizationResponseDTO> {
    return prisma.customization.create({
      data: {
        name: data.name,
        description: data.description,
        authorId,
      },
    });
  }

  async findFranchiseCustomizations(franchiseId: string): Promise<FranchiseCustomizationDTO[]> {
    const records = await prisma.franchiseCustomization.findMany({
      where: { franchiseId, active: true },
      include: {
        customization: {
          select: {
            name: true,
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
        },
        franchise: { select: { name: true } },
      },
    });

    return records.map(record => ({
      id: record.id,
      franchiseId: record.franchiseId,
      franchiseName: record.franchise.name,
      customizationId: record.customizationId,
      customizationName: record.customization.name,
      customizationDocuments: record.customization.documentLinks.map(link => link.document.filePath),
      active: record.active,
      activatedAt: record.activatedAt,
      deactivatedAt: record.deactivatedAt,
      updatedAt: record.updatedAt,
    }));

  }

  async activateForFranchise(franchiseId: string, customizationId: string): Promise<FranchiseCustomizationDTO> {
    const record = await prisma.franchiseCustomization.create({
      data: {
        franchiseId,
        customizationId,
      },
      include: {
        franchise: { select: { name: true } },
        customization: {
          select: {
            name: true,
            documentLinks: {
              select: {
                document: {
                  select: {
                    filePath: true
                  }
                }
              }
            }
          },
        },
      },
    });

    return {
      id: record.id,
      franchiseId: record.franchiseId,
      franchiseName: record.franchise.name,
      customizationId: record.customizationId,
      customizationName: record.customization.name,
      customizationDocuments: record.customization.documentLinks.map(link => link.document.filePath),
      active: record.active,
      activatedAt: record.activatedAt,
      deactivatedAt: record.deactivatedAt,
      updatedAt: record.updatedAt,
    };
  }
}
