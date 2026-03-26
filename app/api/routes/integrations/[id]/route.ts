import { NextRequest } from 'next/server';
import { integrationController } from '../../../di';

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return integrationController.getIntegrationById({ params: { id } });
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    return integrationController.updateIntegration(request, { params: { id } });
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    return integrationController.deleteIntegration(request, { params: { id } });
}