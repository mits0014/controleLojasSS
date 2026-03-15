import { IRuleService } from '../domain/IRuleService';
import { IRuleRepository } from '../domain/IRuleRepository';
import { CreateRuleDTO, RuleResponseDTO } from '../dto/RuleDTO';
import { ValidationError } from '../domain/errors';

export class RuleService implements IRuleService {
  constructor(private readonly ruleRepository: IRuleRepository) {}

  async getFranchiseRules(franchiseId: string): Promise<RuleResponseDTO[]> {
    return this.ruleRepository.findByFranchiseId(franchiseId);
  }

  async createRule(franchiseId: string, data: CreateRuleDTO, authorId: string): Promise<RuleResponseDTO> {
    if (!data.title) {
      throw new ValidationError('Rule title is required');
    }

    return this.ruleRepository.create(franchiseId, data, authorId);
  }
}
