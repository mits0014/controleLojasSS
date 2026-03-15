import { CreateRuleDTO, RuleResponseDTO } from '../dto/RuleDTO';

export interface IRuleService {
  getFranchiseRules(franchiseId: string): Promise<RuleResponseDTO[]>;
  createRule(franchiseId: string, data: CreateRuleDTO, authorId: string): Promise<RuleResponseDTO>;
}
