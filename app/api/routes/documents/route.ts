import { NextRequest } from 'next/server';
import { documentController } from '../../di';

export async function POST(request: NextRequest) {
  return documentController.createDocument(request);
}

export async function GET(request: NextRequest) {
  return documentController.getAllDocuments(request);
}
