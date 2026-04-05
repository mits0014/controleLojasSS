import { NextRequest } from 'next/server';
import { ruleController } from '../../../../di';

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  return ruleController.getFranchiseRules(request, { params: resolvedParams });
}

export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  return ruleController.activateFranchiseRule(request, { params: resolvedParams });
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  return ruleController.deactivateFranchiseRule(request, { params: resolvedParams });
}
