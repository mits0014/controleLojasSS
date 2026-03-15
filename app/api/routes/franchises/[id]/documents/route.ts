import { NextRequest } from 'next/server';
import { documentController } from '../../../../di';

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  return documentController.getFranchiseDocuments(request, { params: resolvedParams });
}
