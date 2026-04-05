import { prisma } from '../infra/prisma';
import { ICustomizationRepository } from '../domain/ICustomizationRepository';
import { CreateCustomizationDTO, CustomizationResponseDTO, FranchiseCustomizationDTO } from '../dto/CustomizationDTO';

export class CustomizationRepository implements ICustomizationRepository {
async findById(id: number): Promise<CustomizationResponseDTO | null> {
    const record = await prisma.customization.findUnique({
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
      name: record.name,
      description: record.description,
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

  async findAll(): Promise<CustomizationResponseDTO[]> {
    console.log('Repository: Fetching all customizations');
    const records = await prisma.customization.findMany({
      orderBy: { name: 'asc' },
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
      name: record.name,
      description: record.description,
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

  async findByName(name: string): Promise<CustomizationResponseDTO[]> {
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
  WITH SearchedCustomizations AS (
    SELECT 
      a."id",
      a."name",
      a."description",
      a."authorId",
      a."createdAt",
      a."updatedAt",
      a."active",
      ts_rank(
        to_tsvector('portuguese', unaccent(a."name")), 
        to_tsquery('portuguese', unaccent(${searchQuery}))
      ) as relevance
    FROM "Customization" a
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
  FROM SearchedCustomizations sc
  LEFT JOIN "CustomizationDocument" b ON sc."id" = b."customizationId"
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
      name: doc.name,
      description: doc.description,
      authorId: doc.authorId,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
      active: doc.active,
      documentLinks: doc.documentLinks,
    }));
  }

  async create(data: CreateCustomizationDTO, authorId: number): Promise<CustomizationResponseDTO> {
    console.log("id dos documentos recebidos no repository:", data.documentIds);
    const record = await prisma.customization.create({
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
        },
      },
    });

    return {
      id: record.id,
      name: record.name,
      description: record.description,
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

  async findFranchiseCustomizations(franchiseId: number): Promise<FranchiseCustomizationDTO[]> {
    const records = await prisma.franchiseCustomization.findMany({
      where: { franchiseId, active: true },
      include: {
        customization: {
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
        franchise: { select: { name: true } },
      },
    });

    return records.map(record => ({
      id: record.id,
      franchiseId: record.franchiseId,
      franchiseName: record.franchise.name,
      customizationId: record.customizationId,
      customizationName: record.customization.name,
      customizationDocuments: record.customization.documentLinks.map(link => ({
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

  async activateForFranchise(franchiseId: number, customizationId: number): Promise<FranchiseCustomizationDTO> {
    const record = await prisma.franchiseCustomization.create({
      data: {
        franchiseId,
        customizationId,
      },
      include: {
        franchise: { select: { name: true } },
        customization: {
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
          },
        },
      },
    });

    return {
      id: record.id,
      franchiseId: record.franchiseId,
      franchiseName: record.franchise.name,
      customizationId: record.customizationId,
      customizationName: record.customization.name,
      customizationDocuments: record.customization.documentLinks.map(link => ({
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

  async deactivateForFranchise(franchiseId: number, customizationId: number): Promise<void> {
    await prisma.franchiseCustomization.deleteMany({
      where: {
        franchiseId,
        customizationId,
      }
    });
  }

   update(id: number, data: Partial<CreateCustomizationDTO>, authorId: number): Promise<CustomizationResponseDTO> {
     return prisma.customization.update({
      where: { id },
      data: {
        name: data.name,
        description: data.description,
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
      name: record.name,
      description: record.description,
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
    return prisma.customization.delete({
      where: { id },
    }).then(() => {});
  }
}
