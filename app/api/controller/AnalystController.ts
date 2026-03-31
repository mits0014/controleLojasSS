import { NextRequest, NextResponse } from 'next/server';
import { IAnalystService } from '../domain/IAnalystService';
import { DomainError } from '../domain/errors';

export class AnalystController {
  constructor(private readonly analystService: IAnalystService) {}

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

  async getAll(_request: NextRequest) {
    try {
      const analysts = await this.analystService.getAllAnalysts();
      return NextResponse.json({ success: true, data: analysts });
    } catch (error) {
      return this.handleApiError(error, 'GET /api/analysts');
    }
  }

  async create(request: NextRequest) {
    try {
      const body = await request.json();
      const newAnalyst = await this.analystService.createAnalyst(body);
      return NextResponse.json({ success: true, data: newAnalyst }, { status: 201 });
    } catch (error) {
      return this.handleApiError(error, 'POST /api/analysts');
    }
  }

  async getById(request: NextRequest, { params }: { params: { id: string } }) {
    try {
      const id = parseInt(params.id, 10);
      if (isNaN(id)) return NextResponse.json({ error: "Invalid ID format", context: "GET /api/analysts/:id" }, { status: 400 });

      const analyst = await this.analystService.getAnalystById(id);
      return NextResponse.json({ success: true, data: analyst });
    } catch (error) {
      return this.handleApiError(error, `GET /api/analysts/${params.id}`);
    }
  }

  async update(request: NextRequest, { params }: { params: { id: string } }) {
    try {
      const id = parseInt(params.id, 10);
      if (isNaN(id)) return NextResponse.json({ error: "Invalid ID format", context: "PUT /api/analysts/:id" }, { status: 400 });

      const body = await request.json();
      const updatedAnalyst = await this.analystService.updateAnalyst(id, body);
      return NextResponse.json({ success: true, data: updatedAnalyst });
    } catch (error) {
      return this.handleApiError(error, `PUT /api/analysts/${params.id}`);
    }
  }
}
