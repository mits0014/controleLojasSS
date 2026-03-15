import { NextRequest } from 'next/server';
import { noteController } from '../../../../di';

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  return noteController.getFranchiseNotes(request, { params: resolvedParams });
}

export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  return noteController.createNote(request, { params: resolvedParams });
}
