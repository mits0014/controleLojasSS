import { prisma } from '../infra/prisma';
import { INoteRepository } from '../domain/INoteRepository';
import { CreateNoteDTO, NoteResponseDTO } from '../dto/NoteDTO';

export class NoteRepository implements INoteRepository {
  async findByFranchiseId(franchiseId: string): Promise<NoteResponseDTO[]> {
    return prisma.franchiseNote.findMany({
      where: { franchiseId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async create(franchiseId: string, authorId: string, data: CreateNoteDTO): Promise<NoteResponseDTO> {
    return prisma.franchiseNote.create({
      data: {
        franchiseId,
        authorId,
        content: data.content,
      },
    });
  }
}
