import { FranchiseRuleDTO, CreateRuleDTO, RuleResponseDTO } from '../dto/RuleDTO';

export interface IRuleService {
  getAllRules(): Promise<RuleResponseDTO[]>;
  findById(id: number): Promise<RuleResponseDTO | null>;
  getRuleByName(name: string): Promise<RuleResponseDTO[]>;
  createRule(data: CreateRuleDTO, authorId: number): Promise<RuleResponseDTO>;
  getFranchiseRules(franchiseId: number): Promise<FranchiseRuleDTO[]>;
  activateFranchiseRule(franchiseId: number, ruleId: number): Promise<FranchiseRuleDTO>;
  deactivateFranchiseRule(franchiseId: number, ruleId: number): Promise<void>;
  updateRule(id: number, data: Partial<CreateRuleDTO>, authorId: number): Promise<RuleResponseDTO>;
  deleteRule(id: number, authorId: number): Promise<void>;
}
