import { NextRequest } from 'next/server';
import { integrationController } from '../../../../di';

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  return integrationController.getFranchiseIntegrations(request, { params: resolvedParams });
}

export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  return integrationController.activateFranchiseIntegration(request, { params: resolvedParams });
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  return integrationController.deactivateFranchiseIntegration(request, { params: resolvedParams });
}
