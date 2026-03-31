import { CreateRuleDTO, RuleResponseDTO } from '../dto/RuleDTO';

export interface IRuleService {
  getFranchiseRules(franchiseId: number): Promise<RuleResponseDTO[]>;
  createFranchiseRule(franchiseId: number, data: CreateRuleDTO, authorId: number): Promise<RuleResponseDTO>;
  findAllRules(): Promise<RuleResponseDTO[]>;
  findRuleByName(name: string): Promise<RuleResponseDTO[] | null>;
  findRuleById(id: number): Promise<RuleResponseDTO | null>;
  updateRule(id: number, data: CreateRuleDTO, authorId: number): Promise<RuleResponseDTO>;
  deleteRule(id: number, authorId: number): Promise<RuleResponseDTO>;
}
