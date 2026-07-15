import { NextRequest, NextResponse } from "next/server";
import { getContainer } from "@/infrastructure/composition/container";
import { toErrorResponse } from "@/infrastructure/http/to-error-response";

type Params = { params: Promise<{ id: string }> };

export async function PUT(request: NextRequest, { params }: Params) {
  try {
    const { ensureAdmin, updateProperty } = getContainer();
    await ensureAdmin.execute();
    const { id } = await params;
    const body = await request.json();
    const property = await updateProperty.execute(id, body);
    return NextResponse.json(property);
  } catch (error) {
    return toErrorResponse(error);
  }
}

export async function DELETE(_request: NextRequest, { params }: Params) {
  try {
    const { ensureAdmin, deleteProperty } = getContainer();
    await ensureAdmin.execute();
    const { id } = await params;
    await deleteProperty.execute(id);
    return NextResponse.json({ success: true });
  } catch (error) {
    return toErrorResponse(error);
  }
}
