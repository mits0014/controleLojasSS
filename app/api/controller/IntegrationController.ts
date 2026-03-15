import { NextRequest, NextResponse } from 'next/server';
import { IIntegrationService } from '../domain/IIntegrationService';
import { DomainError } from '../domain/errors';
import { CreateIntegrationDTO } from '../dto/IntegrationDTO';

export class IntegrationController {
  constructor(private readonly integrationService: IIntegrationService) {}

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

  async getAllIntegrations(_request: NextRequest) {
    try {
      const integrations = await this.integrationService.getAllIntegrations();
      return NextResponse.json({ success: true, data: integrations });
    } catch (error) {
      return this.handleApiError(error, 'GET /api/integrations');
    }
  }

  async createIntegration(request: NextRequest) {
    try {
      const data = await request.json();
      const authorId = request.headers.get('x-user-id') || 'system-user';
      const newIntegration = await this.integrationService.createIntegration(data, authorId);
      return NextResponse.json({ success: true, data: newIntegration }, { status: 201 });
    } catch (error) {
      return this.handleApiError(error, 'POST /api/integrations');
    }
  }

  async getFranchiseIntegrations(request: NextRequest, { params }: { params: { id: string } }) {
    try {
      const integrations = await this.integrationService.getFranchiseIntegrations(params.id);
      return NextResponse.json({ success: true, data: integrations });
    } catch (error) {
      return this.handleApiError(error, `GET /api/franchises/${params.id}/integrations`);
    }
  }

  async activateFranchiseIntegration(request: NextRequest, { params }: { params: { id: string } }) {
    try {
      const body = await request.json();
      // Body should contain integrationId
      const integration = await this.integrationService.activateFranchiseIntegration(params.id, body.integrationId);
      return NextResponse.json({ success: true, data: integration }, { status: 201 });
    } catch (error) {
      return this.handleApiError(error, `POST /api/franchises/${params.id}/integrations`);
    }
  }
}
