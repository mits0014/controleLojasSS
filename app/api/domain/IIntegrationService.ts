import { CreateIntegrationDTO, IntegrationResponseDTO } from '../dto/IntegrationDTO';
import { FranchiseIntegrationDTO } from './IIntegrationRepository';

export interface IIntegrationService {
  getAllIntegrations(): Promise<IntegrationResponseDTO[]>;
  getIntegrationById(id: string): Promise<IntegrationResponseDTO | null>;
  getIntegrationsByName(name: string): Promise<IntegrationResponseDTO[]>;
  createIntegration(data: CreateIntegrationDTO, authorId: string): Promise<IntegrationResponseDTO>;
  updateIntegration(id: string, data: Partial<CreateIntegrationDTO>): Promise<IntegrationResponseDTO>;
  deleteIntegration(id: string): Promise<void>;
  getFranchiseIntegrations(franchiseId: string): Promise<FranchiseIntegrationDTO[]>;
  activateFranchiseIntegration(franchiseId: string, integrationId: string): Promise<FranchiseIntegrationDTO>;
}
