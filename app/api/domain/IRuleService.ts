import { CreateRuleDTO, RuleResponseDTO } from '../dto/RuleDTO';

export interface IRuleService {
  getFranchiseRules(franchiseId: string): Promise<RuleResponseDTO[]>;
  createFranchiseRule(franchiseId: string, data: CreateRuleDTO, authorId: string): Promise<RuleResponseDTO>;
  findAllRules(): Promise<RuleResponseDTO[]>;
  findRuleByName(name: string): Promise<RuleResponseDTO[] | null>;
  findRuleById(id: string): Promise<RuleResponseDTO | null>;
  updateRule(id: string, data: CreateRuleDTO, authorId: string): Promise<RuleResponseDTO>;
  deleteRule(id: string, authorId: string): Promise<RuleResponseDTO>;
}
