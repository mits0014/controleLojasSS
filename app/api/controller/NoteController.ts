import { NextRequest, NextResponse } from 'next/server';
import { INoteService } from '../domain/INoteService';
import { DomainError } from '../domain/errors';

export class NoteController {
  constructor(private readonly noteService: INoteService) {}

  private handleApiError(error: unknown, context: string) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    
    console.error(`[API Error - ${context}]`, {
      message,
      stack: error instanceof Error ? error.stack : undefined,
    });

    const status = error instanceof DomainError ? error.statusCode : 500;
    
    return NextResponse.json(
      { error: message || 'Internal server error', context },
      { status }
    );
  }

  async getFranchiseNotes(request: NextRequest, { params }: { params: { id: string } }) {
    try {
      const notes = await this.noteService.getFranchiseNotes(parseInt(params.id, 10));
      return NextResponse.json({ success: true, data: notes });
    } catch (error) {
      return this.handleApiError(error, `GET /api/franchises/${params.id}/notes`);
    }
  }

  async createNote(request: NextRequest, { params }: { params: { id: string } }) {
    try {
      const authorId = parseInt(request.headers.get('x-user-id') || '1', 10);
      const body = await request.json();
      
      const newNote = await this.noteService.createNote(parseInt(params.id, 10), authorId, body);
      return NextResponse.json({ success: true, data: newNote }, { status: 201 });
    } catch (error) {
      return this.handleApiError(error, `POST /api/franchises/${params.id}/notes`);
    }
  }

  async updateNote(request: NextRequest, { params }: { params: { id: string, noteId: string } }) {
    try {
      const authorId = parseInt(request.headers.get('x-user-id') || '1', 10);
      const body = await request.json();
      
      const updatedNote = await this.noteService.updateNote(parseInt(params.noteId, 10), authorId, body);
      return NextResponse.json({ success: true, data: updatedNote });
    } catch (error) {
      return this.handleApiError(error, `PUT /api/franchises/${params.id}/notes/${params.noteId}`);
    }
  }

  async deleteNote(request: NextRequest, { params }: { params: { id: string, noteId: string } }) {
    try {
      const authorId = parseInt(request.headers.get('x-user-id') || '1', 10);
      
      await this.noteService.deleteNote(parseInt(params.noteId, 10), authorId);
      return NextResponse.json({ success: true });
    } catch (error) {
      return this.handleApiError(error, `DELETE /api/franchises/${params.id}/notes/${params.noteId}`);
    }
  }
}
