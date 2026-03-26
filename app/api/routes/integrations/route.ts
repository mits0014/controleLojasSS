import { NextRequest } from 'next/server';
import { integrationController } from '../../di';

export async function GET(request: NextRequest) {
  return integrationController.getIntegrations(request);
}

export async function POST(request: NextRequest) {
  return integrationController.createIntegration(request);
}
