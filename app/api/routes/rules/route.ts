import { NextRequest, NextResponse } from "next/server";
import { ruleController } from "../../di";

export async function GET(request: NextRequest) {
    return ruleController.findAllRules(request);
}