import { NextRequest, NextResponse } from "next/server";
import { getContainer } from "@/infrastructure/composition/container";
import { toErrorResponse } from "@/infrastructure/http/to-error-response";

export async function GET() {
  try {
    const { listProperties } = getContainer();
    const properties = await listProperties.execute();
    return NextResponse.json(properties);
  } catch (error) {
    return toErrorResponse(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const { ensureAdmin, createProperty } = getContainer();
    await ensureAdmin.execute();
    const body = await request.json();
    const property = await createProperty.execute(body);
    return NextResponse.json(property, { status: 201 });
  } catch (error) {
    return toErrorResponse(error);
  }
}
