import { FranchiseCustomizationDTO, CreateCustomizationDTO, CustomizationResponseDTO } from '../dto/CustomizationDTO';

// Also includes mapping for franchise implementations


export interface ICustomizationRepository {
  findAll(): Promise<CustomizationResponseDTO[]>;
  create(data: CreateCustomizationDTO, authorId: string): Promise<CustomizationResponseDTO>;
  findFranchiseCustomizations(franchiseId: string): Promise<FranchiseCustomizationDTO[]>;
  activateForFranchise(franchiseId: string, customizationId: string): Promise<FranchiseCustomizationDTO>;
}
