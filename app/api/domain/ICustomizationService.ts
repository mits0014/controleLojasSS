import { FranchiseCustomizationDTO, CreateCustomizationDTO, CustomizationResponseDTO } from '../dto/CustomizationDTO';

export interface ICustomizationService {
  getAllCustomizations(): Promise<CustomizationResponseDTO[]>;
  findById(id: string): Promise<CustomizationResponseDTO | null>;
  getCustomizationByName(name: string): Promise<CustomizationResponseDTO[]>;
  createCustomization(data: CreateCustomizationDTO, authorId: string): Promise<CustomizationResponseDTO>;
  getFranchiseCustomizations(franchiseId: string): Promise<FranchiseCustomizationDTO[]>;
  activateFranchiseCustomization(franchiseId: string, customizationId: string): Promise<FranchiseCustomizationDTO>;
  updateCustomization(id: string, data: Partial<CreateCustomizationDTO>, authorId: string): Promise<CustomizationResponseDTO>;
  deleteCustomization(id: string, authorId: string): Promise<void>;
}
