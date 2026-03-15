import { NextRequest } from 'next/server';
import { franchiseController } from '../../di';

export const maxDuration = 10; // Default timeout for standard operations

export async function GET(request: NextRequest) {
  return franchiseController.getAll(request);
}

export async function POST(request: NextRequest) {
  return franchiseController.create(request);
}
