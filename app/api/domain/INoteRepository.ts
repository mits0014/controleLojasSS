import { CreateNoteDTO, NoteResponseDTO } from '../dto/NoteDTO';

export interface INoteRepository {
  findByFranchiseId(franchiseId: number): Promise<NoteResponseDTO[]>;
  create(franchiseId: number, authorId: number, data: CreateNoteDTO): Promise<NoteResponseDTO>;
}
