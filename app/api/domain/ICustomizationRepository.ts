import { FranchiseCustomizationDTO, CreateCustomizationDTO, CustomizationResponseDTO } from '../dto/CustomizationDTO';

// Also includes mapping for franchise implementations


export interface ICustomizationRepository {
  findAll(): Promise<CustomizationResponseDTO[]>;
  findById(id: number): Promise<CustomizationResponseDTO | null>;
  findByName(name: string): Promise<CustomizationResponseDTO[]>;
  create(data: CreateCustomizationDTO, authorId: number): Promise<CustomizationResponseDTO>;
  findFranchiseCustomizations(franchiseId: number): Promise<FranchiseCustomizationDTO[]>;
  activateForFranchise(franchiseId: number, customizationId: number): Promise<FranchiseCustomizationDTO>;
  deactivateForFranchise(franchiseId: number, customizationId: number): Promise<void>;
  update(id: number, data: Partial<CreateCustomizationDTO>, authorId: number): Promise<CustomizationResponseDTO>;
  delete(id: number, authorId: number): Promise<void>;
}
