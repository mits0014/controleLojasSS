import { prisma } from '../infra/prisma';
import { IDocumentRepository } from '../domain/IDocumentRepository';
import { CreateDocumentDTO, DocumentResponseDTO } from '../dto/DocumentDTO';

export class DocumentRepository implements IDocumentRepository {
  async getAllDocuments(): Promise<DocumentResponseDTO[]> {
    return prisma.document.findMany({
      orderBy: { uploadedAt: 'desc' },
    });
  }

  async findById(id: number): Promise<DocumentResponseDTO | null> {
    return prisma.document.findUnique({
      where: { id },
    });
  }

  async findByName(name: string): Promise<DocumentResponseDTO[]> {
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
    SELECT 
      "id",
      "filePath",
      "nameFile",
      "version",
      "uploadedById",
      "uploadedAt",
      "updatedAt",
      "updatedById",
      ts_rank(
        to_tsvector('portuguese', unaccent("nameFile")), 
        to_tsquery('portuguese', unaccent(${searchQuery}))
      ) as relevance
    FROM "Document"
    WHERE 
      to_tsvector('portuguese', unaccent("nameFile")) @@ to_tsquery('portuguese', unaccent(${searchQuery}))
    ORDER BY relevance DESC
    LIMIT 50; -- É sempre boa prática limitar os resultados numa busca
  `;

    return results.map((doc) => ({
      id: doc.id,
      filePath: doc.filePath,
      nameFile: doc.nameFile,
      version: doc.version,
      uploadedById: doc.uploadedById,
      uploadedAt: doc.uploadedAt,
      updatedAt: doc.updatedAt,
      updatedById: doc.updatedById,
    }));
  }

  async create(data: CreateDocumentDTO, authorId: number): Promise<DocumentResponseDTO> {
    const document = await prisma.document.create({
      data: {
        nameFile: data.nameFile,
        version: data.version,
        uploadedById: authorId,
        filePath: data.filePath,
        updatedById: authorId,
        ...(data.ruleId && {
          ruleLinks: {
            create: { ruleId: data.ruleId }
          }
        }),
        ...(data.customizationId && {
          customizationLinks: {
            create: { customizationId: data.customizationId }
          }
        }),
        ...(data.integrationId && {
          integrationLinks: {
            create: { integrationId: data.integrationId }
          }
        })
      },
    });

    return document;
  }

  async update(id: number, data: Partial<CreateDocumentDTO>): Promise<DocumentResponseDTO> {
    return prisma.document.update({
      where: { id },
      data: {
        nameFile: data.nameFile,
        version: data.version,
        filePath: data.filePath,
        updatedById: data.updatedById,
      },
    });
  }

  async delete(id: number): Promise<void> {
    try {
      await prisma.document.delete({
        where: { id }
      });
    } catch (error) {
      throw new Error("Documento não encontrado");
    }
  }

  async findByFranchiseId(franchiseId: number): Promise<DocumentResponseDTO[]> {
    return prisma.document.findMany({
      where: {
        OR: [
          { ruleLinks: { some: { rule: { franchises: { some: { franchiseId } } } } } },
          { customizationLinks: { some: { customization: { franchises: { some: { franchiseId } } } } } },
          { integrationLinks: { some: { integration: { franchises: { some: { franchiseId } } } } } }
        ]
      },
      orderBy: { uploadedAt: 'desc' },
    });
  }
}
