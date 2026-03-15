import { CreateNoteDTO, NoteResponseDTO } from '../dto/NoteDTO';

export interface INoteService {
  getFranchiseNotes(franchiseId: string): Promise<NoteResponseDTO[]>;
  createNote(franchiseId: string, authorId: string, data: CreateNoteDTO): Promise<NoteResponseDTO>;
}
