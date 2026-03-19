import { CreateDocumentDTO, DocumentResponseDTO } from '../dto/DocumentDTO';

export interface IDocumentRepository {
  getAllDocuments(): Promise<DocumentResponseDTO[]>;
  findByFranchiseId(franchiseId: string): Promise<DocumentResponseDTO[]>;
  create(data: CreateDocumentDTO, authorId: string): Promise<DocumentResponseDTO>;
}
