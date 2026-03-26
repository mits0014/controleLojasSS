import { ICustomizationService } from '../domain/ICustomizationService';
import { ICustomizationRepository } from '../domain/ICustomizationRepository';
import { CreateCustomizationDTO, CustomizationResponseDTO, FranchiseCustomizationDTO } from '../dto/CustomizationDTO';
import { ValidationError } from '../domain/errors';
import { get } from 'http';

export class CustomizationService implements ICustomizationService {
  constructor(private readonly customizationRepository: ICustomizationRepository) { }

  async findById(id: string): Promise<CustomizationResponseDTO | null> {
    return this.customizationRepository.findById(id);
  } 

  async getAllCustomizations(): Promise<CustomizationResponseDTO[]> {
    console.log('Service: Fetching all customizations');
    return this.customizationRepository.findAll();
  }

   async getCustomizationByName(name: string): Promise<CustomizationResponseDTO[]> {
      if (!name || name.trim() === '') {
        throw new ValidationError('Name parameter is required');
      }
      return await this.customizationRepository.findByName(name);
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

  async updateCustomization(id: string, data: Partial<CreateCustomizationDTO>, authorId: string): Promise<CustomizationResponseDTO> {
    if (data.name !== undefined && (!data.name || data.name.trim() === '')) {
      throw new ValidationError('Customization name cannot be empty');
    }
    return this.customizationRepository.update(id, data, authorId);
  }

  async deleteCustomization(id: string, authorId: string): Promise<void> {
    return this.customizationRepository.delete(id, authorId);
  }
}
