import { prisma } from '../infra/prisma';
import { ICustomizationRepository, FranchiseCustomizationDTO } from '../domain/ICustomizationRepository';
import { CreateCustomizationDTO, CustomizationResponseDTO } from '../dto/CustomizationDTO';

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
    return prisma.franchiseCustomization.findMany({
      where: { franchiseId, active: true },
    });
  }

  async activateForFranchise(franchiseId: string, customizationId: string): Promise<FranchiseCustomizationDTO> {
    return prisma.franchiseCustomization.create({
      data: {
        franchiseId,
        customizationId,
      },
    });
  }
}
