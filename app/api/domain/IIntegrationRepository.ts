import { FranchiseIntegrationDTO, CreateIntegrationDTO, IntegrationResponseDTO } from '../dto/IntegrationDTO';



export interface IIntegrationRepository {
  findAll(): Promise<IntegrationResponseDTO[]>;
  findById(id: string): Promise<IntegrationResponseDTO | null>;
  findByName(name: string): Promise<IntegrationResponseDTO[]>;
  create(data: CreateIntegrationDTO, authorId: string): Promise<IntegrationResponseDTO>;
  update(id: string, data: Partial<CreateIntegrationDTO>): Promise<IntegrationResponseDTO>;
  delete(id: string): Promise<void>;
  findFranchiseIntegrations(franchiseId: string): Promise<FranchiseIntegrationDTO[]>;
  activateForFranchise(franchiseId: string, integrationId: string): Promise<FranchiseIntegrationDTO>;
}
