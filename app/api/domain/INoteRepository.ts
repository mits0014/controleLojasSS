import { CreateNoteDTO, UpdateNoteDTO, NoteResponseDTO } from '../dto/NoteDTO';

export interface INoteRepository {
  findByFranchiseId(franchiseId: number): Promise<NoteResponseDTO[]>;
  create(franchiseId: number, authorId: number, data: CreateNoteDTO): Promise<NoteResponseDTO>;
  update(id: number, data: UpdateNoteDTO): Promise<NoteResponseDTO>;
  delete(id: number): Promise<void>;
}
