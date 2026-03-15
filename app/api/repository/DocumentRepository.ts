import { prisma } from '../infra/prisma';
import { IDocumentRepository } from '../domain/IDocumentRepository';
import { CreateDocumentDTO, DocumentResponseDTO } from '../dto/DocumentDTO';

export class DocumentRepository implements IDocumentRepository {
  async findByFranchiseId(franchiseId: string): Promise<DocumentResponseDTO[]> {
    return prisma.document.findMany({
      where: { franchiseId },
      orderBy: { uploadedAt: 'desc' },
    });
  }

  async create(data: CreateDocumentDTO, authorId: string): Promise<DocumentResponseDTO> {
    return prisma.document.create({
      data: {
        franchiseId: data.franchiseId,
        ruleId: data.ruleId,
        customizationId: data.customizationId,
        integrationId: data.integrationId,
        filePath: data.filePath,
        updatedById: authorId,
      },
    });
  }
}
