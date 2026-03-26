import { CreateDocumentDTO, DocumentResponseDTO } from '../dto/DocumentDTO';

export interface IDocumentService {
  getAllDocuments(): Promise<DocumentResponseDTO[]>;
  getDocumentById(id: string): Promise<DocumentResponseDTO | null>;
  getDocumentByName(name: string): Promise<DocumentResponseDTO[]>;
  createDocument(data: CreateDocumentDTO, authorId: string): Promise<DocumentResponseDTO>;
  updateDocument(id: string, data: Partial<CreateDocumentDTO>): Promise<DocumentResponseDTO>;
  deleteDocument(id: string): Promise<void>;
  getFranchiseDocuments(franchiseId: string): Promise<DocumentResponseDTO[]>;
}
