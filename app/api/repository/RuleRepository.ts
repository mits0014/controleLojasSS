import { prisma } from '../infra/prisma';
import { IRuleRepository } from '../domain/IRuleRepository';
import { CreateRuleDTO, RuleResponseDTO } from '../dto/RuleDTO';

export class RuleRepository implements IRuleRepository {

  async findByName(name: string): Promise<RuleResponseDTO[] | null> {
    return await prisma.businessRule.findMany({
      where: { title: { contains: name } },
    });
  }

  async update(id: string, data: CreateRuleDTO, authorId: string): Promise<RuleResponseDTO> {

    console.log(data.documentid)
    return await prisma.businessRule.update({
      where: { id },
      data: {
        title: data.title,
        category: data.category,
        content: data.content,
        updatedById: authorId,
        documentLinks: {
          create: (data.documentid || []).map(documentId => ({
            documentId
          }))
        }
      },
    });
  }

  async delete(id: string, authorId: string): Promise<RuleResponseDTO> {
    return await prisma.businessRule.delete({
      where: { id },
    })
  }

  async findAll(): Promise<RuleResponseDTO[]> {
    return prisma.businessRule.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async findByFranchiseId(franchiseId: string): Promise<RuleResponseDTO[]> {
    if (!franchiseId) {
    throw new Error("Franchise ID não foi encontrado");
  }

    const record = await prisma.businessRule.findMany({
      where: { franchiseId: franchiseId},
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        franchiseId: true,
        title: true,
        category: true,
        content: true,
        createdAt: true,
        updatedAt: true,
        updatedById: true,
        documentLinks: {
          select: {
            document: {
              select: {
                filePath: true
              }
            }
          }
        }
      },
    });

    return record.map(rule => ({
      id: rule.id,
      franchiseId: rule.franchiseId,
      title: rule.title,
      category: rule.category,
      documentLinks: rule.documentLinks.map(link => link.document.filePath),
      content: rule.content,
      createdAt: rule.createdAt,
      updatedAt: rule.updatedAt,
      updatedById: rule.updatedById
    }));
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
        documentLinks: {
          create: (data.documentid || []).map(documentId => ({
            documentId
          }))
        }
      },
    });
  }
}
