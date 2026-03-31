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

async getDocumentById(id: number): Promise<DocumentResponseDTO> {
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

  async createDocument(data: CreateDocumentDTO, authorId: number): Promise<DocumentResponseDTO> {
    if (!data.filePath) {
      throw new ValidationError('File Path is required');
    }
    if (!data.nameFile) {
      throw new ValidationError('Name of the file is required');
    }
    return this.documentRepository.create(data, authorId);
  }


  async updateDocument(id: number, data: Partial<CreateDocumentDTO>): Promise<DocumentResponseDTO> {
    if (!id) {
      throw new ValidationError('Document ID is required for update');
    }
    return this.documentRepository.update(id, data);
  }

  async deleteDocument(id: number): Promise<void> {
    if (!id) {
      throw new ValidationError('Document ID is required for deletion');
    }

    try {
      // 1. Fetch document to safely extract the file path
      const doc = await this.documentRepository.findById(id);
      
      // 2. Tenta deletar PRIMEIRO no banco de Dados Postgres. Se houver trava de chave primária, ele jogará erro e abortará a deleção do arquivo.
      await this.documentRepository.delete(id);
      
      if (doc && doc.filePath) {
         // 3. Extract relative path from absolute public URL
         const bucketToken = '/storage/v1/object/public/documentos/';
         let relativePath = doc.filePath;
         if (relativePath.includes(bucketToken)) {
            relativePath = relativePath.split(bucketToken)[1];
         }
         
         // 4. Request Supabase to physically remove it
         if (relativePath) {
            // Lazy load the singleton to avoid circular/init dependency issues
            const { supabase } = await import('../infra/supabase');
            const { error } = await supabase.storage.from('documentos').remove([relativePath]);
            if (error) {
               console.warn(`[Storage Warning] Failed to delete file ${relativePath} from Supabase:`, error.message);
            } else {
               console.log(`[Storage Success] Physically removed ${relativePath} from Supabase`);
            }
         }
      }
    } catch (e: any) {
      console.error(`[Deletion Error] Aborted document deletion for ID ${id}:`, e.message);
      throw e; // Repassa pro controller tratar a constraint ou erro 500 e fechar o request adequadamente.
    }
  }

  // This method can be used to fetch documents related to a specific franchise, if needed.

  async getFranchiseDocuments(franchiseId: number): Promise<DocumentResponseDTO[]> {
    return this.documentRepository.findByFranchiseId(franchiseId);
  }

}
