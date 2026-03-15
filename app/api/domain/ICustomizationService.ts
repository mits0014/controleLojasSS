import { CreateCustomizationDTO, CustomizationResponseDTO } from '../dto/CustomizationDTO';
import { FranchiseCustomizationDTO } from './ICustomizationRepository';

export interface ICustomizationService {
  getAllCustomizations(): Promise<CustomizationResponseDTO[]>;
  createCustomization(data: CreateCustomizationDTO, authorId: string): Promise<CustomizationResponseDTO>;
  getFranchiseCustomizations(franchiseId: string): Promise<FranchiseCustomizationDTO[]>;
  activateFranchiseCustomization(franchiseId: string, customizationId: string): Promise<FranchiseCustomizationDTO>;
}
