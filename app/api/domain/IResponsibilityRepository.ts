import { CreateResponsibilityDTO, ResponsibilityResponseDTO } from '../dto/ResponsibilityDTO';

export interface IResponsibilityRepository {
  findByFranchiseId(franchiseId: string): Promise<ResponsibilityResponseDTO[]>;
  create(franchiseId: string, data: CreateResponsibilityDTO): Promise<ResponsibilityResponseDTO>;
  deactivate(id: string): Promise<ResponsibilityResponseDTO>;
}
