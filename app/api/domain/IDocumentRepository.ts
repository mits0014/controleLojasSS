import { CreateDocumentDTO, DocumentResponseDTO } from '../dto/DocumentDTO';

export interface IDocumentRepository {


  getAllDocuments(): Promise<DocumentResponseDTO[]>;
  findById(id: string): Promise<DocumentResponseDTO | null>;
  findByName(name: string): Promise<DocumentResponseDTO[]>;

  create(data: CreateDocumentDTO, authorId: string): Promise<DocumentResponseDTO>;
  update(id: string, data: Partial<CreateDocumentDTO>): Promise<DocumentResponseDTO>;
  delete(id: string): Promise<void>;

  findByFranchiseId(franchiseId: string): Promise<DocumentResponseDTO[]>;
}
