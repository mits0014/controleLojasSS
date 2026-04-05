import { prisma } from '../infra/prisma';
import { IRuleRepository } from '../domain/IRuleRepository';
import { CreateRuleDTO, RuleResponseDTO, FranchiseRuleDTO } from '../dto/RuleDTO';

export class RuleRepository implements IRuleRepository {
  async findById(id: number): Promise<RuleResponseDTO | null> {
    const record = await prisma.businessRule.findUnique({
      where: { id },
      include: {
        documentLinks: {
          include: {
            document: {
              select: {
                id: true,
                nameFile: true,
                filePath: true
              }
            }
          }
        },
      },
    });

    if (!record) {
      return null;
    }

    return {
      id: record.id,
      title: record.title,
      category: record.category,
      content: record.content,
      authorId: record.authorId,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
      active: record.active,
      documentLinks: record.documentLinks.map(link => ({
        id: link.document.id,
        nameFile: link.document.nameFile,
        filePath: link.document.filePath
      })),
    };
  }

  async findAll(): Promise<RuleResponseDTO[]> {
    console.log('Repository: Fetching all rules');
    const records = await prisma.businessRule.findMany({
      orderBy: { title: 'asc' },
      include: {
        documentLinks: {
          include: {
            document: {
              select: {
                id: true,
                nameFile: true,
                filePath: true
              }
            }
          }
        },
      },
    });

    return records.map(record => ({
      id: record.id,
      title: record.title,
      category: record.category,
      content: record.content,
      authorId: record.authorId,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
      active: record.active,
      documentLinks: record.documentLinks.map(link => ({
        id: link.document.id,
        nameFile: link.document.nameFile,
        filePath: link.document.filePath
      })),
    }));
  }

  async findByName(title: string): Promise<RuleResponseDTO[]> {
    // 1. Limpar e preparar os termos de busca
    const terms = title
      .trim()
      .split('%') // Divide por porcentagem
      .filter(t => t.length > 2)
      .map(t => `${t}:*`);

    if (terms.length === 0) {
      return [];
    }

    const searchQuery = terms.join(' | ');

    const results = await prisma.$queryRaw<any[]>`
  WITH SearchedRules AS (
    SELECT 
      a."id",
      a."title",
      a."description",
      a."authorId",
      a."createdAt",
      a."updatedAt",
      a."active",
      ts_rank(
        to_tsvector('portuguese', unaccent(a."title")), 
        to_tsquery('portuguese', unaccent(${searchQuery}))
      ) as relevance
    FROM "BusinessRule" a
    WHERE 
      to_tsvector('portuguese', unaccent(a."name")) @@ to_tsquery('portuguese', unaccent(${searchQuery}))
    ORDER BY relevance DESC
    LIMIT 50
  )

  SELECT 
    sc.*,
    COALESCE(
      jsonb_agg(
        jsonb_build_object('id', c."id", 'nameFile', c."nameFile", 'filePath', c."filePath")
      ) FILTER (WHERE c."id" IS NOT NULL), 
      '[]'::jsonb
    ) as "documentLinks"
  FROM SearchedRules sc
  LEFT JOIN "RuleDocument" b ON sc."id" = b."ruleId"
  LEFT JOIN "Document" c ON b."documentId" = c."id"
  GROUP BY 
    sc."id", 
    sc."name", 
    sc."description", 
    sc."authorId", 
    sc."createdAt", 
    sc."updatedAt", 
    sc."active", 
    sc.relevance
  ORDER BY sc.relevance DESC;
`;

    return results.map((doc) => ({
      id: doc.id,
      title: doc.title,
      category: doc.category,
      content: doc.content,
      authorId: doc.authorId,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
      active: doc.active,
      documentLinks: doc.documentLinks,
    }));
  }

