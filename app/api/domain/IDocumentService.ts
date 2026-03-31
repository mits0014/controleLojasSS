import { CreateDocumentDTO, DocumentResponseDTO } from '../dto/DocumentDTO';

export interface IDocumentService {
  getAllDocuments(): Promise<DocumentResponseDTO[]>;
  getDocumentById(id: number): Promise<DocumentResponseDTO | null>;
  getDocumentByName(name: string): Promise<DocumentResponseDTO[]>;
  createDocument(data: CreateDocumentDTO, authorId: number): Promise<DocumentResponseDTO>;
  updateDocument(id: number, data: Partial<CreateDocumentDTO>): Promise<DocumentResponseDTO>;
  deleteDocument(id: number): Promise<void>;
  getFranchiseDocuments(franchiseId: number): Promise<DocumentResponseDTO[]>;
}
