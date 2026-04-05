import { IRuleService } from '../domain/IRuleService';
import { IRuleRepository } from '../domain/IRuleRepository';
import { CreateRuleDTO, RuleResponseDTO, FranchiseRuleDTO } from '../dto/RuleDTO';
import { ValidationError } from '../domain/errors';
import { get } from 'http';

export class RuleService implements IRuleService {
  constructor(private readonly ruleRepository: IRuleRepository) { }

  async findById(id: number): Promise<RuleResponseDTO | null> {
    return this.ruleRepository.findById(id);
  }

  async getAllRules(): Promise<RuleResponseDTO[]> {
    console.log('Service: Fetching all rules');
    return this.ruleRepository.findAll();
  }

  async getRuleByName(name: string): Promise<RuleResponseDTO[]> {
    if (!name || name.trim() === '') {
      throw new ValidationError('Name parameter is required');
    }
    return await this.ruleRepository.findByName(name);
  }

  async createRule(data: CreateRuleDTO, authorId: number): Promise<RuleResponseDTO> {
    if (!data.title || data.title.trim() === '') {
      throw new ValidationError('Rule name is required');
    }
    return this.ruleRepository.create(data, authorId);
  }

  async getFranchiseRules(franchiseId: number): Promise<FranchiseRuleDTO[]> {

    return this.ruleRepository.findFranchiseRules(franchiseId);
  }

  async activateFranchiseRule(franchiseId: number, ruleId: number): Promise<FranchiseRuleDTO> {
    return this.ruleRepository.activateForFranchise(franchiseId, ruleId);
  }

  async deactivateFranchiseRule(franchiseId: number, ruleId: number): Promise<void> {
    return this.ruleRepository.deactivateForFranchise(franchiseId, ruleId);
  }

  async updateRule(id: number, data: Partial<CreateRuleDTO>, authorId: number): Promise<RuleResponseDTO> {
    if (data.title !== undefined && (!data.title || data.title.trim() === '')) {
      throw new ValidationError('Rule name cannot be empty');
    }
    return this.ruleRepository.update(id, data, authorId);
  }

  async deleteRule(id: number, authorId: number): Promise<void> {
    return this.ruleRepository.delete(id, authorId);
  }
}
