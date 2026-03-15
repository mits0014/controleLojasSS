import { NextRequest } from 'next/server';
import { customizationController } from '../../di';

export async function GET(request: NextRequest) {
  return customizationController.getAllCustomizations(request);
}

export async function POST(request: NextRequest) {
  return customizationController.createCustomization(request);
}
