import { CreateIntegrationDTO, IntegrationResponseDTO } from '../dto/IntegrationDTO';

export interface FranchiseIntegrationDTO {
  id: string;
  franchiseId: string;
  integrationId: string;
  active: boolean;
  activatedAt: Date;
  deactivatedAt: Date | null;
  updatedAt: Date;
}

export interface IIntegrationRepository {
  findAll(): Promise<IntegrationResponseDTO[]>;
  create(data: CreateIntegrationDTO, authorId: string): Promise<IntegrationResponseDTO>;
  
  findFranchiseIntegrations(franchiseId: string): Promise<FranchiseIntegrationDTO[]>;
  activateForFranchise(franchiseId: string, integrationId: string): Promise<FranchiseIntegrationDTO>;
}
