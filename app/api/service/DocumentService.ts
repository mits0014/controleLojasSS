import { IDocumentService } from '../domain/IDocumentService';
import { IDocumentRepository } from '../domain/IDocumentRepository';
import { CreateDocumentDTO, DocumentResponseDTO } from '../dto/DocumentDTO';
import { ValidationError } from '../domain/errors';

export class DocumentService implements IDocumentService {
  constructor(private readonly documentRepository: IDocumentRepository) {}

  async getFranchiseDocuments(franchiseId: string): Promise<DocumentResponseDTO[]> {
    return this.documentRepository.findByFranchiseId(franchiseId);
  }

  async createDocument(data: CreateDocumentDTO, authorId: string): Promise<DocumentResponseDTO> {
    if (!data.franchiseId || !data.filePath) {
      throw new ValidationError('Franchise ID and File Path are required');
    }

    return this.documentRepository.create(data, authorId);
  }
}
