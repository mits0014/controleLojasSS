import { prisma } from '../infra/prisma';
import { IDocumentRepository } from '../domain/IDocumentRepository';
import { CreateDocumentDTO, DocumentResponseDTO } from '../dto/DocumentDTO';

export class DocumentRepository implements IDocumentRepository {
  async getAllDocuments(): Promise<DocumentResponseDTO[]> {
    return prisma.document.findMany({
      orderBy: { uploadedAt: 'desc' },
    });
  }

  async findByFranchiseId(franchiseId: string): Promise<DocumentResponseDTO[]> {
    return prisma.document.findMany({
      where: {
        OR: [
          { ruleLinks: { some: { rule: { franchiseId } } } },
          { customizationLinks: { some: { customization: { franchises: { some: { franchiseId } } } } } },
          { integrationLinks: { some: { integration: { franchises: { some: { franchiseId } } } } } }
        ]
      },
      orderBy: { uploadedAt: 'desc' },
    });
  }

  async create(data: CreateDocumentDTO, authorId: string): Promise<DocumentResponseDTO> {
    const document = await prisma.document.create({
      data: {
        nameFile: data.nameFile,
        version: data.version,
        uploadedById: data.uploadedById,
        uploadedAt: data.uploadedAt,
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
}
