import { NextRequest } from 'next/server';
import { franchiseController } from '../../../di';

export const maxDuration = 10;

export async function GET(
  request: NextRequest, 
  { params }: { params: Promise<{ id: string }> }
) {
  const resolvedParams = await params;
  return franchiseController.getById(request, { params: resolvedParams });
}

export async function PUT(
  request: NextRequest, 
  { params }: { params: Promise<{ id: string }> }
) {
  const resolvedParams = await params;
  return franchiseController.update(request, { params: resolvedParams });
}

export async function DELETE(
  request: NextRequest, 
  { params }: { params: Promise<{ id: string }> }
) {
  const resolvedParams = await params;
  return franchiseController.delete(request, { params: resolvedParams });
}
