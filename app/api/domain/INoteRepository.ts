import { CreateNoteDTO, NoteResponseDTO } from '../dto/NoteDTO';

export interface INoteRepository {
  findByFranchiseId(franchiseId: string): Promise<NoteResponseDTO[]>;
  create(franchiseId: string, authorId: string, data: CreateNoteDTO): Promise<NoteResponseDTO>;
}
