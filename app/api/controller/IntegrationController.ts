import { NextRequest, NextResponse } from 'next/server';
import { IIntegrationService } from '../domain/IIntegrationService';
import { DomainError } from '../domain/errors';
import { CreateIntegrationDTO } from '../dto/IntegrationDTO';

export class IntegrationController {
  constructor(private readonly integrationService: IIntegrationService) { }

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

  async getIntegrations(request: NextRequest) {
    const name = request.nextUrl.searchParams.get('name');
    if (name) {
      return this.getIntegrationsByName(request, name);
    }
    return this.getAllIntegrations(request);
  }

  private async getAllIntegrations(_request: NextRequest) {
    try {
      const integrations = await this.integrationService.getAllIntegrations();
      return NextResponse.json({ success: true, data: integrations });
    } catch (error) {
      return this.handleApiError(error, 'GET /api/integrations');
    }
  }

  async getIntegrationById({ params }: { params: { id: string } }) {
    try {
      const integration = await this.integrationService.getIntegrationById(parseInt(params.id, 10));
      if (!integration) {
        return NextResponse.json({ error: 'Integration not found' }, { status: 404 });
      }
      return NextResponse.json({ success: true, data: integration });
    } catch (error) {
      return this.handleApiError(error, `GET /api/integrations/${params.id}`);
    }
  }

  async getIntegrationsByName(request: NextRequest, name: string) {
    try {
      const integrations = await this.integrationService.getIntegrationsByName(name);
      return NextResponse.json({ success: true, data: integrations });
    } catch (error) {
      return this.handleApiError(error, `GET /api/integrations?name=${name}`);
    }
  }

  async createIntegration(request: NextRequest) {
    try {
      const authorId = parseInt(request.headers.get('x-user-id') || '1', 10);
      const data = await request.json();
      const newIntegration = await this.integrationService.createIntegration(data, authorId);
      return NextResponse.json({ success: true, data: newIntegration }, { status: 201 });
    } catch (error) {
      return this.handleApiError(error, 'POST /api/integrations');
    }
  }


  async updateIntegration(request: NextRequest, { params }: { params: { id: string } }) {
    const id = params.id;
    const data = await request.json() as Partial<CreateIntegrationDTO>; {
      try {
        const integration = await this.integrationService.updateIntegration(parseInt(id, 10), data);
        return NextResponse.json({ success: true, data: integration }, { status: 200 });
      }
      catch (error) {
        throw this.handleApiError(error, `GET /api/integrations/${params.id}`);
      }
    }
  }

  async deleteIntegration(request: NextRequest, { params }: { params: { id: string } }) {
    try {
      await this.integrationService.deleteIntegration(parseInt(params.id, 10));
      return NextResponse.json({ success: true, data: { "message": "Integration deleted successfully" } }, { status: 200 });
    } catch (error) {
      return this.handleApiError(error, `DELETE /api/integrations/${params.id}`);
    }
  }

  async getFranchiseIntegrations(request: NextRequest, { params }: { params: { id: string } }) {
    try {
      const integrations = await this.integrationService.getFranchiseIntegrations(parseInt(params.id, 10));
      return NextResponse.json({ success: true, data: integrations });
    } catch (error) {
      return this.handleApiError(error, `GET /api/franchises/${params.id}/integrations`);
    }
  }

  async activateFranchiseIntegration(request: NextRequest, { params }: { params: { id: string } }) {
    try {
      const body = await request.json();
      // Body should contain integrationId
      const integration = await this.integrationService.activateFranchiseIntegration(parseInt(params.id, 10), parseInt(body.integrationId));
      return NextResponse.json({ success: true, data: integration }, { status: 201 });
    } catch (error) {
      return this.handleApiError(error, `POST /api/franchises/${params.id}/integrations`);
    }
  }

  async deactivateFranchiseIntegration(request: NextRequest, { params }: { params: { id: string } }) {
    try {
      const body = await request.json();
      // Body should contain integrationId
      await this.integrationService.deactivateFranchiseIntegration(parseInt(params.id, 10), parseInt(body.integrationId));
      return NextResponse.json({ success: true, data: {} }, { status: 200 });
    } catch (error) {
      return this.handleApiError(error, `DELETE /api/franchises/${params.id}/integrations`);
    }
  }
}
