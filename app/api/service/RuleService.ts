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

  findRuleById(id: number): Promise<RuleResponseDTO | null> {
    return this.ruleRepository.findById(id);
  }
  updateRule(id: number, data: CreateRuleDTO, authorId: number): Promise<RuleResponseDTO> {
    return this.ruleRepository.update(id, data, authorId);
  }

  deleteRule(id: number, authorId: number): Promise<RuleResponseDTO> {
    return this.ruleRepository.delete(id, authorId);
  }

  async getFranchiseRules(franchiseId: number): Promise<RuleResponseDTO[]> {
    
    return this.ruleRepository.findByFranchiseId(franchiseId);
  }

  async createFranchiseRule(franchiseId: number, data: CreateRuleDTO, authorId: number): Promise<RuleResponseDTO> {
    return this.ruleRepository.create(franchiseId, data, authorId);
  }
}
