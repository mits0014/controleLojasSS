import { prisma } from '../infra/prisma';
import { IRuleRepository } from '../domain/IRuleRepository';
import { CreateRuleDTO, RuleResponseDTO } from '../dto/RuleDTO';

export class RuleRepository implements IRuleRepository {
  async findByFranchiseId(franchiseId: string): Promise<RuleResponseDTO[]> {
    return prisma.businessRule.findMany({
      where: { franchiseId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findById(id: string): Promise<RuleResponseDTO | null> {
    return prisma.businessRule.findUnique({
      where: { id },
    });
  }

  async create(franchiseId: string, data: CreateRuleDTO, authorId: string): Promise<RuleResponseDTO> {
    return prisma.businessRule.create({
      data: {
        franchiseId,
        title: data.title,
        category: data.category,
        content: data.content,
        updatedById: authorId,
      },
    });
  }
}
