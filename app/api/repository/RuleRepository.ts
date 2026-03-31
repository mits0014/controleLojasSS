import { prisma } from '../infra/prisma';
import { IRuleRepository } from '../domain/IRuleRepository';
import { CreateRuleDTO, RuleResponseDTO } from '../dto/RuleDTO';

export class RuleRepository implements IRuleRepository {

  async findByName(name: string): Promise<RuleResponseDTO[]> {
     // 1. Limpar e preparar os termos de busca
    const terms = name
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
      a."category",
      a."content",
      a."createdAt",
      a."updatedAt",
      a."updatedById",
      ts_rank(
        to_tsvector('portuguese', unaccent(a."title")), 
        to_tsquery('portuguese', unaccent(${searchQuery}))
      ) as relevance
    FROM "BusinessRule" a
    WHERE 
      to_tsvector('portuguese', unaccent(a."title")) @@ to_tsquery('portuguese', unaccent(${searchQuery}))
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
    sc."title", 
    sc."category", 
    sc."content", 
    sc."createdAt", 
    sc."updatedAt", 
    sc."updatedById",
    sc.relevance
  ORDER BY sc.relevance DESC;
`;

    return results.map((doc) => ({
      id: doc.id,
      title: doc.title,
      category: doc.category,
      content: doc.content,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
      updatedById: doc.updatedById,
      documentLinks: doc.documentLinks,
    }));
  }

  async update(id: number, data: CreateRuleDTO, authorId: number): Promise<RuleResponseDTO> {
    const record = await prisma.businessRule.update({
      where: { id },
      data: {
        title: data.title,
        category: data.category,
        content: data.content,
        updatedById: authorId,
        documentLinks: {
          deleteMany: {}, // Remove links antigos
          create: (data.documentLinks || []).map(documentlink => ({
            documentId: documentlink
          }))
        }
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
        }
      }
    });

    return {
      id: record.id,
      franchiseId: record.franchiseId,
      title: record.title,
      category: record.category,
      content: record.content,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
      updatedById: record.updatedById,
      documentLinks: record.documentLinks.map(link => ({
        id: link.document.id,
        nameFile: link.document.nameFile,
        filePath: link.document.filePath
      }))
    };
  }

  async delete(id: number, authorId: number): Promise<RuleResponseDTO> {
    return await prisma.businessRule.delete({
      where: { id },
    })
  }

  async findAll(): Promise<RuleResponseDTO[]> {
    const record = await prisma.businessRule.findMany({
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
                id: true,
                nameFile: true,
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
      content: rule.content,
      createdAt: rule.createdAt,
      updatedAt: rule.updatedAt,
      updatedById: rule.updatedById,
      documentLinks: rule.documentLinks.map(link => ({
        id: link.document.id,
        nameFile: link.document.nameFile,
        filePath: link.document.filePath
      })),
    }));
  }

  async findByFranchiseId(franchiseId: number): Promise<RuleResponseDTO[]> {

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
                id: true,
                nameFile: true,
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
      documentLinks: rule.documentLinks.map(link => ({
        id: link.document.id,
        nameFile: link.document.nameFile,
        filePath: link.document.filePath
      })),
      content: rule.content,
      createdAt: rule.createdAt,
      updatedAt: rule.updatedAt,
      updatedById: rule.updatedById
    }));
  }



  async findById(id: number): Promise<RuleResponseDTO | null> {
    return prisma.businessRule.findUnique({
      where: { id },
    });
  }

  async create(franchiseId: number, data: CreateRuleDTO, authorId: number): Promise<RuleResponseDTO> {
    const record = await prisma.businessRule.create({
      data: {
        franchiseId,
        title: data.title,
        category: data.category,
        content: data.content,
        updatedById: authorId,
        documentLinks: {
          create: (data.documentLinks || []).map(documentLink => ({
            documentId: documentLink
          }))
        }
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
        }
      }
    });

    return {
      id: record.id,
      franchiseId: record.franchiseId,
      title: record.title,
      category: record.category,
      content: record.content,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
      updatedById: record.updatedById,
      documentLinks: record.documentLinks.map(link => ({
        id: link.document.id,
        nameFile: link.document.nameFile,
        filePath: link.document.filePath
      }))
    };
  }
}
