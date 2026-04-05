import { NextRequest } from 'next/server';
import { contactController } from '../../../../../di';

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string, contactId: string }> }) {
  const resolvedParams = await params;
  return contactController.updateContact(request, { params: resolvedParams });
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string, contactId: string }> }) {
  const resolvedParams = await params;
  return contactController.deleteContact(request, { params: resolvedParams });
}
