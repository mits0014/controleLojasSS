import { NextRequest, NextResponse } from 'next/server';
import { IRuleService } from '../domain/IRuleService';
import { DomainError } from '../domain/errors';

export class RuleController {
  constructor(private readonly ruleService: IRuleService) { }



  getRules(request: NextRequest) {
    const name = request.nextUrl.searchParams.get('name');
    if (name) {
      return this.getRulebyName(name);
    }
    return this.findAllRules(request);
  }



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

  private async findAllRules(request: NextRequest) {
    try {
      const rules = await this.ruleService.findAllRules();
      return NextResponse.json({ success: true, data: rules });
    } catch (error) {
      return this.handleApiError(error, `GET /api/rules`);
    }
  }

  private async getRulebyName(name: string) {
    try {
      const rule = await this.ruleService.findRuleByName(name);
      return NextResponse.json({ success: true, data: rule });
    } catch (error) {
      return this.handleApiError(error, `GET /api/rules?name=${name}`);
    }
  }

  async getRuleById(request: NextRequest, { params }: { params: { id: string } }) {
    try {
      const rule = await this.ruleService.findRuleById(params.id);
      return NextResponse.json({ success: true, data: rule });
    } catch (error) {
      return this.handleApiError(error, `GET /api/rules/${params.id}`);
    }
  }


  async createRule(request: NextRequest) {
    try {
      const body = await request.json();
      const authorId = request.headers.get('x-user-id')

       if (!authorId) {
        return NextResponse.json({ error: 'User not authenticated' }, { status: 401 });
      }

      const newRule = await this.ruleService.createFranchiseRule('', body, authorId);
      return NextResponse.json({ success: true, data: newRule }, { status: 201 });
    } catch (error) {
      return this.handleApiError(error, `POST /api/rules`);
    }
  }

  async getFranchiseRules(request: NextRequest, { params }: { params: { id: string } }) {
    try {
      
      const rules = await this.ruleService.getFranchiseRules(params.id);
      return NextResponse.json({ success: true, data: rules });
    } catch (error) {
      return this.handleApiError(error, `GET /api/franchises/${params.id}/rules`);
    }
  }

  async createFranchiseRule(request: NextRequest, { params }: { params: { id: string } }) {
    try {
      const body = await request.json();
      const authorId = request.headers.get('x-user-id')

       if (!authorId) {
        return NextResponse.json({ error: 'User not authenticated' }, { status: 401 });
      }

      const paramId = params.id;

      const newRule = await this.ruleService.createFranchiseRule(paramId, body, authorId);
      return NextResponse.json({ success: true, data: newRule }, { status: 201 });
    } catch (error) {
      return this.handleApiError(error, `POST /api/franchises/${params.id}/rules`);
    }
  }

  async updateRule(request: NextRequest, { params }: { params: { id: string } }) {
    try {
      const body = await request.json();
      const authorId = request.headers.get('x-user-id') || 'system-user';

      const paramId = params.id;

      const updatedRule = await this.ruleService.updateRule(paramId, body, authorId);
      return NextResponse.json({ success: true, data: updatedRule }, { status: 200 });
    } catch (error) {
      return this.handleApiError(error, `PUT /api/franchises/${params.id}/rules`);
    }
  }

  async deleteRule(request: NextRequest, { params }: { params: { id: string } }) {
    try {
      const paramId = params.id;
      const authorId = request.headers.get('x-user-id');

      if (!authorId) {
        return NextResponse.json({ error: 'User not authenticated' }, { status: 401 });
      }

      await this.ruleService.deleteRule(paramId, authorId);
      return NextResponse.json({ success: true, data: {} }, { status: 200 });
    } catch (error) {
      return this.handleApiError(error, `DELETE /api/franchises/${params.id}/rules`);
    }
  }
}
