export interface CreateNoteDTO {
  content: string;
}

export interface NoteResponseDTO {
  id: string;
  franchiseId: string;
  franchiseName?: string;
  authorId: string;
  authorName?: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}
