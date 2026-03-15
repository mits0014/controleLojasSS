import { IIntegrationService } from '../domain/IIntegrationService';
import { IIntegrationRepository, FranchiseIntegrationDTO } from '../domain/IIntegrationRepository';
import { CreateIntegrationDTO, IntegrationResponseDTO } from '../dto/IntegrationDTO';
import { ValidationError } from '../domain/errors';

export class IntegrationService implements IIntegrationService {
  constructor(private readonly integrationRepository: IIntegrationRepository) {}

  async getAllIntegrations(): Promise<IntegrationResponseDTO[]> {
    return this.integrationRepository.findAll();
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
