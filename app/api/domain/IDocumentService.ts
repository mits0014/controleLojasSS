import { CreateDocumentDTO, DocumentResponseDTO } from '../dto/DocumentDTO';

export interface IDocumentService {
  getAllDocuments(): Promise<DocumentResponseDTO[]>;
  getFranchiseDocuments(franchiseId: string): Promise<DocumentResponseDTO[]>;
  createDocument(data: CreateDocumentDTO, authorId: string): Promise<DocumentResponseDTO>;
}
