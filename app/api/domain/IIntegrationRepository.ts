import { FranchiseIntegrationDTO, CreateIntegrationDTO, IntegrationResponseDTO } from '../dto/IntegrationDTO';



export interface IIntegrationRepository {
  findAll(): Promise<IntegrationResponseDTO[]>;
  create(data: CreateIntegrationDTO, authorId: string): Promise<IntegrationResponseDTO>;

  findFranchiseIntegrations(franchiseId: string): Promise<FranchiseIntegrationDTO[]>;
  activateForFranchise(franchiseId: string, integrationId: string): Promise<FranchiseIntegrationDTO>;
}
