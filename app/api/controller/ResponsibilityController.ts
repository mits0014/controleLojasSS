import { NextRequest, NextResponse } from 'next/server';
import { IResponsibilityService } from '../domain/IResponsibilityService';
import { DomainError } from '../domain/errors';

export class ResponsibilityController {
  constructor(private readonly responsibilityService: IResponsibilityService) {}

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

  async getFranchiseResponsibilities(request: NextRequest, { params }: { params: { id: string } }) {
    try {
      const responsibilities = await this.responsibilityService.getFranchiseResponsibilities(parseInt(params.id, 10));
      return NextResponse.json({ success: true, data: responsibilities });
    } catch (error) {
      return this.handleApiError(error, `GET /api/franchises/${params.id}/responsibilities`);
    }
  }

  async assignResponsibility(request: NextRequest, { params }: { params: { id: string } }) {
    try {
      const body = await request.json();
      const responsibility = await this.responsibilityService.assignResponsibility(parseInt(params.id, 10), body);
      return NextResponse.json({ success: true, data: responsibility }, { status: 201 });
    } catch (error) {
      return this.handleApiError(error, `POST /api/franchises/${params.id}/responsibilities`);
    }
  }
}
