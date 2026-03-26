import { NextRequest } from 'next/server';
import { customizationController } from '../../../di';

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  return customizationController.getCustomizationById(request, { params: await params });
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  return customizationController.updateCustomization(request, { params: await params });
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  return customizationController.deleteCustomization(request, { params: await params });
}