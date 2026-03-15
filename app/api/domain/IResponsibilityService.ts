import { CreateResponsibilityDTO, ResponsibilityResponseDTO } from '../dto/ResponsibilityDTO';

export interface IResponsibilityService {
  getFranchiseResponsibilities(franchiseId: string): Promise<ResponsibilityResponseDTO[]>;
  assignResponsibility(franchiseId: string, data: CreateResponsibilityDTO): Promise<ResponsibilityResponseDTO>;
}
