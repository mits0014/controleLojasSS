import { CreateDocumentDTO, DocumentResponseDTO } from '../dto/DocumentDTO';

export interface IDocumentRepository {


  getAllDocuments(): Promise<DocumentResponseDTO[]>;
  findById(id: number): Promise<DocumentResponseDTO | null>;
  findByName(name: string): Promise<DocumentResponseDTO[]>;

  create(data: CreateDocumentDTO, authorId: number): Promise<DocumentResponseDTO>;
  update(id: number, data: Partial<CreateDocumentDTO>): Promise<DocumentResponseDTO>;
  delete(id: number): Promise<void>;

  findByFranchiseId(franchiseId: number): Promise<DocumentResponseDTO[]>;
}
