import { NextRequest, NextResponse } from "next/server";
import { ruleController } from "../../../di";

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    return ruleController.getRuleById(request, { params: { id } });
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    return ruleController.updateRule(request, { params: { id } });
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    return ruleController.deleteRule(request, { params: { id } });
}

