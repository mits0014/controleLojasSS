import { NextRequest, NextResponse } from 'next/server';
import { IRuleService } from '../domain/IRuleService';
import { DomainError } from '../domain/errors';
import { CreateRuleDTO, RuleResponseDTO } from '../dto/RuleDTO';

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

  async getRuleById(request: NextRequest, { params }: { params: { id: string } }) {
    try {
      const rule = await this.ruleService.findById(parseInt(params.id, 10));
      if (!rule) {
        return NextResponse.json({ success: false, message: 'Rule not found' }, { status: 404 });
      }
      return NextResponse.json({ success: true, data: rule });
    } catch (error) {
      return this.handleApiError(error, `GET /api/rules/${params.id}`);
    }
  }

  async getRule(request: NextRequest) {
    const name = request.nextUrl.searchParams.get('name');
    if (name) {
      return this.getRuleByName(request);
    }
    return this.getAllRules(request);
  }

  async getRuleByName(request: NextRequest) {
    try {
      const url = new URL(request.url);
      const name = url.searchParams.get('name');
      if (!name) {
        return NextResponse.json({ success: false, message: 'Name query parameter is required' }, { status: 400 });
      }
      const rules = await this.ruleService.getRuleByName(name);
      return NextResponse.json({ success: true, data: rules });
    } catch (error) {
      return this.handleApiError(error, 'GET /api/rules?name={name}');
    }
  }

  async getAllRules(_request: NextRequest) {
    try {
      const rules = await this.ruleService.getAllRules();
      return NextResponse.json({ success: true, data: rules });
    } catch (error) {
      return this.handleApiError(error, 'GET /api/rules');
    }
  }

  async createRule(request: NextRequest) {
    try {
      const authorId = parseInt(request.headers.get('x-user-id') || '1', 10);
      const data = await request.json() as CreateRuleDTO;
      const rule = await this.ruleService.createRule(data, authorId);
      return NextResponse.json(rule, { status: 201 });
    } catch (error) {
      return this.handleApiError(error, 'POST /api/rules');
    }
  }

  async getFranchiseRules(request: NextRequest, { params }: { params: { id: string } }) {
    try {
      const rules = await this.ruleService.getFranchiseRules(parseInt(params.id, 10));
      return NextResponse.json({ success: true, data: rules });
    } catch (error) {
      return this.handleApiError(error, `GET /api/franchises/${params.id}/rules`);
    }
  }

  async activateFranchiseRule(request: NextRequest, { params }: { params: { id: string } }) {
    try {
      const body = await request.json();
      // Body should contain ruleId
      const rule = await this.ruleService.activateFranchiseRule(parseInt(params.id, 10), body.ruleId);
      return NextResponse.json({ success: true, data: rule }, { status: 201 });
    } catch (error) {
      return this.handleApiError(error, `POST /api/franchises/${params.id}/rules`);
    }
  }

  async deactivateFranchiseRule(request: NextRequest, { params }: { params: { id: string } }) {
    try {
      const body = await request.json();
      // Body should contain ruleId
      await this.ruleService.deactivateFranchiseRule(parseInt(params.id, 10), body.ruleId);
      return NextResponse.json({ success: true, data: {} }, { status: 200 });
    } catch (error) {
      return this.handleApiError(error, `DELETE /api/franchises/${params.id}/rules`);
    }
  }

  async updateRule(request: NextRequest, { params }: { params: { id: string } }) {
    try {
      const authorId = parseInt(request.headers.get('x-user-id') || '1', 10);
      const data = await request.json() as Partial<CreateRuleDTO>;
      const updatedRule = await this.ruleService.updateRule(parseInt(params.id, 10), data, authorId);
      return NextResponse.json({ success: true, data: updatedRule });
    } catch (error) {
      return this.handleApiError(error, `PUT /api/rules/${params.id}`);
    }
  }

  async deleteRule(request: NextRequest, { params }: { params: { id: string } }) {
    try {
      const authorIdStr = request.headers.get('x-user-id');
      const authorId = parseInt(authorIdStr || '', 10);
      if (isNaN(authorId)) {
        return NextResponse.json({ error: 'User not authenticated' }, { status: 401 });
      }
      await this.ruleService.deleteRule(parseInt(params.id, 10), authorId);
      return NextResponse.json({ success: true, data: {} });
    } catch (error) {
      return this.handleApiError(error, `DELETE /api/rules/${params.id}`);
    }
  }
}
