import { NextRequest } from 'next/server';
import { integrationController } from '../../di';

export async function GET(request: NextRequest) {
  return integrationController.getAllIntegrations(request);
}

export async function POST(request: NextRequest) {
  return integrationController.createIntegration(request);
}
