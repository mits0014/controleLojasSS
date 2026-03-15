import { IResponsibilityService } from '../domain/IResponsibilityService';
import { IResponsibilityRepository } from '../domain/IResponsibilityRepository';
import { CreateResponsibilityDTO, ResponsibilityResponseDTO } from '../dto/ResponsibilityDTO';
import { ValidationError } from '../domain/errors';

export class ResponsibilityService implements IResponsibilityService {
  constructor(private readonly responsibilityRepository: IResponsibilityRepository) {}

  async getFranchiseResponsibilities(franchiseId: string): Promise<ResponsibilityResponseDTO[]> {
    return this.responsibilityRepository.findByFranchiseId(franchiseId);
  }

  async assignResponsibility(franchiseId: string, data: CreateResponsibilityDTO): Promise<ResponsibilityResponseDTO> {
    if (!data.mainAnalystId) {
      throw new ValidationError('A main analyst must be assigned');
    }

    if (data.backupAnalystId && data.mainAnalystId === data.backupAnalystId) {
      throw new ValidationError('Main analyst and backup analyst cannot be the same');
    }

    // Business rule: Deactivate current active responsibility before assigning a new one
    const currentActive = await this.responsibilityRepository.findByFranchiseId(franchiseId);
    if (currentActive.length > 0) {
      // In practice, there should only be one active at a time based on our setup
      for (const resp of currentActive) {
        await this.responsibilityRepository.deactivate(resp.id);
      }
    }

    return this.responsibilityRepository.create(franchiseId, data);
  }
}
