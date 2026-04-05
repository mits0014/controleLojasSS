import { FranchiseRuleDTO, CreateRuleDTO, RuleResponseDTO } from '../dto/RuleDTO';

// Also includes mapping for franchise implementations


export interface IRuleRepository {
  findAll(): Promise<RuleResponseDTO[]>;
  findById(id: number): Promise<RuleResponseDTO | null>;
  findByName(name: string): Promise<RuleResponseDTO[]>;
  create(data: CreateRuleDTO, authorId: number): Promise<RuleResponseDTO>;
  findFranchiseRules(franchiseId: number): Promise<FranchiseRuleDTO[]>;
  activateForFranchise(franchiseId: number, ruleId: number): Promise<FranchiseRuleDTO>;
  deactivateForFranchise(franchiseId: number, ruleId: number): Promise<void>;
  update(id: number, data: Partial<CreateRuleDTO>, authorId: number): Promise<RuleResponseDTO>;
  delete(id: number, authorId: number): Promise<void>;
}
