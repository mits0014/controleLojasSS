import { NextRequest } from 'next/server';
import { analystController } from '../../../di';


export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  return analystController.getById(request, { params: resolvedParams });
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  return analystController.update(request, { params: resolvedParams });
}
