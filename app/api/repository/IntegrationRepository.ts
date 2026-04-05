import { prisma } from '../infra/prisma';
import { IIntegrationRepository } from '../domain/IIntegrationRepository';
import { CreateIntegrationDTO, IntegrationResponseDTO, FranchiseIntegrationDTO } from '../dto/IntegrationDTO';

export class IntegrationRepository implements IIntegrationRepository {
  async findById(id: number): Promise<IntegrationResponseDTO | null> {
    const record = await prisma.integration.findUnique({
      where: { id },
      include: {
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
    });

    if (!record) return null;

    return {
      id: record.id,
      name: record.name,
      description: record.description,
      authorId: record.authorId,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
      documentLinks: record.documentLinks.map(link => ({
        id: link.document.id,
        nameFile: link.document.nameFile,
        filePath: link.document.filePath
      })),
    };
  }

  async findByName(name: string): Promise<IntegrationResponseDTO[]> {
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
  WITH SearchedIntegrations AS (
    SELECT 
      a."id",
      a."name",
      a."description",
      a."authorId",
      a."createdAt",
      a."updatedAt",
      ts_rank(
        to_tsvector('portuguese', unaccent(a."name")), 
        to_tsquery('portuguese', unaccent(${searchQuery}))
      ) as relevance
    FROM "Integration" a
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
  FROM SearchedIntegrations sc
  LEFT JOIN "IntegrationDocument" b ON sc."id" = b."integrationId"
  LEFT JOIN "Document" c ON b."documentId" = c."id"
  GROUP BY 
    sc."id", 
    sc."name", 
    sc."description", 
    sc."authorId", 
    sc."createdAt", 
    sc."updatedAt", 
    sc.relevance
  ORDER BY sc.relevance DESC;
`;

    return results.map((doc) => ({
      id: doc.id,
      name: doc.name,
      description: doc.description,
      authorId: doc.authorId,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
      active: doc.active,
      documentLinks: doc.documentLinks,
    }));
  }

  async findAll(): Promise<IntegrationResponseDTO[]> {
    const records = await prisma.integration.findMany({
      orderBy: { name: 'asc' },
      include: {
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
    });

    return records.map(record => ({
      id: record.id,
      name: record.name,
      description: record.description,
      authorId: record.authorId,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
      documentLinks: record.documentLinks.map(link => ({
        id: link.document.id,
        nameFile: link.document.nameFile,
        filePath: link.document.filePath
      })),
    }));
  }

  async create(data: CreateIntegrationDTO, authorId: number): Promise<IntegrationResponseDTO> {
    console.log("id dos documentos recebidos no repository:", data.documentIds);
    const record = await prisma.integration.create({
      data: {
        name: data.name,
        description: data.description,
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
        }
      }
    });

    return {
      id: record.id,
      name: record.name,
      description: record.description,
      authorId: record.authorId,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
      documentLinks: record.documentLinks.map(link => ({
        id: link.document.id,
        nameFile: link.document.nameFile,
        filePath: link.document.filePath
      })),
    };
  }

  async findFranchiseIntegrations(franchiseId: number): Promise<FranchiseIntegrationDTO[]> {
    const records = await prisma.franchiseIntegration.findMany({
      where: { franchiseId, active: true },
      select: {
        id: true,
        integrationId: true,
        active: true,
        activatedAt: true,
        deactivatedAt: true,
        updatedAt: true,
        franchiseId: true,
        integration: {
          select: {
            name: true,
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
        franchise: {
          select: {
            name: true
          }
        }
      }
    });

    return records.map(record => ({
      id: record.id,
      franchiseId: record.franchiseId,
      franchiseName: record.franchise.name,
      integrationId: record.integrationId,
      integrationName: record.integration.name,
      active: record.active,
      activatedAt: record.activatedAt,
      deactivatedAt: record.deactivatedAt,
      updatedAt: record.updatedAt,
      documentLinks: record.integration.documentLinks.map(link => ({
        id: link.document.id,
        nameFile: link.document.nameFile,
        filePath: link.document.filePath
      })),
    }));
  }

  async update(id: number, data: Partial<CreateIntegrationDTO>): Promise<IntegrationResponseDTO> {
    const record = await prisma.integration.update({
      where: { id },
      data: {
        name: data.name,
        description: data.description,
        documentLinks: {
          deleteMany: {}, // Remove links antigos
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
        }
      }
    })

    return {
      id: record.id,
      name: record.name,
      description: record.description,
      authorId: record.authorId,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
      documentLinks: record.documentLinks.map(link => ({
        id: link.document.id,
        nameFile: link.document.nameFile,
        filePath: link.document.filePath
      })),
    };
  }

  async delete(id: number): Promise<void> {
    await prisma.integration.delete({
      where: { id },
    });
  }

  async activateForFranchise(franchiseId: number, integrationId: number): Promise<FranchiseIntegrationDTO> {
    const record = await prisma.franchiseIntegration.create({
      data: {
        franchiseId,
        integrationId: parseInt(integrationId.toString()),
      },
      select: {
        id: true,
        integrationId: true,
        active: true,
        activatedAt: true,
        deactivatedAt: true,
        updatedAt: true,
        franchiseId: true,
        integration: {
          select: {
            name: true,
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
        franchise: {
          select: {
            name: true
          }
        }
      }
    });

    return {
      id: record.id,
      franchiseId: record.franchiseId,
      franchiseName: record.franchise.name,
      integrationId: record.integrationId,
      integrationName: record.integration.name,
      active: record.active,
      activatedAt: record.activatedAt,
      deactivatedAt: record.deactivatedAt,
      updatedAt: record.updatedAt,
      integrationDocuments: record.integration.documentLinks.map(link => ({
        id: link.document.id,
        nameFile: link.document.nameFile,
        filePath: link.document.filePath
      })),
    };
  }

  async deactivateForFranchise(franchiseId: number, integrationId: number): Promise<void> {
    await prisma.franchiseIntegration.deleteMany({
      where: {
        franchiseId,
        integrationId,
      }
    });
  }
}
