import { NextRequest, NextResponse } from 'next/server';
import { IDocumentService } from '../domain/IDocumentService';
import { DomainError } from '../domain/errors';

export class DocumentController {
  constructor(private readonly documentService: IDocumentService) {}

  private handleApiError(error: unknown, context: string) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    
    console.error(`[API Error - ${context}]`, {
      message,
      stack: error instanceof Error ? error.stack : undefined,
    });

    const status = error instanceof DomainError ? error.statusCode : 500;
    
    return NextResponse.json(
      { error: message || 'Internal server error', context },
      { status }
    );
  }

  async getFranchiseDocuments(request: NextRequest, { params }: { params: { id: string } }) {
    try {
      const documents = await this.documentService.getFranchiseDocuments(params.id);
      return NextResponse.json({ success: true, data: documents });
    } catch (error) {
      return this.handleApiError(error, `GET /api/franchises/${params.id}/documents`);
    }
  }

  async createDocument(request: NextRequest) {
    try {
      const body = await request.json();
      const authorId = request.headers.get('x-user-id') || 'system-user';
      
      const newDocument = await this.documentService.createDocument(body, authorId);
      return NextResponse.json({ success: true, data: newDocument }, { status: 201 });
    } catch (error) {
      return this.handleApiError(error, `POST /api/documents`);
    }
  }

  async getAllDocuments(_request: NextRequest) {
    try {
      const documents = await this.documentService.getAllDocuments();
      return NextResponse.json({ success: true, data: documents });
    } catch (error) {
      return this.handleApiError(error, `GET /api/documents`);
    }
  }

  async uploadFile(_request: NextRequest) {
    // In actual implementation, direct upload handles the real payload.
    // This is a placeholder or could act as a presigned-url generator.
    // According to the plan, direct upload goes directly to Supabase from the client.
    return NextResponse.json({ 
      success: true, 
      message: 'Direct upload should be used from the client to Supabase Storage. Use POST /api/documents to save the returned URL.' 
    });
  }
}
