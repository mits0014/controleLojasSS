import { CreateResponsibilityDTO, ResponsibilityResponseDTO } from '../dto/ResponsibilityDTO';

export interface IResponsibilityService {
  getFranchiseResponsibilities(franchiseId: number): Promise<ResponsibilityResponseDTO[]>;
  assignResponsibility(franchiseId: number, data: CreateResponsibilityDTO): Promise<ResponsibilityResponseDTO>;
}
