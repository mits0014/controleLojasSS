import { CreateIntegrationDTO, IntegrationResponseDTO } from '../dto/IntegrationDTO';
import { FranchiseIntegrationDTO } from './IIntegrationRepository';

export interface IIntegrationService {
  getAllIntegrations(): Promise<IntegrationResponseDTO[]>;
  createIntegration(data: CreateIntegrationDTO, authorId: string): Promise<IntegrationResponseDTO>;
  getFranchiseIntegrations(franchiseId: string): Promise<FranchiseIntegrationDTO[]>;
  activateFranchiseIntegration(franchiseId: string, integrationId: string): Promise<FranchiseIntegrationDTO>;
}
