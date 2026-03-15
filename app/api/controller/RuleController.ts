import { NextRequest, NextResponse } from 'next/server';
import { IRuleService } from '../domain/IRuleService';
import { DomainError } from '../domain/errors';

export class RuleController {
  constructor(private readonly ruleService: IRuleService) {}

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

  async getFranchiseRules(request: NextRequest, { params }: { params: { id: string } }) {
    try {
      const rules = await this.ruleService.getFranchiseRules(params.id);
      return NextResponse.json({ success: true, data: rules });
    } catch (error) {
      return this.handleApiError(error, `GET /api/franchises/${params.id}/rules`);
    }
  }

  async createRule(request: NextRequest, { params }: { params: { id: string } }) {
    try {
      const body = await request.json();
      const authorId = request.headers.get('x-user-id') || 'system-user';
      
      const paramId = params.id;
      
      const newRule = await this.ruleService.createRule(paramId, body, authorId);
      return NextResponse.json({ success: true, data: newRule }, { status: 201 });
    } catch (error) {
      return this.handleApiError(error, `POST /api/franchises/${params.id}/rules`);
    }
  }
}
