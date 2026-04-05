import { NextRequest, NextResponse } from "next/server";
import { ruleController } from "../../di";

export async function GET(request: NextRequest) {
    return ruleController.getRule(request);
}

export async function POST(request: NextRequest) {
    return ruleController.createRule(request);
}