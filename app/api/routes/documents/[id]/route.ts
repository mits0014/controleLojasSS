import { NextRequest } from 'next/server';
import { documentController } from '../../../di';

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return documentController.getDocumentById({ params: { id } });
}


export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  return documentController.updateDocument(request, { params });
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  
  return documentController.deleteDocument(request, params);
}