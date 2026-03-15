import { NextRequest, NextResponse } from 'next/server';
import { IFranchiseService } from '../domain/IFranchiseService';
import { DomainError } from '../domain/errors';

// Helper to format errors consistently based on NextJS API skill
function handleApiError(error: unknown, context: string) {
  const message = error instanceof Error ? error.message : 'Unknown error';
  const stack = error instanceof Error ? error.stack : undefined;

  console.error(`[API Error - ${context}]`, {
    message,
    stack,
  });

  const status = error instanceof DomainError ? error.statusCode : 500;
  
  return NextResponse.json(
    {
      error: message || 'Internal server error',
      context,
    },
    { status }
  );
}

export class FranchiseController {
  constructor(private readonly franchiseService: IFranchiseService) {}

  async getAll(_request: NextRequest) {
    try {
      const franchises = await this.franchiseService.getAllFranchises();
      return NextResponse.json({ success: true, data: franchises });
    } catch (error: unknown) {
      return handleApiError(error, 'GET /api/franchises');
    }
  }

  async create(request: NextRequest) {
    try {
      const body = await request.json();
      
      // For MVP, we simulate an authorId since auth isn't wired yet. 
      // In a real scenario, this comes from the session/token.
      const authorId = request.headers.get('x-user-id') || 'system-user';
      
      const newFranchise = await this.franchiseService.createFranchise(body, authorId);
      
      return NextResponse.json({ success: true, data: newFranchise }, { status: 201 });
    } catch (error: unknown) {
      return handleApiError(error, 'POST /api/franchises');
    }
  }

  async getById(request: NextRequest, { params }: { params: { id: string } }) {
    try {
      const franchise = await this.franchiseService.getFranchiseById(params.id);
      return NextResponse.json({ success: true, data: franchise });
    } catch (error: unknown) {
      return handleApiError(error, `GET /api/franchises/${params.id}`);
    }
  }

  async update(request: NextRequest, { params }: { params: { id: string } }) {
    try {
      const body = await request.json();
      const authorId = request.headers.get('x-user-id') || 'system-user';
      
      const updated = await this.franchiseService.updateFranchise(params.id, body, authorId);
      return NextResponse.json({ success: true, data: updated });
    } catch (error: unknown) {
      return handleApiError(error, `PUT /api/franchises/${params.id}`);
    }
  }

  async toggleStatus(request: NextRequest, { params }: { params: { id: string } }) {
    try {
      const authorId = request.headers.get('x-user-id') || 'system-user';
      
      const updated = await this.franchiseService.toggleFranchiseStatus(params.id, authorId);
      return NextResponse.json({ success: true, data: updated });
    } catch (error: unknown) {
      return handleApiError(error, `PATCH /api/franchises/${params.id}/status`);
    }
  }
}
