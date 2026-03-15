import { NextRequest } from 'next/server';
import { analystController } from '../../di';

export async function GET(request: NextRequest) {
  return analystController.getAll(request);
}

export async function POST(request: NextRequest) {
  return analystController.create(request);
}
