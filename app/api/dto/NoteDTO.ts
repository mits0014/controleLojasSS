export interface CreateNoteDTO {
  content: string;
}

export interface UpdateNoteDTO {
  content: string;
}

export interface NoteResponseDTO {
  id: number;
  franchiseId: number;
  franchiseName?: string;
  authorId: number;
  authorName?: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}
