import { NextRequest } from 'next/server';
import { noteController } from '../../../../../di';

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string, noteId: string }> }) {
  const resolvedParams = await params;
  return noteController.updateNote(request, { params: resolvedParams });
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string, noteId: string }> }) {
  const resolvedParams = await params;
  return noteController.deleteNote(request, { params: resolvedParams });
}
