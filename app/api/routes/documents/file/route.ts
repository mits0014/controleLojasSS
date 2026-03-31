import { NextRequest } from 'next/server';
import { documentController } from '../../../di';

export async function POST(request: NextRequest) {
  return documentController.generateUploadUrl(request);
}
