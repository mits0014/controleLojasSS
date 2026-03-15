import { CreateRuleDTO, RuleResponseDTO } from '../dto/RuleDTO';

export interface IRuleRepository {
  findByFranchiseId(franchiseId: string): Promise<RuleResponseDTO[]>;
  findById(id: string): Promise<RuleResponseDTO | null>;
  create(franchiseId: string, data: CreateRuleDTO, authorId: string): Promise<RuleResponseDTO>;
}
