import { NextRequest, NextResponse } from 'next/server';
import { IContactService } from '../domain/IContactService';
import { DomainError } from '../domain/errors';

export class ContactController {
  constructor(private readonly contactService: IContactService) {}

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

  async getFranchiseContacts(request: NextRequest, { params }: { params: { id: string } }) {
    try {
      const contacts = await this.contactService.getFranchiseContacts(parseInt(params.id, 10));
      return NextResponse.json({ success: true, data: contacts });
    } catch (error) {
      return this.handleApiError(error, `GET /api/franchises/${params.id}/contacts`);
    }
  }

  async createContact(request: NextRequest, { params }: { params: { id: string } }) {
    try {
      const updatedById = parseInt(request.headers.get('x-user-id') || '1', 10);
      const body = await request.json();
      
      const newContact = await this.contactService.createContact(parseInt(params.id, 10), updatedById, body);
      return NextResponse.json({ success: true, data: newContact }, { status: 201 });
    } catch (error) {
      return this.handleApiError(error, `POST /api/franchises/${params.id}/contacts`);
    }
  }

  async updateContact(request: NextRequest, { params }: { params: { id: string, contactId: string } }) {
    try {
      const updatedById = parseInt(request.headers.get('x-user-id') || '1', 10);
      const body = await request.json();
      
      const updatedContact = await this.contactService.updateContact(parseInt(params.contactId, 10), updatedById, body);
      return NextResponse.json({ success: true, data: updatedContact });
    } catch (error) {
      return this.handleApiError(error, `PUT /api/franchises/${params.id}/contacts/${params.contactId}`);
    }
  }

  async deleteContact(request: NextRequest, { params }: { params: { id: string, contactId: string } }) {
    try {
      await this.contactService.deleteContact(parseInt(params.contactId, 10));
      return NextResponse.json({ success: true });
    } catch (error) {
      return this.handleApiError(error, `DELETE /api/franchises/${params.id}/contacts/${params.contactId}`);
    }
  }
}
