import { prisma } from '../infra/prisma';
import { INoteRepository } from '../domain/INoteRepository';
import { CreateNoteDTO, NoteResponseDTO } from '../dto/NoteDTO';

export class NoteRepository implements INoteRepository {
  async findByFranchiseId(franchiseId: string): Promise<NoteResponseDTO[]> {
    const records = await prisma.franchiseNote.findMany({
      where: { franchiseId },
      orderBy: { createdAt: 'desc' },
      include: {
        author: { select: { name: true } },
        franchise: { select: { name: true } },
      },
    });

    return records.map(record => ({
      id: record.id,
      franchiseId: record.franchiseId,
      franchiseName: record.franchise.name,
      authorId: record.authorId,
      authorName: record.author.name,
      content: record.content,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
    }));

  }

  async create(franchiseId: string, authorId: string, data: CreateNoteDTO): Promise<NoteResponseDTO> {
    const record = await prisma.franchiseNote.create({
      data: {
        franchiseId,
        authorId,
        content: data.content,
      },
      include: {
        author: { select: { name: true } },
        franchise: { select: { name: true } },
      },
    });

    return {
      id: record.id,
      franchiseId: record.franchiseId,
      franchiseName: record.franchise.name,
      authorId: record.authorId,
      authorName: record.author.name,
      content: record.content,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
    };
  }
}
