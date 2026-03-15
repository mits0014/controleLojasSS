import { NextRequest } from 'next/server';
import { responsibilityController } from '../../../../di';

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  return responsibilityController.getFranchiseResponsibilities(request, { params: resolvedParams });
}

export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  return responsibilityController.assignResponsibility(request, { params: resolvedParams });
}
