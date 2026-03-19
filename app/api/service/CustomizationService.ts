import { ICustomizationService } from '../domain/ICustomizationService';
import { ICustomizationRepository } from '../domain/ICustomizationRepository';
import { CreateCustomizationDTO, CustomizationResponseDTO, FranchiseCustomizationDTO } from '../dto/CustomizationDTO';
import { ValidationError } from '../domain/errors';

export class CustomizationService implements ICustomizationService {
  constructor(private readonly customizationRepository: ICustomizationRepository) { }

  async getAllCustomizations(): Promise<CustomizationResponseDTO[]> {
    return this.customizationRepository.findAll();
  }

  async createCustomization(data: CreateCustomizationDTO, authorId: string): Promise<CustomizationResponseDTO> {
    if (!data.name || data.name.trim() === '') {
      throw new ValidationError('Customization name is required');
    }
    return this.customizationRepository.create(data, authorId);
  }

  async getFranchiseCustomizations(franchiseId: string): Promise<FranchiseCustomizationDTO[]> {

    return this.customizationRepository.findFranchiseCustomizations(franchiseId);
  }

  async activateFranchiseCustomization(franchiseId: string, customizationId: string): Promise<FranchiseCustomizationDTO> {
    return this.customizationRepository.activateForFranchise(franchiseId, customizationId);
  }
}
