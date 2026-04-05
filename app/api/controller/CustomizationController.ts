import { NextRequest, NextResponse } from 'next/server';
import { ICustomizationService } from '../domain/ICustomizationService';
import { DomainError } from '../domain/errors';
import { CreateCustomizationDTO, CustomizationResponseDTO } from '../dto/CustomizationDTO';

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

  async getCustomizationById(request: NextRequest, { params }: { params: { id: string } }) {
    try {
      const customization = await this.customizationService.findById(parseInt(params.id, 10));
      if (!customization) {
        return NextResponse.json({ success: false, message: 'Customization not found' }, { status: 404 });
      }
      return NextResponse.json({ success: true, data: customization });
    } catch (error) {
      return this.handleApiError(error, `GET /api/customizations/${params.id}`);
    }
  }

  async getCustomization(request: NextRequest) {
    const name = request.nextUrl.searchParams.get('name');
    if (name) {
      return this.getCustomizationByName(request);
    }
    return this.getAllCustomizations(request);
  }

  async getCustomizationByName(request: NextRequest) {
    try {
      const url = new URL(request.url);
      const name = url.searchParams.get('name');
      if (!name) {
        return NextResponse.json({ success: false, message: 'Name query parameter is required' }, { status: 400 });
      }
      const customizations = await this.customizationService.getCustomizationByName(name);
      return NextResponse.json({ success: true, data: customizations });
    } catch (error) {
      return this.handleApiError(error, 'GET /api/customizations?name={name}');
    }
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
      const authorId = parseInt(request.headers.get('x-user-id') || '1', 10);
      const data = await request.json() as CreateCustomizationDTO;
      const customization = await this.customizationService.createCustomization(data, authorId);
      return NextResponse.json(customization, { status: 201 });
    } catch (error) {
      return this.handleApiError(error, 'POST /api/customizations');
    }
  }

  async getFranchiseCustomizations(request: NextRequest, { params }: { params: { id: string } }) {
    try {
      const customizations = await this.customizationService.getFranchiseCustomizations(parseInt(params.id, 10));
      return NextResponse.json({ success: true, data: customizations });
    } catch (error) {
      return this.handleApiError(error, `GET /api/franchises/${params.id}/customizations`);
    }
  }

  async activateFranchiseCustomization(request: NextRequest, { params }: { params: { id: string } }) {
    try {
      const body = await request.json();
      // Body should contain customizationId
      const customization = await this.customizationService.activateFranchiseCustomization(parseInt(params.id, 10), body.customizationId);
      return NextResponse.json({ success: true, data: customization }, { status: 201 });
    } catch (error) {
      return this.handleApiError(error, `POST /api/franchises/${params.id}/customizations`);
    }
  }

  async deactivateFranchiseCustomization(request: NextRequest, { params }: { params: { id: string } }) {
    try {
      const body = await request.json();
      // Body should contain customizationId
      await this.customizationService.deactivateFranchiseCustomization(parseInt(params.id, 10), body.customizationId);
      return NextResponse.json({ success: true, data: {} }, { status: 200 });
    } catch (error) {
      return this.handleApiError(error, `DELETE /api/franchises/${params.id}/customizations`);
    }
  }

  async updateCustomization(request: NextRequest, { params }: { params: { id: string } }) {
    try {
      const authorId = parseInt(request.headers.get('x-user-id') || '1', 10);
      const data = await request.json() as Partial<CreateCustomizationDTO>;
      const updatedCustomization = await this.customizationService.updateCustomization(parseInt(params.id, 10), data, authorId);
      return NextResponse.json({ success: true, data: updatedCustomization });
    } catch (error) {
      return this.handleApiError(error, `PUT /api/customizations/${params.id}`);
    }
  }

  async deleteCustomization(request: NextRequest, { params }: { params: { id: string } }) {
    try {
      const authorIdStr = request.headers.get('x-user-id');
      const authorId = parseInt(authorIdStr || '', 10);
      if (isNaN(authorId)) {
        return NextResponse.json({ error: 'User not authenticated' }, { status: 401 });
      }
      await this.customizationService.deleteCustomization(parseInt(params.id, 10), authorId);
      return NextResponse.json({ success: true, data: {} });
    } catch (error) {
      return this.handleApiError(error, `DELETE /api/customizations/${params.id}`);
    }
  }
}
