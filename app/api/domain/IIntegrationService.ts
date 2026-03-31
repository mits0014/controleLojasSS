import { CreateIntegrationDTO, IntegrationResponseDTO } from '../dto/IntegrationDTO';
import { FranchiseIntegrationDTO } from './IIntegrationRepository';

export interface IIntegrationService {
  getAllIntegrations(): Promise<IntegrationResponseDTO[]>;
  getIntegrationById(id: number): Promise<IntegrationResponseDTO | null>;
  getIntegrationsByName(name: string): Promise<IntegrationResponseDTO[]>;
  createIntegration(data: CreateIntegrationDTO, authorId: number): Promise<IntegrationResponseDTO>;
  updateIntegration(id: number, data: Partial<CreateIntegrationDTO>): Promise<IntegrationResponseDTO>;
  deleteIntegration(id: number): Promise<void>;
  getFranchiseIntegrations(franchiseId: number): Promise<FranchiseIntegrationDTO[]>;
  activateFranchiseIntegration(franchiseId: number, integrationId: number): Promise<FranchiseIntegrationDTO>;
}
