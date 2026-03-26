import { IIntegrationService } from '../domain/IIntegrationService';
import { IIntegrationRepository } from '../domain/IIntegrationRepository';
import { CreateIntegrationDTO, IntegrationResponseDTO, FranchiseIntegrationDTO } from '../dto/IntegrationDTO';
import { ValidationError } from '../domain/errors';

export class IntegrationService implements IIntegrationService {
  constructor(private readonly integrationRepository: IIntegrationRepository) {}
  async updateIntegration(id: string, data: Partial<CreateIntegrationDTO>): Promise<IntegrationResponseDTO> {
    if (!data.name) {
      throw new ValidationError('Integration name is required');
    }
    return this.integrationRepository.update(id, data);
  }
  async deleteIntegration(id: string): Promise<void> {
    return this.integrationRepository.delete(id);
  }

  async getAllIntegrations(): Promise<IntegrationResponseDTO[]> {
    return this.integrationRepository.findAll();
  }

  getIntegrationsByName(name: string): Promise<IntegrationResponseDTO[]> {
    return this.integrationRepository.findByName(name);
  }

  getIntegrationById(id: string): Promise<IntegrationResponseDTO | null> {
    return this.integrationRepository.findById(id);
  }

  async createIntegration(data: CreateIntegrationDTO, authorId: string): Promise<IntegrationResponseDTO> {
    if (!data.name || data.name.trim() === '') {
      throw new ValidationError('Integration name is required');
    }
    return this.integrationRepository.create(data, authorId);
  }

  async getFranchiseIntegrations(franchiseId: string): Promise<FranchiseIntegrationDTO[]> {
    return this.integrationRepository.findFranchiseIntegrations(franchiseId);
  }

  async activateFranchiseIntegration(franchiseId: string, integrationId: string): Promise<FranchiseIntegrationDTO> {
    return this.integrationRepository.activateForFranchise(franchiseId, integrationId);
  }
}
