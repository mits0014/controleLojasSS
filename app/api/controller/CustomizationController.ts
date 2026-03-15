import { NextRequest, NextResponse } from 'next/server';
import { ICustomizationService } from '../domain/ICustomizationService';
import { DomainError } from '../domain/errors';
import { CreateCustomizationDTO } from '../dto/CustomizationDTO';

export class CustomizationController {
  constructor(private readonly customizationService: ICustomizationService) {}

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

  async getAllCustomizations(_request: NextRequest) {
    try {
      const customizations = await this.customizationService.getAllCustomizations();
      return NextResponse.json({ success: true, data: customizations });
    } catch (error) {
      return this.handleApiError(error, 'GET /api/customizations');
    }
  }

  async createCustomization(request: NextRequest) {
    try {
      const data = await request.json() as CreateCustomizationDTO;
      const authorId = request.headers.get('x-user-id') || 'system-user';
      const customization = await this.customizationService.createCustomization(data, authorId);
      return NextResponse.json(customization, { status: 201 });
    } catch (error) {
      return this.handleApiError(error, 'POST /api/customizations');
    }
  }

  async getFranchiseCustomizations(request: NextRequest, { params }: { params: { id: string } }) {
    try {
      const customizations = await this.customizationService.getFranchiseCustomizations(params.id);
      return NextResponse.json({ success: true, data: customizations });
    } catch (error) {
      return this.handleApiError(error, `GET /api/franchises/${params.id}/customizations`);
    }
  }

  async activateFranchiseCustomization(request: NextRequest, { params }: { params: { id: string } }) {
    try {
      const body = await request.json();
      // Body should contain customizationId
      const customization = await this.customizationService.activateFranchiseCustomization(params.id, body.customizationId);
      return NextResponse.json({ success: true, data: customization }, { status: 201 });
    } catch (error) {
      return this.handleApiError(error, `POST /api/franchises/${params.id}/customizations`);
    }
  }
}
