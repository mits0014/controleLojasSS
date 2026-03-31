import { INoteService } from '../domain/INoteService';
import { INoteRepository } from '../domain/INoteRepository';
import { CreateNoteDTO, NoteResponseDTO } from '../dto/NoteDTO';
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
}
