import { CreateResponsibilityDTO, ResponsibilityResponseDTO } from '../dto/ResponsibilityDTO';

export interface IResponsibilityRepository {
  findByFranchiseId(franchiseId: number): Promise<ResponsibilityResponseDTO[]>;
  create(franchiseId: number, data: CreateResponsibilityDTO): Promise<ResponsibilityResponseDTO>;
  deactivate(id: number): Promise<ResponsibilityResponseDTO>;
}
