import { CreateRuleDTO, RuleResponseDTO } from '../dto/RuleDTO';

export interface IRuleRepository {
  findAll(): Promise<RuleResponseDTO[]>;
  findByName(name: string): Promise<RuleResponseDTO[] | null>;
  findByFranchiseId(franchiseId: number): Promise<RuleResponseDTO[]>;
  findById(id: number): Promise<RuleResponseDTO | null>;
  create(franchiseId: number, data: CreateRuleDTO, authorId: number): Promise<RuleResponseDTO>;
  update(id: number, data: CreateRuleDTO, authorId: number): Promise<RuleResponseDTO>;
  delete(id: number, authorId: number): Promise<RuleResponseDTO>;
}
