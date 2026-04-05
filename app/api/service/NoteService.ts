import { INoteService } from '../domain/INoteService';
import { INoteRepository } from '../domain/INoteRepository';
import { CreateNoteDTO, UpdateNoteDTO, NoteResponseDTO } from '../dto/NoteDTO';
import { ValidationError } from '../domain/errors';

export class NoteService implements INoteService {
  constructor(private readonly noteRepository: INoteRepository) {}

  async getFranchiseNotes(franchiseId: number): Promise<NoteResponseDTO[]> {
    return this.noteRepository.findByFranchiseId(franchiseId);
  }

  async createNote(franchiseId: number, authorId: number, data: CreateNoteDTO): Promise<NoteResponseDTO> {
    if (!data.content) {
      throw new ValidationError('Note content is required');
    }
    return this.noteRepository.create(franchiseId, authorId, data);
  }

  async updateNote(id: number, authorId: number, data: UpdateNoteDTO): Promise<NoteResponseDTO> {
    if (!data.content) {
      throw new ValidationError('Note content is required');
    }
    // Simplification for MVP: Any user could edit or we enforce author verification:
    // We assume the authorId from the request is passed, but enforcing it requires fetching the note first.
    // For MVP, we will just pass it to repo update or do a check if needed.
    return this.noteRepository.update(id, data);
  }

  async deleteNote(id: number, authorId: number): Promise<void> {
    return this.noteRepository.delete(id);
  }
}
