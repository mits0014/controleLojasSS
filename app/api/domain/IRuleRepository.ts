import { CreateRuleDTO, RuleResponseDTO } from '../dto/RuleDTO';

export interface IRuleRepository {
  findAll(): Promise<RuleResponseDTO[]>;
  findByName(name: string): Promise<RuleResponseDTO[] | null>;
  findByFranchiseId(franchiseId: string): Promise<RuleResponseDTO[]>;
  findById(id: string): Promise<RuleResponseDTO | null>;
  create(franchiseId: string, data: CreateRuleDTO, authorId: string): Promise<RuleResponseDTO>;
  update(id: string, data: CreateRuleDTO, authorId: string): Promise<RuleResponseDTO>;
  delete(id: string, authorId: string): Promise<RuleResponseDTO>;
}
