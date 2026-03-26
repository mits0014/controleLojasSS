import { IDocumentService } from '../domain/IDocumentService';
import { IDocumentRepository } from '../domain/IDocumentRepository';
import { CreateDocumentDTO, DocumentResponseDTO } from '../dto/DocumentDTO';
import { NotFoundError, ValidationError } from '../domain/errors';

export class DocumentService implements IDocumentService {
  constructor(private readonly documentRepository: IDocumentRepository) {}

  
  // CRUD section, methods for documents
  async getAllDocuments(): Promise<DocumentResponseDTO[]> {
    return this.documentRepository.getAllDocuments(); 
  }

async getDocumentById(id: string): Promise<DocumentResponseDTO> {
  if (!id) {
    throw new ValidationError('Document ID is required');
  }

  try {
    const document = await this.documentRepository.findById(id);

    if (!document) {
      throw new NotFoundError('Document not found');
    }

    return document;

  } catch (error) {
    console.error(`Error fetching document by ID (${id}):`, error);

    if (error instanceof NotFoundError || error instanceof ValidationError) {
      throw error;
    }

    throw new Error('Failed to fetch document');
  }
}

  async getDocumentByName(name: string): Promise<DocumentResponseDTO[]> {
    if (!name) {
      throw new ValidationError('Document name is required');
    }
    return this.documentRepository.findByName(name);
  }

  async createDocument(data: CreateDocumentDTO, authorId: string): Promise<DocumentResponseDTO> {
    if (!data.filePath) {
      throw new ValidationError('File Path is required');
    }
    if (!data.nameFile) {
      throw new ValidationError('Name of the file is required');
    }
    return this.documentRepository.create(data, authorId);
  }


  async updateDocument(id: string, data: Partial<CreateDocumentDTO>): Promise<DocumentResponseDTO> {
    if (!id) {
      throw new ValidationError('Document ID is required for update');
    }
    return this.documentRepository.update(id, data);
  }

  async deleteDocument(id: string): Promise<void> {
    if (!id) {
      throw new ValidationError('Document ID is required for deletion');
    }
    await this.documentRepository.delete(id);
  }

  // This method can be used to fetch documents related to a specific franchise, if needed.

  async getFranchiseDocuments(franchiseId: string): Promise<DocumentResponseDTO[]> {
    return this.documentRepository.findByFranchiseId(franchiseId);
  }

}
