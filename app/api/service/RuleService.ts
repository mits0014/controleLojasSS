import { IRuleService } from '../domain/IRuleService';
import { IRuleRepository } from '../domain/IRuleRepository';
import { CreateRuleDTO, RuleResponseDTO } from '../dto/RuleDTO';
import { ValidationError } from '../domain/errors';

export class RuleService implements IRuleService {
  constructor(private readonly ruleRepository: IRuleRepository) { }
  findRuleByName(name: string): Promise<RuleResponseDTO[] | null> {
    return this.ruleRepository.findByName(name);
  }
  findAllRules(): Promise<RuleResponseDTO[]> {
    return this.ruleRepository.findAll();
  }

  findRuleById(id: string): Promise<RuleResponseDTO | null> {
    return this.ruleRepository.findById(id);
  }
  updateRule(id: string, data: CreateRuleDTO, authorId: string): Promise<RuleResponseDTO> {
    return this.ruleRepository.update(id, data, authorId);
  }

  deleteRule(id: string, authorId: string): Promise<RuleResponseDTO> {
    return this.ruleRepository.delete(id, authorId);
  }

  async getFranchiseRules(franchiseId: string): Promise<RuleResponseDTO[]> {
    
    return this.ruleRepository.findByFranchiseId(franchiseId);
  }

  async createFranchiseRule(franchiseId: string, data: CreateRuleDTO, authorId: string): Promise<RuleResponseDTO> {
    return this.ruleRepository.create(franchiseId, data, authorId);
  }
}
