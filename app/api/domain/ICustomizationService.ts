import { FranchiseCustomizationDTO, CreateCustomizationDTO, CustomizationResponseDTO } from '../dto/CustomizationDTO';

export interface ICustomizationService {
  getAllCustomizations(): Promise<CustomizationResponseDTO[]>;
  findById(id: number): Promise<CustomizationResponseDTO | null>;
  getCustomizationByName(name: string): Promise<CustomizationResponseDTO[]>;
  createCustomization(data: CreateCustomizationDTO, authorId: number): Promise<CustomizationResponseDTO>;
  getFranchiseCustomizations(franchiseId: number): Promise<FranchiseCustomizationDTO[]>;
  activateFranchiseCustomization(franchiseId: number, customizationId: number): Promise<FranchiseCustomizationDTO>;
  deactivateFranchiseCustomization(franchiseId: number, customizationId: number): Promise<void>;
  updateCustomization(id: number, data: Partial<CreateCustomizationDTO>, authorId: number): Promise<CustomizationResponseDTO>;
  deleteCustomization(id: number, authorId: number): Promise<void>;
}
