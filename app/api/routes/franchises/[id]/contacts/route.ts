import { NextRequest } from 'next/server';
import { contactController } from '../../../../di';

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  return contactController.getFranchiseContacts(request, { params: resolvedParams });
}

export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  return contactController.createContact(request, { params: resolvedParams });
}
