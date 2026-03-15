import { CreateCustomizationDTO, CustomizationResponseDTO } from '../dto/CustomizationDTO';

// Also includes mapping for franchise implementations
export interface FranchiseCustomizationDTO {
  id: string;
  franchiseId: string;
  customizationId: string;
  active: boolean;
  activatedAt: Date;
  deactivatedAt: Date | null;
  updatedAt: Date;
}

export interface ICustomizationRepository {
  findAll(): Promise<CustomizationResponseDTO[]>;
  create(data: CreateCustomizationDTO, authorId: string): Promise<CustomizationResponseDTO>;
  
  findFranchiseCustomizations(franchiseId: string): Promise<FranchiseCustomizationDTO[]>;
  activateForFranchise(franchiseId: string, customizationId: string): Promise<FranchiseCustomizationDTO>;
}
