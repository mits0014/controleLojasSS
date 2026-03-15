import { NextRequest } from 'next/server';
import { franchiseController } from '../../../../di';

export const maxDuration = 10;

export async function PATCH(
  request: NextRequest, 
  { params }: { params: Promise<{ id: string }> }
) {
  const resolvedParams = await params;
  return franchiseController.toggleStatus(request, { params: resolvedParams });
}
