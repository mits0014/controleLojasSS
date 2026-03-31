import { CreateNoteDTO, NoteResponseDTO } from '../dto/NoteDTO';

export interface INoteService {
  getFranchiseNotes(franchiseId: number): Promise<NoteResponseDTO[]>;
  createNote(franchiseId: number, authorId: number, data: CreateNoteDTO): Promise<NoteResponseDTO>;
}
