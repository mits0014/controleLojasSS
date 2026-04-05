import { NextRequest } from 'next/server';
import { customizationController } from '../../../../di';

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  return customizationController.getFranchiseCustomizations(request, { params: resolvedParams });
}

export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  return customizationController.activateFranchiseCustomization(request, { params: resolvedParams });
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  return customizationController.deactivateFranchiseCustomization(request, { params: resolvedParams });
}
