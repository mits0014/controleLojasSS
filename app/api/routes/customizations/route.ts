import { NextRequest } from 'next/server';
import { customizationController } from '../../di';

export async function GET(request: NextRequest) {
  return customizationController.getCustomization(request);
}

export async function POST(request: NextRequest) {
  return customizationController.createCustomization(request);
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  return customizationController.deleteCustomization(request, { params: await params });
}