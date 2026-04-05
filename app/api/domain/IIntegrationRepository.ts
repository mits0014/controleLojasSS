import { FranchiseIntegrationDTO, CreateIntegrationDTO, IntegrationResponseDTO } from '../dto/IntegrationDTO';



export interface IIntegrationRepository {
  findAll(): Promise<IntegrationResponseDTO[]>;
  findById(id: number): Promise<IntegrationResponseDTO | null>;
  findByName(name: string): Promise<IntegrationResponseDTO[]>;
  create(data: CreateIntegrationDTO, authorId: number): Promise<IntegrationResponseDTO>;
  update(id: number, data: Partial<CreateIntegrationDTO>): Promise<IntegrationResponseDTO>;
  delete(id: number): Promise<void>;
  findFranchiseIntegrations(franchiseId: number): Promise<FranchiseIntegrationDTO[]>;
  activateForFranchise(franchiseId: number, integrationId: number): Promise<FranchiseIntegrationDTO>;
  deactivateForFranchise(franchiseId: number, integrationId: number): Promise<void>;
}
