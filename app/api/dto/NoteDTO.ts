export interface CreateNoteDTO {
  content: string;
}

export interface NoteResponseDTO {
  id: string;
  franchiseId: string;
  authorId: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}
