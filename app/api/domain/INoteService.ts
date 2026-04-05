import { CreateNoteDTO, UpdateNoteDTO, NoteResponseDTO } from '../dto/NoteDTO';

export interface INoteService {
  getFranchiseNotes(franchiseId: number): Promise<NoteResponseDTO[]>;
  createNote(franchiseId: number, authorId: number, data: CreateNoteDTO): Promise<NoteResponseDTO>;
  updateNote(id: number, authorId: number, data: UpdateNoteDTO): Promise<NoteResponseDTO>;
  deleteNote(id: number, authorId: number): Promise<void>;
}