  async create(data: CreateRuleDTO, authorId: number): Promise<RuleResponseDTO> {
    console.log("id dos documentos recebidos no repository:", data.documentIds);
    const record = await prisma.businessRule.create({
      data: {
        title: data.title,
        content: data.content,
        category: data.category,
        authorId,
        documentLinks: {
          create: (data.documentIds || []).map(documentId => ({
            documentId
          })),
        },
      },
      include: {
        documentLinks: {
          include: {
            document: {
              select: {
                id: true,
                nameFile: true,
                filePath: true
              }
            }
          }
        },
      },
    });

    return {
      id: record.id,
      title: record.title,
      category: record.category,
      content: record.content,
      authorId: record.authorId,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
      active: record.active,
      documentLinks: record.documentLinks.map(link => ({
        id: link.document.id,
        nameFile: link.document.nameFile,
        filePath: link.document.filePath
      })),
    };
  }

  async findFranchiseRules(franchiseId: number): Promise<FranchiseRuleDTO[]> {
    const records = await prisma.franchiseRule.findMany({
      where: { franchiseId, active: true },
      include: {
        rule: {
          select: {
            title: true,
            documentLinks: {
              select: {
                document: {
                  select: {
                    id: true,
                    nameFile: true,
                    filePath: true
                  }
                }
              }
            }
          }
        },
        franchise: { select: { name: true } },
      },
    });

    return records.map(record => ({
      id: record.id,
      franchiseId: record.franchiseId,
      franchiseName: record.franchise.name,
      ruleId: record.ruleId,
      ruleTitle: record.rule.title,
      ruleDocuments: record.rule.documentLinks.map(link => ({
        id: link.document.id,
        nameFile: link.document.nameFile,
        filePath: link.document.filePath
      })),
      active: record.active,
      activatedAt: record.activatedAt,
      deactivatedAt: record.deactivatedAt,
      updatedAt: record.updatedAt,
    }));

  }

  async activateForFranchise(franchiseId: number, ruleId: number): Promise<FranchiseRuleDTO> {
    const record = await prisma.franchiseRule.create({
      data: {
        franchiseId,
        ruleId,
      },
      include: {
        franchise: { select: { name: true } },
        rule: {
          select: {
            title: true,
            documentLinks: {
              select: {
                document: {
                  select: {
                    id: true,
                    nameFile: true,
                    filePath: true
                  }
                }
              }
            }
          },
        },
      },
    });

    return {
      id: record.id,
      franchiseId: record.franchiseId,
      franchiseName: record.franchise.name,
      ruleId: record.ruleId,
      ruleTitle: record.rule.title,
      ruleDocuments: record.rule.documentLinks.map(link => ({
        id: link.document.id,
        nameFile: link.document.nameFile,
        filePath: link.document.filePath
      })),
      active: record.active,
      activatedAt: record.activatedAt,
      deactivatedAt: record.deactivatedAt,
      updatedAt: record.updatedAt,
    };
  }

  async deactivateForFranchise(franchiseId: number, ruleId: number): Promise<void> {
    await prisma.franchiseRule.deleteMany({
      where: {
        franchiseId,
        ruleId,
      }
    });
  }

  update(id: number, data: Partial<CreateRuleDTO>, authorId: number): Promise<RuleResponseDTO> {
    return prisma.businessRule.update({
      where: { id },
      data: {
        title: data.title,
        content: data.content,
        category: data.category,
        authorId,
        documentLinks: data.documentIds ? {
          deleteMany: {}, // Remove links antigos
          create: data.documentIds.map(documentId => ({ documentId })) // Adiciona novos links
        } : undefined,
      },
      include: {
        documentLinks: {
          include: {
            document: {
              select: {
                id: true,
                nameFile: true,
                filePath: true
              }
            }
          }
        },
      },
    }).then(record => ({
      id: record.id,
      category: record.category,
      title: record.title,
      content: record.content,
      authorId: record.authorId,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
      active: record.active,
      documentLinks: record.documentLinks.map(link => ({
        id: link.document.id,
        nameFile: link.document.nameFile,
        filePath: link.document.filePath
      })),
    }));
  }
  delete(id: number, authorId: number): Promise<void> {
    return prisma.businessRule.delete({
      where: { id },
    }).then(() => { });
  }
}
