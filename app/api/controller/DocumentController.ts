import { NextRequest, NextResponse } from 'next/server';
import { IDocumentService } from '../domain/IDocumentService';
import { DomainError } from '../domain/errors';

export class DocumentController {
  constructor(private readonly documentService: IDocumentService) { }

  // api error handling helper section

 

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

  // CRUD methods for documents

   getDocuments(request: NextRequest) {
    const name = request.nextUrl.searchParams.get('name');
    if (name) {
      return this.getDocumentByName({ params: { name } });
    }
    return this.getAllDocuments(request);
  }
  

  async getAllDocuments(_request: NextRequest) {
    try {
      const documents = await this.documentService.getAllDocuments();
      return NextResponse.json({ success: true, data: documents });
    } catch (error) {
      return this.handleApiError(error, `GET /api/documents`);
    }
  }

  async getDocumentById({ params }: { params: { id: string } }) {
    try {
      const documentId = parseInt(params.id, 10);

      const document = await this.documentService.getDocumentById(documentId);

      return NextResponse.json({
        success: true,
        data: document,
      });

    } catch (error) {
      return this.handleApiError(
        error,
        `GET /api/documents/${params.id}`
      );
    }
  }

  private async getDocumentByName({ params }: { params: { name: string } }) {
    try {
      const name = params.name;

      const documents = await this.documentService.getDocumentByName(name);

      return NextResponse.json({
        success: true,
        data: documents,
      });

    } catch (error) {
      return this.handleApiError(
        error,
        `GET /api/documents?name=${params.name}`
      );
    }
    return NextResponse.json({ success: true, message: 'Get document by name not implemented yet' });
  }

  async createDocument(request: NextRequest) {
    try {
      const authorId = parseInt(request.headers.get('x-user-id') || '1', 10);
      const body = await request.json();

      const newDocument = await this.documentService.createDocument(body, authorId);
      return NextResponse.json({ success: true, data: newDocument }, { status: 201 });
    } catch (error) {
      return this.handleApiError(error, `POST /api/documents`);
    }
  }

  async updateDocument(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
      const [body, resolvedParams] = await Promise.all([
        request.json(),
        params
      ]);
      const documentId = parseInt(resolvedParams.id, 10);
      const updatedDocument = await this.documentService.updateDocument(documentId, body);
      return NextResponse.json({ success: true, data: updatedDocument });
    } catch (error) {
      return this.handleApiError(error, `PUT /api/documents`);
    }
  }

  async deleteDocument(request: NextRequest, params: Promise<{ id: string }>) {
    try {
      const documentId = parseInt((await params).id, 10);

      if (isNaN(documentId)) {
        return NextResponse.json({ error: 'Document ID is required' }, { status: 400 });
      }

      await this.documentService.deleteDocument(documentId);
      return NextResponse.json({ success: true, message: 'Document deleted successfully' });
    } catch (error) {
      return this.handleApiError(error, `DELETE /api/documents`);
    }
  }

  //frachise methods

  async getFranchiseDocuments(request: NextRequest, { params }: { params: { id: string } }) {
    try {
      const documents = await this.documentService.getFranchiseDocuments(parseInt(params.id, 10));
      return NextResponse.json({ success: true, data: documents });
    } catch (error) {
      return this.handleApiError(error, `GET /api/franchises/${params.id}/documents`);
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

  async generateUploadUrl(request: NextRequest) {
    try {
      const body = await request.json();
      const { path } = body;
      if (!path) {
         return NextResponse.json({ error: 'Path is required' }, { status: 400 });
      }
      
      const { supabase } = await import('../infra/supabase');
      const { data, error } = await supabase.storage.from('documentos').createSignedUploadUrl(path);
      
      if (error || !data) {
        throw new Error(error?.message || 'Failed to generate signed url');
      }

      return NextResponse.json({
        success: true,
        data: {
          signedUrl: data.signedUrl,
          token: data.token,
          path: data.path
        }
      });
    } catch (error) {
      return this.handleApiError(error, 'POST /api/documents/file');
    }
  }
}
